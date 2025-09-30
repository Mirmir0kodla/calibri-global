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

/* ---------- XP SİSTEMİ (içte) ---------- */
function requiredMsgs(level) {
  return level * 20;
}
async function xpSystem(client, msg) {
  if (!msg.guild || msg.author.bot) return;
  const db = r();
  if (!db[msg.guild.id]) db[msg.guild.id] = {};
  if (!db[msg.guild.id].xp) db[msg.guild.id].xp = {};
  const xpData = db[msg.guild.id].xp;
  const userId = msg.author.id;
  if (!xpData[userId]) xpData[userId] = { level: 0, msgs: 0 };
  xpData[userId].msgs += 1;
  const oldLevel = xpData[userId].level;
  const newLevel = Math.floor(xpData[userId].msgs / 20);
  if (newLevel > oldLevel && newLevel <= 50) {
    xpData[userId].level = newLevel;
    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('🎉 Level Atladın!')
      .setDescription(`${msg.author} **Level ${newLevel}** oldu! (${xpData[userId].msgs} mesaj)`)
      .setTimestamp();
    msg.channel.send({ embeds: [embed] });
  }
  r(db);
}

/* ---------- MESSAGE CREATE (HEPSİ İÇTE) ---------- */
client.on(Events.MessageCreate, async msg => {
  try {
    if (!msg.guild || msg.author.bot) return;

    // 1) KÜFÜR ENGEL
    await kufurEngel(client, msg);

    // 2) LINK KORUMA
    await linkBlock(client, msg);

    // 3) XP SİSTEMİ
    await xpSystem(client, msg);

    // 4) PREFIX KOMUTLAR
    if (!msg.content.startsWith(prefix)) return;
    const args = msg.content.slice(prefix.length).trim().split(/ +/);
    const cmd = args.shift().toLowerCase();
    const command = client.commands.get(cmd);
    if (command) return command.run(client, msg, args);
  } catch (e) {
    console.error('[PREFIX HATA]', e);
  }
});

/* ---------- BUTON (DESTEK) ---------- */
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
    const logId = r()[guild.id]?.logKanal;
    if (logId) {
      const logCh = guild.channels.cache.get(logId);
      if (logCh) logCh.send({ embeds: [{ color: 0x00ff00, title: '📩 Destek Açıldı', fields: [{ name: 'Kullanıcı', value: `${member.user.tag} (${member.id})`, inline: true }, { name: 'Kanal', value: channel.toString(), inline: true }], timestamp: new Date() }] });
    }
    return;
  }
  if (i.customId === 'destek_kapat') {
    const channel = i.channel; const guild = i.guild; const member = i.member;
    const isYtk = member.id === guild.ownerId || member.roles.cache.some(r => r.name === 'BotYetkili');
    if (!isYtk) return i.reply({ embeds: [{ color: 0xff0000, description: '❌ Sadece yetkililer talebi kapatabilir.' }], flags: 64 });
    await i.reply({ embeds: [{ color: 0xff0000, description: '✅ Talep kapatıldı, kanal 3 saniye sonra silinecek.' }] });
    setTimeout(() => channel.delete().catch(() => { }), 3000);
    const logId = r()[guild.id]?.logKanal;
    if (logId) {
      const logCh = guild.channels.cache.get(logId);
      if (logCh) logCh.send({ embeds: [{ color: 0xff0000, title: '📩 Destek Kapatıldı', fields: [{ name: 'Kapatan', value: `${member.user.tag} (${member.id})`, inline: true }, { name: 'Kanal', value: channel.name, inline: true }], timestamp: new Date() }] });
    }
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