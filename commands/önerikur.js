const {EmbedBuilder}=require('discord.js');const {r,w}=require('../utils/data');
module.exports={
  name:'önerikur',
  desc:'Otomatik emoji ekleme',
  async run(client,msg,args){
    if(msg.author.id!==msg.guild.ownerId&&!msg.member.roles.cache.some(r=>r.name==='BotYetkili'))return msg.reply({embeds:[{color:0xff0000,description:'❌ Yetkiniz yok.'}]});
    const e1=args[0],e2=args[1]; if(!e1||!e2)return msg.reply({embeds:[{color:0xffaa00,description:'❗ `+önerikur 😊 👍` şeklinde kullan.'}]});
    const db=r(); if(!db[msg.guild.id])db[msg.guild.id]={}; db[msg.guild.id].emojiAuto={channel:msg.channel.id,e1,e2}; w(db);
    msg.reply({embeds:[{color:0x00ff00,description:`✅ Bu kanala her mesaja **${e1} ${e2}** eklenecek.`}]});
  },
  async slash(client,i,args){
    const isYtk=i.member.id===i.guild.ownerId||i.member.roles.cache.some(r=>r.name==='BotYetkili'); if(!isYtk)return i.reply({embeds:[{color:0xff0000,description:'❌ Yetkiniz yok.'}],ephemeral:true});
    const e1=args.emoji1,e2=args.emoji2; const db=r(); if(!db[i.guild.id])db[i.guild.id]={}; db[i.guild.id].emojiAuto={channel:i.channel.id,e1,e2}; w(db);
    i.reply({embeds:[{color:0x00ff00,description:`✅ Bu kanala her mesaja **${e1} ${e2}** eklenecek.`}]});
  }
};