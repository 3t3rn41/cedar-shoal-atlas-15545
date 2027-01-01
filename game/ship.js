/* The cutter: wood, standing rigging, reef lines and wind-filled canvas. The same vessel appears at every scale. */
const Cutter=(()=>{
const {sin,cos,T,seed,at,clamp,inside,opacity,path,shape,line,dot,ring,grad,down,glow,star,box,foam}=Quill
const navy='#131f33',oak='#703735',pitch='#122636',rope='#442936',gilt='#ebb763',ivory='#ffedbd'
function pennon(x,y,l,h,t,col='#e45131',side=-1){
 at(x,y,()=>{
  const pts=(o,d=0)=>Array.from({length:14},(_,i)=>{
   const a=(i/13)*(1-d)
   return [a*l,h*(o*(1-a*.86)+.18*sin(8*a-4*t)+.36*a*sin(t*3.1+5*a))]
  })
  shape([...pts(0),...pts(1).reverse()],col)
  line(pts(.18),ivory,.88)
 },side,1)
}
function sail(d,colors,xx,yy,w,h,lines,badge=false){
 const a=grad(xx,yy,xx+w,yy+h,...colors),p=path(d,a,rope,1.25)
 inside(c=>{
  c.clip(p)
  for(let i=0;i<lines;i++){
   let y=yy+h*(i+.75)/lines
   path('M '+(xx-24)+' '+y+' q '+w*.52+' 11 '+(w+65)+' -5',null,'#71323455',1.32)
   path('M '+(xx-24)+' '+(y-2)+' q '+w*.52+' 11 '+(w+65)+' -5',null,'#fff4c870',1.1)
  }
  for(let i=0;i<12;i++){
    let a=i/12
    shape([[xx+w*a,yy+h+2],[xx+w*(a+.017),yy+h+3],[xx+w*.6,yy+h*.48]],'#7e283525')
  }
  if(badge)at(-41,-122,()=>{
    ring(0,0,21,'#a34531',1.8);ring(0,0,18,'#a34531',.65)
    for(let i=0;i<4;i++)at(0,0,()=>shape([[-4,0],[0,-28],[5,0],[0,3]],'#a34531'),1,1,i*T/4)
    dot(0,0,3,ivory)
  },1,1,-.24)
 })
}
function vessel(t,x,y,s=1,face=1,kit=0,drift=1){
 let lift=sin(t*1.42)*3.1*drift,r=sin(t*1.63+.31)*.018*drift
 const primary=kit&1?['#f9c96b','#ee7b38','#bf3e36','#8d303c']:['#fff5c5','#ffe4a0','#f8c16a','#cc7540']
 const jib=kit&1?['#fff7d5','#ffdf7b','#fa934c']:['#ffbb54','#f16c35','#a33536']
 at(x,y+lift*s,()=>{
  // spar, bowsprit and standing rigging
  line([[-1,-24],[-2,-235]],navy,6.2)
  line([[1,-49],[0,-225]],gilt,1.7)
  line([[-75,-26],[-80,-164]],navy,4)
  line([[94,-35],[159,-60]],navy,3.4)
  line([[-132,-47],[-70,-39]],navy,3)
  line([[-131,-45],[-78,-161],[-1,-223],[151,-57],[101,-13]],rope,1.46)
  line([[-108,-42],[-78,-138],[-2,-204],[121,-43]],rope,1.05)
  line([[-82,-163],[-2,-222]],ivory,.84)
  line([[-111,-40],[-1,-224],[135,-40]],navy,1.1)
  for(let i=0;i<9;i++){const u=i/9;line([[-78+u*74,-145-u*45],[-78+u*74,-164-u*43]],navy,.71)}
  pennon(-2,-235,69,16,t,kit&1?'#46b8bb':'#c4432b')
  pennon(-80,-162,31,8,t+1.09)
  if(kit&2){
    line([[-12,-212],[13,-212]],navy,3.4)
    path('M-16 -211 L-10 -196 7 -196 14 -211Z',navy)
    path('M-13 -207 L8 -207',0,gilt,2)
    line([[-3,-221],[14,-227]],pitch,4);dot(14,-227,2.7,ivory)
  }
  // stern lug, foresail, flying jib and mainsail
  sail('M -83 -139 Q-104 -143 -115 -137 Q-136 -94 -125 -56 L-83 -61 Z',['#e89652','#f16b3d','#963138'],-139,-149,77,102,6)
  sail('M 8 -193 C30 -145 72 -96 94 -61 Q49 -56 7 -42 Q-1 -104 8 -193 Z',jib,1,-188,98,147,8)
  sail('M 54 -157 Q88 -112 105 -68 L143 -62 Q116 -100 54 -157 Z',['#fff9c5','#ffd583','#ed8842'],53,-155,90,90,5)
  sail('M -9 -200 Q-40 -187 -70 -166 Q-94 -117 -78 -59 Q-40 -66 -8 -55 Q-20 -125 -9 -200 Z',primary,-100,-206,98,152,9,true)
  line([[-70,-167],[-7,-203]],pitch,3)
  path('M-87 -60 Q-38 -65 -5 -54',null,navy,4.3)
  path('M-73 -72 Q-52 -79 -13 -68',null,kit&1?ivory:'#b94226',5)
  for(let i=0;i<7;i++)dot(-73+i*9,-57-1.4*sin(i*.6),1.3,gilt)
  line([[7,-182],[7,-41],[103,-60]],ivory,1)
  line([[0,-186],[30,-34]],navy,1.35)
  line([[-2,-191],[-37,-14]],navy,1.38)
  line([[-2,-191],[-60,-19]],navy,1.4)
  for(let i=0;i<13;i++)line([[-2-2.64*i,-181+11.3*i],[-4-3.8*i,-181+11.3*i]],navy,.89)
  // poop, companionway, anchor and gunwale
  box(-87,-55,49,26,'#a54931');box(-95,-58,60,5,pitch)
  for(let a of [-81,-66,-51]){box(a,-51,8,12,navy);box(a+1,-49,5,7,ivory)}
  for(let i=0;i<4;i++){line([[31+i*18,-33],[31+i*18,-49]],navy,1.53)}
  line([[18,-43],[86,-48],[106,-55]],navy,1.74)
  if(kit&4){box(25,-55,22,22,'#368685',4);line([[33,-56],[33,-36]],gilt,5);ring(38,-49,5,ivory,1.4)}
  path('M -115 -44 Q 3 -22 122 -48 Q 109 -21 82 -2 Q 25 9 -84 -5 L-99 -19 L-113 -19 Z',down(-52,55,oak,navy,pitch),navy,2.6)
  path('M -115 -42 Q 1 -18 121 -46 L110 -33 Q-24 -5 -113 -31 Z','#c35834')
  path('M -117 -44 Q -1 -20 124 -48',null,gilt,4.9)
  path('M -110 -31 Q -2 -11 111 -34',null,'#ffbd63',2)
  path('M -93 -15 Q 5 0 98 -18',null,'#9e4c32',3)
  for(let i=0;i<7;i++){
    let u=-78+i*21,v=-23+6*sin(i*.38);dot(u,v,4,gilt);dot(u,v,2.8,navy)
  }
  line([[75,-42],[80,-18]],pitch,3)
  path('M69 -26 Q78 -9 90 -29',null,gilt,2)
  ring(76,-41,3.3,navy,1.6)
  if(kit&8){pennon(108,-61,43,22,t*.86,'#1f7980');line([[108,-40],[108,-63]],navy,2)}
  line([[-121,-45],[-121,-29]],navy,1.5)
  box(-126,-34,10,10,ivory,2);glow(-121,-29,25,'#fff295ee','#ffb32d00')
  if(kit&16)for(let i=0;i<6;i++){const xx=-79+i*32;glow(xx,-30,20,'#ffe570bd','#ffc84300');star(xx,-30,5,ivory)}
 },s*face,s,r)
 at(x,y,()=>{
  let random=seed(224)
  for(let i=0;i<36;i++){
    const a=random(),x=random(-139,-52)+sin(t*1.77+i)*9
    dot(x,random(-3,5)+sin(t*2.21+i)*4,random(2,13)*drift,.91,'#fffccebd')
  }
  for(let i=0;i<8;i++)foam(-107+i*25,2+2*cos(t*2.11+i),44,6*Math.max(.2,drift),'#fff7c2c4')
  path('M68 3 Q98 -12 103 -9 Q104 -6 93 -2 Q108 -6 132 1 Q91 -2 89 6Z','#fff2c7ec')
  for(let i=0;i<9;i++)dot(88+i*3,-6+7*sin(i+1.7*t),1.8,'#fff4c8')
 },face*s,s)
}
function reflection(t,x,y,k,dir=1){
 at(x,y,c=>{
   const r=seed(9873)
   for(let j=0;j<83;j++){
    const u=r(-1,1),v=r(0,1),x=u*(132-v*66)+sin(j+2*t)*12
    dot(x,v*211,r(4,45)*(1-v*.64),r(.5,3),(v<.28?'#1222366d':u<0?'#ffd67354':'#ed664441'))
   }
 },dir*k,k)
}
return {pennon,vessel,reflection}
})()
