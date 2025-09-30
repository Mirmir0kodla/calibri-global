const { REST, Routes } = require('discord.js');
const { token, clientId } = require('./config.json');

const commands = [
  // ... önceki komutlar ...
  { name: 'linkengel', description: 'Link engelleme aç/kapat', options: [{ name: 'durum', type: 3, description: 'aç veya kapat', required: true, choices: [{ name: 'aç', value: 'aç' }, { name: 'kapat', value: 'kapat' }] }] },
  { name: 'level', description: 'Mevcut levelini ve ilerlemeni gösterir' }
];

const rest = new REST({ version: '10' }).setToken(token);
(async () => {
  try {
    console.log('Global slash yükleniyor...');
    await rest.put(Routes.applicationCommands(clientId), { body: commands });
    console.log('✅ Global slash yüklendi!');
  } catch (e) {
    console.error(e);
  }
})();