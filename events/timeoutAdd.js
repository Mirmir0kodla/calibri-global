const { EmbedBuilder } = require('discord.js');
const { read } = require('../utils/data');

module.exports = {
  run: async (client, oldM, newM) => {
    if (!oldM.isCommunicationDisabled() && newM.isCommunicationDisabled()) {
      const guild = newM.guild;
      const db = read();
      const logId = db[guild.id]?.logKanal;
      if (!logId) return;
      const logCh = guild.channels.cache.get(logId);
      if (!logCh) return;

      const embed = new EmbedBuilder()
        .setColor('#ffaa00')
        .setTitle('🔇 Zaman Aşımı Uygulandı')
        .addFields(
          { name: 'Kullanıcı', value: `${newM.user.tag} (${newM.user.id})`, inline: true },
          { name: 'Süre', value: `<t:${Math.floor(Date.now() / 1000) + newM.communicationDisabledUntilTimestamp / 1000}:R>`, inline: true },
          { name: 'Sebep', value: newM.timeoutReason || 'Belirtilmedi', inline: false }
        )
        .setFooter({ text: `Tarih: ${new Date().toLocaleString('tr-TR')}` });
      await logCh.send({ embeds: [embed] });
    }
  }
};