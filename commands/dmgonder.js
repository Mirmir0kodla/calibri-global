const { EmbedBuilder } = require('discord.js');
const { isBotYetkili } = require('../utils/yetkili');

module.exports = {
  name: 'dmgonder',
  desc: 'Kişiye DM yollar',
  async run(client, msg, args) {
    if (!isBotYetkili(msg.author.id, msg.guild.id) && msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Sadece sunucu sahibi ve bot yetkilileri kullanabilir.' }] });
    }
    const member = msg.mentions.members.first();
    if (!member) return msg.reply({ embeds: [{ color: 0xffaa00, description: '❗ Kullanıcı etiketle: `+dmgonder @üye <mesaj>`' }] });
    const mesaj = args.slice(1).join(' ');
    if (!mesaj) return msg.reply({ embeds: [{ color: 0xffaa00, description: '❗ Mesaj yazmalısın.' }] });
    const embed = new EmbedBuilder().setColor('#00ff00').setTitle('📩 Sunucudan Mesaj').setDescription(mesaj).setFooter({ text: `${msg.guild.name}`, iconURL: msg.guild.iconURL() }).setTimestamp();
    member.send({ embeds: [embed] }).then(() => msg.reply({ embeds: [{ color: 0x00ff00, description: '✅ DM gönderildi.' }] })).catch(() => msg.reply({ embeds: [{ color: 0xff0000, description: '❌ DM gönderilemedi (kullanıcı DM\'ini kapatmış).' }] }));
  },
  async slash(client, i, args) {
    const isYtk = i.member.id === i.guild.ownerId || i.member.roles.cache.some(r => r.name === 'BotYetkili');
    if (!isYtk) return i.reply({ embeds: [{ color: 0xff0000, description: '❌ Yetkiniz yok.' }], ephemeral: true });
    const mesaj = args.mesaj;
    const user = args.kullanici;
    const embed = new EmbedBuilder().setColor('#00ff00').setTitle('📩 Sunucudan Mesaj').setDescription(mesaj).setFooter({ text: `${i.guild.name}`, iconURL: i.guild.iconURL() }).setTimestamp();
    user.send({ embeds: [embed] }).then(() => i.reply({ embeds: [{ color: 0x00ff00, description: '✅ DM gönderildi.' }] })).catch(() => i.reply({ embeds: [{ color: 0xff0000, description: '❌ DM gönderilemedi.' }] }));
  }
};