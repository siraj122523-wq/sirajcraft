function homePoint(){return world.origin||(world.coast?[127.5,15.62,198.5]:world.v2?[128.5,15.62,129.5]:[24.5,7.62,29.5])}
function toggleHero(){
 data.showHero=view3=!view3;save()
 if($('camera'))$('camera').classList.toggle('on',view3)
 if(playing)hint(view3?'إظهار الشخصية':'منظور اللاعب')
}
let musicBus,surfBus,wind,melody,startMusic=0,barIndex=0
function beginAudio(){
 if(!ac)ac=new AudioContext()
 if(ac.state==='suspended')ac.resume()
 if(musicBus)return
 musicBus=ac.createGain();musicBus.gain.value=0;musicBus.connect(ac.destination)
 surfBus=ac.createGain();surfBus.gain.value=0;surfBus.connect(ac.destination)
 const buffer=ac.createBuffer(1,ac.sampleRate*5,ac.sampleRate),a=buffer.getChannelData(0)
 for(let j=0;j<a.length;j++)a[j]=Math.random()*2-1
 let waves=ac.createBufferSource();waves.buffer=buffer;waves.loop=true
 wind=ac.createBiquadFilter();wind.type='lowpass';wind.frequency.value=620;waves.connect(wind);wind.connect(surfBus);waves.start()
 setInterval(track,180)
}
function pluck(note,at,length,volume){
 let f=220*2**((note-57)/12)
 for(let i of [1,2,3]){
 let oscillator=ac.createOscillator(),gain=ac.createGain()
 oscillator.frequency.value=f*i;gain.gain.setValueAtTime(0,at)
 gain.gain.linearRampToValueAtTime(volume/i**2,at+.026)
 gain.gain.exponentialRampToValueAtTime(.00005,at+length/i)
 oscillator.connect(gain);gain.connect(musicBus);oscillator.start(at);oscillator.stop(at+length/i+.05)
 }
}
function track(){
 if(!musicBus||ac.state!=='running')return
 let n=ac.currentTime,active=playing&&!document.hidden
 musicBus.gain.setTargetAtTime(active?(data.music??0)/100:0,n,.12)
 let near=0
 if(active&&data.waves===true){
 let x=round(cam.position.x),z=round(cam.position.z)
 for(let i=-8;i<=8;i+=4)for(let j=-8;j<=8;j+=4)if(get(x+i,12,z+j)===27)near=Math.max(near,1-Math.hypot(i,j)/14)
 }
 surfBus.gain.setTargetAtTime(near*(.045+.018*Math.sin(n*1.22)+.012*Math.cos(n*1.96)),n,.44)
 wind.frequency.setTargetAtTime(845+325*Math.sin(n*1.22),n,.5)
 if(!active||!data.music)return
 if(startMusic<n)startMusic=n+.06
 let score=[[50,57,62,65,69,72,69,65],[46,53,65,69,70,69,65,62],[48,55,64,67,72,76,74,72],[45,52,69,67,65,64,61,57],[50,57,65,69,74,76,74,69],[43,50,62,65,67,70,69,65],[46,53,65,69,72,70,69,65],[45,52,64,67,65,64,61,62]]
 while(startMusic<n+.4){
 let i=barIndex%8,m=score[Math.floor(barIndex/8)%8],t0=startMusic
 if(i===0){pluck(m[0]-12,t0,4,.107);pluck(m[1],t0+.07,3.5,.061)}
 if(i>=2&&barIndex%16!==15){pluck(m[i],t0,2,.075);pluck(m[i],t0+.29,1.2,.013)}
 barIndex++;startMusic+=.42
 }
}
function audioOptions(){
 const slider=(id,l)=>'<label>'+l[lang]+' <input id="'+id+'" type="range" min="0" max="100" value="'+data[id]+'" oninput="data[this.id]=+this.value;this.nextElementSibling.textContent=this.value+String.fromCharCode(37);save()"><output>'+data[id]+'%</output></label>'
 return '<div class="mix">'+slider('steps',['صوت الخطوات','Steps','Adımlar','Pas','Pasos'])+slider('music',['الموسيقى','Music','Müzik','Musique','Música'])+btn(['الأمواج','Waves','Dalgalar','Vagues','Olas'][lang]+(data.waves?' ✓':' ✕'),'data.waves=!data.waves;save();if(world)controls();else settings()')+'</div>'
}
function costume(){
 let gold=0xffb52e,brown=0x6b3418
 cube(avatar,0,.94,-.32,.54,.58,.27,brown)
 cube(avatar,0,1.2,-.345,.62,.18,.28,0xd0a06b)
 cube(avatar,0,.94,-.465,.16,.16,.035,gold).rotation.z=.78
 cube(avatar,0,.93,-.482,.09,.09,.026,0x0b9089)
 cube(avatar,0,1.64,-.24,.63,.43,.14,0x291b17)
 for(let i=-2;i<=2;i++)cube(avatar,i*.137,1.93+Math.cos(i)*.04,.03,.185,.16,.57,0x372219).rotation.z=i*.32
 for(let i of [-1,1]){
 cube(avatar,.22*i,1,-.46,.043,.49,.03,0xcc8541)
 cube(avatar,.17*i,.12,.035,.28,.21,.36,0x512910)
 }
 avatar.scarf=cube(avatar,.38,.95,-.31,.17,.78,.085,gold);avatar.scarf.rotation.z=.37
 cube(avatar,-.52,.71,.09,.11,.21,.11,0xcc8840)
 let lamp=cube(avatar,-.54,.48,.08,.3,.34,.3,gold);lamp.material=materials[17].clone();lamp.material.vertexColors=false
 cube(avatar,-.54,.66,.08,.23,.09,.23,0x008885)
}

