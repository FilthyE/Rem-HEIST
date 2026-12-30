const assert=require('assert').strict,http=require('http')
const fns=['manifest.json','index.js','index.html','progress-sandbox.js','hideout-sandbox.js','index-sandbox.js','logo.svg','serve.cjs','../public/logo.svg']
const server=require('../serve.cjs')
server.on('listening',()=>{
 let n=0
 for(let f of fns){
 http.get({host:'127.0.0.1',port:8091,path:'/'+f},res=>{
  assert.equal(res.headers['access-control-allow-origin'],'*')
  assert.equal(res.statusCode,f==='serve.cjs'||f[0]==='.'?404:200)
  console.log(f,res.statusCode,res.headers['content-type'])
  res.resume()
  if(++n===fns.length) server.close()
 })
 }
})
