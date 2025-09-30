const { EmbedBuilder } = require('discord.js');
const cooldown = require('../utils/cooldown');

module.exports = {
  name: 'sunucu-bilgi',
  desc: 'Sunucu hakkında detaylı bilgi',
  async run(client, msg) {
    if (cooldown(msg, 'sunucu-bilgi')) return;
    const g = msg.guild;
    const embed = new EmbedBuilder()
      .setColor('#00aeef')
      .setThumbnail(g.iconURL({ dynamic: true }))
      .setTitle(g.name + '  Bilgileri')
      .addFields(
        { name: 'Üyeler', value: `${g.memberCount}`, inline: true },
        { name: 'Roller', value: `${g.roles.cache.size}`, inline: true },
        { name: 'Kanallar', value: `${g.channels.cache.size}`, inline: true },
        { name: 'Boost', value: `Seviye ${g.premiumTier}  (${g.premiumSubscriptionCount} boost)`, inline: true },
        { name: 'Kuruluş', value: `<t:${Math.floor(g.createdTimestamp / 1000)}:D>`, inline: true },
        { name: 'Sahip', value: `<@${g.ownerId}>`, inline: true }
      )
      .setTimestamp();
    await msg.reply({ embeds: [embed] });
  }
};