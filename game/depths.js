const Depths=(()=>{
const {ctx,sin,cos,pi,T,max,min,abs,floor,hypot,clamp,mix,seed,at,inside,opacity,stamp,pic,box,edge,path,shape,line,dot,ring,arc,grad,down,radial,glow,tint,star,foam,rose,txt,center,letters,within,grain}=Quill
const {gold,green,paper,pale,ink,night,peach,tag,hit,hot,plate,btn,stampSeal,gem,coin,close,framePanel}=Brass
let back=-1,sea
function plant(x,y,h,c,r){
 at(x,y,()=>{
   for(let j=0;j<5;j++){
    let a=r(-.45,.44),l=r(.44,1)
    at(0,0,()=>{
      path('M0 0 Q-24 -48 -6 -81 Q-8 -57 0 -103 Q11 -75 4 -52 Q-9 -15 8 0Z',c)
      path('M0 0 Q-10 -27 -2 -66',null,'#bde46666',2)
    },l,l,a)
   }
 },h/100)
}
function wreck(x,y,r,s=.9){
 at(x,y,()=>{
  let dark='#102d39',plank='#824333',bronze='#b27743'
  for(let [x,h]of [[-156,156],[-24,313],[92,212]]){
    line([[x,0],[x,-h]],dark,14)
    line([[x-3,0],[x-3,-h]],bronze,3.2)
    line([[x-73,-h+67],[x+85,-h+50]],dark,9)
    path('M'+x+' '+(-h+12)+' q -57 77 -39 '+(h-3),null,dark,2.4)
    path('M'+(x-48)+' '+(-h+64)+' q -30 44 -10 89 l14 -24 l9 30 l14 -53 l31 -7 l9 -43Z','#4160588c')
  }
  line([[-245,0],[-66,-211],[90,-31],[242,-111]],dark,3.4)
  path('M-257 -43 Q -14 23 247 -55 L174 43 L121 38 L108 11 L81 55 L51 78 L-168 69 Z',dark)
  path('M-257 -43 Q -14 23 247 -55',null,bronze,6.45)
  for(let j=0;j<7;j++){
    let y=j*9-38
    path('M'+(-244+j*11)+' '+y+' q 158 39 326 27',null,j%2?plank:'#542f32',5.76)
  }
  for(let j=0;j<11;j++){let x=-199+j*33;dot(x,19-.00055*x*x,10,dark);ring(x,19-.00055*x*x,10,bronze,2)}
  for(let j=0;j<18;j++)plant(r(-187,168),63,r(44,94),'#234d51',r)
 },s,s,-.21)
}
function build(k){
 back=k
 const r=seed(511+74*k)
 sea=stamp(1280,720,()=>{
  const top=['#228e9b','#41858c','#215482'][k]
  box(0,0,1280,720,down(0,720,'#51cfc2',top,'#14496b','#0b2b4e','#081e33'))
  for(let i=0;i<3;i++){
    const pts=Array.from({length:95},(_,j)=>[j*14,457+i*65+51*sin(j*.14+i*2)+18*sin(j*.6)+r(31)])
    shape([[0,720],...pts,[1280,720]],['#12415c','#0d344b','#112841'][i])
  }
  for(let j=0;j<41;j++){
    const x=r(-80,1300),h=r(86,303),col=['#10304c','#0a2038','#103048'][j%3]
    Horizon.rock(x,716,r(102,255),h,col,'#20465a',j*552)
    plant(x,620,r(52,178),col,r)
  }
  const [x,y]=Dive.layout[k][3]
  wreck(x,y+51,r,k===2?.83:.93)
  for(let j=0;j<22;j++){
    let x=r(145,1885),w=r(26,139),dx=r(-398,-308)
    shape([[x,0],[x+w,0],[x+w+dx*1.22,710],[x+dx*1.6,710]],down(0,680,'#ddffff13','#bfffe500'))
  }
  for(let j=0;j<54;j++){
    const x=r(1290),y=r(691,782)
    Horizon.rock(x,y,r(52,277),r(42,128),'#091e36','#164357',j+773)
    if(abs(x-Dive.layout[k][3][0])>114)plant(x,y,r(36,194),['#0c4350','#b65644','#277164','#0d2a3d'][j%4],r)
  }
  for(let i=0;i<100;i++)foam(r(1280),r(57,99),r(7,138),r(3,15),'#a6fff55b')
 })
}
function diver(s,t){
 const k=sin(t*5.7),col=s.hurt>.06?'#e45d49':'#ffd25c'
 at(s.x,s.y,()=>{
  path('M16 -4 L244 -53 L233 71 L14 3Z',grad(23,0,230,0,'#fffdb453','#fffed700'))
  for(let f of [1,-1])at(-21,3*f,()=>{
   line([[0,0],[-17,3],[-28,8]],'#0a2637',9);shape([[-22,6],[-43,3],[-45,18],[-20,12]],col)
  },1,1,.33*k*f)
  dot(-9,0,24,14,'#101f33');box(-29,-19,36,12,'#b07644',4);box(-23,-17,16,4,gold,2)
  dot(14,-3,19,19,col);dot(20,-4,12,15,night);dot(23,-5,9,11,'#3a7891')
  line([[20,-12],[25,-7]],paper,2.5);line([[-9,-2],[-2,12],[13,17]],night,11)
  line([[-6,3],[1,13]],'#ce813c',6.1);dot(14,18,5,col)
  for(let j=0;j<8;j++){let w=(j*.128+t*.57)%1;ring(-13-12*w+4*cos(w*8),-22-101*w,2+4*w,'#d2fffe9a',1.2)}
 },.97*s.side,.97,.31*clamp(s.vy/172,-1,1)*s.side)
}
function jelly(x,y,t,i){
 at(x,y,()=>{
  glow(0,0,44,'#fd517d9c','#da308200')
  for(let j=0;j<5;j++){
    const x=-14+j*7
    const v=Array.from({length:12},(_,n)=>[x+4*sin(t*4+i+n*.45+j),n*(2.3+j%2*.5)])
    line(v,'#ff93a8',1.9)
  }
  path('M-24 1 C-24 -36 25 -38 23 0 Q13 -5 7 2 Q2 -6 -3 1 Q-8 -5 -16 2Z',down(-25,30,'#ffdae1','#d8577a','#9e2456'),'#ffacc6',1.23)
  dot(-7,-17,7,2,'#fff2e4ad',-.55)
 },1+.064*sin(t*3+i),.93+.09*cos(t*3+i))
}
function paint(m){
 const s=m.dive,t=m.t,i=s.i,n=Passage.count(s.clamps),status=s.scroll?'回到橙色浮钟':n===3?'打开海图箱':'解开三枚金色锁扣'
 if(back!==i)build(i)
 pic(sea,0,0)
 for(let j=0;j<152;j++){
   const y=674-(j*62+t*16)%601
   dot((j*187.65+sin(j+t*.82)*25)%1277,y,.65+j%4*.5,'#cfffff70')
 }
 for(let j=0;j<32;j++){
  let x=(t*43+68*j)%1350-36,y=279+108*sin(j/13)+27*cos(j*3.5+t*.54)
  dot(x,y,9,3.2,'#0a254587');shape([[x-6,y],[x-13,y-4],[x-13,y+4]],'#0a25458f')
 }
 const [u,v]=Dive.knots[i]
 line([[u,0],[u,v]],'#f3c27c',4)
 at(u,v,()=>{
   ring(0,0,38+sin(t*4)*3,s.scroll?gold:paper,1.6)
   dot(0,-8,26,'#ec7040')
   box(-26,-8,52,24,'#dc5838')
   box(-29,13,58,9,gold,2);dot(0,-7,15,ink);dot(1,-8,9,pale)
   if(s.scroll){glow(0,0,115,'#fff68b81','#fff40000');star(0,48,12,paper)}
   center('浮钟',0,-47,16,paper)
 })
 for(let [j,[x,y]]of Dive.oxygen[i].entries())if(!(s.bubbles&1<<j)){
   dot(x,y,22,'#49c7bfa6');ring(x,y,22,'#b9fffb',2);center('+8',x,y,17,paper)
 }
 for(let j=0;j<3;j++)if(!(s.clamps&1<<j)){
   let [x,y]=Dive.layout[i][j]
   glow(x,y,56,'#ffce40bb','#ffe95600')
   ring(x,y,24+3*cos(t*3+j),gold,2.56)
   star(x,y,18,'#ffeca4',.54)
 }
 const [cx,cy]=Dive.layout[i][3]
 if(!s.scroll){
  Brass.crate(cx,cy+14,1.35)
  if(n===3){glow(cx,cy,81,'#fff055cc','#ffba3500');star(cx,cy,23,paper)}
  box(cx-43,cy+20,86,26,'#0f293cd7',7)
  center('海图箱',cx,cy+33,16,gold)
 }
 for(let j=0;j<3+i;j++)jelly(...Dive.medusa(s,j),t,j)
 if(s.target){ring(...s.target,14,pale,1);star(...s.target,9,paper)}
 diver(s,t)
 if(s.hurt>0)edge(3,3,1274,714,'#e34554ad',15)
 plate(22,20,363,65,0,26)
 txt(Passage.dives[i][2],51,52,23,paper,750)
 txt('锁扣  '+n+' / 3',237,52,20,gold,710)
 plate(403,20,457,65,0,27)
 let color=s.air<10?peach:green
 txt('氧气',431,51,19,paper);box(493,45,255,14,'#061420',7);box(493,45,255*s.air/s.full,14,color,7)
 center(Math.ceil(s.air)+' 秒',802,52,20,color)
 btn('retry','重潜',946,25,120,56,0,'R');btn('esc','回船',1080,25,175,56,0,'Esc')
 plate(38,630,1204,66,0,31)
 txt(status,71,662,21,gold,720)
 const msg=m.until>t?m.msg:!s.start?'按住方向键或点目标开始，触碰锁扣、海图箱和浮钟':'避开粉色水母，碰到扣 3 秒。蓝色气泡可补充 8 秒。'
 txt(msg,1208,662,19,paper,615,'right',815)
 if(s.over){
   Brass.begin();framePanel(341,218,598,274)
   center('氧气用尽，已安全上浮',640,286,31,paper)
   center('先找到蓝色气泡，也可以回船坞加装气囊。',640,341,19,pale)
   btn('esc','回船',398,394,223,58,0,'Esc')
   btn('retry','再潜一次',657,394,226,58,1,'R')
 }
 grain(.04)
}
return {paint}
})()