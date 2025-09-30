const fs=require('fs');const p='./data.json';
function r(){if(!fs.existsSync(p))return{};return JSON.parse(fs.readFileSync(p,'utf8'))}
function w(d){fs.writeFileSync(p,JSON.stringify(d,null,2))}
module.exports={r,w};