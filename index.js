const { Client, Collection, GatewayIntentBits, EmbedBuilder, Events } = require('discord.js');
const { token, prefix, status, activityName, oneriKanal } = require('./config.json');
const fs = require('fs');
const { r, w } = require('./utils/data');
const { isBotYetkili } = require('./utils/yetkili');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.DirectMessages
  ]
});

client.kufurMap = new Collection();
client.commands = new Collection();
client.logChannel = new Map();

/* ---------- PREFIX KOMUT YÜKLE ---------- */
for (const file of fs.readdirSync('./commands').filter(f => f.endsWith('.js'))) {
  const cmd = require(`./commands/${file}`);
  client.commands.set(cmd.name, cmd);
}

/* ---------- KÜFÜR ENGEL (içte) ---------- */
const kufurListesi = ["amk", "aq", "sg", "siktir", "orospu", "piç", "yarak", "sik"];
const LIMIT = 10;
const SURE_MS = 2 * 60 * 1000;

async function kufurEngel(client, msg) {
  if (!msg.guild || msg.author.bot) return;
  if (isBotYetkili(msg.author.id, msg.guild.id) || msg.author.id === msg.guild.ownerId) return;
  const lower = msg.content.toLowerCase();
  if (!kufurListesi.some(k => lower.includes(k))) return;
  await msg.delete().catch(() => { });
  const key = `${msg.guild.id}-${msg.author.id}`;
  let data = client.kufurMap.get(key) || { count: 0, lastReset: Date.now() };
  if (Date.now() - data.lastReset > 24 * 60 * 60 * 1000) data = { count: 0, lastReset: Date.now() };
  data.count += 1;
  client.kufurMap.set(key, data);
  if (data.count >= LIMIT) {
    data.count = 0; client.kufurMap.set(key, data);
    try {
      await msg.member.timeout(SURE_MS, '10 küfür – otomatik 2 dk zaman aşımı');
      const embed = new EmbedBuilder().setColor(0xff0000).setTitle('🔇 2 Dakika Zaman Aşımı!').setDescription(`${msg.author}, 10 kez küfür ettiğin için 2 dakika susturuldun.`).setTimestamp();
      await msg.channel.send({ embeds: [embed] });
    } catch {
      const embed = new EmbedBuilder().setColor(0xff0000).setDescription(`❗ ${msg.author} timeout atılamadı. Yetki sırası veya "Üyeleri Yönetme" izni eksik olabilir.`);
      await msg.channel.send({ embeds: [embed] });
    }
  } else {
    const embed = new EmbedBuilder().setColor(0xffaa00).setDescription(`⚠️ ${msg.author}, küfür etmek yasak! Devam edersen 10’da 1 otomatik zaman aşımı yersin.`).setTimestamp();
    await msg.channel.send({ embeds: [embed] });
  }
}

/* ---------- LINK KORUMA (içte) ---------- */
async function linkBlock(client, msg) {
  if (!msg.guild) return;
  const db = r();
  if (!db[msg.guild.id]?.linkBlock) return;
  if (isBotYetkili(msg.author.id, msg.guild.id) || msg.author.id === msg.guild.ownerId) return;
  const linkRegex = /https?:\/\/|discord\.gg|discord\.com\/invite|www\./i;
  if (!linkRegex.test(msg.content)) return;
  await msg.delete().catch(() => { });
  const embed = new EmbedBuilder().setColor(0xff0000).setDescription('❌ Link atmak yasak! (sadece yetkililer atabilir)');
  msg.channel.send({ embeds: [embed] });
}

/* ---------- LOG SİSTEMİ (içte) ---------- */
function sendLog(client, guild, type, title, fields = [], description = null) {
  const db = r();
  const chanId = db[guild.id]?.logKanal;
  if (!chanId) return;
  const ch = guild.channels.cache.get(chanId);
  if (!ch) return;

  const colors = { add: 0x00ff00, edit: 0xffaa00, remove: 0xff0000, info: 0x5865F2 };
  const embed = new EmbedBuilder()
    .setColor(colors[type] || colors.info)
    .setTitle(title)
    .setFields(...fields)
    .setTimestamp();
  if (description) embed.setDescription(description);

  ch.send({ embeds: [embed] }).catch(() => { });
}

