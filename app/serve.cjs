// Only serve files inside the flat plugin bundle, over loopback.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'plugin');
const seen=new Set();
const mime = {'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.css':'text/css','.txt':'text/plain'};
const server = http.createServer((req,res)=>{
 const file = req.url.split('?')[0].slice(1)||'index.html';
 const type = mime[path.extname(file)];
 res.setHeader('Access-Control-Allow-Origin','*');
 res.setHeader('Access-Control-Allow-Methods','GET, HEAD, OPTIONS');
 res.setHeader('Access-Control-Allow-Headers','content-type, sentry-trace, baggage');
 res.setHeader('Access-Control-Allow-Private-Network','true');
 res.setHeader('Cache-Control','no-store');
 if(req.method==='OPTIONS'){res.writeHead(204);res.end();return}
 if(!['HEAD','GET'].includes(req.method)||!type||!/^[a-zA-Z0-9_-]+[.][a-z]+$/.test(file)){
  res.writeHead(404);res.end();return
 }
 fs.readFile(path.join(root,file),(err,bytes)=>{
  if(err){res.writeHead(404);res.end();return}
  const unit=file.replace(/(-sandbox)?[.]js$/,'');
  if(req.method==='GET'&&['index','hideout','progress'].includes(unit)&&!seen.has(unit)){
   seen.add(unit);
   console.log(({index:'RemNote requested the game.',hideout:'Sidebar requested.',progress:'Flashcard display requested.'})[unit]);
  }
  res.writeHead(200,{'Content-Type':type,'Content-Length':bytes.length});
  res.end(req.method==='GET'?bytes:undefined);
 })
});
server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port 8091 is busy. Close the previous launcher and try again.':e.message);process.exitCode=1});
server.listen(8091,'127.0.0.1',()=>{
 console.log('REM HEIST is running at http://localhost:8091. Keep this window open while using RemNote. Press Ctrl+C to stop.');
 if(process.platform==='win32'&&process.argv.includes('--setup')){
  const child=require('node:child_process').spawn('explorer.exe',['http://localhost:8091/setup.html'],{stdio:'ignore',detached:true});
  child.on('error',()=>console.log('Setup instructions: http://localhost:8091/setup.html'));
  child.unref()
 }
});
module.exports=server;
