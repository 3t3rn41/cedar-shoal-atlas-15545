/* Echo trench. The lights appear only after the keeper's plates and all three submerged fragments are reunited. */
const Echo=(()=>{
const {ctx,sin,cos,pi,T,max,min,abs,floor,hypot,clamp,mix,seed,at,inside,opacity,stamp,pic,box,edge,path,shape,line,dot,ring,arc,grad,down,radial,glow,tint,star,foam,rose,txt,center,letters,within,grain}=Quill
const {gold,green,paper,pale,ink,night,peach,tag,hit,hot,plate,btn,stampSeal,gem,coin,close,framePanel,portrait}=Brass
const b=Passage,H=Horizon
const stages=[
 ['潮声最轻的地方','三张残图合上了。图上的星座，与今夜的天空一模一样。','小船还没停稳，海沟深处就翻起一串气泡。'],
 ['第七年的回声','蓝鲸带着新生的小鲸，等在群礁围成的海湾里。','五座海标重新连成一线，它终于认出了回家的路。'],
 ['故人归航','护鲸站的小艇驶出礁洞。师父站在船头，手里那支桨还是旧模样。','“往后的路，就用你画的图吧。”']
]
let backdrop,ending
function whale(x,y,t,s=1){
 at(x,y,c=>{
   // Paired flukes pivot around the narrow caudal peduncle.
   at(-236,8,()=>{
     path('M6 0 Q-33 -7 -72 -40 C-87 -54 -121 -40 -139 -48 Q-133 -33 -101 -6 Q-94 4 -111 30 Q-124 53 -113 68 Q-80 45 -60 44 Q-27 32 11 14 Z',down(-35,99,'#2c8497','#215574','#143a5a'),'#6ed3c2',1.72)
     path('M-11 9 Q-53 13 -94 40 Q-79 31 -76 23 Q-44 12 -29 4Z','#4ea8b7')
   },1,1,.18*sin(t*2))
   path('M-191 1 Q-123 -32 -84 -23 Q-53 -19 -92 18 Q -138 20 -191 1Z','#103453')
   const d='M-251 5 C-163 -1 -57 -68 95 -66 C183 -64 236 -49 267 -22 Q284 -10 279 -1 C238 57 110 92 -9 65 C-88 48 -169 24 -247 18Z'
   let body=path(d,down(-66,138,'#55b8bd','#205c81','#183b65','#12465e'),'#8be3d9',2)
   inside(c=>{
    c.clip(body)
    path('M-210 13 Q-47 16 54 25 Q204 41 284 -15 L281 92 L-220 90Z',down(17,69,'#5e9fa3','#a5cbbc','#5e8d9b'))
    path('M-155 -30 Q12 -58 68 -60 C132 -66 222 -44 268 -16 Q210 -50 37 -45Z','#acdace75')
    const r=seed(37217)
    for(let j=0;j<270;j++){const a=r(-191,233);dot(a,r(-59,24),r(1,5),r(.9,1.84),'#9be7d955')}
    for(let j=0;j<10;j++)path('M '+(-20+j*13)+' '+(91-j*2.81)+' Q '+(183+j*6)+' '+(67-j*3.2)+' 277 '+(-7+j*3.74),null,'#143b6399',1.37)
    path('M136 20 Q224 21 282 -8',null,'#112e4a',3.2)
   })
   dot(147,12,8,4,night);dot(148,11,2,paper)
   at(14,11,()=>{
    path('M27 4 Q-44 29 -87 94 Q-101 117 -82 108 Q-47 90 16 64 Q57 52 69 21Z',down(20,85,'#1a4569','#347e95','#7fdadc'))
    path('M-89 110Q-58 93 42 51',null,'#c1faf2',1.8)
   },1,1,.13*cos(t*1.46))
   path('M-165 -10 Q-155 -19 -172 -28 Q-137 -33 -121 -14Z','#378ca0')
 },s,s,-.17+.03*sin(t*1.4))
}
let ledge
function waterline(x,y,u,t,jet=true){
 at(x,y,()=>{
  let lift=sin(t*1.3)*4
  for(let j=0;j<14;j++){
    let h=1-j/14
    dot(4+sin(t+j)*13,3+j*2,134*h,1.55,j%3?'#081e409c':'#80dfed67')
  }
  let a=clamp(.5+.61*cos(t*.82)),k=58*a
  // Only the arched back and the dorsal fin break the surface.
  within(-169,-64,338,65,0,()=>at(0,lift+4,()=>{
   path('M-166 11 Q-143 -4 -115 -14 Q-113 -23 -126 -30 Q-108 -30 -96 -20 C-4 -43 104 -33 135 -9 Q153 -2 165 11Z',down(-37,46,'#85ced6','#296284','#123253'),'#bbf5ee',1.3)
   path('M-109 -16Q-38 -37 62 -25 Q-35 -31 -109 -16Z','#d1fbf3a6')
   for(let j=1;j<78;j++)dot(sin(j*14)*96,-9+cos(j*.6245)*11,2.5,.98,'#b8ebe951')
  }))
  if(jet){
   at(78,-25+lift,()=>{
    opacity(a,()=>{
     glow(2,-k*.75,58,'#88e6e564','#dffdef00')
     path('M-3 0 Q7 -38 -27 -80 Q-12 -77 0 -44 Q-2 -86 46 -95 Q12 -79 1 0Z',down(-91,91,'#e8fffe16','#dbfaffad','#b1ebef90'))
    },1)
    for(let j=0;j<104;j++){
     let f=(t*1.1+j*.1962)%1,xx=cos(7.273*j)*f*f*54+f*11,
         yy=-(1-(2*f-1)**2)*k*(1.02+.58*sin(j*789))
     if(a>.04)dot(xx,yy,1+sin(j)*.48,2.17,'#cefcffaf')
    }
   })
  }
  for(let j=0;j<64;j++){
    const p=sin(j*6.51+t*.43),z=cos(j*9+t*.74)*4
    dot(p*153,z,3+8*abs(p),j%4===1?2:1,j%5===0?'#275778':'#bee8dbdf')
  }
 },u)
}
function trench(m){
 const t=m.t
 if(!ledge)ledge=stamp(1280,720,()=>{
  box(0,0,1280,720,down(0,720,'#53bcba','#0b6380','#093455','#06152f'))
  glow(768,-103,619,'#b6ffffbc','#8ee9ef00')
  const r=seed(2813)
  for(let i=0;i<268;i++){
    let x=r(1280),y=r(78)*(1-i/287)
    dot(x,y,r(10,79),r(1,4.41),i%2?'#defaf763':'#12587946',.043*sin(x*47))
  }
  for(let j=0;j<3;j++)for(let d of [0,1]){
    at(d*1280,0,()=>{
      const c=['#135472','#0b3a5c','#082741'][j]
      let a=184+j*126
      let q=[[0,a]]
      for(let x=0;x<=578;x+=24)q.push([x,a+r(-39,29)+Math.pow(x,.84)*2.26+36*sin(x*.032+j*1.9)])
      shape([...q,[568,720],[0,720]],c)
      for(let i=0;i<q.length-1;i++)if(i%4===0){
       let [x,y]=q[i]
       H.rock(x,y,69,61,c,['#217481','#115066','#0d384b'][j],i+6*j+d)
      }
    },d?-1:1,1)
  }
  for(let d of [0,1])at(d*1280,0,()=>{
    for(let x=6;x<278;x+=13)at(x,558,()=>{
      let h=r(77,267)-x*.29
      const fern=j=>j%3===0?'#0b243a':j%3===1?'#0e3b4c':'#15546a'
      let z=floor(r(13))
      line([[0,0],[6,-h*.46],[0,-h]],fern(z),3)
      for(let i=0;i<14;i++){
        let y=i*h/14,q=i%2?1:-1
        let w=24*(1-i/25)
        dot(q*w*.53,-y-16,w,5,fern(z),-q*.84)
        line([[0,-y],[q*w,-y-28]],'#35918855',1)
      }
    },1,1,r(-.4,.25))
  },d?-1:1,1)
 })
 pic(ledge,0,0)
 for(let j=0;j<15;j++){
   let a=323+j*55+18*cos(t*.387+j),b=(a-948)*.53
   shape([[a,-6],[a+8+j%5*5,-6],[a+b+111,526],[a+b,524]],down(0,520,'#e8fffb2f','#bcebe805'))
 }
 for(let j=0;j<47;j++){
   let v=(j*347+t*53)%1670-186
   let y=(j%2?139:433)+48*sin(j*14.6+t*.84)
   at(v,y,()=>{
    path('M-14 0L-21 -7L-21 6L-12 1Q1 9 14 -1Q0 -9 -14 0Z','#155067')
    line([[-11,-1],[5,-2]],'#8bebc982',1.4)
   },.36+.45*(j%3)/2,.7,.32*cos(t*1.8+j*3))
 }
 // A keel, seen from below through refracted light.
 at(371,12+4*sin(t),()=>{
  path('M-152 -14L154 -18 Q117 26 47 32 L-65 36 Q-129 23 -152 -14Z','#092e44')
  line([[-85,28],[53,21],[98,11]],'#1b5864',3)
  line([[-91,31],[-91,49],[-68,43],[-68,33]],'#103145',7)
  for(let j=0;j<11;j++)dot(42-j*13,5+sin(t*1.21+j)*3,23,1,'#4ba9b538')
 },1,1,.02*sin(t))
 let w=clamp((t-m.echoStart)/2.5),u=sin(t*.28)
 let x=730+116*u-135*(1-w)
 for(let j=0;j<4;j++)glow(x+90*j-175,265,173,'#70fff134','#4dffc000')
 if(m.echo>0)whale(x-211,159+sin(t*.8)*13+84*(1-w),t+.22,.411)
 whale(x,303+sin(t*1.22)*13+125*(1-w),t,1.08)
 for(let j=0;j<207;j++){
   let xx=(54+j*971.4+t*28)%1280,y=555-(j*3.8+t*13)%581
   if(j%12===0)star(xx,y,3+2*sin(t*2+j),'#bfffee')
   else dot(xx,y,j%3+.52,'#baffee62')
 }
 for(let j=0;j<77;j++){
   let v=(j*61.74+t*(33+4*(j%5)))%525,a=v/525,
     x=(j%2?1023:333)+sin(j*6.21)*39+sin(t+j*7.6)*a*33
   let r=1.18+4*a*abs(sin(j)),y=512-v
   ring(x,y,r,'#b2faff8a',.85)
   dot(x-r*.41,y-r*.51,1.34,.94,'#e4fffcba')
 }
 box(0,0,1280,720,down(0,720,'#0724398c',[.19,'#04315100'],[.58,'#00213300'],'#010b26ba'))
}
function scene(m){
 let t=m.t
 if(m.echo<2)trench(m)
 else{
  if(!backdrop)backdrop=stamp(1280,720,()=>{
   H.sky(6,346,909,147);H.ridge(6,370,96,0,1280,.33,3,664)
   H.water(6,370,909)
   box(0,370,1280,350,down(370,350,'#16627b57','#051430ce'))
   for(let x of [0,1280,81,1230,1204])H.rock(x,439,157,(x*71)%171+90,'#0a2641','#1f6166',x)
  })
  pic(backdrop,0,0)
  H.glints(t,6,370,898)
  waterline(615+54*sin(t*.31),426,1.04,t)
  waterline(493+59*sin(t*.31),449,.46,t+.481,false)
  Cutter.reflection(t,249,488,.69,1)
  Cutter.vessel(t,249,488,.69,1,m.x.kit)
  let sx=985-57*clamp((t-m.returnStart)/3)+sin(t*.56)*10
  Cutter.reflection(t,sx,463,.51,-1)
  Cutter.vessel(t-1,sx,463,.51,-1,1)
  at(sx-38,439,()=>{
   dot(0,-11,5,'#f0ae70');dot(-1,-16,7,2.5,'#b75832');box(-6,-7,12,15,'#e59430',4)
   line([[-2,-6],[-8,-2],[-12,-15]],'#ffb970',3)
   line([[-11,-5],[-18,16]],'#734329',2.6)
  })
  for(let j=0;j<34;j++){
   let x=124+(j*792.1+t*39)%971,y=463+24*cos(j*362+t)
   if(sin(t+j)>.34)star(x,y,1.67+sin(j+t),'#adffe8')
  }
 }
 const [title,a,z]=stages[m.echo]
 plate(87,514,1106,173)
 txt(title,143,557,26,gold,754)
 txt(a,143,605,19,paper,582,'left',757)
 txt(z,143,644,18,pale,567,'left',760)
 btn('E',m.echo===2?'带他回家':'继续阅读',918,573,223,60,1,'E')
 center('回 声 海 沟      /      '+(m.echo+1)+'   ·   3',640,63,20,paper)
 grain(.053)
}
function filed(m){
 const {x,s,t}=m,full=s.notes===31
 if(!ending)ending=stamp(1280,720,()=>Letter.panorama())
 pic(ending,0,0)
 H.glints(t,5,455,779)
 if(x.whale){
  waterline(820+22*sin(t*.43),489,.42,t)
  waterline(759+25*sin(t*.43),499,.221,t+.41,false)
  Cutter.vessel(t-.43,1163,510,.33,-1,1)
 }
 Cutter.reflection(t,972,546,1.16,1)
 Cutter.vessel(t,972,546,1.16,1,x.kit)
 box(0,0,1280,720,grad(0,0,955,0,'#071932f2','#101b36bc','#06163104'))
 txt('南 风 测 绘 所    /    航 程 回 执',89,93,20,gold,745)
 txt(full?'浅湾全境录':'航图归档',84,172,62,paper,800)
 const msg=x.whale?'师徒重逢，鲸群南归。你在海图上标出了回声海沟。':full?'海图填满了。那封旧信里，还藏着一条通往海沟的路。':'三处记录就能让渔船避开暗礁。远处还有新的航道等你。'
 txt(msg,91,242,21,paper,536,'left',712,true)
 for(let i=0;i<5;i++){
   const u=139+i*128,ok=b.has(s.notes,i)
   if(ok){portrait(u,335,i,.68);stampSeal(u+31,362,12,true)}
   else{ring(u,335,39,'#d7b6847d',1.3);rose(u,335,21,'#f2c07a81','#b4843550',.3)}
   center(b.islands[i][0],u,407,18,ok?paper:'#c1a883',623)
   if(b.has(x.seals,i))gem(u,437,i,10)
 }
 txt('测绘 '+gCount(s.notes)+' / 5     ·     航行 '+s.steps+' 步     ·     等潮 '+s.waits+' 次     ·     第 '+m.cal.day+' 天',91,486,21,gold,658,'left',714)
 txt('海标 '+b.count(x.seals)+'/5      海图残页 '+b.count(x.relics)+'/3      遗物 '+b.count(x.finds)+'/12      递送 '+b.count(x.done)+'/6',91,535,18,pale)
 btn('J','翻阅手记',91,585,201,67,0,'J')
 btn('jobs','委托记录',304,585,202,67,0,'B')
 btn('N','重新出航',519,585,218,67,1,'R')
 grain(.045)
 function gCount(n){return b.count(n)}
}
return {scene,filed,whale}
})()
