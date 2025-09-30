const { EmbedBuilder } = require('discord.js');

const replies = [
  'Bilmiyorum galiba evet','Yok hayır','Evet','Olduğunu ikimiz de biliyoz',
  'Anladın sen','Cevap: hayır','Kesinlikle evet','Kesinlikle hayır','Şu soruda mı?'
];

module.exports = {
  name: '8ball',
  desc: 'Sihirli 8ball',
  // PREFIX
  async run(client, msg) {
    const args = msg.content.split(' ').slice(1);
    const question = args.join(' ');
    if (!question) return msg.reply({ embeds: [{ color: 0xff0000, description: '❗ Soru yaz: `+8ball <soru>`' }] });
    const ans = replies[Math.floor(Math.random() * replies.length)];
    const embed = new EmbedBuilder().setColor(0x00ff00).setTitle('🎱 8ball').addFields({ name: 'Soru', value: question }, { name: 'Cevap', value: ans }).setTimestamp();
    await msg.reply({ embeds: [embed] });
  },
  // SLASH
  async slash(client, i) {
    const question = i.options.getString('soru');
    const ans = replies[Math.floor(Math.random() * replies.length)];
    const embed = new EmbedBuilder().setColor(0x00ff00).setTitle('🎱 8ball').addFields({ name: 'Soru', value: question }, { name: 'Cevap', value: ans }).setTimestamp();
    await i.reply({ embeds: [embed] });
  }
};