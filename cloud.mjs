import fs from 'node:fs'
import assert from 'node:assert/strict'

const config=JSON.parse(fs.readFileSync('config.json','utf8').replace(/^\uFEFF/,''))
const name=config.services['Raptor Dev']
assert(name && Object.keys(config.services).length===1,'Configurer une sonde par service')
const maintenances=config.maintenances.map(({title,start,end})=>({title,start:Date.parse(start),end:Date.parse(end)}))
assert(maintenances.every(m=>m.start<m.end))

function next(previous,ok,now){
 const last=previous.services.find(s=>s.name===name)
 const samples=(last?.samples??[]).filter(([time])=>time>now-86400000)
 samples.push([now,ok])
 const rate=100*samples.filter(([,success])=>success).length/samples.length
 const incidents=previous.incidents.slice()
 const open=incidents.find(e=>e.name===name&&!e.end)
 if(open&&ok)open.end=now
 if(!open&&!ok)incidents.unshift({name,start:now,end:null})
 return {published:now,services:[{name,ok,time:now,rate,samples,bars:samples.slice(-60).map(s=>s[1])}],
  incidents:incidents.slice(0,20),maintenances:maintenances.filter(m=>m.end>now).sort((a,b)=>a.start-b.start)}
}

if(process.argv.includes('--test')){
 const first=next({services:[],incidents:[]},false,1)
 const second=next(first,false,2)
 const third=next(second,true,3)
 assert.equal(third.incidents.length,1)
 assert.equal(third.incidents[0].end,3)
 assert.equal(third.services[0].rate,100/3)
 assert.equal(next(third,true,86400004).services[0].rate,100)
 console.log('OK incidents, rétablissement et fenêtre 24 h')
}else{
 const {TARGET,GH_TOKEN,GITHUB_REPOSITORY}=process.env
 assert(GH_TOKEN&&TARGET&&new URL(TARGET).protocol==='https:')
 const api='https://api.github.com/repos/'+GITHUB_REPOSITORY+'/contents/status.json'
 const headers={Authorization:'Bearer '+GH_TOKEN,'Content-Type':'application/json'}
 const options={headers,redirect:'error',signal:AbortSignal.timeout(60000)}
 const read=await fetch(api+'?ref=live',options)
 assert(read.ok,'Lecture GitHub '+read.status)
 const {content,sha}=await read.json()
 const previous=JSON.parse(Buffer.from(content,'base64').toString())
 let ok=false
 try{
  const res=await fetch(TARGET,{redirect:'manual',signal:AbortSignal.timeout(8000)})
  ok=res.status>=200&&res.status<400
  await res.body?.cancel()
 }catch{}
 const data=next(previous,ok,Date.now())
 const write=await fetch(api,{...options,method:'PUT',body:JSON.stringify({
  branch:'live',sha,message:'Contrôle Raptor Status',content:Buffer.from(JSON.stringify(data)).toString('base64')
 })})
 assert(write.ok,'Publication GitHub '+write.status)
 console.log('Mesure publiée',ok?'opérationnel':'indisponible')
}
