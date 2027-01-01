'use strict'
// Real device events only. Touch a point in the small chart, change course, then walk ashore by holding a key.
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict'),{pathToFileURL}=require('node:url')
const {base,out}=require('./report.cjs'),{chromium}=require('playwright-core')
const cases=[],errors=[],shots=[],inputs=[]
let b,p
const read=()=>p.evaluate(()=>ChartReader.read())
const wait=fn=>p.waitForFunction(fn,null,{timeout:30000})
const idle=()=>wait(()=>{let m=ChartReader.read();return !m.moves&&m.anim===1})
const press=async k=>{inputs.push(k);await p.keyboard.press(k)}
const snap=async n=>{
 const f='helm-'+n+'.png'
 await p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(1)))))
 await p.screenshot({path:path.join(out,f)});shots.push(f)
}
const check=(id,name,observed,expected)=>{
 a.deepEqual(observed,expected,id+' '+name)
 cases.push({id,name,expected,observed,pass:true})
 console.log('PASS',id,name)
}
;(async()=>{
 try{
  b=await chromium.launch({headless:true,executablePath:process.env.PW_BROWSER||undefined,args:['--disable-gpu','--disable-webgl','--disable-dev-shm-usage'],timeout:110000})
  p=await b.newPage({offline:true,viewport:{width:1280,height:720},hasTouch:true,deviceScaleFactor:1})
  p.on('pageerror',e=>errors.push(e.message.slice(0,155)))
  p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('network')})
  p.on('requestfailed',()=>errors.push('missing'))
  p.on('console',m=>{if(m.type()==='error')errors.push('console-error')})
  await p.goto(pathToFileURL(path.join(base,'game','index.html')).href)
  await wait(()=>window.ChartReader&&ChartReader.ready()&&ChartReader.read().ready)
  await press('Enter');await press('KeyV');a.ok((await read()).muted);await press('KeyV')
  const tap=async(x,y)=>{inputs.push(['tap',x,y]);await p.touchscreen.tap(x,y)}
  await tap(1152,112);await idle()
  let v=await read()
  check('H01','小图直达深水',[v.x,v.y,v.steps,v.modal,v.muted],[29,16,6,'',false])
  await press('ArrowRight');await press('KeyT');await press('KeyD');await idle()
  await press('KeyM');await press('KeyT')
  v=await read();check('H02','沙洲停船及展开图等潮',[v.x,v.y,v.tide,v.waits,v.last,v.modal],[30,16,1,1,'sand','map'])
  await snap('shallows')
  await press('Escape');await press('KeyM');await press('Enter');await press('Space')
  a.equal((await read()).boost,true)
  await idle();await press('KeyE');await press('KeyQ')
  v=await read();check('H03','键盘导航测绘登岸',[v.screen,v.x,v.y,v.notes,v.land.i],['land',11,7,1,0])
  const walk=async(k,fn)=>{
   inputs.push(['hold',k]);await p.keyboard.down(k)
   try{await wait(fn)}finally{await p.keyboard.up(k)}
  }
  await walk('KeyD',()=>ChartReader.read().land.x>=880)
  await walk('ArrowLeft',()=>ChartReader.read().land.x<=836)
  await press('KeyE')
  v=await read();check('H04','往返步行与第一件遗物',[v.modal,v.extra.finds,v.land.face],['reward',1,-1])
  await press('KeyE')
  await walk('ArrowRight',()=>ChartReader.read().land.x>=1226)
  await press('KeyE');await press('KeyH')
  a.ok((await read()).mechanism.advice);await press('KeyR')
  await wait(()=>ChartReader.read().mechanism.tick===0)
  await press('ArrowRight');await press('Enter');await press('Digit4');await press('Digit1')
  await wait(()=>ChartReader.read().mechanism.tick===0)
  await snap('flutes')
  for(const n of [3,1,4,2,3])await press('Digit'+n)
  v=await read();check('H05','纯键盘修复石笛',[v.modal,v.extra.coins,v.extra.seals],['reward',36,1])
  await press('Enter');await press('KeyQ');await press('KeyF')
  await p.reload();await wait(()=>window.ChartReader&&ChartReader.ready()&&ChartReader.read().ready)
  v=await read();check('H06','读档保留奖励',[v.loaded,v.screen,v.extra.seals,v.extra.finds,v.extra.coins,v.notes,v.moves],['restored','sea',1,1,36,1,0])
  a.deepEqual(errors,[])
  fs.writeFileSync(path.join(out,'handling.json'),JSON.stringify({version:b.version(),inputs,cases,shots,errors,exit:0,pass:true},null,2)+'\n')
  console.log('PASS handling',cases.length,'exit=0')
 }catch(e){if(p)console.error(JSON.stringify(await read().catch(()=>null)).slice(0,950),errors);throw e}finally{if(b)await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
