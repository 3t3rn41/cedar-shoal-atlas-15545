/* Six skies share the line of the horizon. Each coast has a different sun, palette and atmosphere. */
const Horizon=(()=>{
const {ctx,sin,cos,T,abs,clamp,max,min,hypot,seed,at,inside,opacity,box,edge,path,shape,line,dot,ring,grad,down,radial,glow,tint,star,foam}=Quill
// Sky zenith, high air, horizon, sun, sea, deep water, mountains, rocks, warm edge, clouds, light
const samples=[
 ['#193552','#ce6857','#ffd488','#fff0ab','#649a99','#183957','#865975','#2a3548','#cd7753','#a04e51','#ffbc71'],
 ['#0d546d','#72c3be','#ffdfa1','#fff3be','#429d93','#104b57','#388382','#113543','#ad8259','#58a3a4','#ffedb3'],
 ['#375e91','#a7cede','#fff2ca','#fffbd2','#78bdb2','#246388','#799ba5','#3c5068','#cd885c','#8ea6b4','#ffffec'],
 ['#0d1937','#20375a','#dc8973','#ffe8b1','#405f7a','#0b213b','#51476b','#142039','#685680','#46456a','#cd7779'],
 ['#643457','#e67c65','#ffebaf','#fff8ce','#cb8978','#3c3a62','#855372','#3c2944','#eb8c65','#9f4b68','#ffd280'],
 ['#143a59','#de7551','#ffcf78','#fff5b0','#ae6d54','#112e43','#965067','#142942','#bb6746','#963e4c','#ffad5e'],
 ['#082439','#0c5975','#5fbbac','#eaf2cd','#14627b','#081b36','#266477','#0e2845','#4a9196','#0c3a66','#568d9a']
]
function cloud(x,y,w,h,bottom,top,r,lightSide=1){
 at(x,y,()=>{
  const shapes=[]
  for(let j=0;j<32;j++){
    const x=r(-.48,.48),k=1.15-abs(x)*1.8,t=r(.21,.69)*k
    shapes.push([x*w,-h*t,w*r(.043,.175),h*t*r(.61,1.23)])
  }
  for(let j=0;j<3;j++){
    const c=j===0?top:j===1?tint(bottom,top,.36):bottom
    for(let [u,v,a,b]of shapes){
      dot(u+(2-j)*lightSide*w*.01,v-h*(2-j)*.046,a,b,c)
    }
    dot((2-j)*w*.02,h*.01,w*.56-.023*j*w,h*(.11+j*.04),c)
  }
  for(let j=0;j<16;j++){
    const t=r(-.55,.49),sz=.09-w*.000002+r(.04)
    dot(t*w,h*r(-.08,.24),w*sz,h*r(.01,.055),j%2?bottom:top+'80')
  }
 })
}
function sky(k=5,water=450,sx=814,sy=304,W=1280,stars=k===3||k===6){
 const [a,b,h,s,m,z,f,l,t,c,br]=samples[k],r=seed(9044+331*k)
 box(0,0,W,water+47,down(0,water,a,[.22,tint(a,b,.35)],[.59,b],h))
 glow(sx,sy,water*.79,br+'ca',br+'00')
 if(stars){
   for(let i=0;i<454;i++){let x=r(W),y=r(water*.79);dot(x,y,r(.27,1.24),'#fffbd58e');if(i%27===0)star(x,y,r(2,5),'#fffbd591')}
   for(let i=0;i<146;i++){
     const x=i*10,y=125+58*cos(i*.035)+34*sin(i*.042)
     box(x,y-106,10.6,108,down(y-106,108,'#58edcf00','#4df8ba2b'))
   }
 }
 // High, distant strata.
 for(let i=0;i<55;i++){
   const x=r(-100,W+120),y=water*r(.14,.95),u=r(44,410)
   shape([[x,y],[x+u*.5,y-r(2,8)],[x+u,y-r(-2,8)],[x+u*.4,y+r(1,6)]],i%3===0?c+'42':h+'30')
 }
 for(let i=0;i<3;i++)dot(sx,sy,76+i*17,s+'12')
 dot(sx,sy,k===3?43:64,s)
 if(k===3)dot(sx+20,sy-13,41,'#3e5575')
 glow(sx,sy,137,s+'80',s+'00')
 for(let j=0;j<16;j++){
  const x=r(-130,W+125),y=r(.26,.81)*water
  if(abs(x-sx)<160&&abs(y-sy)<130)continue
  let w=r(75,375)
  cloud(x,y,w,w*r(.08,.28),tint(c,h,(y/water)**2*.65),tint(br,s,.12),r,x<sx?1:-1)
 }
 for(let i=0;i<28;i++){
  const x=r(W),y=water-r(1,121),w=r(33,294)
  dot(x,y,w*.5,r(.68,2.1),i%3?h+'82':br+'90')
 }
}
function ridge(k,y,h,start=0,W=1280,near=.5,j=0,opening=794){
 const p=samples[k],r=seed(j*89981+k*44841+129887)
 const dark=tint(p[6],p[7],near),col=tint(p[2],dark,.39+near*.58),edge=tint(col,p[10],.17)
 let a=[],b=[],trunks=[]
 let phi=r(6),u=r(8),v=r(5)
 for(let x=start-10;x<=start+W+18;x+=6){
  let taper=clamp(abs(x-opening)/360)
  const k=(.23+.79*taper)*(.94+sin(x*.014+phi)*.33+cos(.025*x+u)*.185+sin(.069*x+v)*.062+.048*sin(.121*x)+r(-.036,.035))
  const z=y-h*k
  a.push([x,z])
  if(r()<.19&&k>.39)b.push([x,z,r(.037,.23)*h])
  if(near>.33&&r()<.51)trunks.push([x,z,h*r(.025,.17)])
 }
 shape([...a,[start+W+12,y+55],[start-12,y+55]],down(y-h*1.16,h*1.35,col,tint(col,p[2],.27)))
 for(let [x,z,l]of b)shape([[x,z],[x+l*.67,z+1.55*l],[x-l,z+2.3*l],[x-l*.17,z+l*.7]],edge+'66')
 for(let [x,z,l]of trunks){
  shape([[x-l*.26,z+11],[x+r(-1,1),z-l],[x+l*.27,z+11]],col)
 }
 for(let i=0;i<11;i++)dot(r(start,W+start),y-r(h*.36),r(70,380),r(.6,4.1),p[2]+'26')
}
function water(k,y,sx,wide=1280){
 const p=samples[k],r=seed(8178)
 box(0,y,wide,990-y,down(y,740-y,tint(p[4],p[2],.57),[.18,p[4]],[.81,p[5]],tint(p[5],p[7],.52)))
 for(let i=0;i<4600;i++){
   let a=r(),u=r(-20,wide),v=y+(756-y)*a*a,h=.35+1.75*a*a,w=r(3,111)*(.22+a*.86)
   const d=abs(u-sx)/(72+197*a*a)
   let co=(r()<.8-d*.72)?[p[3]+'e6',p[2]+'f3','#fff3c59b'][i%3]:[p[0]+'39',p[7]+'36',p[10]+'57','#c4e1c944'][i%4]
   if(i%6===0)foam(u,v,w,h*2,co);else dot(u,v,w*.51,h*r(.46,1.18),co)
 }
 line([[0,y],[wide,y]],p[2]+'af',1.35)
}
function glints(t,k,y,sx){
 const p=samples[k]
 for(let i=0;i<210;i++){
  let a=(i*43.421%214)/214,x=(i*119.44%1246)+sin(t*.72+i)*15,b=y+(727-y)*a*a
  if(i<88)x=sx+sin(i*57-t*.24)*a*128+23*cos(i*2.1)
  const op=(.5+.5*sin(t*1.7+i*2.71))**4
  if(op<.14)continue
  opacity(op,()=>{dot(x,b,(i%5+1)*(1.47+a),.52+a,p[3]);if(i%21===0)star(x,b,3.6+a*2.6,p[3])})
 }
}
function gull(x,y,k,t,s='#162d3c',rw=1){
 at(x,y,()=>{
  let f=sin(t*4+x*.001),u=-10+f*12
  path('M -22 '+u+' Q -8 -9 0 1 Q 7 -8 23 '+(u+1)+' Q 7 -3 0 4 Q -8 -4 -22 '+u,s)
  line([[0,1],[3,1]],s,1.9)
 },k,k*rw)
}
function flock(t,x0=784,y0=134,n=6,col='#183445'){
 for(let i=0;i<n;i++){
  const q=t*.095+i*.072+1.3
  gull(x0+sin(q)*198-i*28,y0-cos(i*.72+.81)*28+sin(q*2+i)*14,.32+(i%4)*.11,t*.7+i*8.36,col)
 }
}
function pine(x,y,h,co='#182e37',lit='#a37b46',key=0,lean=0){
 const r=seed(54372+key*7783)
 at(x,y,()=>{
   shape([[-2,0],[1,-98],[3,0]],co)
   for(let j=0;j<11;j++){
     let z=-96+j*7.33,w=3+j*1.78
     for(let s of [-1,1]){
       let l=w*r(.66,1.38),v=z+r(5,12)
       let a=[[0,z-6],[s*l*.64,v-4],[s*l*.51,v-4],[s*l,v-1],[s*l*.8,v-.1],[s*l*1.15,v+3],[s*l*.51,v+1],[s*l*.7,v+4],[0,z+12]]
       shape(a,co)
       if(s<0&&j%3!==0)shape(a.slice(0,6).concat([[-l*.52,v-1]]),lit)
     }
   }
 },h/100,h/100,lean)
}
function rock(x,y,w,h,dark,edge,key){
 let r=seed(713+key*721),u=w*r(.12,.36),j=r(.54,.91),k=r(.79,1.06)
 at(x,y,()=>{
   const a=[[-w*.55,0],[-.38*w,-h*j],[-u,-h*k],[w*.27,-h*.89],[w*.46,-h*.47],[w*.55,1]]
   shape(a,dark)
   shape([...a.slice(0,4),[-w*.13,-h*.79],[-w*.31,-h*.38],[-w*.28,-h*.36],[-.47*w,0]],edge)
   shape([[w*.27,-h*.89],[w*.13,-h*.58],[w*.166,-h*.33],[w*.068,-h*.04],[w*.212,-h*.25],[w*.22,-h*.54]],edge+'55')
   for(let i=0;i<8;i++){let v=r(-w*.28,w*.36);line([[v,-h*.05],[v+r(0,w*.06),-h*r(.09,.27)]],edge+'48',r(.7,3.4))}
 })
}
function cottage(x,y,s=1,k=0,day=true){
 const c='#183040',trim='#633532',sh='#cc5d38',wall=day?'#ffe7ae':'#e6a276',gl=day?'#f7ba65':'#ffdb78'
 at(x,y,()=>{
  box(-38,-45,79,46,c)
  box(-34,-39,71,38,day?'#ba8458':'#73423e')
  shape([[-44,0],[-44,-39],[-17,-65],[9,-39],[9,0]],wall,c,1.55)
  shape([[-19,-67],[28,-64],[50,-36],[7,-37]],trim,c,2.35)
  shape([[-19,-67],[26,-65],[48,-40],[4,-40]],k%2?'#487075':sh)
  line([[-48,-36],[-18,-67],[7,-37],[49,-36]],c,4.55)
  line([[-48,-39],[-18,-69],[26,-67],[48,-40]],day?'#ffc16d':'#de8150',2.85)
  for(let j=0;j<5;j++)line([[-5+j*9,-64],[12+j*8,-41]],c+'59',1.4)
  box(18,-72,9,16,c);box(17,-74,11,4,trim)
  for(let a of [-37,15,28]){
    box(a,-29,10,17,c);box(a+2,-27,6,11,gl);line([[a,-22],[a+10,-22]],trim,1)
  }
  box(-18,-25,15,26,c);box(-16,-23,10,11,gl);box(-21,-4,21,4,trim)
  dot(-17,-44,5,c);dot(-17,-44,3,gl)
  for(let p of [-43,5,38])box(p,-36,2,36,c)
  box(-45,-3,87,4,c)
  if(!day)glow(-11,-17,36,'#ffb6356c','#ff934900')
 },s)
}
function tower(x,y,s=1,day=true,col='#b84630'){
 const d='#18263b',w=day?'#fff0b9':'#ffd398',sh=day?'#bf8870':'#965862'
 at(x,y,()=>{
   shape([[-33,0],[-17,-163],[17,-163],[33,0]],w,d,2.5)
   shape([[5,-162],[18,-162],[33,-1],[8,-1]],sh)
   for(let j of [0,1]){
    const z=-135+70*j,u=19+7*j
    shape([[-u,z],[u,z],[u+3,z+31],[-u-3,z+31]],col)
    shape([[6,z],[u,z],[u+3,z+31],[7,z+31]],'#63293f92')
    line([[-u,z],[u-1,z]],'#ffa051b3',2.25)
   }
   for(let z of [-146,-115,-86,-55,-17]){box(-10,z-6,6,13,d,2);box(-9,z-4,3,8,'#f1a544')}
   for(let z of [-24,-92,-151])line([[-18,z],[9,z+2],[20,z]],'#5c364d52',1.3)
   box(-35,-5,70,6,d)
   shape([[-19,-147],[-30,-160],[30,-160],[19,-147]],d)
   box(-32,-166,64,7,d);box(-17,-200,34,35,d)
   box(-14,-193,28,24,'#ffc45b')
   box(-10,-191,18,19,'#fff8bf')
   for(let a of [-28,-19,19,28])line([[a,-164],[a,-178]],d,1.9)
   for(let z of [-178,-172])line([[-29,z],[29,z]],d,1.7)
   for(let a of [-8,9])line([[a,-193],[a,-166]],d,1.9)
   shape([[-24,-197],[0,-221],[24,-197]],col,d,2)
   shape([[0,-221],[24,-197],[5,-197]],d)
   box(-25,-199,50,4,d);line([[0,-232],[0,-218]],d,3);dot(0,-230,3.5,d)
   line([[-23,-196],[-3,-216]],'#ffd389',1.8)
   glow(-4,-181,55,'#ffac2fb8','#ff9d3300');glow(-4,-181,30,'#fff6a6dc','#ffc04400')
 },s)
}
function beam(x,y,t,len=453){
 const u=cos(t*.48+.26)
 at(x,y,()=>{
  shape([[0,-3],[len,-48],[len,60],[0,4]],grad(0,0,len,0,'#fff9ac9c','#ffec874a','#ffd87a00'))
 },-(.22+.83*abs(u))*Math.sign(u||1),1,sin(t*.45)*.04)
 glow(x,y,20,'#fffddba8','#ffae3100')
}
return {samples,sky,cloud,ridge,water,glints,gull,flock,pine,rock,cottage,tower,beam}
})()
