const {r}=require('../utils/data');
module.exports={run:async(client,member)=>{
  const db=r(); const rid=db[member.guild.id]?.otorol; if(!rid)return;
  const role=member.guild.roles.cache.get(rid); if(role)await member.roles.add(role).catch(()=>{});
}};