/* Shared debossed brass controls. Hit regions are produced by the same draw calls as the visible targets. */
const Brass=(()=>{
const {ctx,sin,cos,T,max,min,abs,seed,at,inside,opacity,stamp,pic,box,edge,path,shape,line,dot,ring,arc,grad,down,glow,star,txt,center,letters,within,tint,rose}=Quill
const ink='#102b3d',night='#0c1c30',paper='#f8ebc8',gold='#f8c66f',peach='#ef7544',pale='#bbd7d4',green='#8ee7af',red='#9e372d'
let zones=[],hover=''
function begin(f=hover){zones=[];hover=f}
function hit(x,y,w,h,key){zones.push([x,y,w,h,key]);return !!key&&key===hover}
function target(x,y){
 for(let i=zones.length-1;i>=0;i--){let [u,v,w,h,z]=zones[i];if(x>=u&&x<=u+w&&y>=v&&y<=v+h)return z}
 return ''
}
const hot=k=>k===hover
function tag(label,x,y,co=gold){
 const n=String(label).length,w=n>1?43:23
 box(x-w/2,y-11,w,22,co+'26',5);edge(x-w/2,y-11,w,22,co+'ab',1.1,4);center(label,x,y,14.5,co,735)
}
function plate(x,y,w,h,kind=0,r=11){
 const col=kind===1?['#ffe7a9','#efb054']:kind===2?['#e66d3b','#b54628']:kind===3?['#31817c','#145761']:kind===4?['#fff6dc','#eddeb0']:['#18384df9','#0c2337f6']
 box(x,y+3,w,h,'#07162073',r)
 box(x,y,w,h,down(y,h,...col),r)
 edge(x,y,w,h,kind===1?'#fbe5ae':kind===3?'#8bdcc0':kind===4?'#efd29b':'#c39556',1.35,r)
}
function btn(key,label,x,y,w,h,style=0,k='',size=20){
 const over=hit(x,y,w,h,key)
 const dark=style===1||style===4
 const co=dark?ink:paper,kg=dark?'#6e4823':style===2?paper:gold
 plate(x,y,w,h,style,9)
 if(over){box(x,y,w,h,'#ffde8736',9);edge(x+3,y+3,w-6,h-6,'#ffedb9',1.6,7)}
 else if(style===1)edge(x+4,y+4,w-8,h-8,'#b7793d95',1,6)
 if(k)tag(k,x+(String(k).length>1?32:23),y+h/2,kg)
 const b=k?(k.length>1?47:31):0
 center(label,x+(w+b)/2,y+h/2-.65,size,co,730,w-b-16)
}
function coin(x,y,r=11){
 dot(x,y,r,'#a04e23');dot(x,y-1.4,r,'#ffe295');dot(x,y-1,r*.75,'#d78c37')
 ring(x,y-1,r*.58,'#f7c361',1.4);star(x,y-1,r*.63,'#fff2b8',.37)
}
function stampSeal(x,y,r=18,ok=false,col=gold){
 dot(x,y,r,ok?'#1e6c5a':'#132b3d')
 ring(x,y,r-1,ok?green:col,1.6)
 if(ok)line([[x-r*.44,y],[x-r*.08,y+r*.33],[x+r*.48,y-r*.35]],green,max(1.8,r*.135))
 else star(x,y,r*.65,col)
}
function book(x,y,s=1,col=gold){
 at(x,y,()=>{
  for(let z of [-1,1])at(0,0,()=>{
   path('M0 -11 Q8 -15 17 -12 L17 11 Q8 9 0 13Z','#f8dec228',col,1.9)
   for(let j of [-5,0,5])line([[4,j],[13,j-1]],col,1.1)
  },z,1)
 },s)
}
function gem(x,y,k,sz=16){
 const c=[['#551e39','#e16737','#ffdb67'],['#143c3b','#29b281','#cdffbb'],['#674f7f','#d6a3c8','#fffdda'],['#163462','#3d93bf','#b5faff'],['#372748','#a567b4','#fee0bb']][k%5]
 at(x,y,()=>{
  let v=[[-7,-15],[4,-22],[14,3],[6,16],[-9,14],[-14,1]]
  shape(v,c[1],c[0],2);shape([v[0],v[1],[2,0],v[4]],c[2]);shape([v[2],[2,0],v[4],v[3]],c[0])
  line([v[0],v[1],v[2],v[3],v[4]],'#fff4c488',1)
  star(-6,-11,5,'#fff')
 },sz/18)
}
function crate(x,y,s=.8){
 at(x,y,()=>{
  path('M-23 -26L0 -35L22 -28L22 -4L0 4L-23 -3Z','#a05a34','#1b2931',2)
  path('M-23 -26L0 -35L22 -28L-1 -20Z','#fde193')
  path('M0 -20L22 -28L22 -4L0 4Z','#643a31')
  for(let j of [-17,-6,7,17])line([[j,-25+(j<0?1:-1)],[j,-2]],'#422933',1.5)
  line([[-10,-29],[12,-23],[12,0]],'#fac46e',4)
  line([[12,-31],[-11,-22],[-11,0]],'#f6bc62',4)
  line([[-23,-9],[0,-2],[22,-11]],'#201d29',3.1)
 },s)
}
function compass(x,y,w,wind){
 at(x,y,()=>{
  ring(0,0,21,'#b0ccb386',1.3)
  for(let i=0;i<8;i++)at(0,0,()=>line([[0,-17],[0,-21]],'#ddc08c',1.13),1,1,i*T/8)
  at(0,0,()=>{
    shape([[23,0],[-1,-6],[-1,6]],gold)
    shape([[-17,0],[-1,-6],[-1,6]],'#699bb4')
    dot(0,0,3.4,paper)
  },1,1,wind*T/4)
 },w/44)
}
function framePanel(x,y,w,h){
 box(0,0,1280,720,'#021429a6')
 plate(x,y,w,h,0,18)
 edge(x+9,y+9,w-18,h-18,'#b590615e',1,11)
 for(let a of [x+20,x+w-20])for(let b of [y+20,y+h-20])star(a,b,5.5,'#c69759')
}
function close(x=1186,y=64,key='esc'){
 const on=hit(x-32,y-32,64,64,key)
 dot(x,y,22,on?gold:'#112337');ring(x,y,22,gold,1.1)
 for(let i of [-1,1])line([[x-i*7,y-7],[x+i*7,y+7]],on?ink:paper,2.7)
}
function portrait(x,y,k=5,s=1){
 const band=['#529999','#a9b147','#bf6a3e','#507fa6','#b94830','#a97448','#d04a28'][k],
  hair=['#6b372b','#312337','#c6c2a2','#40253a','#272338','#a49879','#3b2531'][k],
  skin=['#e39259','#f1a763','#a66445','#fdc076','#a86443','#d38855','#ec9958'][k]
 at(x,y,c=>{
  dot(0,0,62,down(-62,124,'#e29346','#f5cc79','#507e86'))
  ring(0,0,63,gold,2.25);ring(0,0,57,'#fff1af7c',1.5)
  c.beginPath();c.arc(0,0,61,0,T);c.clip()
  path('M-48 64 Q-41 37 -14 31 L14 28 Q48 39 60 70Z','#14283a')
  path('M-49 52L-27 29L5 37L29 33L15 54L-2 68Z',band)
  path('M-22 36L1 64L23 33L6 35Z',skin)
  path('M-30 37L-15 48L-12 77L-41 66ZM30 32L5 60L24 68L39 47Z','#245167')
  path('M-32 27 Q-56 -28 -11 -45 Q30 -56 37 -21 Q38 -5 28 20 L16 35 L-15 28 L-30 36Z',hair)
  path('M-20 -20 Q1 -43 30 -19L32 3L39 12L30 15Q28 37 12 40Q-13 37 -21 16Z',skin,'#442731',1.55)
  dot(-19,8,9,12,skin);dot(-17,9,4,6,'#b35133')
  path('M-15 21 Q-11 38 16 40 L3 37 L-14 26Z','#b15638')
  line([[17,0],[22,12],[18,14]],'#9f432e',1.4)
  for(let u of [-1,22]){
    line([[u-7,-7],[u-2,-9],[u+7,-7]],hair,3.2)
    path('M'+(u-5)+' 0q5 -4 11 0q-4 4 -11 0','#ffe9ac')
    dot(u+2,0,2.7,4.1,'#211929');dot(u+3,-1,1,'#ffecc9')
  }
  path('M 9 23 q6 2 13 -1',null,'#71322e',1.9)
  if(k===0||k===2||k===5){
    path('M-19 10 Q-2 34 8 18 Q12 15 28 16 L33 14 Q38 41 13 49 Q-17 39 -19 10',hair)
    path('M4 24 Q13 28 24 22 Q19 32 4 24','#482938')
    for(let j=0;j<8;j++)line([[-11+5*j,27+6*sin(j)],[-5+4*j,32+7*sin(j*.47)]],'#ffe6b977',1.6)
  }else{
    path('M-27 23Q-60 8 -37 -16Q-34 -51 9 -37Q-5 -10 -12 -5L-13 -16Q-24 -8 -27 23',hair)
    path('M-31 2Q-29 -21 -7 -22L-25 -8Z','#ffb55967')
    dot(-22,19,3,creamColor())
    if(k===1||k===4)path('M -35 -5 Q-68 7 -49 43 L-32 22Z',hair)
  }
  if(k===3||k===5||k===6){
   path('M -39 -15 Q-64 -33 -28 -46 Q2 -65 40 -31 L31 -20Z','#183145','#31202c',2)
   path('M-36 -25 L33 -32 L31 -20 L-32 -14Z','#315772')
   path('M-28 -14 Q1 -25 35 -24 Q66 -11 22 -12Z','#172438')
   line([[-32,-17],[-1,-22],[33,-24]],gold,2.2)
   dot(5,-35,8,'#132635');star(5,-35,7,gold,.44)
  }else{
    path('M-38 -15Q-29 -62 14 -41L31 -25Q-7 -30 -38 -15Z',band)
    line([[-39,-19],[-19,-26],[0,-29],[29,-28]],'#ffcf70',3.4)
  }
  if(k===0||k===3)for(let i of [0,22])ring(i,1,10,'#362c38',2)
  if(k===6){path('M-20 27 Q-11 42 21 43 L15 50 L-15 45 L-25 36Z',band);line([[-20,32],[-12,38],[4,43]],gold,1.4)}
 },s)
}
function creamColor(){return '#ffe6a8'}
return {ink,night,paper,gold,peach,pale,red,green,begin,hit,target,hot,tag,plate,btn,coin,stampSeal,gem,book,crate,compass,framePanel,close,portrait}
})()