// Heel and toe contacts, plus a short surface-specific sole scuff.
let footIndex=0
const samples=new Map()
function footstep(id,force=1){
 if(!ac||ac.state!=='running'||!data.steps||document.hidden)return
 const material=([12,13,29,31,33,41,78].includes(id)||isWood(id))?'wood':[0,14,38,40].includes(id)?'grass':[2,4].includes(id)?'sand':[1,3].includes(id)?'gravel':'stone'
 const [pitch,cut,grit,ring]={
 wood:[166,1300,.17,.07],grass:[107,3000,.54,.022],sand:[98,1900,.65,.019],gravel:[125,3400,.64,.028],stone:[205,2600,.24,.039]
 }[material]
 const variant=(footIndex++%2)+2*Math.floor(Math.random()*3),key=material+variant
 if(!samples.has(key)){
  let rate=ac.sampleRate,buf=ac.createBuffer(1,Math.floor(.29*rate),rate),out=buf.getChannelData(0)
  let f=pitch*(.958+.017*variant),low=0,high=0,body=0,crackle=0
  let delay=.064+.005*variant
  for(let j=0;j<out.length;j++){
   let t=j/rate,v=Math.random()*2-1
   low+=(v-low)*(1-Math.exp(-6.28*cut/rate))
   high+=(low-high)*(1-Math.exp(-6.28*550/rate))
   body+=(v-body)*(1-Math.exp(-6.28*290/rate))
   if(Math.random()<120/rate)crackle=Math.random()
   crackle*=Math.exp(-120/rate)
   let y=0
   for(let time of [t,t-delay]){
    if(time<0)continue
    let env=Math.min(1,time/.003)*Math.exp(-time/ring)
    let knock=Math.sin(6.283*f*time)+.53*Math.sin(6.283*f*1.604*time)
    y+=(time===t?1:.54)*env*(body*1.9+knock*.145+(low-high)*.32)
   }
   let rustle=(low-high)*grit*(.34+crackle)*Math.sin(Math.PI*t/.29)**2*Math.exp(-t*5)
   out[j]=(y+rustle)*Math.min(1,(.29-t)*100)
  }
  samples.set(key,buf)
 }
 let src=ac.createBufferSource(),vol=ac.createGain()
 src.buffer=samples.get(key);src.playbackRate.value=.96+Math.random()*.08
 vol.gain.value=.61*force*data.steps/100
 src.connect(vol);vol.connect(ac.destination);src.start()
}
