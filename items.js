const creative=()=>world.mode===1,held=()=>world.slots[world.slot]?.[0],count=id=>creative()?999:world.slots.reduce((n,s)=>n+(s&&s[0]===id?s[1]:0),0)
const cap=id=>id===upgradeBook073||id===nameTag073||id===saddle073||id===shears072||isNewGear(id)||gear[id]||armorTypes[id]||id===newItems.fishing||[69,70,71,72,73,74,76,77,CAR].includes(id)?1:64
function add(id,n=1,wear=0,name,book){
 if(creative())return true
 let a=world.slots,m=cap(id)
 if(a.reduce((sum,s)=>sum+(!s?m:s[0]===id&&!s[3]&&!name&&!s[4]&&!book?m-s[1]:0),0)<n)return false
 for(let s of a)if(s&&s[0]===id&&!s[3]&&!name&&!s[4]&&!book&&s[1]<m){let u=Math.min(m-s[1],n);s[1]+=u;n-=u;if(!n)return true}
 while(n>0){let u=Math.min(m,n);a[a.findIndex(s=>!s)]=(book?[id,u,wear,name||'',JSON.parse(JSON.stringify(book))]:name?[id,u,wear,name]:[id,u,wear]);n-=u}
 return true
}
function take(id,n=1){
 if(creative())return true
 if(count(id)<n)return false
 for(let i=0;i<world.slots.length;i++){
 let s=world.slots[i];if(!s||s[0]!==id)continue
 let u=Math.min(n,s[1]);s[1]-=u;n-=u;if(!s[1])world.slots[i]=null;if(!n)return true
 }
}
function wear(s=world.slots[world.slot]){
 if(!creative()&&s&&gear[s[0]]&&(Math.random()<(1/(1+(world.upgrades?.[s[0]]?.durable||0)))&&++s[2]>=gear[s[0]].max)){
 if(s===world.shield)world.shield=null;else world.slots[world.slot]=null
 }
}
const recipes=[
 [13,4,12,1],[52,4,13,2],[29,1,13,4],[17,4,18,1,52,1],
 [30,1,6,8],[31,1,13,6],[32,1,40,3,13,3],[33,1,13,8],[34,1,53,6],[36,1,11,6],[57,1,46,3],[69,1,53,3],[72,1,13,5],[73,1,63,4],[74,1,52,4,63,1],[75,8,52,1,6,1],[76,1,52,2,53,1],[77,1,53,8],[78,3,13,2,52,2],[41,3,52,7],[42,6,53,3,52,2],[43,1,52,1,6,1],[79,1,13,3,53,1],[80,1,6,1],[81,1,53,5],[44,1,23,2,64,1]]
