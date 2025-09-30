const { EmbedBuilder } = require('discord.js');
const { r } = require('./data');

const colors = {
  add: 0x00ff00,     // yeşil  (ekleme)
  edit: 0xffaa00,    // turuncu (düzenleme)
  remove: 0xff0000,  // kırmızı (silme)
  info: 0x5865F2     // mavi   (bilgi)
};

module.exports = {
  async sendLog(client, guild, type, title, fields = [], description = null) {
    const db = r();
    const chanId = db[guild.id]?.logKanal;
    if (!chanId) return;
    const ch = guild.channels.cache.get(chanId);
    if (!ch) return;

    const embed = new EmbedBuilder()
      .setColor(colors[type] || colors.info)
      .setTitle(title)
      .setFields(...fields)
      .setTimestamp();
    if (description) embed.setDescription(description);

    ch.send({ embeds: [embed] }).catch(() => { });
  }
};