const { EmbedBuilder } = require('discord.js');
const { read, write } = require('../utils/data');

module.exports = {
  name: 'yetkiliekle',
  desc: 'Sahip: kişiye bot-yetkili rolü verir (rol yoksa oluşturur)',
  async run(client, msg, args) {
    if (msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Sadece sunucu sahibi kullanabilir.' }] });
    }
    const member = msg.mentions.members.first();
    if (!member) return msg.reply({ embeds: [{ color: 0xffaa00, description: '❗ Kullanıcı etiketle: `+yetkiliekle @Üye`' }] });

    let rol = msg.guild.roles.cache.find(r => r.name === 'BotYetkili');
    if (!rol) {
      rol = await msg.guild.roles.create({
        name: 'BotYetkili',
        color: '#5865F2',
        reason: 'Bot yetkilisi rolü'
      });
    }
    await member.roles.add(rol);

    const db = read();
    if (!db[msg.guild.id]) db[msg.guild.id] = { yetkililer: [], otorol: null };
    if (!db[msg.guild.id].yetkililer.includes(member.id)) db[msg.guild.id].yetkililer.push(member.id);
    write(db);

    const embed = new EmbedBuilder()
      .setColor('#00ff00')
      .setDescription(`✅ ${member} artık bot yetkilisi.`);
    await msg.reply({ embeds: [embed] });
  }
};