const $=id=>document.getElementById(id), menu=$('menu'),ui=$('ui'),hud=$('hud')
let data=JSON.parse(localStorage.getItem('siraj1-login-test86')||'{"lang":0,"sound":true,"worlds":[]}'),lang=data.lang
if(data.steps==null){data.steps=65;data.music=0;data.waves=false}
let screenName,mode,hard,area,ac,timer,modern=1,sprintOn=false
const attr=s=>String(s??"").replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const t=n=>strings[n].split('|')[lang],btn=(label,fn,c='')=>'<button class="'+c+'" onclick="'+attr(fn)+'">'+label+'</button>'
const esc=s=>String(s||"").replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function sound(freq,len=.09){
 if(!data.sound||!ac)return
 let osc=ac.createOscillator(),gain=ac.createGain()
 osc.frequency.value=freq;osc.frequency.exponentialRampToValueAtTime(freq*.5,ac.currentTime+len)
 gain.gain.value=.09;gain.gain.exponentialRampToValueAtTime(.001,ac.currentTime+len)
 osc.connect(gain);gain.connect(ac.destination);osc.start();osc.stop(ac.currentTime+len)
}
document.addEventListener('pointerup',beginAudio)
function save(){
 if(world&&cam&&screenName!=="loading"){world.flying=fly;world.pos=cam.position.toArray();world.yaw=cam.rotation.y;world.pitch=cam.rotation.x}
 saveOnlineProfile();try{localStorage.setItem('siraj1-login-test86',serializeGame86())}catch(e){alert(lang?'Storage full':'لم يتم الحفظ، مساحة التخزين ممتلئة')}
}
setInterval(()=>{if(playing)save()},4000)
function stop(){ui.style.backgroundImage='';ui.classList.remove('loading','pause-theme','furnace-screen','world-list-screen','new-world-screen','death-screen079');press=null;playing=false;joy=[0,0];keys={};hud.hidden=true;clearTimeout(timer)}
function home(){if(typeof stopDisc93==='function')stopDisc93();
 leaveOnline();stop();screenName='home';world=null;menu.hidden=false;ui.hidden=true
 document.documentElement.dir=lang?'ltr':'rtl'
 menu.className=lang?'':'ar'
 menu.innerHTML=['worlds()','friends()','modStore()','settings()'].map((fn,i)=>'<button style="top:'+(41+i*14)+'%" onclick="'+fn+'">'+t(i)+'</button>').join('')+ '<div class="home-character078" aria-hidden="true"></div><div class="home-lantern078" aria-hidden="true"></div><button id="googleLogin078" onclick="accountScreen()">G &nbsp; تسجيل الدخول</button><span id="homeVersion076" dir="ltr">v'+esc(globalThis.SIRAJ_RELEASE?.version||'0.7.9')+'</span><span id="friendBadge076" class="menu-friend-badge076" hidden onclick="friendDirectory()" role="button" aria-label="طلبات صداقة جديدة"></span>';
 if(typeof renderSocialCount076==='function'){renderSocialCount076();if(data.introSeen)refreshFriends076(false)}
}
function panel(name,title,body){
 stop();screenName=name;menu.hidden=true;ui.hidden=false
 ui.innerHTML='<section><header>'+title+btn('←','goBack()')+'</header>'+body+'</section>'
}
function info(i){panel('info',t(i),'<p>'+t(24+i)+'</p>'+(i===2?'<p>🛋️　 🚙　 🐉</p>':''))}
function settings(){
 panel('settings',t(3),btn("🎮","controls()")+' '+btn('👤 ملفي الشخصي و ID','nameSettings()')+'<small>'+esc(playerName())+'</small><small>الإصدار '+esc(globalThis.SIRAJ_RELEASE?.version||'0.7.9')+' • '+esc(globalThis.SIRAJ_RELEASE?.status||'تحديثات تلقائية')+'</small>'+'<small>الخصوصية: عند الاتصال بالخادم تُرسل هوية اللاعب العامة وحالة اللعب (فردي، أونلاين أو القائمة) لإحصاءات الإدارة.</small>'+audioOptions()+'<div class="row">'+languages.map((l,i)=>btn(l,'language('+i+')',lang===i?'on':'')).join('')+'</div><p>'+btn(['المؤثرات','Effects','Efektler','Effets','Efectos'][lang]+(data.sound?' 🔊':' 🔇'),'data.sound=!data.sound;save();settings();sound(500)')+'</p>')
}
function language(i){data.lang=lang=i;save();home();settings()}
function worlds(){
 panel('worlds',t(0),btn('＋ '+t(4),'createForm()','gold')+' '+btn('استيراد','pickSave()')+'<input type=file hidden id=upload accept="application/json" onchange="restore(this.files[0])">'+data.worlds.map((w,i)=>'<div class="row">'+btn('▶ '+esc(w.name)+'<small>'+(w.mode===3?'مشاهد':t(6+w.mode))+' · '+t(12+w.hard)+'</small>','launch(data.worlds['+i+'])')+'<button style="flex:0" onclick="removeWorld('+i+')">×</button></div>').join(''))
}
function removeWorld(i){
 panel('remove',t(31),'<p>'+esc(data.worlds[i].name)+'</p>'+btn('✓','data.worlds.splice('+i+',1);save();worlds()')+' '+btn('×','worlds()'))
}
function createForm(){
 mode=0;hard=0;area=0;modern=0
 panel('new',t(4),'<small>1,000,000,000 × 1,000,000,000　🌊</small>'+'<input id="name" maxlength="30" placeholder="'+t(5)+'"><div class="row" id="modes"></div><div class="row" id="diff"></div><label>رقم العالم (Seed)<input id="worldSeed" inputmode="numeric" maxlength="10" placeholder="عشوائي عند تركه فارغاً"></label>'+btn("رقم عشوائي","randomSeed(\'worldSeed\')")+''+btn(t(17),'createWorld()','gold'))
 choices()
}
function choices(){
 $('modes').innerHTML=[0,1,2,3].map(i=>btn(i===3?'👁 مشاهد<small>استكشاف دون بناء</small>':['⛏ ','✦ ','💔 '][i]+t(i+6)+'<small>'+t(i+9)+'</small>','mode='+i+';choices()',mode===i?'on':'')).join('')

 $('diff').innerHTML=[0,1].map(i=>btn(t(12+i),'hard='+i+';choices()',i===hard?'on':'')).join('')
}
function hint(msg,ms=1800){clearTimeout(timer);$('note').textContent=msg;timer=setTimeout(()=>{if($('note'))$('note').textContent=''},ms)}
function goBack(){
 if(typeof googleAttempt86!=="undefined"&&googleAttempt86)return true;
 if(screenName==='death079')return true;
 if(screenName==="loading")return true;if(playing)pause()
 else if(['friends','createServer','joinServer','myServers','serverConfig','friendDirectory'].includes(screenName)){if(screenName==='friendDirectory'&&world?.onlineId){resume();pause()}else if(screenName==='friends')home();else friends()}
 else if(screenName==='gifts')modStore()
 else if(screenName==='account'||screenName==='mods'||screenName==='shop'){if(world)resume();else home()}
 else if(screenName==='playerName'){if(world)controls();else settings()}
 else if(screenName==='welcome'||screenName==='introName'){introName();return true}
 else if(screenName==='home')return false
 else if(['new','remove','lost','rename'].includes(screenName))worlds()
 else if(world)resume()
 else home()
 return true
}
function suspendGame(){if(playing)pause();else if(world&&screenName!=='loading')save();if(ac)ac.suspend()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspendGame()})
const swatches=[]
const tile=i=>'<b class="tile" style="background:'+blocks[i][2]+' url('+(swatches[i] ||= materials?.[i]?.map?.image?.toDataURL?.()||'')+') center/cover"></b>'
function createWorld(){
 if(!validSeedInput("worldSeed"))return hintSeed("worldSeed");
 let w={name:$('name').value.trim()||t(4)+' '+(data.worlds.length+1),v2:true,v3:true,v4:true,coast:true,large:true,worldSize:WORLD_EDGE,modern:0,mode,hard,hp:10,food:10,light:true,seed:seedInput("worldSeed"),edits:{},pos:[127.5,15.62,198.5],pitch:-.14,yaw:3.43}
 data.worlds.unshift(w);save();launch(w)
}
const waitFrame=()=>new Promise(r=>setTimeout(r,45))
async function launch(w){
 panel('loading','🏮 '+esc(w.name),'<progress id="load" max="100" value="5"></progress><p id="stage">تجهيز العالم</p><small>المس للبناء • اضغط مطولاً للتكسير • اسحب للنظر</small>')
 ui.classList.add('loading')
 ui.style.backgroundImage='linear-gradient(90deg,#02212b11,#01192044),url(art'+(w.coast&&w.pos[2]>175?0:w.pos[1]>34?5:2)+'.webp)'
 await waitFrame()
 try{
 if(!renderer)init()
 if(!w.slots){
 w.slots=Array(36).fill(null);w.slot=0;w.clock=0;w.xp=0;w.boxes={};w.dead={};w.doors={};w.crops={};w.ovens={};w.pets={};w.seen={}
 if(!w.v2){let edits={};for(let k in w.edits)edits[key(k%64,k>>12,(k>>6)%64)]=w.edits[k];w.edits=edits}
 }
 if(w.v2&&!w.v3&&w.worldSize!==EDGE){let stride=w.large?625:16,seen={};for(let k in w.seen)seen[k%stride+STRIDE*Math.floor(k/stride)]=1;w.seen=seen;w.large=true;w.worldSize=EDGE}world=w;w.beds??={};w.origin??=w.coast?[127.5,15.62,198.5]:w.v2?[128.5,15.62,129.5]:[24.5,7.62,29.5]
 ensureEquipment(w);if(w.bag){w.bag.forEach((n,i)=>{if(n)add(i,n)});delete w.bag}
 if(creative()&&!w.slots.some(Boolean))[0,6,8,13,17,29,30,31,32].forEach((id,i)=>w.slots[i]=[id,1,0])
 $('load').value=22;$('stage').textContent='توليد التضاريس والكهوف';await waitFrame()
 clearChunks();generate();clearDropMeshes();loadActors()
 $('load').value=62;$('stage').textContent='تجهيز القرى والمباني';await waitFrame()
 if(w.v5&&!w.initialSpawn){initNewSpawn(w)}cam.position.fromArray(w.pos);cam.rotation.set(w.pitch,w.yaw,0,'YXZ')
 while(collides(cam.position)&&cam.position.y<66)cam.position.y++
 fly=w.mode===3||!!w.flying&&(creative()||['dragon','glider','wings'].includes(w.ride));ground=crouch=running=guarding=false;view3=!!data.showHero;beat=step=vy=0;lastJump=-10000;air=modValue('deepbreath',24);damageWait=1
 updateChunks(true);if(!chunks.size)throw Error('تعذر تجهيز أجزاء العالم');$('load').value=100;$('stage').textContent='جاهز';await waitFrame()
 resume();restoreDrops();if(w.deathPending079&&!w.onlineId){deathScreen079();return}if(data.introSeen)refreshFriends076(false);hint(w.coast?'🌊 '+size.toLocaleString('en-US')+' × '+size.toLocaleString('en-US')+' • 📷 لإظهار الشخصية':'اسحب للنظر',2500);save()
 }catch(e){world=null;panel('info','تعذر فتح العالم',esc(String(e))+'<small>تحقق من دعم WebGL وتحديث Android System WebView</small>')}
}
function die(){
 let w=world;if(!w.onlineId&&held()===totem89&&take(totem89)){w.hp=10;flash91();damageWait=5;hotbar();save();hint("أنقذك التوتم");return}
 if(!w.onlineId&&!w.deathResolving079){w.deathPending079=true;save();return deathScreen079()}
 if(w.mode===2&&w.onlineId){w.eliminated=true;save();leaveOnline();world=null;panel('friends','انتهى دورك في الهاردكور','<p>يبقى السيرفر متاحًا لبقية اللاعبين.</p>'+btn('عودة','friends()'));return}
 if(w.mode===2&&!w.onlineId){w.hardcoreEnded079=true;w.mode=3;w.allowCommands079=false;w.hp=10;fly=true;w.flying=true;save();resume();return}
 if(!creative()&&(w.onlineId||!rule079('keep_inventory'))){
 let x=clamp(round(cam.position.x),worldMin("x"),worldMax("x")-1),z=clamp(round(cam.position.z),worldMin("z"),worldMax("z")-1),y=clamp(round(cam.position.y-1),worldBottom()+1,H-1)
 while(y<H-1&&!pass(get(x,y,z)))y++
 let k=key(x,y,z);change(x,y,z,33);w.boxes[k]=[...w.slots,...(w.armorSlots||[]),w.shield,w.offhand,...(w.craft2||[]),...(w.craft3||[])].filter(Boolean);w.slots.fill(null);w.armorSlots=Array(4).fill(null);w.armor=false;w.shield=w.offhand=null;w.craft2=Array(4).fill(null);w.craft3=Array(9).fill(null);w.grave=[x,y,z]
 }
 cam.position.fromArray(homePoint())
 while(collides(cam.position)&&cam.position.y<66)cam.position.y++
 w.hp=w.food=10;air=24;damageWait=4;vy=0;hotbar();save();hint(t(30)+' '+(w.grave||[]).join(' / '))
}
function pause(){
 if(!playing)return;captureWorldThumbnail();save();panel('pause','إيقاف مؤقت','<div class="pause-world">'+esc(world.name)+'</div><div class="pause-actions">'+btn('▶　 متابعة اللعب','resume()','gold')+btn('⚙　 الإعدادات','controls()')+btn('👥　 دعوة صديق','inviteFromPause078()')+btn('▣　 حفظ العالم','save();pauseSaved()')+btn('↪　 خروج','save();home()')+'</div><button class="pause-more" onclick="pauseExtras()">مزيد من الخيارات</button>');
 ui.classList.add('pause-theme');if(ui.firstElementChild?.classList)ui.firstElementChild.classList.add('pause-menu');
}
function pauseSaved(){let e=$('savedNote');if(e)e.remove();let q=document.createElement('small');q.id='savedNote';q.textContent='تم حفظ العالم على الجهاز';ui.firstElementChild?.append(q)}
function pauseExtras(){panel('pauseExtras','خيارات العالم','<div class="server-actions">'+btn('🗺 خريطة','mapView()')+btn('نمط اللعب','modeMenu073()')+btn('المودات','modStore()')+btn('إنزال الطيور','releaseBirds073();resume()')+btn('المغامرة','adventureGuide()')+btn('عوالم وكواكب','realmTravelMenu()')+btn('المهام','questScreen()')+btn('المظاهر','skinMarket()')+btn('علامات الخريطة','markerScreen()')+(world.onlineId?btn('حماية الأراضي','landScreen()')+btn('👥 الأصدقاء والدعوات','friendDirectory()'):'')+(world.ride?btn('نزول','dismount();resume()'):'')+btn('📷 منظور','toggleHero();resume()')+(creative()?btn('☀','setTime(0)')+btn('☾','setTime(1)'):'')+(world.mode===2||world.onlineId?'':btn('تصدير','backupWorld()'))+'</div>')}
function controls(){
 panel('controls','إعدادات التحكم',qualityOptions()+audioOptions()+btn(data.dpad?'أزرار الاتجاه ✓':'عصا التحكم ✓','data.dpad=!data.dpad;save();controls()')+' '+btn(data.crosshair?'علامة + ✓':'علامة + ✕','data.crosshair=!data.crosshair;save();controls()')+' '+btn('مكان القفز: '+(data.jumpSide==='left'?'يسار':data.jumpSide==='right'?'يمين':'تلقائي'),'cycleJumpSide()')+' '+btn('استعادة الافتراضي','resetControlOptions()')+'<p>حجم زر القفز <input type="range" min="70" max="140" value="'+(data.jumpScale||100)+'" onchange="data.jumpScale=+this.value;save()"></p><p>ارتفاع زر القفز <input type="range" min="4" max="32" value="'+(data.jumpHeight||6)+'" onchange="data.jumpHeight=+this.value;save()"></p><p>حجم الحركة <input type="range" min="65" max="125" value="'+(data.moveScale||100)+'" onchange="data.moveScale=+this.value;save()"></p>'+btn('👤 ملفي الشخصي و ID','nameSettings()')+' '+btn('⇄ تبديل الجهة','data.left=!data.left;save();controls()')+' '+btn('XYZ '+(data.coords===false?'✕':'✓'),'data.coords=data.coords===false;save();controls()')+' '+btn(['المؤثرات','Effects','Efektler','Effets','Efectos'][lang]+(data.sound?' 🔊':' 🔇'),'data.sound=!data.sound;save();controls()')+
 ['حساسية النظر','مدى الرؤية','حجم الأزرار','شفافية الأزرار'].map((s,i)=>{let [k,min,max,v]=[['sense',1,6,3],['range',1,3,2],['scale',75,115,100],['opacity',40,100,90]][i];return '<p>'+s+' <input type="range" min="'+min+'" max="'+max+'" value="'+(data[k]||v)+'" onchange="data.'+k+'=+this.value;save()"></p>'}).join(''))
}
function qualityOptions(){
 let q=data.quality??1
 return '<p>'+['الدقة','Quality'][lang?1:0]+' '+['منخفضة','متوسطة','عالية'].map((n,i)=>btn(n,'setQuality('+i+')',q===i?'on':'')).join(' ')+' '+btn('⤴ '+(data.autojump===false?'✕':'✓'),'data.autojump=data.autojump===false;save();controls()')+'</p>'
}
function setQuality(i){
 data.quality=i;save()
 if(renderer){renderer.setPixelRatio(pixelRatio());renderer.setSize(innerWidth,innerHeight)}
 controls()
}
function setTime(n){if(world.onlineId){rpc('command',{text:'/time '+(n?'night':'day')}).then(()=>resume()).catch(e=>alert(e.message));return}world.clock=Math.floor(world.clock/360)*360+(n?222:5);resume();hint(n?'☾':'☀')}
function mapView(){
 panel('map','🧭 '+size+' × '+size,'<canvas id="map" width="256" height="256"></canvas><small>⌂ '+(world.bed||world.pos).map(round).join(' / ')+'　 ☠ '+(world.grave||[]).join(' / ')+'</small>')
 let g=$('map').getContext('2d')
 let X=clamp(round(cam.position.x)-128,worldMin("x"),Math.max(worldMin("x"),worldMax("x")-256)),Z=clamp(round(cam.position.z)-128,worldMin("z"),Math.max(worldMin("z"),worldMax("z")-256))
 for(let x=X;x<Math.min(worldMax("x"),X+256);x+=2)for(let z=Z;z<Math.min(worldMax("z"),Z+256);z+=2)if(world.seen[region(x,z)]){
 let water=get(x,12,z)===27;g.fillStyle=water?'#12bbcc':blocks[get(x,surfaceY(x,z),z)]?.[2]||'#115';g.fillRect(x-X,z-Z,2,2)}
 for(let m of world.markers||[])if(m.realm===(world.realm||'main')){g.fillStyle='#ffc85c';g.fillRect(m.pos[0]-X-2,m.pos[2]-Z-2,5,5)}
 g.fillStyle='#ff3030';g.fillRect(cam.position.x-X-2,cam.position.z-Z-2,5,5)
}
const oldIcon=id=>gear[id]?['⛏','🪓','⚒','⚔','🛡'][gear[id].kind]+'<i style="color:'+blocks[id][2]+'">◆</i>':tile(id)
function legacyInventory(){
 let items=creative()?blocks.map((_,i)=>[i,1,0]):world.slots
 panel('bag',t(21)+' '+btn('⚒ صناعة', "station('hand')"),'<div class="grid">'+items.map((s,i)=>s&&s[0]!==35?btn(icon(s[0])+blockName(s[0])+(creative()?'':' ×'+s[1])+(gear[s[0]]?'<small>'+ (gear[s[0]].max-s[2])+'</small>':''),'selectItem('+i+')'):'').join('')+'</div>')
}
function selectItem(i){
 let a=world.slots,j=world.slot
 if(creative())a[j]=[i,1,0]
 else if(i<9)world.slot=i
 else [a[i],a[j]]=[a[j],a[i]]
 resume();hint(blockName(held()))
}
function choose(i){if(world.mode===3)return hint('وضع المشاهد');
 if(world.slot===i&&held()!=null)return useItem()
 world.slot=i;hotbar();if(held()!=null)hint(blockName(held()))
}
function hotbar(){
 if(world.mode===3){$('bar').innerHTML='<small>وضع المشاهد</small>';return}
 $('bar').innerHTML=world.slots.slice(0,9).map((s,i)=>btn(s?icon(s[0])+'<em>'+(creative()?'':s[1])+'</em>':'','choose('+i+')',world.slot===i?'on':'')).join('')+btn('▦','inventory()')
 $('guard').hidden=!world.shield
}
function clearMine(){if(outline)outline.visible=false;if($('progress'))$('progress').style.width='0'}
function resume(){
 ui.classList.remove('loading','pause-theme','furnace-screen','world-list-screen','new-world-screen','death-screen079');ui.style.backgroundImage='';ui.hidden=menu.hidden=true;hud.hidden=false;playing=true;screenName='play';guarding=false
 let control=(label,right,bottom,cmd,id='')=>'<button id="'+id+'" style="right:'+right+'%;bottom:'+bottom+'%" onclick="'+attr(cmd)+'">'+label+'</button>'
 hud.innerHTML='<div id="look"></div><div id="aim" '+(data.crosshair?'':'hidden')+'>+</div><button id="minimap" onclick="mapView()" aria-label="خريطة"><canvas id="miniCanvas" width="96" height="96"></canvas><span>N ↑</span></button><div id="status"></div><div id="wayMarkerHUD"></div><div id="note"></div><div id="stick"><i></i></div><div id="meters"><span id="life"></span><span id="food"></span></div><div id="xpTrack"><i id="xpFill"></i><b id="xpLevel"></b></div><div id="bar"></div><div id="progress"></div>'+
 control('Ⅱ',2,85,'pause()')+control('🏮',11,85,'world.light=!world.light;this.style.opacity=world.light?1:.45','lamp')+
 control('↑',3,6,'','up')+control('↓',3,30,'','down')+control('⇧',15,30,'','ascend')+control('🛡',3,48,'','guard')+control('↧',86,46,'toggleCrouch()','duck')+control('🏃',86,60,'toggleSprint()','sprint')+control('📷',2,68,'toggleHero()','camera')+control('💬',24,85,'chatPanel()','chatButton')
 $('camera').classList.toggle('on',view3);$('sprint').classList.toggle('on',sprintOn);if(sprintOn)running=true;$('lamp').style.opacity=world.light?1:.45;$('down').hidden=false;$('ascend').hidden=!(fly&&world.ride)
 hud.style.setProperty('--size',(data.scale||100)/100);hud.style.setProperty('--alpha',(data.opacity||90)/100)
 hud.classList.toggle('left',!!data.left);applyControlLayout(); hotbar();renderChatOverlay();clearMine();beat=0;miniMapCache=null;drawMiniMap(cam.position)
 let stick=$('stick'),look=$('look')
 function drag(el,move,end){
 let active=null,x,y
 el.onpointerdown=e=>{if(active!=null)return;active=e.pointerId;try{el.setPointerCapture(active)}catch(err){if(err.name!=="NotFoundError")throw err;return};x=e.clientX;y=e.clientY;move(e,0,0)}
 el.onpointermove=e=>{if(active!==e.pointerId)return;move(e,e.clientX-x,e.clientY-y);x=e.clientX;y=e.clientY}
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{if(active===e.pointerId){active=null;end()}}
 }
 if(data.dpad)bindDpad(stick);else drag(stick,e=>{
 let r=stick.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,n=Math.max(r.width*.32,Math.hypot(x,y))
 joy=[x/n,y/n];stick.firstChild.style.transform='translate('+joy[0]*73+'%,'+joy[1]*73+'%)'
 },()=>{joy=[0,0];stick.firstChild.style.transform=''})
 let start=-500
 stick.addEventListener('pointerdown',()=>{let n=performance.now();running=n-start<350||sprintOn;start=n})
 look.oncontextmenu=e=>e.preventDefault();look.onpointerdown=e=>{if(e.pointerType==="mouse"&&e.button===2)return tapWorld(aim(innerWidth/2,innerHeight/2));
 if(press)return
 try{look.setPointerCapture(e.pointerId)}catch(err){if(err.name!=="NotFoundError")throw err;return};press={center89:e.pointerType==="mouse",id:e.pointerId,x:e.clientX,y:e.clientY,start:performance.now(),h:e.pointerType==="mouse"||data.crosshair?aim(innerWidth/2,innerHeight/2):aim(e.clientX,e.clientY)}
 }
 look.onpointermove=e=>{
 let r=press;if(!r||r.id!==e.pointerId)return
 let x=e.clientX-r.x,y=e.clientY-r.y
 if(!r.drag&&Math.hypot(x,y)<7)return
 r.drag=true;if(!r.mining89)clearMine();let factor=(data.sense||3)*.83/innerHeight
 cam.rotation.y-=x*factor;cam.rotation.x=clamp(cam.rotation.x-y*factor,-1.53,1.53);r.x=e.clientX;r.y=e.clientY
 }
 look.onpointerup=look.onpointercancel=look.onlostpointercapture=e=>{
 let r=press;if(!r||r.id!==e.pointerId)return
 press=null;clearMine()
 if(e.type==='pointerup'&&held()===74){shootBow078(clamp((performance.now()-r.start)/950,.22,1));return}if(e.type==='pointerup'&&!r.drag&&!r.mining89&&performance.now()-r.start<290)tapWorld(r.h)
 }
 for(let id of ['guard','up','down','ascend']){
 $(id).onpointerdown=e=>{try{e.target.setPointerCapture(e.pointerId)}catch(err){if(err.name!=="NotFoundError")throw err;return};keys[id==='ascend'?'up':id]=true;if(id==='up'){if(world.ride){dismount();keys.up=false}else jump();$('down').hidden=false}if(id==='down'&&!fly&&get(round(cam.position.x),round(cam.position.y-1.4),round(cam.position.z))!==27)toggleCrouch();if(id==='guard')guarding=true}
 $(id).onpointerup=$(id).onlostpointercapture=$(id).onpointercancel=()=>{keys[id==='ascend'?'up':id]=false;if(id==='guard')guarding=false}
 }
}
onkeydown=e=>{if(!playing)return;keys[e.code]=true;if(e.code==='Space'&&!e.repeat){e.preventDefault();jump()};if(e.code.startsWith('Shift')&&!crouch&&!e.repeat)toggleCrouch();if(/^Digit[1-9]$/.test(e.code)){world.slot=+e.code.slice(-1)-1;hotbar()}if(e.code==='KeyR')keys.up=true;if(e.code==='KeyF')keys.down=true;if(e.code==='Escape')pause();if(e.code==='KeyE')inventory();if(e.code==='KeyT')chatPanel()}
onkeyup=e=>{keys[e.code]=false;if(e.code.startsWith('Shift')&&crouch)toggleCrouch();if(e.code==='KeyW'||e.code.startsWith('Control'))running=false;if(e.code==='KeyR')keys.up=false;if(e.code==='KeyF')keys.down=false}
home()
function backupWorld(){
 save()
 if(world.mode===2||world.onlineId)return
 let json=JSON.stringify({siraj:2,world})
 if(json.length>1800000)return panel('info','الملف كبير','')
 if(window.SirajFiles)SirajFiles.exportWorld(json)
 else{let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));link.download='SirajWorld.json';link.click()}
}
function pickSave(){$('upload').click()}
async function restore(file){
 if(!file)return
 try{
 if(file.size>2200000)throw 0
 let {world:w,siraj}=JSON.parse(await file.text(),(k,v)=>{if(['__proto__','constructor','prototype'].includes(k))throw 0;return v})
 if(siraj!==2||![0,1,3].includes(w.mode)||typeof w.name!=='string'||w.name.length>50||![0,1].includes(w.hard)||!Array.isArray(w.slots)||w.slots.length<36||w.slots.length>63||!Number.isInteger(w.slot)||w.slot<0||w.slot>8)throw 0
 const position=v=>Array.isArray(v)&&v.length===3&&v.every((n,i)=>Number.isFinite(n)&&(i===1?n>=-1050&&n<=H+4:n>=-WORLD_EDGE/2-256&&n<=WORLD_EDGE/2+256))
 if(!position(w.pos)||w.bed&&!position(w.bed)||w.grave&&!position(w.grave)||![w.yaw,w.pitch,w.seed,w.clock,w.hp,w.food,w.xp].every(Number.isFinite))throw 0
 const stack=s=>Array.isArray(s)&&s.length<=3&&s.length>=2&&s.every(Number.isInteger)&&blocks[s[0]]&&s[1]>0&&s[1]<=64
 if(w.shield&&!stack(w.shield)||w.offhand&&!stack(w.offhand)||w.slots.some(s=>s!==null&&!stack(s)))throw 0
 for(let [field,n] of [['armorSlots',4],['craft2',4],['craft3',9]])if(w[field]!=null&&(!Array.isArray(w[field])||w[field].length!==n||w[field].some(s=>s!==null&&!stack(s))))throw 0
 if(w.realm&&!['ember','horizon',...Object.keys(travelRealms)].includes(w.realm))throw 0
 if(w.realms&&(typeof w.realms!=='object'||Array.isArray(w.realms)||Object.keys(w.realms).some(k=>!['main','ember','horizon',...Object.keys(travelRealms)].includes(k))))throw 0
 for(let obj of [w.boxes,w.edits,w.crops,w.doors,w.seen,w.dead,w.pets,w.ovens]){
 if(!obj||typeof obj!=='object'||Array.isArray(obj)||Object.keys(obj).some(k=>!validSaveKey(k)))throw 0
 }
 if(Object.values(w.edits).some(n=>!Number.isInteger(n)||n< -1||n>=blocks.length)||Object.values(w.boxes).some(a=>!Array.isArray(a)||a.length>64||!a.every(s=>s===null||stack(s))))throw 0
 if(Object.values(w.doors).some(n=>![31,34,36].includes(n)))throw 0
 for(let a of [...Object.values(w.crops),...Object.values(w.ovens)])if(!Number.isInteger(a.id)||!blocks[a.id]||!Number.isFinite(a.end))throw 0
 if(w.ride&&!['boat','cart','camel','horse','dragon','car','glider','wings'].includes(w.ride)||w.guard&&!position(w.guard)||w.young&&(!Array.isArray(w.young)||w.young.length>20||w.young.some(v=>!Array.isArray(v)||!position(v.slice(1)))))throw 0
 if(w.beds&&(typeof w.beds!=='object'||Object.values(w.beds).some(n=>!validSaveKey(String(n)))))throw 0
 delete w.bag;w.name='↳ '+w.name.slice(0,30)
 data.worlds.unshift(w);try{localStorage.setItem('siraj1-login-test86',serializeGame86())}catch(e){data.worlds.shift();throw e}
 worlds()
 }catch(e){panel('info','تعذر الاستيراد','تحقق من ملف العالم والمساحة المتوفرة')}
}