for(let i in gear){let {tier,kind}=gear[i];recipes.push([+i,1,ores[tier-1],[3,3,1,2,6][kind],52,kind===3?1:2])}
recipes.push([127,4,6,2,2,2],[128,4,6,4],[129,4,6,2,18,2],[130,4,3,2,18,1],[131,4,130,4,38,1],[132,4,130,4,38,1],[133,4,6,2,3,2],[134,2,11,2,18,1],[135,1,53,2],[136,4,127,1,2,1],[137,4,129,1,2,1],[138,2,11,1,17,1],[139,2,11,1,17,1,38,1],[140,2,11,1,53,1],[141,4,13,4,18,1],[142,4,40,2],[143,4,40,1,51,2],[144,4,127,1,9,1],[145,1,11,1,18,1,53,1],[146,1,53,6,11,2,18,2])
for(let i=0;i<treeWood.length;i++){let id=WOOD+i*2;recipes.push([id+1,4,id,1],[13,4,id+1,4],[52,4,id+1,2])}
const tradeList=[[146,1,22,12],[22,1,12,4],[22,1,46,5],[57,6,22,1],[53,3,22,2],[40,3,22,2],[47,5,22,1],[48,4,22,1],[49,2,22,1],[50,3,22,1],[65,2,22,1],[105,1,22,5],[77,1,22,8],[120,1,22,20],[64,1,22,10]]
const smelts={19:54,20:53,21:55,24:56,25:58,2:11,12:18,59:60,65:66,48:67}
const portions={57:4,60:6,59:2,47:2,48:1,49:3,61:3,62:1,65:1,66:5,67:4}
let work,boxKey,options=[]
function station(type,k){
 work=type;boxKey=k
 if(type==="oven")return furnacePanel(k);
 let body='',title=''
 if(type==='oven'){
 title='🔥 الفرن'
 let task=world.ovens[k]
 if(task){
 body=world.clock>=task.end?btn('استلام · '+blockName(task.id),'collect()','gold'):'<p id="wait">⌛ '+Math.ceil(task.end-world.clock)+'</p>'
 return panel('station',title,body)
 }
 let fuel=count(18)?18:count(12)?12:13
 options=Object.entries(smelts).map(([a,b])=>[b,1,+a,1,fuel,1])
 body='<small>الوقود • فحم أو خشب — '+modValue('chef',5)+' ثوانٍ أثناء اللعب</small>'
 }else if(type==='trade'){title='💎 سوق القرية';if(count(22)>=5&&!world.guard)body=btn('تعيين حارس · 5 زمرد','settle()');options=tradeList}
 else{title=type==='table'?'⚒ طاولة الصناعة':'صناعة يدوية';options=type==='table'?recipes:[...recipes.slice(0,4),...recipes.slice(-treeWood.length*3)]}
 let rows=options.map(([out,n,...cost],i)=>{
 let needs={},str=[]
 for(let j=0;j<cost.length;j+=2)needs[cost[j]]=(needs[cost[j]]||0)+cost[j+1]
 let ok=true
 for(let id in needs){if(count(+id)<needs[id])ok=false;str.push(blockName(+id)+' ×'+needs[id])}
 return [ok,'<button '+(ok?'class="gold"':'disabled')+' onclick="makeItem('+i+')">'+icon(out)+' '+blockName(out)+' ×'+n+'<small>'+str.join(' + ')+'</small></button>']
 }).sort((a,b)=>b[0]-a[0])
 panel('station',title,body+'<div class="recipes">'+rows.map(r=>r[1]).join('')+'</div>')
}
function makeItem(i){
 let [id,n,...cost]=options[i],backup=JSON.stringify(world.slots)
 for(let j=0;j<cost.length;j+=2)if(!take(cost[j],cost[j+1])){world.slots=JSON.parse(backup);return}
 if(work==='oven')world.ovens[boxKey]={id,end:world.clock+modValue('chef',5)*(1-statBoost('cook'))}
 else if(!add(id,n)){world.slots=JSON.parse(backup);return}else recordQuest('craft',n)
 sound(510);save();station(work,boxKey)
}
function collect(){
 let a=world.ovens[boxKey]
 if(a&&world.clock>=a.end&&add(a.id)){delete world.ovens[boxKey];world.xp+=4;recordQuest("cook",1);save();station('oven',boxKey)}
}
function chest(k){
 let a=world.boxes[k]??=[]
 let rows=(list,dir)=>list.map((s,j)=>s?btn(icon(s[0])+blockName(s[0])+' ×'+s[1],'transfer('+j+','+dir+')'):'').join('')
 boxKey=k;panel('box','صندوق · اضغط للنقل','<div class="recipes">'+rows(a,1)+'</div><p>حقيبتي</p><div class="recipes">'+rows(world.slots,0)+'</div>')
}
function transfer(i,inward){
 let a=world.boxes[boxKey]
 if(inward){if(add(...a[i]))a.splice(i,1)}
 else if(a.length<36){a.push(world.slots[i]);if(!creative())world.slots[i]=null}
 save();chest(boxKey)
}
function useItem(){if(world.mode===3)return;
 let id=held(),s=world.slots[world.slot];if(id===warp89)return warpPanel89();if(id===upgradeBook073)return openBook078();if(id===74)return shootBow078(.45);if(tryAdventureItem(id)||tryNewItem(id))return
 if(portions[id]){if(!creative()){world.food=Math.min(10,world.food+portions[id]);take(id)}sound(360)}
 else if(gear[id]?.kind===4){let prev=world.shield;world.shield=s;if(!creative())world.slots[world.slot]=prev}
 else if(id===77){world.armor=true;take(id)}
 else if(armorTypes[id]){equipHeld(id)}
 else if(id===E.plane){if(!modEnabled('planes'))return hint('فعّل مود الطائرات');world.ride='glider';fly=true}
 else if(id===E.wand){if(!modEnabled('magic'))return hint('فعّل مود السحر');world.hp=Math.min(10,world.hp+2);world.xp=Math.max(0,world.xp-2)}
 else if(id===73&&world.slots.length<63){take(id);world.slots.push(...Array(9).fill(null))}
 else if(id===64){take(id);world.power=Math.min(5,(world.power||0)+1)}
 else if(id===68||id===E.dragonEgg){if(id===68||modEnabled('dragons')){take(id);world.ride='dragon';fly=true}else return hint('بيضة التنين تذكار الختم؛ ركوبه في مود التنانين')}
 else if(id===72||id===81||id===CAR){
 if(world.ride)return hint('انزل من المركبة أولاً')
 if(id===CAR&&!world.onlineId){if(!take(id))return;world.carOwned92=true;hotbar()}
 if(id===72)world.boatYaw89=cam.rotation.y+Math.PI
 world.ride=id===CAR?'car':id===72?'boat':'cart'}
 resume();save()
}
function baseMineTime(id){
 if(creative())return .02
 let a=gear[held()],tier=a?.kind===0?a.tier:0
 let min=({6:1,7:1,18:1,19:2,20:2,21:5,22:5,23:5,24:5,25:2,[specialBlocks.deepSlate]:3,[specialBlocks.deepObsidian]:5,[specialBlocks.ruby]:5,[specialBlocks.sapphire]:7,[specialBlocks.aurora]:8,[specialBlocks.bedrock]:99})[id]
 if(min&&tier<min)return -min
 if(min)return (({6:2,7:2,18:3,19:4,20:5,21:7,22:12,23:10,24:7,25:4})[id]||6+min)/((1+.28*(tier-min))*(1+(world.upgrades?.[held()]?.eff||0)*.35))
 if([12,13,29,31,33].includes(id)||isWood(id)||isLogId(id))return (a?.kind===1?1/(1+a.tier*.15):2.1)/(1+(world.upgrades?.[held()]?.eff||0)*.35)
 return (a?.kind===2?.18:.5)/(1+(world.upgrades?.[held()]?.eff||0)*.35)
}
function mineTime(id){return modMining(id,baseMineTime(id))}
function smash(h){if(world.mode===3)return;
 let id=get(...h.a),k=key(...h.a);if(!mayEdit(h.a[0],h.a[2]))return hint('أرض محمية')
 if(id===specialBlocks.bedrock&&!creative())return;
 if(id<0||(!creative()&&h.a[1]===worldBottom())||mineTime(id)<0)return
 if(!canBreakAndDrop(id,k,h.a))return hint('لا يمكن إسقاط الموارد الآن؛ جرّب إفراغ الصندوق')
 let crop=world.crops[k];if(!dropBrokenBlock(id,k,h.a,crop))return;
 let wet93=world.props89?.[k]?.wet;stopDisc93(k);if(world.props89)delete world.props89[k];delete world.crops[k];delete world.boxes[k]
 if(id===0&&Math.random()<(world.v4?.15:.5))add(46)
 if(id===14&&Math.random()<(modEnabled('leafbonus')?.75:.25))add(57);if(!glass89(id))bonusDrop(id);if(!creative()&&id===6&&h.a[1]<10&&Math.random()<.04)add(lapis89)
 let [x,y,z]=h.a
 if(doorClosed(id)||doorOpen(id))for(let j of [-1,1])if(get(x,y+j,z)===id)change(x,y+j,z,-1)
 if(isBed(id)){
 let pair=bedOther(x,y,z),other=world.beds[k]??(pair?key(...pair):null)
 if(other!=null&&isBed(readKey(other))){change(...unpack(other),-1);delete world.beds[other]}
 if(world.bedKey===k||world.bedKey===other)world.bed=null
 if(world.bedHeads91){delete world.bedHeads91[k];delete world.bedHeads91[other]}delete world.beds[k]
 }
 if(world.furnaces)delete world.furnaces[k];if(world.doorFacing)delete world.doorFacing[k];removeMechanicAt(k,id);change(x,y,z,wet93?27:-1);support92(x,y+1,z);chips92(x,y,z,id);wear();world.xp+=Math.round((1+modValue('xpminer',0))*(1+statBoost('xp')));recordQuest('mine',1);sound(115+(id%64)*4);hotbar();save()
}
function tapWorld(h){if(world.mode===3)return;
 let id=held(),w=world
 if(id===warp89)return warpPanel89();if(h?.a&&use89(h,id))return;if(id===upgradeBook073)return openBook078();if(id===74)return shootBow078(.35);if(spawnEgg(h))return; if(h?.actor)return interact(h.actor)
 if(!h)return hint(t(32))
 let [x,y,z]=h.a,k=key(x,y,z),target=get(x,y,z);if(!mayEdit(x,z))return hint('أرض محمية');if(fluidTap073(h,id))return;if(target===E.anvil)return anvilPanel073();if(id===adventureItems.igniter){if(target===specialBlocks.deepObsidian)return activateRift(x,y,z);if(h.prev&&get(...h.prev)===-1&&mayEdit(h.prev[0],h.prev[2])){change(...h.prev,specialBlocks.flame);save()}return}if(id===70&&target===28){change(x,y,z,specialBlocks.deepObsidian);take(id);add(69);hotbar();save();return}
 if(target===CAR&&!w.onlineId&&!w.ride){change(x,y,z,-1);if(w.props89)delete w.props89[k];w.ride='car';w.carOwned92=true;save();return}
 if(machineTap(x,y,z,target))return;
 if(target===29)return openBag(3)
 if([E.enchant,E.anvil,E.forge,E.grind].includes(target))return upgradeStation(target)
 if([E.gate,E.gate2,E.return].includes(target))return useRealmGate(target)
 if(target===E.lift){cam.position.y=Math.min(61,cam.position.y+4);return}
 if(target===30||ovens89.includes(target)){furnacePicked=null;furnaceBook=false;return furnacePanel(k)}
 if(target===33){chestSelected=null;return chest(k)}
 if(isBed(target)){
 if(world.onlineId)return hint('تم تحديد السرير؛ الوقت موحد في السيرفر');
 if(actors.some(a=>a.evil&&a.obj.visible&&a.obj.position.distanceTo(cam.position)<6))return hint('وحوش قريبة')
 w.bed=[x+.5,y+2.61,z+.5];w.bedKey=k
 if(night())w.clock=Math.ceil(w.clock/360)*360
 return hint('تم تحديد نقطة العودة')
 }

 if(doorClosed(target)||doorOpen(target))return toggle91(x,y,z,target)
  if(target===44){if(y>30)cam.position.fromArray(homePoint());else cam.position.set(33.5,39.62,68.5);vy=0;return}
 if([43,80].includes(target)){
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let h=-1;h<=1;h++){
 let t=get(x+i,y+h,z+j)
 if([34,31,35,36].includes(t))return tapWorld({a:[x+i,y+h,z+j],lever:true})
 }
 for(let j of [-1,1])if(get(x+j,y,z)===79){let a=x+j*2,b=x+j*3,v=get(a,y,z);if(v>=0&&get(b,y,z)===-1&&!collides(cam.position,key(b,y,z))){change(b,y,z,v);change(a,y,z,-1)}}return}
 if(id===69&&[27,28].includes(target)){take(69);add(target===27?70:71);change(x,y,z,-1);hotbar();return}
 if(id==null||!h.prev)return
 let p=h.prev,[a,b,c]=p;if(!mayEdit(a,c))return hint('أرض محمية')
 if(mechanicById.has(id)&&(world.onlineId||world.realm))return hint('هذه الآلة متاحة في اللعب الفردي الآن');
 if(mechanicById.has(id)&&Object.keys(world.mechanics||{}).length>=circuitMax)return hint('بلغت حد 256 آلة');
 if((megaBlock(id)||variantMaterials.has(id))&&world.onlineId)return hint('بلوكات المودات متاحة في العالم الفردي');
 if(world.onlineId&&id>=NEX&&!onlineRoom?.expansion)return hint('يتطلب هذا البلوك تحديث خادم السيرفر');
 if(hull91()&&(deckHit91(a+.5,b+.5,c+.5)||doorClosed(id)&&deckHit91(a+.5,b+1.5,c+.5)))return;if(!inside(...p)||b<worldBottom()||b>61||collides(cam.position,key(...p)))return
 let block=id
 if(world.onlineId&&isPlaceable(id)&&!networkBlock074(id))return hint('هذا البلوك غير مدعوم في إصدار السيرفر الحالي');
 if(id===70||id===71)block=id===70?27:28
 else if(!isPlaceable(id))return useItem();if(isLogId(id))block=world.onlineId&&onlineRoom.schema<5?id:orientLog(id,h.a,h.prev);if(world.onlineId&&onlineRoom.schema<5&&block>=1667)return hint('حدّث السيرفر لاستخدام هذا المورد');
 if(doorClosed(id)){if(get(a,b+1,c)!==-1||collides(cam.position,key(a,b+1,c)))return;let dir=placementFacing(),hinge=placementHinge(a,b,c,dir);w.doorFacing??={};w.doorHinge??={};w.doorFacing[key(a,b,c)]=dir;w.doorFacing[key(a,b+1,c)]=dir;w.doorHinge[key(a,b,c)]=hinge;w.doorHinge[key(a,b+1,c)]=hinge;change(a,b+1,c,id)}
 if(isBed(id)){
 let sx=-Math.sin(cam.rotation.y),sz=-Math.cos(cam.rotation.y),dx=Math.abs(sx)>Math.abs(sz)?Math.sign(sx):0,dz=dx?0:Math.sign(sz)
 if(!mayEdit(a+dx,c+dz)||get(a+dx,b,c+dz)!==-1||collides(cam.position,key(a+dx,b,c+dz)))return hint('يلزم مكان بطول بلوكين')
 change(a+dx,b,c+dz,id);w.bedHeads91??={};w.bedHeads91[key(...p)]=false;w.bedHeads91[key(a+dx,b,c+dz)]=true;w.beds[key(...p)]=key(a+dx,b,c+dz);w.beds[key(a+dx,b,c+dz)]=key(...p)
 }
 if(id>=46&&id<50&&target===0){w.crops[key(...p)]={end:w.clock+cropDuration(id),id};block=45}
 if(world.onlineId&&extras89.has(block))return hint("متاح في اللعب الفردي");let submerged93=get(...p)===27;change(...p,block);if(doorClosed(block))link91(a,b,c);placed89(p,block,h);if(submerged93&&['slab','vertical','steps'].includes(extras89.get(block)))w.props89[key(...p)].wet=true;placeMachine(a,b,c,block);take(id);if(id===70||id===71)add(69)
 sound(260);hotbar();save()
}

