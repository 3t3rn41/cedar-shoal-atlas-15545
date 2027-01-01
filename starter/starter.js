/* 可运行的独立起始工程。黄色十字是选格光标。 */
;(function(g){
'use strict'
const cvs=document.getElementById('bay'),sr=document.getElementById('sr')
let c,t=0,face=1,vx=g.home[0],vy=g.home[1],x=vx,y=vy,camX=0,camY=0
let tide=0,last='起点',ready=false,canvas={},P=42,W=924
const ink='#143b41',blue='#103f45',paper='#f7f1db',gold='#ffd481',coral='#aa412a'
function box(x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function disk(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()}
function text(str,x,y,sz,color=ink,weight=500,align='left',font='sans-serif'){
 c.font=weight+' '+sz+'px "Noto Sans CJK SC","Microsoft YaHei",'+font
 c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(str,x,y)
}
function line(ps,co,w=1){c.beginPath();for(let [x,y] of ps)c.lineTo(x,y);c.strokeStyle=co;c.lineWidth=w;c.stroke()}
function poly(ps,co){c.beginPath();for(let [x,y] of ps)c.lineTo(x,y);c.closePath();c.fillStyle=co;c.fill()}

function boat(){
 c.save();c.translate((vx+.5)*P,(vy+.5)*P+Math.sin(t*2.1)*1.9)
 c.scale(face,1)
 c.fillStyle='#0e34479a';c.beginPath();c.ellipse(0,6,26,8,0,0,7);c.fill()
 c.rotate(Math.sin(t*1.8)*.037);c.scale(1.08,1.08)
 line([[-25,5],[-38,2],[-56,-2]],'#e4f6eb94',1.5)
 line([[-25,10],[-42,14],[-56,15]],'#e4f6eb83',1.4)
 poly([[-23,0],[25,-3],[14,10],[-16,10]],'#552c27')
 poly([[-25,0],[26,-4],[21,2],[-22,5]],'#d36d3f')
 line([[-25,0],[26,-4]],'#ffeabd',2.1)
 line([[1,-37],[1,1]],'#452922',2)
 poly([[4,-32],[21,-8],[4,-5]],'#ed8047')
 c.fillStyle='#fff1c9';c.beginPath();c.moveTo(-2,-35);c.quadraticCurveTo(-27,-17,-20,-3);c.lineTo(-1,-5);c.closePath();c.fill()
 line([[-23,-1],[1,-36],[23,-4]],'#f6edd591',.76);line([[-19,4],[20,2]],'#dea768',1.2);disk(-11,6,1.3,'#f5b454');disk(-5,6,1.3,'#f5b454');disk(1,5,1.3,'#f5b454');poly([[1,-38],[-13,-35],[1,-31]],'#e85944')
 c.restore()
}


function move(k){
 if(g.dir[k]){const [dx,dy]=g.dir[k];x=Math.max(0,Math.min(g.W-1,x+dx));y=Math.max(0,Math.min(g.H-1,y+dy))}
 if(k==='T')tide=1-tide
 if(k==='N'){x=vx;y=vy;tide=0}
 last=k;sr.textContent='光标 '+x+'，'+y+'。'+last
}
window.addEventListener('keydown',e=>{
 const k={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D',KeyW:'U',KeyS:'D',KeyA:'L',KeyD:'R',KeyT:'T',KeyE:'E',KeyR:'N'}[e.code]
 if(!k||e.altKey||e.ctrlKey||e.metaKey)return
 e.preventDefault();if(e.repeat&&'TNE'.includes(k))return;move(k)
})
cvs.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return
 const r=cvs.getBoundingClientRect(),u=(e.clientX-r.left)*1280/r.width,v=(e.clientY-r.top)*720/r.height
 if(u<W){x=Math.floor((camX+u)/P);y=Math.floor((camY+v)/P);move('点选')}
 else if(v>=570&&v<650)move('T')
 else if(v>=650)move('N')
})
function paint(ctx){
 c=ctx;c.save();c.setTransform(1,0,0,1,0,0)
 camX=Math.max(0,Math.min(g.W*P-W,(x+.5)*P-W/2));camY=Math.max(0,Math.min(g.H*P-720,(y+.5)*P-360))
 if(!canvas[tide])canvas[tide]=printChart(g,P,tide)
 c.save();c.translate(-camX,-camY);c.drawImage(canvas[tide],0,0);boat()
 c.strokeStyle='#ffed8e';c.lineWidth=3;c.strokeRect(x*P+1,y*P+1,P-2,P-2)
 c.restore()
 box(W,0,356,720,paper);box(W,0,4,720,'#dbb474')
 text('浅湾图志',953,58,35,ink,800);text('起始工程',1251,58,19,coral,720,'right')
 text('航图检视    /    Cocos2d-HTML5',953,105,18,ink,650)
 line([[953,132],[1252,132]],'#ccb889')
 const words=['黄框预览选中的地图格。','方向键或点击选格，T 切换潮位。','船停在母港，业务逻辑由你完成。']
 words.forEach((v,i)=>text(v,953,172+i*38,17,ink,560))
 box(950,297,303,220,'#dfdfc3',8)
 text('数据接口',967,330,20,blue,720)
 const info=['网格    '+x+' , '+y,'地貌    '+['深水','陆地','潮滩','边界'][g.cell(x,y)],'输入    '+last,'实验入口    exercise.js']
 info.forEach((v,i)=>text(v,967,375+i*36,18,ink))
 text('读取 docs/BRIEF.md 开始开发',953,554,17,ink)
 box(950,584,303,56,ink,6);text(tide?'涨潮预览    T':'退潮预览    T',1101,612,19,paper,710,'center')
 box(950,654,303,48,'#e7ddbe',6);text('光标归位    R',1101,678,18,ink,600,'center')
 c.restore();ready=true
}
const Sheet=cc.Layer.extend({
 ctor:function(){this._super();this.init();this.scheduleUpdate();return true},
 update:function(dt){t+=dt},
 draw:function(ctx){paint(ctx||cc.renderContext)}
})
const App=cc.Application.extend({
 ctor:function(){this._super();cc.setup('bay',1280,720)},
 applicationDidFinishLaunching:function(){
  const d=cc.Director.getInstance(),stage=cc.Scene.create()
  d.setAnimationInterval(1/50);d.setDisplayStats(false);stage.addChild(new Sheet());d.runWithScene(stage)
  window.StarterReader=Object.freeze({read:()=>({ready,x,y,tide,last,stage:d.getRunningScene()===stage})})
  return true
 }
})
new App().run()
})(Exercise)
