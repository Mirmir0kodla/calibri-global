const { EmbedBuilder } = require('discord.js');

const SON_UPDATE = `
ekliycem söz
`;

module.exports = {
  name: 'update',
  desc: 'Son güncelleme notları',
  async run(client, msg) {
    const embed = new EmbedBuilder()
      .setColor('#00AEEF')
      .setTitle('🆕 Son Güncelleme')
      .setDescription(SON_UPDATE.trim())
      .setTimestamp();
    await msg.reply({ embeds: [embed] });
  }
};