var guest86;
function serializeGame86(){
 if(sync87&&!sync87.loading){
  sync87.cache.worlds=data.worlds;
  changed87();
 }
 const current=sync87?{...data,worlds:sync87.guest}:data;
 if(!guest86)return JSON.stringify(current);
 data.googleInventories86[data.publicPlayerId]=data.onlineProfiles;
 return JSON.stringify({...current,...guest86});
}
function restoreGuest86(){
 if(sync87){
  const s=sync87;
  if(!s.loading){try{persist87()}catch{alert('مساحة التخزين ممتلئة')}}
  clearTimeout(s.timer);data.worlds=s.guest;sync87=null;
  if(!s.loading&&!googleAttempt86&&screenName!=='home'){
   stop();world=null;menu.hidden=false;ui.hidden=true;screenName='home';
   hint('انتهت الجلسة. سجّل الدخول مجددًا لمتابعة المزامنة',5000);
  }
 }
 if(guest86){serializeGame86();Object.assign(data,guest86);guest86=null}
 googleSession86=null;
}

var sync87;
function cloudMessage87(s,message){
 s.message=message;
 const el=$('cloud87');if(el&&s===sync87)el.textContent=message;
}
function session87(s){
 if(s!==sync87||s.ws!==googleSession86||s.ws!==onlineSocket||s.ws.readyState!==1)throw Error('انقطعت جلسة الحفظ');
}
async function transfer87(s,op,fields={}){
 session87(s);
 const result=await rpc('world_sync',{op,rev:s.cache.rev,...fields},s.ws);
 session87(s);return result;
}
function persist87(){
 localStorage.setItem('siraj1-login-test86',serializeGame86());
}
function changed87(){
 const s=sync87;if(!s||s.loading)return;
 const text=JSON.stringify(data.worlds);
 if(text===s.last)return;
 s.last=text;s.cache.dirty=true;
 cloudMessage87(s,'بانتظار رفع التغييرات');
 if(!s.timer&&!s.blocked)s.timer=setTimeout(()=>{s.timer=null;upload87(s)},2000);
}
async function upload87(s){
 if(s!==sync87||s.busy||s.blocked||!s.cache.dirty)return;
 s.busy=true;
 try{
  const text=s.last,bytes=new TextEncoder().encode(text);
  if(bytes.length>7864320)throw Error('حجم العوالم أكبر من حد الرفع');
  const chunks=[];
  for(let i=0;i<bytes.length;i+=98304){
   let part='';
   for(let j=i;j<Math.min(i+98304,bytes.length);j+=8192)part+=String.fromCharCode(...bytes.subarray(j,j+8192));
   chunks.push(btoa(part));
  }
  cloudMessage87(s,'جارٍ حفظ العوالم…');
  const {key}=await transfer87(s,'begin',{n:chunks.length});
  for(let i=0;i<chunks.length;i++)await transfer87(s,'write',{key,i,part:chunks[i]});
  const {rev}=await transfer87(s,'commit',{key});
  session87(s);
  if(rev!==s.cache.rev+1)throw Error('تعذر تأكيد الحفظ');
  s.cache.rev=rev;s.cache.dirty=text!==s.last;persist87();
  cloudMessage87(s,s.cache.dirty?'بانتظار رفع التغييرات':'تم حفظ العوالم سحابيًا ✓');
  if(s.cache.dirty)setTimeout(()=>upload87(s),3000);
 }catch(e){cloudMessage87(s,'لم يتأكد الحفظ السحابي. '+e.message)}
 finally{s.busy=false}
}
async function openCloud87(ws,id){
 data.cloudWorlds87??={};
 const existing=data.cloudWorlds87[id];
 const cache=existing||{worlds:[],rev:0,dirty:false};
 const s=sync87={ws,cache,guest:data.worlds,loading:true};
 try{
  const {rev,n}=await transfer87(s,'head');
  session87(s);
  if(!Number.isSafeInteger(rev)||rev<0||!Number.isInteger(n)||n<0||n>80||(!rev!==!n))throw Error('خادم الحفظ غير جاهز');
  if(cache.dirty&&rev!==cache.rev){
   s.blocked=true;
   cloudMessage87(s,'في نسخة مختلفة على جهاز آخر. صدّر عوالمك المحلية قبل المتابعة. الرفع متوقف.');
  }else if(rev!==cache.rev){
   if(rev<cache.rev)throw Error('نسخة الخادم أقدم من حفظ الجهاز');
   let encoded='';
   for(let i=0;i<n;i++)encoded+=(await transfer87(s,'read',{rev,i})).part;
   session87(s);
   const raw=atob(encoded),bytes=new Uint8Array(raw.length);
   for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
   const list=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
   if(!Array.isArray(list)||!list.every(w=>w&&typeof w.name==='string'))throw Error('نسخة غير صالحة');
   cache.worlds=list;cache.rev=rev;
  }else if(!existing&&!rev&&s.guest.length&&confirm('نسخ عوالم الضيف الموجودة على الجهاز إلى حساب Google الحالي؟')){
   cache.worlds=JSON.parse(JSON.stringify(s.guest));cache.dirty=true;
  }
  data.cloudWorlds87[id]=cache;data.worlds=cache.worlds;
  s.last=JSON.stringify(data.worlds);s.loading=false;
  persist87();
  if(!s.blocked){
   cloudMessage87(s,rev?'تمت مزامنة العوالم ✓':'الحفظ السحابي جاهز');
   await upload87(s);
  }
  session87(s);
 }catch(e){
  if(sync87===s){data.worlds=s.guest;sync87=null;if(!existing)delete data.cloudWorlds87[id]}
  throw e;
 }
}

