const { EmbedBuilder } = require('discord.js');
const { r } = require('../utils/data');

function requiredMsgs(level) {
  return level * 20;
}

module.exports = {
  name: 'level',
  desc: 'Mevcut levelini ve ilerlemeni gösterir',
  async run(client, msg) {
    const db = r();
    const xpData = db[msg.guild.id]?.xp?.[msg.author.id];
    if (!xpData) {
      return msg.reply({ embeds: [{ color: 0xffaa00, description: '❗ Henüz hiç mesaj yazmamışsın! Birkaç mesaj yaz ve tekrar dene.' }] });
    }
    const level = xpData.level;
    const msgs = xpData.msgs;
    const next = requiredMsgs(level + 1);
    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('📊 Level Bilgin')
      .setDescription(`**Level ${level}**  (${msgs} mesaj)\nSonraki level için: **${next - msgs}** mesaj daha.`)
      .setTimestamp();
    msg.reply({ embeds: [embed] });
  },
  async slash(client, i) {
    const db = r();
    const xpData = db[i.guild.id]?.xp?.[i.user.id];
    if (!xpData) {
      return i.reply({ embeds: [{ color: 0xffaa00, description: '❗ Henüz hiç mesaj yazmamışsın! Birkaç mesaj yaz ve tekrar dene.' }] });
    }
    const level = xpData.level;
    const msgs = xpData.msgs;
    const next = requiredMsgs(level + 1);
    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('📊 Level Bilgin')
      .setDescription(`**Level ${level}**  (${msgs} mesaj)\nSonraki level için: **${next - msgs}** mesaj daha.`)
      .setTimestamp();
    i.reply({ embeds: [embed] });
  }
};