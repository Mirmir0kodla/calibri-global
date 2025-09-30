const { EmbedBuilder } = require('discord.js');
const { read, write } = require('../utils/data');

module.exports = {
  name: 'yetkilikaldir',
  desc: 'Sahip: kişinin bot-yetkili rolünü ve verisini alır',
  async run(client, msg, args) {
    if (msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Sadece sunucu sahibi kullanabilir.' }] });
    }
    const member = msg.mentions.members.first();
    if (!member) return msg.reply({ embeds: [{ color: 0xffaa00, description: '❗ Kullanıcı etiketle: `+yetkilikaldir @Üye`' }] });

    const rol = msg.guild.roles.cache.find(r => r.name === 'BotYetkili');
    if (rol) await member.roles.remove(rol).catch(() => {});

    const db = read();
    if (db[msg.guild.id]?.yetkililer) {
      db[msg.guild.id].yetkililer = db[msg.guild.id].yetkililer.filter(id => id !== member.id);
      write(db);
    }

    const embed = new EmbedBuilder()
      .setColor('#00ff00')
      .setDescription(`✅ ${member} artık bot yetkilisi değil.`);
    await msg.reply({ embeds: [embed] });
  }
};