const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

const emojis = ['🇦', '🇧', '🇨', '🇩', '🇪'];
const ids    = ['a', 'b', 'c', 'd', 'e'];

module.exports = {
  name: 'oylama',
  desc: 'Sunucu sahibi: 5 seçenekli oylama başlatır',
  async run(client, msg, args) {
    if (msg.author.id !== msg.guild.ownerId) {
      return msg.reply({ embeds: [{ color: 0xff0000, description: '❌ Bu komutu sadece sunucu sahibi kullanabilir.' }] });
    }

    const konu = args.join(' ') || 'Oylama';
    const embed = new EmbedBuilder()
      .setColor('#5865F2')
      .setTitle('📊 Oylama')
      .setDescription(konu)
      .setFooter({ text: 'Oylamak için aşağıdaki butonlara basın.' })
      .setTimestamp();

    const butonlar = emojis.map((em, i) =>
      new ButtonBuilder()
        .setCustomId(ids[i])
        .setLabel(em)
        .setStyle(ButtonStyle.Primary)
    );

    // 5 butonu 1 satıra sığdıramazsak 2 satır yap
    const rows = [];
    for (let i = 0; i < butonlar.length; i += 5) {
      rows.push(new ActionRowBuilder().addComponents(butonlar.slice(i, i + 5)));
    }

    const mesaj = await msg.reply({ embeds: [embed], components: rows });

    // basit sonuç toplayıcı
    const filter = i => ids.includes(i.customId);
    const collector = mesaj.createMessageComponentCollector({ filter, time: 60_000 });
    const oylar = { a: 0, b: 0, c: 0, d: 0, e: 0 };

    collector.on('collect', async i => {
      oylar[i.customId]++;
      await i.deferUpdate();
    });

    collector.on('end', async () => {
      const toplam = Object.values(oylar).reduce((a, b) => a + b, 0);
      const sonuc = ids.map((id, idx) => `${emojis[idx]} ${oylar[id]} oy`).join('\n');
      embed.addFields(
        { name: 'Sonuç (60 sn)', value: `${sonuc}\n**Toplam:** ${toplam} oy`, inline: false }
      );
      await mesaj.edit({ embeds: [embed], components: [] });
    });
  }
};