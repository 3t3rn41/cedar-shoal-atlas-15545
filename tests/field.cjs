'use strict'
/* A single fresh, offline run. No game state is injected. All observable changes must be triggered by keyboard or pointer input. */
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict'),{pathToFileURL}=require('node:url')
const {base,out}=require('./report.cjs'),{chromium}=require('playwright-core')
const mobile=process.argv.includes('--touch'),mode=mobile?'touch':'desktop'
const trail=[],photos=[],phases=[],err=[]
let p,b,state
const read=()=>p.evaluate(()=>window.ChartReader.read()),wait=(fn,param)=>p.waitForFunction(fn,param,{timeout:29000})
const onStart=()=>wait(()=>window.ChartReader&&ChartReader.ready()&&ChartReader.read().ready)
async function press(k){trail.push(['key',k]);await p.keyboard.press(k)}
async function hit(x,y){
 let r=await p.locator('#bay').boundingBox()
 let u=r.x+x*r.width/1280,v=r.y+y*r.height/720
 trail.push([mobile?'tap':'click',x,y])
 if(mobile)await p.touchscreen.tap(u,v)
 else await p.mouse.click(u,v)
}
async function photo(name){
 await p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(1)))))
 let f='tour-'+mode+'-'+name+'.png'
 await p.screenshot({path:path.join(out,f)})
 photos.push(f);trail.push(['picture',f])
}
async function checkpoint(label){
 let v=await read()
 const row={label,x:v.x,y:v.y,steps:v.steps,notes:v.notes,layer:v.screen,panel:v.modal,...v.extra}
 phases.push(row);console.log('AT',JSON.stringify(row));a.deepEqual(err,[])
}
async function reload(){
 const before=await p.evaluate(()=>ChartReader.voyage())
 trail.push(['reload']);await p.reload();await onStart()
 a.equal((await read()).loaded,'restored')
 a.deepEqual(await p.evaluate(()=>ChartReader.voyage()),before)
}
async function land(){await hit(1022,656);let s=await read();a.equal(s.screen,'land');a.equal(s.modal,'')}
async function visit(j,panel){
 await hit(470+j*88,64)
 await wait(k=>ChartReader.read().modal===k,panel)
 let s=await read();a.equal(s.screen,'land');a.ok(Math.abs(s.land.x-[162,509,846,1250,1705,2165][j])<2)
}
async function accept(){await visit(1,'talk');await hit(710,522);a.equal((await read()).modal,'')}
async function claim(){await visit(1,'talk');await hit(721,522);a.equal((await read()).modal,'reward');await hit(641,508)}
async function find(j){await visit(j,'reward');await hit(637,506)}
async function voyage(i){
 if((await read()).screen==='land')await hit(1171,63)
 await hit(1190,205);a.equal((await read()).modal,'map')
 if(i<6)await hit(910,182+i*58)
 else if(i<9)await hit(873+132*(i-6),629)
 else await hit(183,357)
 let st=await read()
 a.equal(st.modal,'');a.ok(st.moves>0)
 if(!st.boost)await hit(1151,578)
 await wait(()=>{let v=ChartReader.read();return !v.moves&&v.anim===1})
 let v=await read()
 const coords=[[11,7],[12,26],[25,4],[39,9],[40,25],[23,16],[17,10],[20,22],[38,18],[7,15]]
 a.deepEqual([v.x,v.y],coords[i])
}
const inputs=[[1,3,0,2,0,3,1,2],[0,1,5,5,5,6,6,10,9,9,9,13,13,14,15],[0,1,1,2,2,0,1,2,0,1,1,2,2,0],[0,1,2,3],[0,1,5,6,8]]
async function solve(i){
 await visit(3,'device')
 let s=await read()
 a.equal(s.mechanism.i,i)
 await hit(977,415);a.ok((await read()).mechanism.advice)
 await hit(988,491);a.equal((await read()).mechanism.tries,0)
 if(i===0){
  await wait(()=>ChartReader.read().mechanism.tick===0);await hit(262,439)
  a.equal((await read()).mechanism.bad,1)
 }
 await photo('device-'+i)
 for(let j of inputs[i]){
   if(i===0)await wait(()=>ChartReader.read().mechanism.tick===0)
   let point=i===0?[262+j*138,430]:i===1?[323+94*(j%4),235+94*Math.floor(j/4)]:i===2?[277+j*185,420]:i===3?[[374,431],[374,267],[558,267],[558,513]][j]:[464+(j%3-1)*120,286+109*Math.floor(j/3)]
   await hit(...point)
 }
 let o=await read();a.equal(o.modal,'reward');a.ok(o.extra.seals&1<<i)
 if(i===3)await photo('seal')
 await hit(645,512);a.equal((await read()).modal,'')
 await photo('isle-'+i)
}
async function dive(i){
 const points=[
  [[263,449],[639,211],[1071,418],[758,552],[166,170]],
  [[363,239],[1090,263],[528,506],[277,547],[1090,164]],
  [[1026,221],[847,542],[232,352],[586,406],[638,157]]
 ]
 await voyage(i+6);await hit(1013,661)
 let v=await read();a.equal(v.dive.full,51-i*4);a.equal(v.dive.i,i)
 if(i===0){await photo('diver');await hit(1003,58);a.equal((await read()).dive.start,false)}
 for(let [j,pt]of points[i].entries()){
  await hit(...pt)
  await wait(n=>{const v=ChartReader.read();return n===4?v.modal==='reward':!!v.dive&&!v.dive.target&&!v.dive.over},j)
  let r=await read()
  if(j<3)a.ok(r.dive.clamps&1<<j)
  if(j===3){a.ok(r.dive.scroll);if(i===2)await photo('salvage')}
  if(j===4){a.ok(r.extra.relics&1<<i);await hit(650,508)}
 }
 await checkpoint('relic'+(i+1))
}
;(async()=>{
 try{
  b=await chromium.launch({headless:true,executablePath:process.env.PW_BROWSER||undefined,args:['--disable-gpu','--disable-webgl','--disable-dev-shm-usage'],timeout:110000})
  p=await b.newPage({offline:true,viewport:mobile?{width:844,height:390}:{width:1280,height:720},hasTouch:mobile,deviceScaleFactor:1})
  p.on('pageerror',e=>err.push(e.message.slice(0,180)))
  p.on('request',r=>{if(/^https?:/.test(r.url()))err.push('network')})
  p.on('requestfailed',()=>err.push('missing'))
  p.on('console',msg=>{if(msg.type()==='error')err.push(msg.text().slice(0,140))})
  await p.goto(pathToFileURL(path.join(base,'game','index.html')).href)
  await onStart();await hit(184,539);await hit(617,52)
  a.equal((await read()).tide,1)
  await hit(1178,587);a.equal((await read()).modal,'garage')
  await hit(791,210);a.equal((await read()).extra.kit,0)
  await hit(1174,105)
  await land();await photo('pier')
  await visit(1,'talk');await photo('resident');await hit(733,523)
  await find(2);await find(4);await visit(5,'vista');await hit(1096,650)
  await checkpoint('accepted')
  for(let i of [0,2,3,4,1]){
    await voyage(i);await hit(1185,646);a.ok((await read()).notes&1<<i)
    await land();await claim();await accept();await find(2)
    await solve(i);await find(4);await checkpoint('island-'+i)
    if(i===2)await reload()
  }
  await voyage(5);await land();await claim()
  await hit(1032,58);a.equal((await read()).modal,'jobs');await photo('jobs');await hit(1161,85)
  await visit(3,'garage')
  for(let i=0;i<5;i++)await hit(812,203+79*i)
  let o=await read()
  a.equal(o.extra.done,63);a.equal(o.extra.kit,31);a.equal(o.extra.finds,4095);a.equal(o.extra.seals,31)
  await photo('upgraded');await reload();await checkpoint('equipped')
  for(let i=0;i<3;i++)await dive(i)
  await hit(1190,205);await photo('whale-route');await hit(1195,76)
  await voyage(9);await hit(1022,652);a.equal((await read()).screen,'echo')
  await hit(1020,598);await p.waitForTimeout(2690);await photo('deep-whales');await hit(1020,598);await p.waitForTimeout(2770);await photo('whale')
  await hit(1019,604);a.equal((await read()).modal,'reward');await hit(603,504)
  await voyage(5);await hit(1179,658)
  let v=await read()
  a.ok(v.booked&&v.extra.whale&&v.extra.relics===7&&v.notes===31)
  a.equal(v.extra.coins,6+12*4+8*5+18*5+89+22*3+36-104)
  await reload();await photo('true-end');await checkpoint('sealed')
  await hit(616,613);await hit(765,448);await reload()
  let n=await read()
  a.deepEqual(n.extra,{coins:6,seals:0,finds:0,relics:0,kit:0,offered:0,done:0,whale:false});a.equal(n.steps,0)
  await checkpoint('reset')
  a.deepEqual(err,[])
  fs.writeFileSync(path.join(out,'field-'+mode+'.json'),JSON.stringify({pass:true,exit:0,mode,version:b.version(),phases,trail,photos,errors:err},null,2)+'\n')
  console.log('PASS field '+mode,photos.length,trail.length)
 }catch(e){
  if(p){try{console.error('STATE',JSON.stringify(await read()).slice(0,1064),err.slice(0,4),trail.slice(-5));await photo('failed')}catch{}}
  throw e
 }finally{if(b)await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})