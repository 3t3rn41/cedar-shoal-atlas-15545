/* 《浅湾图志》· 纸纹、墨线、罩染与离屏画布。尺寸为 1280 × 720 画幅上的逻辑像素。 */
const Quill=(()=>{
'use strict'
let c
const {sin,cos,min,max,PI:pi,abs,floor,ceil,sqrt,hypot}=Math,T=pi*2
const clamp=(v,a=0,b=1)=>max(a,min(b,v)),mix=(x,y,a)=>x+(y-x)*a
function seed(n){return (a=1,b)=>{n=(Math.imul(n|0,1664525)+1013904223)>>>0;const x=n/4294967296;return b==null?x*a:a+(b-a)*x}}
function use(x){c=x;c.lineCap='round';c.lineJoin='round';return c}
function at(x,y,f,sx=1,sy=sx,r=0){c.save();c.translate(x,y);if(r)c.rotate(r);if(sx!==1||sy!==1)c.scale(sx,sy);f(c);c.restore()}
function inside(f){c.save();f(c);c.restore()}
function opacity(a,f){if(a<=0)return;c.save();c.globalAlpha*=min(a,1);f(c);c.restore()}
function stamp(w,h,fn,d=1){
 const old=c,p=document.createElement('canvas')
 p.width=ceil(w*d);p.height=ceil(h*d)
 use(p.getContext('2d'));c.scale(d,d);fn(c);c=old;return p
}
function pic(p,...args){c.drawImage(p,...args)}
function box(x,y,w,h,col,r=0){
 c.fillStyle=col
 if(!r)c.fillRect(x,y,w,h)
 else {c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
function edge(x,y,w,h,col,t=1,r=0){c.strokeStyle=col;c.lineWidth=t;c.beginPath();c.roundRect(x,y,w,h,r);c.stroke()}
function paint(p,f,e,w=1){
 if(f){c.fillStyle=f;c.fill(p)}
 if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke(p)}
 return p
}
const path=(d,...s)=>paint(typeof d==='string'?new Path2D(d):d,...s)
function shape(v,f,e,t=1,close=true){
 c.beginPath();c.moveTo(v[0][0],v[0][1])
 for(let j=1;j<v.length;j++)c.lineTo(v[j][0],v[j][1])
 if(close)c.closePath()
 if(f){c.fillStyle=f;c.fill()}
 if(e){c.lineWidth=t;c.strokeStyle=e;c.stroke()}
}
function line(v,e,w=1){shape(v,0,e,w,false)}
function dot(x,y,r,co,ry=r,rot=0,e,w=1){
 if(typeof co==='number')[ry,co]=[co,ry]
 if(r<=0||ry<=0)return
 c.beginPath();c.ellipse(x,y,r,ry,rot,0,T)
 if(co){c.fillStyle=co;c.fill()}
 if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke()}
}
const ring=(x,y,r,e,w=1)=>dot(x,y,r,null,r,0,e,w)
function arc(x,y,r,a,b,color,w){
 c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a,b);c.stroke()
}
function stops(g,a){
 for(let i=0;i<a.length;i++)Array.isArray(a[i])?g.addColorStop(...a[i]):g.addColorStop(i/(a.length-1),a[i])
 return g
}
function grad(x1,y1,x2,y2,...a){return stops(c.createLinearGradient(x1,y1,x2,y2),a)}
function down(y,h,...a){return grad(0,y,0,y+h,...a)}
function radial(x,y,d,...a){return stops(c.createRadialGradient(x,y,0,x,y,d),a)}
function glow(x,y,d,col,clear='#fff0'){box(x-d,y-d,2*d,2*d,radial(x,y,d,col,clear))}
const txt=(str,x,y,size,col='#fff3ce',weight=600,align='left',width=1750,serif=false)=>{
 c.font=weight+' '+size+'px '+(serif?'"STKaiti","KaiTi","Noto Serif CJK SC","Songti SC","SimSun",serif':'"Trebuchet MS","Noto Sans CJK SC","Microsoft YaHei",sans-serif')
 c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(String(str),x,y,width)
}
const center=(str,x,y,s,col,w=675,max)=>txt(str,x,y,s,col,w,'center',max)
function letters(str,x,y,gap,size,col,weight=600){
 const chars=Array.from(str)
 chars.forEach((ch,i)=>center(ch,x+(i-(chars.length-1)/2)*gap,y,size,col,weight))
}
function within(x,y,w,h,r,fn){
 c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();fn(c);c.restore()
}
function tint(co1,co2,a){
 let p='#'
 for(let i=1;i<7;i+=2)p+=Math.round(mix(parseInt(co1.slice(i,i+2),16),parseInt(co2.slice(i,i+2),16),clamp(a))).toString(16).padStart(2,'0')
 return p
}
function star(x,y,d,col,w=.24){
 let m=[]
 for(let j=0;j<8;j++)m.push([x+cos(j*pi/4)*d*(j%2?w:.76),y+sin(j*pi/4)*d*(j%2?w:1)])
 shape(m,col)
}
function foam(x,y,w,h,col){
 const p=new Path2D();p.moveTo(x,y)
 p.quadraticCurveTo(x+w*.31,y-h*.11,x+w*.43,y-h)
 p.bezierCurveTo(x+w*.54,y-h*.1,x+w*.6,y-h*.52,x+w,y-h*.2)
 p.lineTo(x+w*.57,y+h*.3);p.closePath();paint(p,col)
}
let fibre
function grain(alpha=.053){
 if(!fibre)fibre=stamp(379,283,g=>{
  const p=g.createImageData(379,283),rn=seed(55434)
  for(let j=0;j<p.data.length;j+=4){
    const v=rn()>.5?254:15
    p.data[j]=v;p.data[j+1]=v;p.data[j+2]=v;p.data[j+3]=floor(rn(235))
  }
  g.putImageData(p,0,0)
  for(let i=0;i<860;i++){let x=rn(379),y=rn(283);line([[x,y],[x+rn(-4,5),y+rn(-1,2)]],i%2?'#441c3580':'#fff9cfa8',.6)}
 })
 opacity(alpha,()=>box(0,0,1280,720,c.createPattern(fibre,'repeat')))
}
function rose(x,y,r,col='#ecc47e',dark='#79523c',a=.1){
 at(x,y,()=>{
  ring(0,0,75,dark,2);ring(0,0,67,col,1.2);ring(0,0,51,dark,1.1)
  for(let j=0;j<48;j++)at(0,0,()=>line([[0,59],[0,j%6?63:73]],col,j%6?1.24:2.3),1,1,T*j/48)
  for(let j=0;j<8;j++)at(0,0,()=>{
    let w=j%2?6.7:12,h=j%2?49:98
    shape([[0,0],[-w,-w],[0,-h]],col)
    shape([[0,0],[w,-w],[0,-h]],dark)
  },1,1,T*j/8)
  dot(0,0,9,dark);dot(0,0,4,col)
 },r/100,r/100,a)
}
return {use,ctx:()=>c,sin,cos,pi,T,min,max,abs,floor,ceil,sqrt,hypot,clamp,mix,seed,at,inside,opacity,stamp,pic,box,edge,path,shape,line,dot,ring,arc,grad,down,radial,glow,txt,center,letters,within,tint,star,foam,grain,rose}
})()
