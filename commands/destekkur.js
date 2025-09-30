const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
  name: 'destekkur',
  desc: 'Butonlu destek mesajı yollar',
  async run(client, msg) {
    if (msg.author.id !== msg.guild.ownerId && !msg.member.roles.cache.some(r => r.name === 'BotYetkili')) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Sadece sunucu sahibi ve bot yetkilileri kullanabilir.' }] });
    }
    const embed = new EmbedBuilder()
      .setColor('#5865F2')
      .setTitle('📩 Destek Talebi Oluştur')
      .setDescription('Bir sorununuz mu var? Aşağıdaki butona tıklayarak özel destek talebi oluşturabilirsiniz.');
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('destek_ac').setLabel('Destek Oluştur').setStyle(ButtonStyle.Success)
    );
    await msg.channel.send({ embeds: [embed], components: [row] });
  },
  async slash(client, i) {
    const isYtk = i.member.id === i.guild.ownerId || i.member.roles.cache.some(r => r.name === 'BotYetkili');
    if (!isYtk) return i.reply({ embeds: [{ color: 0xff0000, description: '❌ Yetkiniz yok.' }], ephemeral: true });
    const embed = new EmbedBuilder().setColor('#5865F2').setTitle('📩 Destek Talebi Oluştur')
      .setDescription('Bir sorununuz mu var? Aşağıdaki butona tıklayarak özel destek talebi oluşturabilirsiniz.');
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('destek_ac').setLabel('Destek Oluştur').setStyle(ButtonStyle.Success)
    );
    await i.reply({ embeds: [embed], components: [row] });
  }
};