const { EmbedBuilder } = require('discord.js');
const { r, w } = require('../utils/data');
const { isBotYetkili } = require('../utils/yetkili');

module.exports = {
  name: 'linkengel',
  desc: 'Link engelleme aç/kapat',
  async run(client, msg, args) {
    if (!isBotYetkili(msg.author.id, msg.guild.id) && msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Sadece sunucu sahibi ve bot yetkilileri kullanabilir.' }] });
    }
    const durum = args[0]?.toLowerCase();
    if (!['aç', 'kapat'].includes(durum)) {
      return msg.reply({ embeds: [{ color: 0xffaa00, description: '❗ `+linkengel aç` veya `+linkengel kapat` yazmalısın.' }] });
    }
    const db = r();
    if (!db[msg.guild.id]) db[msg.guild.id] = {};
    db[msg.guild.id].linkBlock = durum === 'aç';
    w(db);
    const embed = new EmbedBuilder()
      .setColor(durum === 'aç' ? 0x00ff00 : 0xff0000)
      .setDescription(`✅ Link engelleme **${durum}**ldı.`);
    await msg.reply({ embeds: [embed] });
  },
  async slash(client, i) {
    const durum = i.options.getString('durum');
    const db = r();
    if (!db[i.guild.id]) db[i.guild.id] = {};
    db[i.guild.id].linkBlock = durum === 'aç';
    w(db);
    const embed = new EmbedBuilder()
      .setColor(durum === 'aç' ? 0x00ff00 : 0xff0000)
      .setDescription(`✅ Link engelleme **${durum}**ldı.`);
    await i.reply({ embeds: [embed] });
  }
};