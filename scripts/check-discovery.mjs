import fs from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
const m=JSON.parse(read('raptor.json'))
const url='https://raptorzenith.github.io/Raptor-Status/'
for(const [k,v] of Object.entries({id:'raptor-status',schemaVersion:'1.0',name:'Raptor Status',type:'web',category:'network',repository:'raptorzenith/Raptor-Status',launchUrl:url,channel:'stable',status:'stable',sourceEntry:'docs/index.html',author:'RaptorZenith',publisher:'RAPTOR',license:'LicenseRef-All-Rights-Reserved'}))assert.equal(m[k],v,k)
assert.match(m.version,/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/)
if(process.env.GITHUB_REF_TYPE==='tag')assert.equal(process.env.GITHUB_REF_NAME,'v'+m.version)
assert.equal(read('CHANGELOG.md').match(/^## (\d[^\r\n]*)/m)[1],m.version)
assert.deepEqual(m.platforms,['web'])
assert.deepEqual(m.languages,['fr'])
assert.deepEqual(m.distribution,{provider:'github-pages',url,packages:[]})
for(const lang of ['fr','en'])assert(m.description[lang].trim())
assert.deepEqual(m.capabilities,{portable:false,installable:false,launchable:true,updatable:false,uninstallable:false,repairable:false,requiresAdmin:false,offline:false})
for(const f of [m.sourceEntry,m.links.documentation,m.links.changelog,'LICENSE'])assert(fs.statSync(f).isFile())
for(const [file,w,h] of [[m.assets.icon,512,512],[m.assets.banner,1920,600],[m.assets.cover,600,800],[m.assets.screenshots[0],1920,1080]]){
 assert.match(file,/^assets\/raptor\/(screenshots\/)?[a-z]+\.png$/)
 const b=fs.readFileSync(file)
 assert.equal(b.toString('hex',0,8),'89504e470d0a1a0a')
 assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[w,h])
}
assert.match(read(m.assets.vector),/<svg /)
const c=JSON.parse(read('config.json'))
assert.deepEqual(Object.keys(c.services),['Raptor Dev'])
assert(c.services['Raptor Dev'].trim())
for(const e of c.maintenances)assert(e.title.trim()&&Date.parse(e.start)<Date.parse(e.end))
const cli=arg=>execFileSync(process.execPath,['server.mjs',arg],{encoding:'utf8'}).trim()
assert.equal(cli('--version'),m.version)
assert.deepEqual(JSON.parse(cli('--raptor-info')),m)
for(const page of ['index.html',m.sourceEntry])new Function(read(page).split('<script>')[1].split('</script>')[0])
if(process.argv.includes('--release')){
 const files=['raptor.json','CHANGELOG.md','LICENSE',m.assets.icon,m.assets.vector,m.assets.banner,m.assets.cover,...m.assets.screenshots]
 fs.writeFileSync('SHA256SUMS.txt',files.map(f=>createHash('sha256').update(fs.readFileSync(f)).digest('hex')+'  '+f.split('/').pop()).join('\n')+'\n')
}
console.log(m.id,m.version,'OK')
