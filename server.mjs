import http from 'node:http'
import fs from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {fileURLToPath} from 'node:url'
const local=name=>new URL(name,import.meta.url)
const json=name=>JSON.parse(fs.readFileSync(local(name),'utf8').replace(/^\uFEFF/,''))
const html=fs.readFileSync(local('index.html'))
let sql,cache,until=0
function snapshot(){
 const now=Date.now()
 if(now<until)return cache
 const config=json('config.json')
 const db=json('../Raptor-Monitor/data.json')
 sql??=new DatabaseSync(fileURLToPath(local('../Raptor-Monitor/metrics.sqlite')),{readOnly:true})
 const incidents=[]
 const services=Object.entries(config.services).map(([key,name])=>{
  const matches=db.targets.filter(t=>t.name===key)
  if(matches.length!==1)return {name,ok:null,bars:[]}
  const [t]=matches
  let open
  for(const e of [...db.events].reverse()){
   if(e.message.startsWith('🔴 Panne · '+key+' — ')){
    open={name,start:e.time,end:null}
    incidents.push(open)
   }else if(open&&e.message.startsWith('🟢 Rétabli · '+key+' — ')){
    open.end=e.time
    open=null
   }
  }
  if(t.downSince&&!open)incidents.push({name,start:t.downSince,end:null})
  const counts=sql.prepare('SELECT count(*) n,sum(ok) good FROM samples WHERE id=? AND stamp>?').get(t.id,now-86400000)
  return {name,ok:now-t.time<60000?t.ok??null:null,time:t.time, bars:t.history.slice(-60).map(Boolean),
   rate:counts.n?100*counts.good/counts.n:null}
 })
 const maintenances=config.maintenances.map(({title,start,end})=>({title,start:Date.parse(start),end:Date.parse(end)}))
 if(maintenances.some(m=>!(m.start<m.end)))throw Error('Dates invalides')
 cache=JSON.stringify({services,incidents:incidents.sort((a,b)=>b.start-a.start).slice(0,20),
  maintenances:maintenances.filter(m=>m.end>now).sort((a,b)=>a.start-b.start)})
 until=now+3000
 return cache
}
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
