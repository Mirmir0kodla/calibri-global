const { EmbedBuilder } = require('discord.js');
const { read } = require('../utils/data');

module.exports = {
  run: async (client, ban) => {
    const db = read();
    const logId = db[ban.guild.id]?.logKanal;
    if (!logId) return;
    const logCh = ban.guild.channels.cache.get(logId);
    if (!logCh) return;

    const embed = new EmbedBuilder()
      .setColor('#ff0000')
      .setTitle('🔨 Üye Yasaklandı')
      .addFields(
        { name: 'Kullanıcı', value: `${ban.user.tag} (${ban.user.id})`, inline: true },
        { name: 'Sebep', value: ban.reason || 'Belirtilmedi', inline: true }
      )
      .setFooter({ text: `Tarih: ${new Date().toLocaleString('tr-TR')}` });
    await logCh.send({ embeds: [embed] });
  }
};