/* ---------- MESSAGE CREATE (HEPSİ İÇTE) ---------- */
client.on(Events.MessageCreate, async msg => {
  try {
    if (!msg.guild || msg.author.bot) return;

    // 1) KÜFÜR ENGEL
    await kufurEngel(client, msg);

    // 2) LINK KORUMA
    await linkBlock(client, msg);

    // 3) MEGA LOG: SİLİNMİŞ MESAJ (önce cache'le)
    client.on(Events.MessageDelete, m => {
      if (!m.guild || m.author.bot) return;
      sendLog(client, m.guild, 'remove', '🗑️ Mesaj Silindi', [
        { name: 'Kullanıcı', value: `${m.author.tag} (${m.author.id})`, inline: true },
        { name: 'Kanal', value: m.channel.toString(), inline: true },
        { name: 'İçerik', value: m.content.slice(0, 1020) || '*embed/attachment*', inline: false }
      ]);
    });

    // 4) MEGA LOG: DÜZENLEME
    client.on(Events.MessageUpdate, (oldM, newM) => {
      if (!oldM.guild || oldM.author.bot || oldM.content === newM.content) return;
      sendLog(client, oldM.guild, 'edit', '✏️ Mesaj Düzenlendi', [
        { name: 'Kullanıcı', value: `${oldM.author.tag} (${oldM.author.id})`, inline: true },
        { name: 'Kanal', value: oldM.channel.toString(), inline: true },
        { name: 'Eski', value: oldM.content.slice(0, 1020) || '*yok*', inline: false },
        { name: 'Yeni', value: newM.content.slice(0, 1020) || '*yok*', inline: false }
      ]);
    });

    // 5) PREFIX KOMUTLAR
    if (!msg.content.startsWith(prefix)) return;
    const args = msg.content.slice(prefix.length).trim().split(/ +/);
    const cmd = args.shift().toLowerCase();
    const command = client.commands.get(cmd);
    if (command) return command.run(client, msg, args);
  } catch (e) {
    console.error('[PREFIX HATA]', e);
  }
});

/* ---------- BUTON (DESTEK) – HATASIZ KANAL OLUŞTURMA ---------- */
client.on(Events.InteractionCreate, async i => {
  if (!i.isButton()) return;
  if (i.customId === 'destek_ac') {
    const guild = i.guild; const member = i.member; const everyone = guild.roles.everyone;
    const yetkiliRol = guild.roles.cache.find(r => r.name === 'BotYetkili');
    const channel = await guild.channels.create({
      name: `${member.user.username}-destek`,
      type: 0,
      permissionOverwrites: [
        { id: everyone.id, deny: ['ViewChannel'] },
        { id: member.id, allow: ['ViewChannel', 'SendMessages'] },
        { id: guild.ownerId, allow: ['ViewChannel', 'SendMessages'] },
        ...(yetkiliRol ? [{ id: yetkiliRol.id, allow: ['ViewChannel', 'SendMessages'] }] : [])
      ]
    });
    await i.reply({ embeds: [{ color: 0x00ff00, description: `📩 Destek talebiniz oluşturuldu: ${channel}` }], flags: 64 });
    const closeRow = { type: 1, components: [{ type: 2, style: 4, custom_id: 'destek_kapat', label: 'Talebi Kapat' }] };
    await channel.send({ embeds: [{ color: 0x5865F2, title: '📩 Destek Talebi', description: `${member} talep oluşturdu.` }], components: [closeRow] });
    // LOG: destek açıldı
    sendLog(client, guild, 'add', '📩 Destek Açıldı', [
      { name: 'Kullanıcı', value: `${member.user.tag} (${member.user.id})`, inline: true },
      { name: 'Kanal', value: channel.toString(), inline: true }
    ]);
    return;
  }
  if (i.customId === 'destek_kapat') {
    const channel = i.channel; const guild = i.guild; const member = i.member;
    const isYtk = member.id === guild.ownerId || member.roles.cache.some(r => r.name === 'BotYetkili');
    if (!isYtk) return i.reply({ embeds: [{ color: 0xff0000, description: '❌ Sadece yetkililer talebi kapatabilir.' }], flags: 64 });
    await i.reply({ embeds: [{ color: 0xff0000, description: '✅ Talep kapatıldı, kanal 3 saniye sonra silinecek.' }] });
    setTimeout(() => channel.delete().catch(() => { }), 3000);
    // LOG: destek kapatıldı
    sendLog(client, guild, 'remove', '📩 Destek Kapatıldı', [
      { name: 'Kapatan', value: `${member.user.tag} (${member.user.id})`, inline: true },
      { name: 'Kanal', value: channel.name, inline: true }
    ]);
    return;
  }
});

/* ---------- EMOJI AUTO ---------- */
client.on(Events.MessageCreate, async msg => {
  if (msg.author.bot || !msg.guild) return;
  const db = r();
  const em = db[msg.guild.id]?.emojiAuto;
  if (!em) return;
  if (msg.channel.id !== em.channel) return;
  try { await msg.react(em.e1); await msg.react(em.e2); } catch { }
});

/* ---------- READY ---------- */
client.once(Events.ClientReady, () => {
  console.log(`✅ ${client.user.tag} aktif!`);
  client.user.setPresence({ status, activities: [{ name: activityName, type: 0 }] });
});

/* ---------- OTOROL ---------- */
const gma = require('./events/guildMemberAdd');
client.on(Events.GuildMemberAdd, m => gma.run(client, m));

/* ---------- HATA YAKALAYICI ---------- */
client.on(Events.Error, err => console.error('[CLIENT ERROR]', err));
client.on(Events.Warn, info => console.warn('[CLIENT WARN]', info));
process.on('unhandledRejection', err => console.error('[UNHANDLED]', err));

client.login(token);