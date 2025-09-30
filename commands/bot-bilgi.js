const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'bot-bilgi',
  desc: 'Botun ping, uptime, kullanıcı sayısı gibi bilgileri gösterir',
  async run(client, msg) {
    const uptime = client.uptime / 1000;
    const uptimeStr = `${Math.floor(uptime / 86400)} gün, ${Math.floor((uptime % 86400) / 3600)} saat, ${Math.floor((uptime % 3600) / 60)} dakika`;
    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('🤖 Bot Bilgileri')
      .addFields(
        { name: 'Ping', value: `${client.ws.ping} ms`, inline: true },
        { name: 'Uptime', value: uptimeStr, inline: true },
        { name: 'Kullanıcı Sayısı', value: client.users.cache.size.toString(), inline: true }
      )
      .setTimestamp();
    await msg.reply({ embeds: [embed] });
  },
  async slash(client, i) {
    const uptime = client.uptime / 1000;
    const uptimeStr = `${Math.floor(uptime / 86400)} gün, ${Math.floor((uptime % 86400) / 3600)} saat, ${Math.floor((uptime % 3600) / 60)} dakika`;
    const embed = new EmbedBuilder()
      .setColor(0x00ff00)
      .setTitle('🤖 Bot Bilgileri')
      .addFields(
        { name: 'Ping', value: `${client.ws.ping} ms`, inline: true },
        { name: 'Uptime', value: uptimeStr, inline: true },
        { name: 'Kullanıcı Sayısı', value: client.users.cache.size.toString(), inline: true }
      )
      .setTimestamp();
    await i.reply({ embeds: [embed] });
  }
};