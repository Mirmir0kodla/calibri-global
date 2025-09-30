const { EmbedBuilder } = require('discord.js');
const { isBotYetkili } = require('../utils/yetkili');

module.exports = {
  name: 'sayac',
  desc: '0 dan girilen sayıya kadar sayar',
  async run(client, msg, args) {
    if (!isBotYetkili(msg.author.id, msg.guild.id) && msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Bu komutu sadece sunucu sahibi ve bot yetkilileri kullanabilir.' }] });
    }
    const sayi = parseInt(args[0], 10);
    if (isNaN(sayi) || sayi < 1 || sayi > 100) {
      return msg.reply({ embeds: [{ color: 0xffaa00, description: '❗ 1-100 arası sayı gir: `+sayac 10`' }] });
    }
    const embed = new EmbedBuilder().setColor('#00aeef');
    for (let i = 0; i <= sayi; i++) {
      embed.setDescription(`🔢 **${i}**`);
      await msg.channel.send({ embeds: [embed] });
      await new Promise(r => setTimeout(r, 1000));
    }
    embed.setDescription('✅ Sayım tamamlandı!');
    await msg.channel.send({ embeds: [embed] });
  }
};