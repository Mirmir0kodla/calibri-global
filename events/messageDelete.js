const { EmbedBuilder } = require('discord.js');
const { read } = require('../utils/data');

module.exports = {
  run: async (client, msg) => {
    if (!msg.guild) return;
    const db = read();
    const logId = db[msg.guild.id]?.logKanal;
    if (!logId) return;
    const logCh = msg.guild.channels.cache.get(logId);
    if (!logCh) return;

    const embed = new EmbedBuilder()
      .setColor('#ffaa00')
      .setTitle('🗑️ Mesaj Silindi')
      .addFields(
        { name: 'Kullanıcı', value: `${msg.author.tag} (${msg.author.id})`, inline: true },
        { name: 'Kanal', value: msg.channel.toString(), inline: true },
        { name: 'İçerik', value: msg.content || '*embed/attachment*', inline: false }
      )
      .setFooter({ text: `Silinme: ${new Date().toLocaleString('tr-TR')}` });
    await logCh.send({ embeds: [embed] });
  }
};