let onlineSky=null;
let animalFrames076=new Map();
/* SirajCraft expansion: map, player identity, world border and multiplayer. */
let miniMapCache=null, borderGroup=null, remoteActors=new Map(), onlineRoom=null,
    onlineSocket=null, onlineRequests=new Map(), onlineSeq=0, onlineApplying=false,
    onlineEditQueue=[], onlineLast=0, pendingRemoteEdits=[], onlineOpening=false, onlineConnectTask076=null;
const playerName=()=>String(data.playerName||'').trim().slice(0,24)||'Player';
async function nameSettings(){
 panel('playerName','👤 ملفي الشخصي','<div class="profile076"><img alt="شخصيتي" src="'+avatarImage075(data.outfit||0,.55,112,128)+'"><label>اسم اللاعب<input id="playerNameInput" maxlength="24" autocomplete="off" dir="auto"></label><label>معرّف اللاعب (ID)<input id="profileId076" readonly dir="ltr"></label><div class="row">'+btn('نسخ ID','copyId076()')+btn('مشاركة ID','shareId076()')+btn('حفظ الاسم','savePlayerName()','gold')+'</div><small id="profileStatus076">جارٍ جلب المعرّف…</small></div>');
 $('playerNameInput').value=data.playerName||'';renderSocialCount076();
 try{await ensureServerProfile072();if(screenName==='playerName'){$('playerNameInput').value=data.playerName;renderSocialCount076();$('profileStatus076').textContent='اسمك ومعرّفك العام ونشاط اللعب (فردي أو أونلاين) تُرسل إلى خادم اللعبة لإحصاءات الإدارة.'}}catch(e){if($('profileStatus076'))$('profileStatus076').textContent=e.message}
}
async function savePlayerName(){
 let name=$('playerNameInput').value.trim().slice(0,24)||'Player';
 try{let r=await rpc('profile',{name,skin:data.outfit||0,rename:true,...playerActivity077()});data.playerName=r.profile.name;data.publicPlayerId=r.profile.publicId;serverSchema072=r.schema||4;socialFeatures076=r.features||{}}
 catch(e){if(/اسم مستخدم/.test(e.message)||data.publicPlayerId)return alert(e.message);data.playerName=name}
 save();if(avatar)setNameTag(avatar,playerName());
 if(screenName==='playerName'){renderSocialCount076();$('profileStatus076').textContent='تم حفظ اسم اللاعب.'}
}
function setNameTag(obj,name){
 if(!obj||obj.nameTag?.userData.name===name)return;
 if(obj.nameTag){obj.remove(obj.nameTag);obj.nameTag.material.map.dispose();obj.nameTag.material.dispose()}
 let c=document.createElement('canvas');c.width=512;c.height=100;
 let g=c.getContext('2d');g.font='bold 45px Arial';g.textAlign='center';g.textBaseline='middle';
 let width=Math.min(502,g.measureText(name).width+44);g.fillStyle='rgba(8,24,30,.82)';g.fillRect((512-width)/2,11,width,78);
 g.lineWidth=4;g.strokeStyle='#e2b65c';g.strokeRect((512-width)/2,11,width,78);g.fillStyle='#fff';g.fillText(name,256,51,470);
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 let sprite=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthTest:true,depthWrite:false}));
 sprite.position.set(0,2.38,0);sprite.scale.set(3.2,.625,1);sprite.userData.name=name;obj.add(sprite);obj.nameTag=sprite;
}
function drawMiniMap(pos){
 let canvas=$('miniCanvas');if(!canvas||!world||!terrain)return;
 let x=clamp(Math.floor(pos.x/2)*2-48,worldMin("x"),Math.max(worldMin("x"),worldMax("x")-96)),z=clamp(Math.floor(pos.z/2)*2-48,worldMin("z"),Math.max(worldMin("z"),worldMax("z")-96)),g=canvas.getContext('2d');
 let id=[x,z,world.seed].join(':');
 if(!miniMapCache||miniMapCache.id!==id||performance.now()-miniMapCache.time>2200){
  let base=document.createElement('canvas');base.width=base.height=96;let ctx=base.getContext('2d');ctx.fillStyle='#0c3544';ctx.fillRect(0,0,96,96);
  for(let dx=0;dx<96;dx+=3)for(let dz=0;dz<96;dz+=3){
   let u=x+dx,v=z+dz;if(u>=worldMax("x")||v>=worldMax("z"))continue;
   let y=surfaceY(u,v),b=get(u,y,v);ctx.fillStyle=get(u,12,v)===27?'#247fa9':blocks[b]?.[2]||'#697c72';ctx.fillRect(dx,dz,3,3);
  }
  ctx.strokeStyle='#eef7f33a';ctx.lineWidth=1;for(let i=0;i<96;i+=24){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,96);ctx.moveTo(0,i);ctx.lineTo(96,i);ctx.stroke()}
  miniMapCache={id,base,time:performance.now()};
 }
 g.drawImage(miniMapCache.base,0,0);
 for(let a of remoteActors.values()){let X=a.target.x-x,Z=a.target.z-z;if(X>=0&&X<96&&Z>=0&&Z<96){g.fillStyle='#6bffed';g.fillRect(X-2,Z-2,4,4)}}
 g.save();g.translate(pos.x-x,pos.z-z);g.rotate(-cam.rotation.y);g.beginPath();g.moveTo(0,-6);g.lineTo(4,4);g.lineTo(0,2);g.lineTo(-4,4);g.closePath();g.fillStyle='#fff3c0';g.strokeStyle='#1b2832';g.lineWidth=1.5;g.fill();g.stroke();g.restore();
}
function updateWorldBorder(p){
 if(!borderGroup){
  borderGroup=new T.Group();
  let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d');g.fillStyle='rgba(31,177,220,.13)';g.fillRect(0,0,64,64);g.strokeStyle='#53e5ff';g.lineWidth=2;g.strokeRect(1,1,62,62);g.beginPath();g.moveTo(0,64);g.lineTo(64,0);g.stroke();
  let tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(16,12);
  for(let i=0;i<4;i++){let wall=new T.Mesh(new T.PlaneGeometry(128,96),new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.65,side:T.DoubleSide,depthWrite:false}));wall.rotation.y=i<2?Math.PI/2:0;borderGroup.add(wall)}scene.add(borderGroup);
 }
 let a=borderGroup.children;for(let i=0;i<4;i++){let v=i%2?worldMax(i<2?"x":"z"):worldMin(i<2?"x":"z"),d=i<2?Math.abs(p.x-v):Math.abs(p.z-v);a[i].visible=d<70;if(i<2)a[i].position.set(v,18,clamp(p.z,worldMin("z")+64,Math.max(worldMin("z")+64,worldMax("z")-64)));else a[i].position.set(clamp(p.x,worldMin("x")+64,Math.max(worldMin("x")+64,worldMax("x")-64)),18,v)}
}
function realisticTexture(g,id,r){
 // Rich, original pixel-materials: bark grain, end-grain rings, stone flecks, grass blades.
 g.save();g.setTransform(2,0,0,2,0,0);
 if(isWood(id)||[12,13,141].includes(id)){
  let log=id===12||isWood(id)&&(id-WOOD)%2===0;
  for(let i=0;i<155;i++){let x=r()*32,y=r()*32;g.fillStyle=r()<.5?'rgba(26,12,4,.24)':'rgba(255,230,197,.21)';g.fillRect(log?x:y,log?y:x,log?.4+r()*.9:3+r()*15,log?4+r()*26:.35+r()*.8)}
  if(!log){g.strokeStyle='#30201688';g.lineWidth=.6;for(let y=0;y<32;y+=8){g.beginPath();g.moveTo(0,y+.5);g.lineTo(32,y+.5);g.moveTo((y*3+9)%32,y);g.lineTo((y*3+9)%32,y+8);g.stroke()}}
  else if(id===149){g.fillStyle='#302219b0';for(let j=0;j<20;j++)g.fillRect(r()*32,r()*32,2+r()*4,1)}
 }else if([0,1,2,3,4,6,7,8,18,19,20,21,22,23,24,25,130,143].includes(id)){
  for(let i=0;i<270;i++){g.fillStyle=r()<.5?'rgba(8,22,12,.16)':'rgba(255,255,235,.16)';g.fillRect(r()*32,r()*32,.3+r()*1.5,.4+r()*1.4)}
  if(id===0||id===143){for(let i=0;i<75;i++){let x=r()*32,y=r()*32;g.strokeStyle=['#375f26','#718f34','#b1ca63'][Math.floor(r()*3)];g.lineWidth=.45;g.beginPath();g.moveTo(x,y);g.lineTo(x+r()*2-1,y-1-r()*2);g.stroke()}}
  if(id===6||id===7){g.strokeStyle='#24273555';g.lineWidth=.45;for(let i=0;i<7;i++){let x=r()*32,y=r()*32;g.beginPath();g.moveTo(x,y);g.lineTo(x+2+r()*5,y-3);g.lineTo(x+5,y-1);g.stroke()}}
 }else if([8,9,10,15,127,128,129,133,144].includes(id)){
  for(let i=0;i<135;i++){g.fillStyle=r()<.5?'#00000018':'#ffffff21';g.fillRect(r()*32,r()*32,1+r()*2,.45+r())}
 }
 g.restore();
}
const endpoint=()=>String('wss://sirajcraft-login-test.siraj122523.workers.dev/ws').trim();
function serverConfig(){
 panel('serverConfig','🌐 إعداد الاتصال','<p>أدخل عنوان خادم SirajCraft المستقل بعد استضافته.</p><input dir="ltr" id="serverUrl" placeholder="wss://sirajcraft-login-test.siraj122523.workers.dev/ws" style="width:95%;max-width:none"><small>يتطلب عنوان WSS آمنًا. تبقى العوالم الفردية متاحة بدون إنترنت.</small><p>'+btn('حفظ العنوان','saveEndpoint()','gold')+'</p>');$('serverUrl').value=endpoint();
}
function saveEndpoint(){
 let val=$('serverUrl').value.trim();
 try{let u=new URL(val);if(u.protocol!=='wss:'||u.username||u.password||u.hash)throw Error();data.serverEndpoint=u.href}
 catch(e){alert('أدخل عنوانًا يبدأ بـ wss://');return}
 closeConnection();save();friends();
}
function friends(){
 if(world?.onlineId){save();leaveOnline();world=null}
 panel('friends','اللعب مع الأصدقاء','<div class="server-actions">'+btn('＋ افتح سيرفر','createServerForm()','gold')+btn('👥 الأصدقاء وطلبات الصداقة <span id="friendMenuCount076" class="social-count076" hidden></span>','friendDirectory()')+btn('👤 ملفي الشخصي و ID','nameSettings()')+btn('🔑 دخول بواسطة ID','joinServerForm()')+btn('🗂 سيرفراتي · حذف وإدارة','myServers()')+'</div><small>العوالم تبقى محفوظة على الخادم عند خروج المالك.</small><p id="onlineStatus" class="server-status"></p>');
 renderSocialCount076();refreshFriends076(false);
}
function createServerForm(){
 panel('createServer','افتح سيرفر','<div class="server-form"><label>اسم السيرفر<input id="serverName" maxlength="40" placeholder="SirajCraft"></label><label>نوع اللعب<select id="serverMode"><option value="0">سرفايفل</option><option value="1">كريتيف</option><option value="2">هاردكور</option></select></label><label>رقم العالم (Seed)<input id="serverSeed" inputmode="numeric" maxlength="10" placeholder="عشوائي"></label><label>الصعوبة<select id="serverHard"><option value="0">سهل</option><option value="1">صعب</option></select></label><label>كلمة مرور (اختيارية)<input id="serverPass" type="password" maxlength="64"></label></div><small>يحفظ السيرفر العالم حتى عند خروج جميع اللاعبين.</small><p>'+btn('إنشاء وفتح السيرفر','createServer()','gold')+'</p><p id="onlineStatus" class="server-status"></p>');
}
function joinServerForm(){
 panel('joinServer','دخول إلى سيرفر','<div class="server-form"><label>معرّف السيرفر ID<input id="joinId" dir="ltr" maxlength="12" placeholder="AB12CD34" autocapitalize="characters"></label><label>كلمة المرور إن وجدت<input id="joinPass" maxlength="64" type="password"></label></div><p>'+btn('دخول','joinServer()','gold')+'</p><p id="onlineStatus" class="server-status"></p>');
}
function netStatus(s){let el=$('onlineStatus');if(el)el.textContent=s;else if(playing&&$('note'))hint(s,3000)}
function deviceSecret(){
 if(!data.onlineSecret){let bytes=new Uint8Array(32);crypto.getRandomValues(bytes);data.onlineSecret=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');save()}
 return data.onlineSecret
}
function closeConnection(){
 if(onlineSocket){restoreGuest86();let ws=onlineSocket;onlineSocket=null;ws.close()}
 for(let req of onlineRequests.values()){clearTimeout(req.timer);req.reject(new Error('تم قطع الاتصال'))}onlineRequests.clear();
}
async function connectServer(){
 if(onlineSocket?.readyState===WebSocket.OPEN)return onlineSocket;
 if(googleSession86){closeConnection();throw Error("انتهت جلسة Google")}
 if(!endpoint())throw Error('اربط عنوان الخادم أولاً من إعداد الاتصال.');
 if(onlineConnectTask076)return onlineConnectTask076;
 onlineOpening=true;
 onlineConnectTask076=new Promise((resolve,reject)=>{
   let ws;try{ws=new WebSocket(endpoint())}catch(e){reject(Error('عنوان الخادم غير صالح'));return}
   onlineSocket=ws;
   let timeout=setTimeout(()=>{ws.close();reject(Error('انتهت مهلة الاتصال بالخادم'))},9000);
   ws.onopen=()=>{clearTimeout(timeout);resolve(ws)};
   ws.onerror=()=>{clearTimeout(timeout);reject(Error('تعذر الاتصال بالخادم. تحقق من الاستضافة والإنترنت.'))};
   ws.onmessage=e=>{try{handleOnline(JSON.parse(e.data))}catch(err){console.warn(err)}};
   ws.onclose=()=>{clearTimeout(timeout);reject(Error('الخادم غير متاح'));if(onlineSocket!==ws)return;onlineSocket=null;for(let req of onlineRequests.values()){clearTimeout(req.timer);req.reject(Error('انقطع الاتصال'))}onlineRequests.clear();if(onlineRoom&&world?.onlineId){save();clearRemote();panel('friends','انقطع الاتصال بالخادم', '<p>تم الخروج لحماية التعديلات المشتركة.</p>'+btn('العودة للسيرفرات','friends()','gold'));onlineRoom=null;world=null}restoreGuest86()};
  });
 try{return await onlineConnectTask076}finally{onlineOpening=false;onlineConnectTask076=null}
}
async function rpc(action,fields={},pinned=null){
 let ws=pinned||await connectServer(),id=++onlineSeq;
 if(pinned&&(pinned!==onlineSocket||pinned.readyState!==1||pinned.url!==endpoint()))throw Error('تغيّر الاتصال. حاول مجددًا.');
 return new Promise((resolve,reject)=>{
  let timer=setTimeout(()=>{onlineRequests.delete(id);reject(Error('لم يستجب الخادم'))},12000);
  onlineRequests.set(id,{resolve,reject,timer});ws.send(JSON.stringify({action,id,secret:deviceSecret(),...fields}));
 });
}
function handleOnline(m){
 if(m.id&&onlineRequests.has(m.id)){let req=onlineRequests.get(m.id);clearTimeout(req.timer);onlineRequests.delete(m.id);m.ok?req.resolve(m):req.reject(Error(m.error||'تعذر تنفيذ الطلب'));return}
 if(m.type==='friends_changed'){socialChanged076(m);return}
 if(!onlineRoom){if(m.type==='edit')pendingRemoteEdits.push(m);return}if(m.room!==onlineRoom.id)return;
 if(m.type==='mode'&&[0,1,3].includes(m.mode)){onlineRoom.mode=m.mode;if(world?.onlineId)applyMode074(m.mode)}
 if(m.type==='sky')syncSky(m);if(m.type==='chat')receiveChat(m);if(m.type==='command')receiveCommand(m);
 if(m.type==='lands')onlineLands=m.lands||[];
 if(m.type==='players')syncPlayers(m.players||[]);
 if(m.type==='animals')acceptAnimalFrames076(m.animals);
 if(m.type==='edit'){if(!world||!terrain||screenName==='loading'){pendingRemoteEdits.push(m);return}applyRemoteEdit(m)}
 if(m.type==='deleted'){leaveOnline();world=null;panel('friends','حُذف السيرفر','<p>قام المالك بحذف السيرفر.</p>'+btn('عودة','friends()','gold'))}
}
async function createServer(){
 let name=$('serverName').value.trim()||'SirajCraft',mode=+$('serverMode').value,hard=+$('serverHard').value,modern=0,password=$('serverPass').value;
 netStatus('جارٍ إنشاء السيرفر…');
 if(!validSeedInput("serverSeed"))return netStatus("أدخل رقماً صحيحاً من 0 إلى 4294967295");
 try{await ensureServerProfile072();let r=await rpc('create',{name,mode,hard,modern,password,seed:seedInput("serverSeed"),schema:serverSchema072});await enterOnline(r)}catch(e){netStatus(e.message)}
}
async function joinServer(id){
 let room=(id||$('joinId')?.value||'').trim().toUpperCase(),password=$('joinPass')?.value||'';
 if(!room)return netStatus('أدخل ID السيرفر.');
 netStatus('جارٍ الدخول…');
 try{await ensureServerProfile072();await enterOnline(await rpc('join',{room,password,schema:serverSchema072}))}catch(e){netStatus(e.message)}
}
async function myServers(){
 panel('myServers','سيرفراتي','<p id="onlineStatus">جارٍ جلب السيرفرات…</p><div id="serverList"></div>');
 try{
  let r=await rpc('list');if(screenName!=='myServers')return;
  netStatus(r.rooms.length?'شارك ID مع أصدقائك.':'لم تفتح أي سيرفر بعد.');
  let list=$('serverList');for(let room of r.rooms){
   let box=document.createElement('div');box.className='server-record';
   let title=document.createElement('strong');title.textContent=room.name;
   let id=document.createElement('small');id.dir='ltr';id.textContent='ID: '+room.id+' · '+room.players+' online';
   let join=document.createElement('button');join.textContent='دخول';join.onclick=()=>joinServer(room.id);
   let del=document.createElement('button');del.className='danger';del.textContent='حذف';del.onclick=()=>deleteServer(room.id,room.name);
   box.append(title,id,join,del);list.append(box);
  }
 }catch(e){netStatus(e.message)}
}
async function deleteServer(id,name){
 if(!confirm('حذف السيرفر "'+name+'" نهائيًا بجميع تعديلاته؟'))return;
 try{await rpc('delete',{room:id});myServers()}catch(e){netStatus(e.message)}
}
async function enterOnline(r){
 onlineRoom=r.room;onlineSky=null;if(r.sky)syncSky(r.sky);onlineLands=r.lands||[];chatHistory=[];pendingRemoteEdits=pendingRemoteEdits.filter(m=>m.room===r.room.id);let profile=data.onlineProfiles?.[r.room.id]||{};
 if(r.room.mode===2&&profile.eliminated){leaveOnline();panel('friends','انتهى دورك في هذا السيرفر','<p>لا يمكن العودة إلى عالم الهاردكور بعد الموت.</p>'+btn('عودة','friends()'));return}
 let w={name:r.room.name,v2:true,v3:r.room.schema>=3,v4:r.room.schema>=4,v5:r.room.schema>=5,v6:r.room.schema>=6,v7:r.room.schema>=6,worldType:r.room.worldType||'natural',structures:r.room.structures!==false,bonusChest:!!r.room.bonusChest,large:true,worldSize:r.room.schema>=3?WORLD_EDGE:EDGE,coast:true,modern:r.room.modern,mode:r.room.mode,hard:r.room.hard,hp:10,food:10,light:true,seed:r.room.seed,edits:{},pos:[127.5,15.62,198.5],origin:[127.5,15.62,198.5],pitch:-.14,yaw:3.43,...profile,onlineId:r.room.id};w.mode=r.room.mode;
 w.doorFacing??={};w.doorHinge??={};for(let [x,y,z,block,dir,hinge] of r.edits||[]){let k=key(x,y,z);w.edits[k]=block;if(dir!=null){w.doorFacing[k]=dir;w.doorHinge[k]=hinge}}
 await launch(w);if(world!==w){leaveOnline();return}if(world===w){syncPlayers(r.players||[]);for(let m of pendingRemoteEdits)applyRemoteEdit(m);pendingRemoteEdits=[];hint('ID: '+onlineRoom.id,4500)}
}
function saveOnlineProfile(){
 if(!world?.onlineId)return;
 data.onlineProfiles??={};let p={};for(let k of ['pos','yaw','pitch','hp','food','slots','slot','armorSlots','armor','shield','offhand','craft2','craft3','upgrades','xp','clock','flying','light','seen','boxes','dead','doors','crops','ovens','pets','beds','furnaces','doorFacing','doorHinge','waypoints','markers','activeMarker','sheepState','tradeState','drops','initialSpawn','eliminated'])if(world[k]!=null)p[k]=world[k];data.onlineProfiles[world.onlineId]=p;
}
function leaveOnline(){
 if(onlineRoom&&onlineSocket?.readyState===WebSocket.OPEN){while(onlineEditQueue.length&&cam&&world)onlineTick(cam.position,cam.rotation.y);onlineSocket.send(JSON.stringify({action:'leave'}));}
 onlineRoom=null;onlineSky=null;animalFrames076.clear();onlineEditQueue=[];pendingRemoteEdits=[];clearRemote();if(!onlineSocket||googleSession86!==onlineSocket)closeConnection();
}
function clearRemote(){for(let a of remoteActors.values()){if(a.obj.nameTag){a.obj.nameTag.material.map.dispose();a.obj.nameTag.material.dispose()}if(scene)scene.remove(a.obj)}remoteActors.clear()}
function syncPlayers(list){
 if(!scene||!world?.onlineId)return;
 let seen=new Set();for(let p of list){if(!p.id||p.id===onlineRoom?.self||!Array.isArray(p.pos))continue;seen.add(p.id);let a=remoteActors.get(p.id);
  if(!a){let obj=model('hero');obj.position.fromArray(p.pos);obj.position.y-=1.6;scene.add(obj);a={obj,target:obj.position.clone(),yaw:p.yaw};remoteActors.set(p.id,a)}
  if(p.skin!==a.skin){if(a.obj.remoteOutfit)a.obj.remove(a.obj.remoteOutfit);a.skin=p.skin;let g=a.obj.remoteOutfit=new T.Group();a.obj.add(g);outfitModel(g,p.skin||0)}a.target.fromArray(p.pos);a.target.y-=1.6;a.yaw=p.yaw+Math.PI;setNameTag(a.obj,p.name||'player')
 }
 for(let [id,a] of remoteActors)if(!seen.has(id)){if(a.obj.nameTag){a.obj.nameTag.material.map.dispose();a.obj.nameTag.material.dispose()}scene.remove(a.obj);remoteActors.delete(id)}
}
function updateRemotePlayers(dt){for(let a of remoteActors.values()){let old=a.obj.position.clone();a.obj.position.lerp(a.target,Math.min(1,dt*12));a.obj.rotation.y=a.yaw;gaitMotion(a.obj,dt,a.obj.position.distanceTo(old)/Math.max(.001,dt))}}
function queueOnlineEdit(x,y,z,block){miniMapCache=null;if(!onlineApplying&&world?.onlineId&&onlineRoom){let e=[x,y,z,block],k=key(x,y,z);if(onlineRoom.schema>=5&&(doorClosed(block)||doorOpen(block))&&Number.isInteger(world.doorFacing?.[k]))e.push(world.doorFacing[k],world.doorHinge?.[k]||1);onlineEditQueue.push(e)}}
function applyRemoteEdit(m){
 if(!world?.onlineId||!Array.isArray(m.edits))return;
 onlineApplying=true;try{for(let [x,y,z,b,dir,hinge] of m.edits)if(inside(x,y,z)){let k=key(x,y,z);if(dir!=null){world.doorFacing??={};world.doorHinge??={};world.doorFacing[k]=dir;world.doorHinge[k]=hinge;dirty.add(region(x,z))}if(world.edits[k]!==b)change(x,y,z,b)}}finally{onlineApplying=false}
 miniMapCache=null;
}
function onlineTick(p,yaw){
 if(!world.onlineId||!onlineRoom||onlineSocket?.readyState!==WebSocket.OPEN)return;
 onlineSocket.send(JSON.stringify({action:'state',name:playerName(),pos:p.toArray(),yaw,skin:data.outfit||0,edits:onlineEditQueue.splice(0,128),...(socialFeatures076.animalSync?{animals:animalPacket076(p)}:{})}));
 if($('status'))$('status').title='ID: '+onlineRoom.id;
}

function woodEndTexture(id){
 let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d');g.fillStyle=blocks[id][2];g.fillRect(0,0,64,64);
 let seed=id*4099+91,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 g.fillStyle='#ffddb44a';g.fillRect(5,5,54,54);
 for(let rad=29;rad>2;rad-=3.4){g.strokeStyle=rad%2>1?'#4025128a':'#7545225a';g.lineWidth=.9+r()*1.8;g.beginPath();for(let i=0;i<=48;i++){let a=i*Math.PI/24,k=rad+.8*Math.sin(a*3+rad)+.4*Math.cos(a*7);let x=31+Math.cos(a)*k,y=33+Math.sin(a)*k*.92;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.stroke()}
 for(let i=0;i<110;i++){g.fillStyle=r()<.5?'#28160b1b':'#ffffff21';g.fillRect(r()*64,r()*64,1+r()*2,1+r()*2)}
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestMipmapLinearFilter;return new T.MeshLambertMaterial({map:tex});
}
