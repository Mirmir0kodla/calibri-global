const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'öneri',
  desc: 'Bot için öneri gönder',
  async run(client, msg, args) {
    const { oneriKanal } = require('../config.json');
    const text = args.join(' ');
    if (!text) return msg.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('❗ Önerini yazmalısın: `+oneri <fikrin>`')] });

    const embed = new EmbedBuilder()
      .setColor('#5865F2')
      .setTitle('📬 Yeni Öneri')
      .addFields(
        { name: 'Kullanıcı', value: `${msg.author.tag} (${msg.author.id})`, inline: true },
        { name: 'Sunucu', value: msg.guild.name, inline: true },
        { name: 'Öneri', value: text, inline: false }
      )
      .setTimestamp();

    try {
      await client.channels.cache.get(oneriKanal).send({ embeds: [embed] });
      msg.reply({ embeds: [new EmbedBuilder().setColor('#00ff00').setDescription('✅ Önerin gönderildi, teşekkürler!')] });
    } catch {
      msg.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('❗ Öneri kanalı bulunamadı.')] });
    }
  }
};