// Lager itch/ med index.html og ikonet, klar til å zippes for itch.io. Kjør: node pakk-itch.js
const fs=require('fs'),path=require('path'),ut=path.join(__dirname,'..','04-Lansering','itch','pakke');
const t=fs.readFileSync(path.join(__dirname,'index.html'),'utf8'),n=t.replace(/<html\b/,'<html data-host="itch"').replace('<link rel="manifest" href="manifest.webmanifest">\n','');
if(n===t)throw Error('fant ikke <html');
fs.mkdirSync(ut,{recursive:true});fs.writeFileSync(path.join(ut,'index.html'),n);fs.copyFileSync(path.join(__dirname,'icon.png'),path.join(ut,'icon.png'));console.log(ut);
