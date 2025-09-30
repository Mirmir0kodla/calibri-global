const { EmbedBuilder } = require('discord.js');
const { isBotYetkili } = require('../utils/yetkili');

module.exports = {
  name: 'dmgonderherkes',
  desc: 'Herkesin DM\'ine mesaj yollar',
  async run(client, msg, args) {
    if (!isBotYetkili(msg.author.id, msg.guild.id) && msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Sadece sunucu sahibi ve bot yetkilileri kullanabilir.' }] });
    }
    const mesaj = args.join(' ');
    if (!mesaj) return msg.reply({ embeds: [{ color: 0xffaa00, description: '❗ Mesaj yazmalısın.' }] });
    const embed = new EmbedBuilder().setColor('#00ff00').setTitle('📢 Sunucudan Duyuru').setDescription(mesaj).setFooter({ text: `${msg.guild.name}`, iconURL: msg.guild.iconURL() }).setTimestamp();
    let ok = 0, err = 0;
    for (const m of msg.guild.members.cache.values()) {
      if (m.user.bot) continue;
      try { await m.send({ embeds: [embed] }); ok++; } catch { err++; }
    }
    msg.reply({ embeds: [{ color: 0x00ff00, description: `✅ **${ok}** kişiye DM gönderildi, **${err}** kişiye ulaşılamadı.` }] });
  },
  async slash(client, i, args) {
    const isYtk = i.member.id === i.guild.ownerId || i.member.roles.cache.some(r => r.name === 'BotYetkili');
    if (!isYtk) return i.reply({ embeds: [{ color: 0xff0000, description: '❌ Yetkiniz yok.' }], ephemeral: true });
    const mesaj = args.mesaj;
    const embed = new EmbedBuilder().setColor('#00ff00').setTitle('📢 Sunucudan Duyuru').setDescription(mesaj).setFooter({ text: `${i.guild.name}`, iconURL: i.guild.iconURL() }).setTimestamp();
    let ok = 0, err = 0;
    for (const m of i.guild.members.cache.values()) {
      if (m.user.bot) continue;
      try { await m.send({ embeds: [embed] }); ok++; } catch { err++; }
    }
    i.reply({ embeds: [{ color: 0x00ff00, description: `✅ **${ok}** kişiye DM gönderildi, **${err}** kişiye ulaşılamadı.` }] });
  }
};