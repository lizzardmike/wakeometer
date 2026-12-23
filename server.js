// Liten testserver. Deler bare filene nettsiden trenger, slik at mobilen på samme Wi-Fi kan åpne spillet.
const fs=require('fs'),path=require('path');
const FILER={'/':['index.html','text/html; charset=utf-8'],'/sw.js':['sw.js','text/javascript; charset=utf-8'],'/manifest.webmanifest':['manifest.webmanifest','application/manifest+json'],'/icon.png':['icon.png','image/png'],'/icon-192.png':['icon-192.png','image/png'],'/icon-maskable.png':['icon-maskable.png','image/png']};
require('http').createServer((q,r)=>{
  const f=FILER[q.url.split('?')[0]];
  if(!f){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':f[1],'Cache-Control':'no-store'});
  r.end(fs.readFileSync(path.join(__dirname,f[0])));
}).listen(+process.env.PORT||8090,'0.0.0.0',function(){console.log('http://localhost:'+this.address().port)});
