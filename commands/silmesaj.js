const { EmbedBuilder } = require('discord.js');
const { isBotYetkili } = require('../utils/yetkili');

module.exports = {
  name: 'silmesaj',
  desc: 'Son X mesajı siler',
  async run(client, msg, args) {
    if (!isBotYetkili(msg.author.id, msg.guild.id) && msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Bu komutu sadece sunucu sahibi ve bot yetkilileri kullanabilir.' }] });
    }
    const sayi = parseInt(args[0], 10);
    if (isNaN(sayi) || sayi < 1 || sayi > 100) {
      return msg.reply({ embeds: [{ color: 0xffaa00, description: '❗ 1-100 arası sayı gir: `+silmesaj 50`' }] });
    }

    // 1) önce bilgi mesajı
    const info = await msg.channel.send({ embeds: [{ color: 0xffaa00, description: `♻️ **${sayi}** mesaj siliniyor...` }] });

    // 2) sil (komut mesajı + istenen miktar)
    const silinen = await msg.channel.bulkDelete(sayi + 1, true).catch(() => null);

    // 3) sonuç (reply değil, kanala yeni mesaj)
    const embed = new EmbedBuilder()
      .setColor('#00ff00')
      .setDescription(`✅ **${silinen.size - 1}** mesaj silindi.`);
    await msg.channel.send({ embeds: [embed] });
  }
};