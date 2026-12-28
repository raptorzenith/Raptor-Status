import http from 'node:http'
import fs from 'node:fs'
if(process.argv.length>2){
 const m=JSON.parse(fs.readFileSync(new URL('raptor.json',import.meta.url)))
 const options={'--version':m.version,'--raptor-info':JSON.stringify(m),'--help':'node server.mjs [--version | --raptor-info | --help]'}
 const valid=process.argv.length===3&&Object.hasOwn(options,process.argv[2])
 console.log(valid?options[process.argv[2]]:options['--help'])
 process.exit(valid?0:2)
}
const {snapshot}=await import('./snapshot.mjs')
const html=fs.readFileSync(new URL('index.html',import.meta.url))
const server=http.createServer((req,res)=>{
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
}).listen(process.env.STATUS_TEST_PORT==='0'?0:8788,'127.0.0.1',()=>console.log('Raptor Status  http://127.0.0.1:'+server.address().port))
