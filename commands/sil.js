const { EmbedBuilder } = require('discord.js');
const { isBotYetkili } = require('../utils/yetkili');

module.exports = {
  name: 'sil',
  desc: 'Kanaldaki TÜM mesajları siler (kanalı klonlar)',
  async run(client, msg) {
    if (!isBotYetkili(msg.author.id, msg.guild.id) && msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Bu komutu sadece sunucu sahibi ve bot yetkilileri kullanabilir.' }] });
    }

    // 1) bildir
    await msg.channel.send({ embeds: [{ color: 0xffaa00, description: '♻️ Kanal temizleniyor...' }] });

    // 2) klonla + eskisini sil
    const pos   = msg.channel.position;
    const clone = await msg.channel.clone();
    await msg.channel.delete();
    await clone.setPosition(pos);

    // 3) sonuç
    clone.send({ embeds: [{ color: 0x00ff00, description: '✅ Kanal başarıyla temizlendi.' }] });
  }
};