import {execFileSync} from 'node:child_process'
import {snapshot} from './snapshot.mjs'

const url='https://api.github.com/repos/raptorzenith/Raptor-Status/contents/status.json'
async function publish(){
 const data=JSON.parse(snapshot())
 const credential=execFileSync('git',['credential','fill'],{
  input:'protocol=https\nhost=github.com\n\n',encoding:'utf8',
  env:{...process.env,GCM_INTERACTIVE:'never',GIT_TERMINAL_PROMPT:'0'}
 })
 const token=credential.match(/^password=(.+)$/m)?.[1]?.trim()
 if(!token)throw Error()
 const headers={Authorization:'Bearer '+token,'Content-Type':'application/json'}
 const options={headers,redirect:'error',signal:AbortSignal.timeout(30000)}
 const prev=await fetch(url+'?ref=live',options)
 if(!prev.ok&&prev.status!==404)throw Error()
 const sha=prev.ok?(await prev.json()).sha:undefined
 const content=Buffer.from(JSON.stringify({...data,published:Date.now()})).toString('base64')
 const response=await fetch(url,{...options,method:'PUT',body:JSON.stringify({
  branch:'live',message:'Actualiser les mesures publiques',content,sha
 })})
 if(!response.ok)throw Error()
 console.log('Mesures publiées',new Date().toISOString())
}
async function run(){
 try{await publish()}catch{
  console.error('Publication impossible. Vérifiez Monitor, Git et la branche live.')
  if(process.argv.includes('--once'))process.exitCode=1
 }
}
await run()
if(!process.argv.includes('--once'))setInterval(run,300000)
