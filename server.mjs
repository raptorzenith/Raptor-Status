import http from 'node:http'
import fs from 'node:fs'
import {snapshot} from './snapshot.mjs'
const html=fs.readFileSync(new URL('index.html',import.meta.url))
http.createServer((req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('X-Frame-Options','DENY')
 if(req.method!=='GET')return res.writeHead(405).end()
 if(req.url==='/')return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
 if(req.url!=='/status.json')return res.writeHead(404).end()
 try{
  const result=snapshot()
  res.writeHead(200,{'Content-Type':'application/json'}).end(result)
 }catch{res.writeHead(503).end()}
}).listen(8788,'127.0.0.1',()=>console.log('Raptor Status  http://127.0.0.1:8788'))
