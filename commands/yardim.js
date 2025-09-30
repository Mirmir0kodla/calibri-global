const { isBotYetkili } = require('../utils/yetkili');

module.exports = {
  name: 'yardim',
  desc: 'Yardım menüsü',
  async run(client, msg) {
    const isYtk = isBotYetkili(msg.author.id, msg.guild.id);
    const embed = {
      color: 0x00ff00,
      title: '📜 Yardım Menüsü',
      fields: [
        { name: 'Genel', value: '`+8ball`  `+avatar`  `+sunucu-bilgi`  `+yardim`  `+öneri`  `+update`', inline: false }
      ],
      footer: { text: 'Gelişmeler için +update' },
      timestamp: new Date()
    };
    if (isYtk || msg.author.id === msg.guild.ownerId) {
      embed.fields.push({
        name: '😎 Yetkili & Sahip',
        value: '`+silmesaj <sayı>`  `+sil`  `+sayac <sayı>`  `+otorol <rol>`  `+yetkiliekle @üye`  `+yetkilikaldir @üye` `+önerikur <emoji1> <emoji2>` `+logkur` `+destekkur` `+dmgönder <kullanici> <mesaj>` `+dmgönderherkes <mesaj>` ',
        inline: false
      });
    }
    await msg.reply({ embeds: [embed] });
  }
};