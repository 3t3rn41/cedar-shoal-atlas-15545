/* One continuous grid; shoreline, breaking waves and terrain are derived from the same cell mask as navigation. */
const Lagoon=(()=>{
const {ctx,sin,cos,pi,T,max,min,abs,floor,hypot,clamp,mix,seed,at,inside,opacity,stamp,pic,box,edge,path,shape,line,dot,ring,arc,grad,down,radial,glow,tint,star,foam,rose}=Quill
const g=Soundings,H=Horizon,P=62,U=g.W*P,V=g.H*P
const rnd=seed(2345)
 function loop(kind){
   const corners=new Map(),paths=[]
   function put(x,y,u,w){const k=x+' '+y;if(!corners.has(k))corners.set(k,[]);corners.get(k).push([u,w])}
   for(let y=0;y<g.H;y++)for(let x=0;x<g.W;x++)if(g.cell(x,y)===kind){
     if(g.cell(x,y-1)!==kind)put(x,y,x+1,y)
     if(g.cell(x+1,y)!==kind)put(x+1,y,x+1,y+1)
     if(g.cell(x,y+1)!==kind)put(x+1,y+1,x,y+1)
     if(g.cell(x-1,y)!==kind)put(x,y+1,x,y)
   }
   while(corners.size){
     const start=corners.keys().next().value,p=[]
     let k=start
     do{
       let [x,y]=k.split(' ').map(Number),exits=corners.get(k),end=exits.pop()
       if(!exits.length)corners.delete(k)
       p.push([(x+rnd()*.14-.07)*P,(y+rnd()*.14-.07)*P])
       k=end.join(' ')
     }while(k!==start)
     paths.push(p)
   }
   let all=new Path2D()
   for(let p of paths){
     let e=p[p.length-1],q=p[0]
     all.moveTo((e[0]+q[0])/2,(e[1]+q[1])/2)
     for(let j=0;j<p.length;j++){
       let m=p[j],n=p[(j+1)%p.length]
       all.quadraticCurveTo(...m,(m[0]+n[0])/2,(m[1]+n[1])/2)
     }
     all.closePath()
   }
   return all
 }

let landscape,reef,rim,micro=[],breakers=[],shallows,mini=[],spray=[]
function bush(x,y,h,r){
 dot(x+h*.18,y,h*.78,'#24493d60',h*.24)
 const c=['#183d3f','#225549','#447458','#78a060','#c7bd63']
 for(let i=0;i<5;i++)dot(x+(2-i)*h*.044,y-(.34+i*.105)*h,(.68-i*.076)*h,c[i],(.53-i*.061)*h)
 for(let j=0;j<6;j++)dot(x+r(-.56,.51)*h,y-r(.35,.965)*h,r(.035,.126)*h,c[2+j%3],r(.14,.23)*h,-.72)
}
function cliff(x,y,r,sz,pale=false){
 H.rock(x,y,sz*r(1.12,1.64),sz*r(.62,1.22),pale?'#74584d':'#415151',pale?'#fae8b9':'#c0ad76',Math.floor(r(4545)))
}
function mill(x,y,s,t=0){
 at(x,y,()=>{
  shape([[-19,0],[-10,-69],[12,-69],[20,0]],'#ffde8e','#452c31',1.8)
  shape([[1,-67],[10,-69],[20,0],[2,0]],'#b06b41')
  path('M-17 -67L0 -90L18 -67Z','#b73a23','#422b30',2)
  box(-10,-18,10,17,'#243346')
  for(let i=0;i<4;i++)at(0,-57,()=>{
   line([[0,0],[0,-58]],'#352734',2.6)
   shape([[0,-22],[0,-58],[11,-54],[10,-22]],'#fff7ce','#693f32',1)
   for(let j=0;j<5;j++)line([[1,-26-j*6],[9,-26-j*6]],'#a47e55',.9)
  },1,1,i*T/4+t)
  dot(0,-57,5,'#253041');dot(-1,-58,2.65,'#f9b143')
 },s)
}
function docks(x,y,u,rot=0){
 at(x,y,()=>{
   box(0,-7,u,18,'#1a3f46ad');box(0,-11,u,17,'#533d34')
   for(let i=1;i<u-4;i+=6)box(i,-12,5,16,'#ce8954')
   for(let i=3;i<u;i+=23)for(let j of [-10,3]){
     box(i-2,j-5,5,9,'#362834')
     dot(i,j-5,2.7,'#f7ba6f',1.76)
   }
 },1,1,rot)
}
function landmark(i,x,y){
 const r=seed(i*23+45389)
 at(x,y,()=>{
  if(i===0){
    docks(-38,-17,64,pi)
    for(let n=0;n<7;n++){
     let h=48+sin(n*.53)*57
     H.rock(-140+n*12,-18+r(16),29,h,'#32374b','#ce8259',n*573)
     dot(-145+n*12,-18-h,6,3,'#563648')
    }
  }
  if(i===1){
   docks(-22,45,75,1.77)
   for(let [u,v,k]of [[-82,97,153],[-115,90,115]])H.pine(u,v,k,'#10363a','#818e41',k,-.04)
   H.cottage(24,126,.91,0)
  }
  if(i===2){
   docks(-63,-13,77,-1.82)
   for(let j=0;j<3;j++)H.rock(25+j*38,-75+r(26),49,r(23,51),'#98a597','#fff7ce',j+75)
   for(let j=0;j<2;j++)for(let h=0;h<2;h++){
    box(-159+45*h,-121+j*23,43,22,'#fdf6cc')
    box(-157+45*h,-119+j*23,39,18,j===h?'#e69178':'#4ebcb0')
   }
   mill(6,-63,.91,.39)
  }
  if(i===3){
    docks(-10,-48,73,-1.8)
    H.tower(-64,-94,.78);H.cottage(-97,-64,.52,0)
  }
  if(i===4){
   docks(45,14,76,.39)
   for(let j=0;j<36;j++){
     const x=102+r(83),y=-46+r(163)
     line([[x,y],[x+r(-8,6),y-r(11,37)]],j%2?'#9e7c3e':'#d5a742',2.24)
   }
   H.cottage(130,20,.8,1)
   for(let n=0;n<5;n++)H.gull(87+17*n,-74+sin(n)*20,.69,n,'#163240')
  }
  if(i===5){
   docks(34,53,118,.39);docks(54,59,82,1.7)
   docks(26,116,58,.17)
   for(let j=0;j<2;j++)H.cottage(169+j*72,71+r(14),.7+r(.13),j)
   H.cottage(206,147,1.08,0);H.cottage(290,164,.72,1)
   H.tower(115,140,.61)
   for(let [x,y]of [[34,53],[42,141],[90,73]]){line([[x,y],[x,y-41]],'#332636',2.1);Cutter.pennon(x,y-42,24,13,4,'#f24425')}
  }
 })
}
function build(){
 const r=seed(48183)
 let shore=loop(1);reef=loop(2)
 landscape=stamp(U,V,c=>{
  box(0,0,U,V,grad(-230,-210,U,V,'#14375b','#206881','#165873','#143552'))
  for(let i=0;i<124;i++){
   const x=r(U),y=r(V),z=r(83,440)
   glow(x,y,z,['#00ab9063','#027a9459','#17436b87','#279c9b4a','#02275643'][i%5],'#19818500')
  }
  for(let i=0;i<19521;i++){
   const x=r(U),y=r(V),u=r(.5,3.36),v=r(3,108),t=i%4
   dot(x,y,v,u,['#66d9c309','#5cbfc30d','#09356b0e','#062c470f'][t],undefined)
  }
  for(let [w,col]of [[309,'#32ad9926'],[220,'#219c9549'],[160,'#0da59444'],[117,'#58d1ac56'],[83,'#35bfb5a6'],[54,'#57cebdba'],[35,'#8fd6b4a5'],[21,'#d3e4b5da']])path(shore,0,col,w)
  for(let j=0;j<2400;j++){
    let x=r(U),y=r(V)
    dot(x,y,r(5,28),[.54,.87,1.23][j%3],j%5?'#b4f2d926':'#d3ffe56e')
    if(j%11===0)foam(x,y,r(13,38),r(2,7),'#c6ffff77')
  }
  // A narrow line of foam, cut stone and a lip of pale beach.
  for(let [w,col]of [[18,'#7cbb9f'],[13,'#edffe3'],[9,'#368882'],[4,'#294048']])path(shore,0,col,w)
  path(shore,'#f3cd7a')
  inside(c=>{
    c.clip(shore)
    for(let [w,col]of [[58,'#ba924e'],[51,'#4c674a'],[40,'#fcdf91'],[19,'#efc478'],[6,'#f9eca6']])path(shore,0,col,w)
    let row=0
    for(let [x,y,rx,ry]of g.islands){
     let salt=row===9||row===10,swamp=row===18||row===19
     for(let n=0;n<6;n++){
       let size=(.89-n*.105)*P
       let ps=Array.from({length:92},(_,j)=>{
        let q=T*j/92,m=size*(.93+.063*cos(q*7+row*.32)+.084*sin(q*4+x)+.06*cos(q*15+rx)+r(.04))
        return [(x+.5)*P+m*rx*cos(q),(y+.5)*P+m*ry*sin(q)-n*6]
       })
       shape(ps,(salt?['#e4a666','#fff5cb','#d28e6c','#fcb084','#f5cd85','#ffeabe']:swamp?['#caa45f','#b7ab4b','#cea44d','#e8c361','#dcc36b','#d2d276']:['#a6b34b','#91a747','#638d42','#427744','#2a6046','#224943'])[n])
     }
     row++
    }
    for(let i=0;i<35044;i++){
     let x=r(U),y=r(V)
     dot(x,y,r(.8,3.6),r(.54,2.14),i%2?'#fff5b867':'#8957294d')
    }
  })
  for(let v=0;v<g.H;v++)for(let u=0;u<g.W;u++){
   const m=g.cell(u,v),x=(u+.5)*P,y=(v+.5)*P
   if(m===0){
     for(let dir=0;dir<4;dir++){
      const [dx,dy]=[[1,0],[0,-1],[-1,0],[0,1]][dir]
      if(g.cell(u+dx,v+dy)!==1)continue
      for(let i=0;i<5;i++){
       const k=r(-26,26),z=r(10,22)
       breakers.push([x+dx*z-dy*k,y+dy*z+dx*k,dir])
       if(i%2===0)dot(x+dx*z+dy*k,y+dy*z-dx*k,r(2,7),r(2,4),'#0a86837a')
      }
     }
     continue
   }
   if(m!==1)continue
   const warm=v<4&&abs(u-24)<5||v>22&&u>35
   const near=g.cell(u+1,v)!==1||g.cell(u,v+1)!==1||g.cell(u,v-1)!==1||g.cell(u-1,v)!==1
   if(near){
     if(r()<.66)cliff(x+r(-13,13),y+r(3,22),r,r(13,33),warm)
     for(let j=0;j<3;j++){
       let z=x+r(-14,13),a=y+r(-2,22)
       if(!warm)bush(z,a,r(5,19),r)
       else for(let m=0;m<11;m++)line([[z+r(-7,7),a],[z+r(-13,13),a-r(5,23)]],m%2?'#cd7133':'#fcba4f',1.87)
     }
   }else if(!warm){
    if(r()<.2)cliff(x,y+r(22),r,r(32,72))
    for(let j=0;j<5;j++){
     let q=x+r(-27,26),t=y+r(-14,26),h=r(24,81)
     if(j===0&&r()<.54)bush(q,t,h*.61,r)
     else{
      dot(q+6,t,h*.39,h*.14,'#0f302d6b')
      H.pine(q,t,h,['#184342','#13363b','#1a5046','#315d3e'][j%4],j%3?'#699144':'#95ad4e',u*3700+v*76+j,r(-.081,.045))
     }
    }
   }else if(r()<.43)cliff(x,y,r,45,true)
  }
  for(let i=0;i<6;i++){let [x,y]=Passage.place(i);landmark(i,(x+.5)*P,(y+.5)*P)}
  for(let [u,v]of [[14,16],[6,23],[39,4],[21,10],[44,19]])H.cottage((u+.5)*P,(v+.5)*P,.69,Math.round(v%2))
  for(let i=0;i<75;i++){const y=r(3,29)*P,x=P*(32-.55*sin(y/P*.61)+r(-1,1));if(g.cell(floor(x/P),floor(y/P))===2)micro.push([x,y])}
  for(let i=0;i<3014;i++){
    let x=r(U),y=r(V)
    if(g.cell(floor(x/P),floor(y/P))===0)spray.push([x,y,r(18,51)])
  }
 })
}
function bank(high){
 if(mini[high])return mini[high]
 let w=P*7
 return mini[high]=stamp(w,V,c=>{at(-28*P,0,()=>{
   path(reef,high?'#79dfc482':'#dca655',high?'#efffd768':'#e5fbdc',5)
   inside(c=>{
    c.clip(reef)
    if(!high)path(reef,'#f2cd82','#f6e7aa',14)
    const r=seed(8989)
    for(let i=0;i<1600;i++){
      let x=r(29*P,35*P),y=r(V)
      dot(x,y,r(1,13),r(.5,2),high?'#eefff462':i%3?'#fff4c492':'#bb743759')
    }
    for(let [x,y]of micro)for(let k=0;k<4;k++)foam(x,y+k*5,24,3,high?'#e6fff7b5':'#b8793567')
   })
   for(let y=3;y<30;y+=3)for(let x=28;x<=35;x++)if(g.cell(x,y)===2&&g.cell(x-1,y)!==2){
    const a=x*P+14,b=(y+.5)*P
    line([[a,b],[a,b-34]],'#7b4932',2)
    shape([[a,b-35],[a+19,b-29],[a,b-24]],high?'#fff3c2':'#c23120')
    dot(a,b,7,3,'#6b552b')
   }
 })})
}
function paint(t,high,cx,cy){
 if(!landscape)build()
 // Border is deliberately navigable-looking only on the inside.
 box(0,0,1280,720,down(0,720,'#112739','#254d56','#102335'))
 for(let i=-55;i<155;i++)line([[i*17,0],[i*17+720,720]],'#ffd88a1f')
 at(-cx,-cy,c=>{
  edge(-7,-7,U+14,V+14,'#ebbb68',2.3);edge(-14,-14,U+28,V+28,'#ebbb686b',1.5)
  pic(landscape,0,0)
  if(cx+1280>P*28&&cx<35*P)pic(bank(high),28*P,0)
  for(let [x,y,d]of breakers){
   if(x<cx-22||x>cx+1300||y<cy-33||y>cy+753)continue
   const l=5.4*sin(t*1.51+x*.16+y*.23)
   const p=d===1||d===3
   dot(x+(p?0:l),y+(p?l:0),5+l*.5,1.38,'#eeffda97',d*pi/2+pi/2)
  }
  for(let [x,y,k]of spray){
    if(x<cx-43||x>cx+1288||y<cy||y>cy+720)continue
    let op=sin(t*2+x+y)
    if(op>.16)foam(x+op*5,y,k,op*3.8,op>.9?'#d6fffab0':'#93e8d56a')
    if(op>.985)star(x,y,5.5,'#fff4bfbf')
  }
  const p=P*39.5-64,q=P*9.5-235
  if(p>cx-150&&p<cx+1420&&q>cy-90&&q<cy+720)H.beam(p,q,t,257)
 })
}
return {P,U,V,paint,mill,docks,landmark,bush}
})()
