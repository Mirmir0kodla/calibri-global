const { EmbedBuilder } = require('discord.js');
const { r, w } = require('../utils/data');
const { isBotYetkili } = require('../utils/yetkili');

module.exports = {
  name: 'logkur',
  desc: 'Bu kanalı mega-log merkezi yapar',
  async run(client, msg) {
    if (!isBotYetkili(msg.author.id, msg.guild.id) && msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Sadece sunucu sahibi ve bot yetkilileri kullanabilir.' }] });
    }
    const db = r();
    if (!db[msg.guild.id]) db[msg.guild.id] = {};
    db[msg.guild.id].logKanal = msg.channel.id;
    w(db);
    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('✅ Log Kanalı Ayarlandı')
      .setDescription(`Bu kanal artık **mega-log** merkezi. Tüm olaylar buraya embed olarak gelecek.`);
    await msg.reply({ embeds: [embed] });
  },
  async slash(client, i) {
    const isYtk = i.member.id === i.guild.ownerId || isBotYetkili(i.member.id, i.guild.id);
    if (!isYtk) return i.reply({ embeds: [{ color: 0xff0000, description: '❌ Yetkiniz yok.' }], flags: 64 });
    const db = r();
    if (!db[i.guild.id]) db[i.guild.id] = {};
    db[i.guild.id].logKanal = i.channel.id;
    w(db);
    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('✅ Log Kanalı Ayarlandı')
      .setDescription(`Bu kanal artık **mega-log** merkezi. Tüm olaylar buraya embed olarak gelecek.`);
    await i.reply({ embeds: [embed] });
  }
};