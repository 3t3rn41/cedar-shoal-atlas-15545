'use strict'
/** Every case reports the same schema on stdout and to the results folder. */
const path=require('node:path'),fs=require('node:fs')
const base=path.resolve(__dirname,'..')
const out=path.join(base,'results')
fs.mkdirSync(out,{recursive:true})
function reporter(kind,first=1,total=8){
 const cases=[]
 function emit(info,got,why){
  const [id,title,initial,input,expected]=info
  const row={id,requirement:id.replace(/^C/,'R'),title,initial,input,expected,observed:got,pass:!why}
  if(why)row.reason=String(why).slice(0,920)
  cases.push(row)
  console.log(id,row.requirement,title,row.pass?'PASS':'FAIL',JSON.stringify(row))
 }
 async function test(info,fn){
  try{emit(info,await fn(),null)}
  catch(e){emit(info,{error:e.name},e.message);console.error(info[0],String(e.stack).split('\n').slice(0,4).join('\n'))}
 }
 function finish(extra={}){
  const ids=cases.map(c=>c.id)
  const ok=cases.length===total&&cases.every((c,i)=>c.pass&&c.id==='C'+String(i+first).padStart(2,'0'))&&(extra.clean??true)
  const result={suite:kind,pass:ok,exit:ok?0:1,cases,...extra}
  fs.writeFileSync(path.join(out,kind+'.json'),JSON.stringify(result,null,2)+'\n')
  process.exitCode=result.exit
  console.log(ok?'PASS':'FAIL',kind,ids.join(','),'exit='+result.exit)
 }
 return {test,finish}
}
module.exports={base,out,reporter}
