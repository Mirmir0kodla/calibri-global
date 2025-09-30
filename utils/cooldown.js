const cooldowns = new Map();
module.exports = function cooldown(msg, cmdName, sec = 3) {
  const key = `${msg.author.id}-${cmdName}`;
  const cd  = cooldowns.get(key);
  if (cd && Date.now() < cd) {
    const kalan = Math.ceil((cd - Date.now()) / 1000);
    msg.reply({ embeds: [{ color: 0xff0000, description: `⏱️ Bu komutu **${kalan} saniye** sonra kullanabilirsin.` }] });
    return true;   // hâlâ cooldown'da
  }
  cooldowns.set(key, Date.now() + sec * 1000);
  setTimeout(() => cooldowns.delete(key), sec * 1000);
  return false;    // devam et
};