import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'status-test-'))
const app=path.join(dir,'Raptor-Status'), monitor=path.join(dir,'Raptor-Monitor')
fs.mkdirSync(app)
fs.mkdirSync(monitor)
for(const f of ['server.mjs','snapshot.mjs','index.html','config.json','raptor.json'])fs.copyFileSync(f,path.join(app,f))
const cfg=path.join(app,'config.json')
const original=fs.readFileSync(cfg)
const sql=new DatabaseSync(path.join(monitor,'metrics.sqlite'))
sql.exec('CREATE TABLE samples(id TEXT,stamp INTEGER,ok INTEGER)')
sql.close()
const child=spawn(process.execPath,['server.mjs'],{cwd:app,env:{...process.env,STATUS_TEST_PORT:'0'},stdio:['ignore','pipe','inherit']})
try{
 const [line]=await once(child.stdout,'data',{signal:AbortSignal.timeout(8000)})
 const origin=line.toString().trim().split(' ').at(-1)
 assert.match(origin,/^http:\/\/127\.0\.0\.1:\d+$/)
 const get=(p,method='GET')=>fetch(origin+p,{method,signal:AbortSignal.timeout(4000)})
 assert.equal((await get('/')).status,200)
 assert.equal((await get('/config.json')).status,404)
 assert.equal((await get('/','POST')).status,405)
 assert.equal((await get('/status.json')).status,503)
 fs.writeFileSync(path.join(monitor,'data.json'),JSON.stringify({hook:'PRIVATE',events:[],targets:[{name:'Raptor Dev',id:'1',time:Date.now(),history:[true],ok:true,address:'PRIVATE'}]}))
 const data=await (await get('/status.json')).json()
 assert.equal(data.services[0].ok,true)
 assert(!JSON.stringify(data).includes('PRIVATE'))
 assert.deepEqual(fs.readFileSync(cfg),original)
 console.log('OK HTTP local, erreurs, filtrage, configuration intacte')
}finally{
 if(child.exitCode===null){const done=once(child,'exit');child.kill();await done}
 fs.rmSync(dir,{recursive:true,force:true})
}
