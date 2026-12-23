import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const types={html:"text/html",js:"text/javascript",css:"text/css",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",pdf:"application/pdf",woff2:"font/woff2",svg:"image/svg+xml"};
const port=Number(process.env.PORT)||4173;
http.createServer((req,res)=>{
  const p=new URL(req.url,'http://localhost').pathname;
  const file=path.resolve('.'+(p==='/'?'/index.html':/^\/teleprompter\/?$/.test(p)?'/teleprompter.html':p));
  if(!file.startsWith(process.cwd()+'/')||!fs.existsSync(file)||!fs.statSync(file).isFile()){
    res.writeHead(404);res.end('Berkas tidak ditemukan');return;
  }
  res.setHeader('Content-Type',types[file.split('.').pop()]||'application/octet-stream');
  fs.createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('http://localhost:'+port));

