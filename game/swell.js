/* Natural foley generated on the first gesture. All transients are short filtered noise bursts or a single resonating object. */
const Swell=(()=>{
let a,gain,wind,rain,sea,hiss=false,mute=false,noise,last=0
function level(){if(gain)gain.gain.setTargetAtTime(mute||document.hidden?0:.48,a.currentTime,.043)}
function node(kind,cut,q,base){
 const s=a.createBufferSource(),filter=a.createBiquadFilter(),v=a.createGain()
 s.buffer=noise;s.loop=true;filter.type=kind;filter.frequency.value=cut;filter.Q.value=q
 v.gain.value=base;s.connect(filter);filter.connect(v);v.connect(gain)
 return {s,v,filter}
}
function init(){
 try{
  if(a){if(a.state==='suspended')a.resume().catch(()=>{});return}
  const audio=window.AudioContext||window.webkitAudioContext
  if(!audio)return
  a=new audio();gain=a.createGain();gain.gain.value=0;gain.connect(a.destination)
  noise=a.createBuffer(1,Math.floor(a.sampleRate*3.823),a.sampleRate)
  let v=noise.getChannelData(0),rng=Quill.seed(27007)
  for(let i=0;i<v.length;i++)v[i]=rng(-1,1)
  sea=node('lowpass',368,.77,.34);wind=node('bandpass',713,.72,.118);rain=node('highpass',6400,.6,0)
  sea.s.start();wind.s.start(0,1.2);rain.s.start(0,2.1)
  level()
 }catch{mute=true}
}
function tick(t,wet=false,sub=false,sail=false){
 if(!a||mute||!sea||t-last<.19)return
 last=t
 let p=a.currentTime,swash=.5+.5*Math.sin(t*1.5+.24*Math.sin(t*.35))
 wind.filter.frequency.setTargetAtTime(sub?151:437+swash*493,p,.36)
 wind.v.gain.setTargetAtTime(sub?.045:.04+swash*.078+(sail?.054:0),p,.18)
 sea.filter.frequency.setTargetAtTime(sub?104:248+swash*323,p,.31)
 sea.v.gain.setTargetAtTime(.17+swash*.24,p,.21)
 rain.v.gain.setTargetAtTime(wet&&!sub?.037:0,p,.23)
}
const bank={
 tap:[.064,902,3.51,.48],clack:[.116,1325,6.7,.74],step:[.109,295,1.4,.52],
 splash:[.73,2692,.78,.29],fish:[.176,592,10,.91],latch:[.72,1525,27,.62],
 wave:[1.42,714,.85,.42],reef:[.33,209,1.7,.96],seal:[1.16,1229,45,.71],
 rustle:[.239,2124,1.94,.19],beacon:[1.16,902,36,.84]
}
function play(key,v=0){
 if(mute||!a||!noise)return
 let [d,f,q,h]=bank[key]||bank.tap
 if(key==='breath'){d=.326;f=[284,446,699,949][v%4];q=11;h=1.24}
 const now=a.currentTime,{s,v:k,filter}=node('bandpass',f,q,.0001)
 k.gain.setValueAtTime(.0001,now)
 k.gain.linearRampToValueAtTime(h,now+Math.min(.081,d*.166))
 k.gain.exponentialRampToValueAtTime(.0001,now+d)
 filter.frequency.exponentialRampToValueAtTime(f*(key==='fish'?2.08:key==='seal'?.977:.74),now+d*.92)
 s.start(now,now%2);s.stop(now+d+.08)
}
document.addEventListener('visibilitychange',level)
return {init,tick,play,toggle:()=>{mute=!mute;level();if(!mute)play('tap')},muted:()=>mute}
})()
