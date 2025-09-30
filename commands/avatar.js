const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'avatar',
  desc: 'Avatar büyüt',
  async run(client, msg) {
    const user = msg.mentions.users.first() || msg.author;
    const embed = new EmbedBuilder().setColor('#00ff00').setTitle(`${user.tag} - Avatar`).setImage(user.displayAvatarURL({ dynamic: true, size: 512 })).setTimestamp();
    await msg.reply({ embeds: [embed] });
  },
  async slash(client, i) {
    const user = i.options.getUser('kullanici') || i.user;
    const embed = new EmbedBuilder().setColor('#00ff00').setTitle(`${user.tag} - Avatar`).setImage(user.displayAvatarURL({ dynamic: true, size: 512 })).setTimestamp();
    await i.reply({ embeds: [embed] });
  }
};