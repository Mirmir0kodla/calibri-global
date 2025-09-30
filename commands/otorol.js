const { EmbedBuilder } = require('discord.js');
const { isBotYetkili } = require('../utils/yetkili');
const { read, write } = require('../utils/data');

module.exports = {
  name: 'otorol',
  desc: 'Sahip & yetkili: sunucuya girenlere otomatik rol',
  async run(client, msg, args) {
    if (!isBotYetkili(msg.author.id, msg.guild.id) && msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Bu komutu sadece sunucu sahibi ve bot yetkilileri kullanabilir.' }] });
    }
    const rol = msg.mentions.roles.first() || msg.guild.roles.cache.get(args[0]);
    if (!rol) return msg.reply({ embeds: [{ color: 0xffaa00, description: '❗ Rol etiketle veya ID yaz: `+otorol @Rol`' }] });

    const db = read();
    if (!db[msg.guild.id]) db[msg.guild.id] = { yetkililer: [], otorol: null };
    db[msg.guild.id].otorol = rol.id;
    write(db);

    const embed = new EmbedBuilder()
      .setColor('#00ff00')
      .setDescription(`✅ Artık sunucuya gelen herkese **${rol.name}** rolü verilecek.`);
    await msg.reply({ embeds: [embed] });
  }
};