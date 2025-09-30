const { r } = require('./data');
function isBotYetkili(memberId, guildId) {
  const db = r();
  return (db[guildId]?.yetkililer || []).includes(memberId);
}
module.exports = { isBotYetkili };