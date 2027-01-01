'use strict'
// 在当前包的临时副本验证规则检测能力，原件只读。
const fs=require('node:fs'),os=require('node:os'),path=require('node:path')
const assert=require('node:assert/strict'),{spawnSync}=require('node:child_process')
const {base,out}=require('./report.cjs')
const cases=[
 ['early','game/soundings.js','count(st.notes)<3','count(st.notes)<2','C05'],
 ['sand','game/soundings.js','st.tide&&cell(st.x,st.y)===2','false','C03'],
 ['repeat','game/soundings.js',"'known'","'record'",'C04'],
 ['lost','game/logbook.js','for(let c of data.course)','for(let c of data.course.slice(1))','C07']
]
const results=[]
for(let [key,source,from,to,expected]of cases){
 const dest=fs.mkdtempSync(path.join(os.tmpdir(),'shoal-case-'))
 try{
    for(const name of ['game','starter','tests','vendor']){
      fs.cpSync(path.join(base,name),path.join(dest,name),{recursive:true})
    }
    const file=path.join(dest,source),text=fs.readFileSync(file,'utf8')
    assert.equal(text.split(from).length,2)
    fs.writeFileSync(file,text.replace(from,to))
    const proc=spawnSync(process.execPath,['tests/check.cjs'],{cwd:dest,timeout:60000,encoding:'utf8'})
    const report=JSON.parse(fs.readFileSync(path.join(dest,'results','rules.json'),'utf8'))
    const rejected=report.cases.filter(r=>!r.pass).map(r=>r.id)
    assert.equal(proc.status,1);assert.equal(report.exit,1);assert.ok(rejected.includes(expected))
    results.push({example:key,detected:rejected,expected,exit_code:proc.status})
    console.log('PASS',key,'expected',expected,'detected',rejected.join(','),'child exit',proc.status)
 }finally{
    const root=fs.realpathSync(os.tmpdir()),real=fs.realpathSync(dest)
    assert.ok(path.dirname(real)===root&&path.basename(real).startsWith('shoal-case-')&&!fs.lstatSync(dest).isSymbolicLink())
    fs.rmSync(real,{recursive:true,force:false})
 }
}
fs.writeFileSync(path.join(out,'control-checks.json'),JSON.stringify(results,null,2)+'\n')
console.log('PASS',results.length,'exit=0')
