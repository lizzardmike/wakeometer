// Liten testserver. Deler bare index.html og ikonet, slik at mobilen på samme Wi-Fi kan åpne spillet.
const fs=require('fs'),path=require('path');
require('http').createServer((q,r)=>{
  if(q.url==='/icon.png'){r.writeHead(200,{'Content-Type':'image/png'});return r.end(fs.readFileSync(path.join(__dirname,'icon.png')))}
  if(q.url.split('?')[0]!=='/'){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
  r.end(fs.readFileSync(path.join(__dirname,'index.html')));
}).listen(8090,'0.0.0.0',()=>console.log('http://localhost:8090'));
