let helm079=-999;
/* SirajCraft expansion — original inventory, tools, adventure and mod catalogue. */
const iconCache=new Map();
const tr=(a,b)=>lang===0?a:b;
function itemPicture(id){
 if(iconCache.has(id))return iconCache.get(id);let sprite=stationIcon074(id)||icon073(id)||resourceSprite074(id)||improvedSprite(id)||furnitureSprite(id)||pixelItem(id);if(sprite){iconCache.set(id,sprite);return sprite;}
 let extra=adventureSprite(id)||newItemPicture(id);if(extra)return extra;
 let c=document.createElement('canvas');c.width=c.height=32;let g=c.getContext('2d'),col=blocks[id][2];
 let R=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)},shade='#26313b',highlight='#f7e9bc';
 if(gear[id]){
  let k=gear[id].kind;g.save();g.translate(16,16);g.rotate(Math.PI/4);g.translate(-16,-16);
  if(k===4){R(8,3,16,24,shade);R(10,5,12,17,col);R(12,22,8,4,col);R(14,8,4,12,highlight)}
  else{R(13,11,6,20,shade);R(14,12,4,17,'#84552f');R(14,12,1,16,'#bd8a52');
   if(k===0){R(2,3,28,5,shade);R(4,4,24,4,col);R(2,7,5,7,col);R(25,7,5,7,col)}
   if(k===1){R(15,2,14,14,shade);R(17,3,11,11,col);R(25,4,2,8,highlight)}
   if(k===2){R(10,0,12,13,shade);R(12,2,8,9,col);R(13,2,2,8,highlight)}
   if(k===3){R(12,0,8,20,shade);R(14,1,4,17,col);R(14,2,1,14,highlight);R(7,18,18,4,shade);R(8,19,16,2,col)}
  }g.restore();
 }else if(armorTypes[id]||id===77){
  let k=armorTypes[id]?.part??1;
  if(k===0){R(4,5,24,22,shade);R(6,7,20,16,col);R(9,17,14,7,'#162d36');R(7,8,18,2,highlight)}
  if(k===1){R(3,5,26,20,shade);R(5,7,22,8,col);R(9,13,14,15,col);R(10,8,12,4,shade);R(12,15,8,2,highlight)}
  if(k===2){R(5,4,22,25,shade);R(7,6,18,9,col);R(7,16,7,11,col);R(18,16,7,11,col)}
  if(k===3){for(let x of [3,18]){R(x,6,11,22,shade);R(x+2,8,7,17,col);R(x,22,11,4,col)}}
 }else if(id===74||id===76||id===E.wand||id===E.key1||id===E.key2||id===E.plane||id===E.dragonEgg){
  if(id===74){g.strokeStyle='#a36b3d';g.lineWidth=5;g.beginPath();g.arc(11,16,12,-1.1,1.1);g.stroke();g.strokeStyle='#f7e8d0';g.lineWidth=1;g.beginPath();g.moveTo(16,5);g.lineTo(16,27);g.stroke()}
  else if(id===E.dragonEgg){R(11,3,10,3,shade);R(7,6,18,6,col);R(5,12,22,13,col);R(9,25,14,4,col);R(11,10,5,4,highlight);R(16,19,5,4,shade)}
  else if(id===E.plane){R(14,4,4,24,shade);R(4,11,24,7,col);R(10,25,12,4,col);R(15,4,2,20,highlight)}
  else{g.save();g.translate(16,16);g.rotate(Math.PI/4);g.translate(-16,-16);R(14,9,4,22,'#815338');R(11,1,10,12,shade);R(13,2,6,9,col);R(13,3,2,5,highlight);g.restore()}
 } else return null;
 const uri=c.toDataURL();iconCache.set(id,uri);return uri;
}
const icon=id=>{if(!blocks[id])return '';let src=preview91(id)||specialIcon078(id)||(metals073&&Array.from(metals073.values()).includes(id)?blockPreview(id):null)||itemPicture(id)||blockPreview(id);return src?'<img class="item-pixel" src="'+src+'" alt="">':tile(id)};
function ensureEquipment(w=world){
 w.armorSlots??=Array(4).fill(null);w.craft2??=Array(4).fill(null);w.craft3??=Array(9).fill(null);w.upgrades??={};if(!w.mods){w.mods={...(data.activeMods||{})};w.allModsActive=!!data.allModsActive;w.activeBundles={...(data.activeBundles||{})};w.bundleRefs={...(data.bundleRefs||{})}}w.offhand??=null;
 if(w.armor===true&&!w.armorSlots.some(Boolean)){const iron=Object.keys(armorTypes).find(id=>armorTypes[id].tier===3&&armorTypes[id].part===1);w.armorSlots[1]=[+iron,1,0];w.armor=false}
}
function armorProtection(){if(!world)return 0;ensureEquipment();return Math.min(.8,(world.armor? .3:0)+world.armorSlots.reduce((n,s)=>n+(s?(armorTypes[s[0]]?.tier*.037||0)+(world.upgrades?.[s[0]]?.protect||0)*.025:0),0))}
function equipHeld(id){ensureEquipment();let p=armorTypes[id].part;[world.armorSlots[p],world.slots[world.slot]]=[world.slots[world.slot],world.armorSlots[p]]}
let bagSize=2,bagFrom=null,bagBook=false,bagCreative=false,bagChoice=-1,bagSplit=false;
const craftList=world=>{
 let all=recipes.filter(r=>r[0]!==77&&(!world.onlineId||r[0]!==helm079)).concat(Object.entries(armorTypes).map(([id,a])=>[+id,1,a.mat,[5,8,7,4][a.part]]));
 all.push([E.key1,1,53,2,18,2],[E.key2,1,E.crystal,3,23,1],[E.enchant,1,64,1,6,4,37,2],[E.anvil,1,ironBlock073,3,53,4],[E.forge,1,53,3,6,3],[E.grind,1,6,2,52,2],
 [E.jade,4,E.aether,1,6,3],[E.copper,4,54,1,6,3],[E.slate,4,7,4],[E.rose,4,15,3,55,1]);
 if(modEnabled('furniture'))all.push([E.chair,2,13,3,52,2],[E.sofa,1,13,3,40,3],[E.shelf,1,13,6]);
 if(modEnabled('industry'))all.push([E.lift,1,53,5,54,2],[E.lamp,2,17,2,53,2]);
 if(modEnabled('planes'))all.push([E.plane,1,13,3,53,2,40,2]);
 if(modEnabled('magic'))all.push([E.wand,1,E.crystal,1,52,2]);
 all.push(...megaRecipes());return all.filter(r=>{let pat=recipePattern(r);return bagSize===3||(!gear[r[0]]&&(!pat||pat.length<=2&&pat[0].length<=2)&&r.slice(3).filter((_,i)=>i%2===0).reduce((a,b)=>a+b,0)<=4)});
};
function needs(r){let m={};for(let i=2;i<r.length;i+=2)m[r[i]]=(m[r[i]]||0)+r[i+1];return m}
function gridStacks(){return world['craft'+bagSize]}
function stackAt(ref){return ref[0]==='i'?world.slots[ref[1]]:ref[0]==='a'?world.armorSlots[ref[1]]:ref[0]==='c'?gridStacks()[ref[1]]:world.shield||world.offhand}
function setStack(ref,s){if(ref[0]==='i')world.slots[ref[1]]=s;else if(ref[0]==='a')world.armorSlots[ref[1]]=s;else if(ref[0]==='c')gridStacks()[ref[1]]=s;else {world.shield=gear[s?.[0]]?.kind===4?s:null;world.offhand=world.shield?null:s}}
function accepts(ref,s){return !s||ref[0]!=='a'||armorTypes[s[0]]?.part===ref[1]}
function bagSlot(type,i,label=''){
 let ref=[type,i],s=stackAt(ref),selected=bagFrom&&bagFrom.join()===ref.join(),title=s?(s[3]||blockName(s[0]))+' ×'+s[1]:label;
 return '<button class="inv-slot '+(selected?'chosen':'')+'" title="'+esc(title).replaceAll('"','&quot;')+'" onclick="bagMove(\''+type+'\','+i+')">'+(s?icon(s[0])+(s[1]>1?'<em>'+s[1]+'</em>':'')+(world.upgrades?.[s[0]]?'<span class="ench">✦</span>':''):'<span class="emptylabel">'+label+'</span>')+'</button>';
}
function bagMove(type,i){
 let t=[type,i],b=stackAt(t);if(!bagFrom){if(b)bagFrom=t;bagDraw();return}
 let a=stackAt(bagFrom);if(!a||bagFrom.join()===t.join()){bagFrom=null;bagDraw();return}
 if(!accepts(t,a)||!accepts(bagFrom,b)){bagFrom=null;bagDraw('هذه الخانة لا تقبل هذا المورد');return}
 if(b&&a[0]===b[0]&&cap(a[0])>1&&b[1]<cap(a[0])){let n=Math.min(a[1],cap(a[0])-b[1],bagSplit?1:a[1]);b[1]+=n;a[1]-=n;if(!a[1])setStack(bagFrom,null)}
 else if(!b&&bagSplit&&a[1]>1){setStack(t,[a[0],1,a[2]||0]);a[1]--}
 else {setStack(t,a);setStack(bagFrom,b)}
 bagFrom=null;bagChoice=-1;save();bagDraw();
}
function craftOptions(){let have={};for(let s of gridStacks())if(s)have[s[0]]=(have[s[0]]||0)+s[1];return craftList(world).filter(r=>{let pat=recipePattern(r);if(pat)return !!patternFit(r);let n=needs(r);return Object.keys(have).every(k=>k in n)&&Object.keys(n).every(k=>have[k]>=n[k])})}
function craftTake(){
 let choices=craftOptions(),r=choices[bagChoice<0?0:bagChoice]||choices[0];if(!r)return;
 let bak=JSON.stringify(world.slots),grid=JSON.stringify(gridStacks());let n=needs(r),fit=patternFit(r);
 if(fit)for(let k of fit)gridStacks()[k][1]--;else for(let s of gridStacks())if(s){let k=s[0],q=Math.min(s[1],n[k]||0);s[1]-=q;n[k]-=q}
 for(let i=0;i<gridStacks().length;i++)if(gridStacks()[i]?.[1]===0)gridStacks()[i]=null;
 if(creative()){let j=world.slots.findIndex(s=>!s);if(j<0)j=world.slot;world.slots[j]=[r[0],Math.min(cap(r[0]),r[1]),0]}
 else if(!add(r[0],r[1])){world.slots=JSON.parse(bak);world['craft'+bagSize]=JSON.parse(grid);return bagDraw('الحقيبة ممتلئة')}
 recordQuest('craft',r[1]);sound(510);save();bagDraw();
}
function clearCraft(){let bak=JSON.stringify(world.slots);for(let s of gridStacks())if(s&&!creative()&&!add(...s)){world.slots=JSON.parse(bak);return false}world['craft'+bagSize]=Array(bagSize**2).fill(null);return true}
function recipeFill(i){let r=craftList(world)[i];if(!r)return;let backup=JSON.stringify([world.slots,gridStacks()]);if(!clearCraft())return bagDraw('أفرغ حقيبتك أولاً');
 function fail(){[world.slots,world['craft'+bagSize]]=JSON.parse(backup);bagDraw('المواد غير كافية')}
 let pat=recipePattern(r);if(pat){if(pat.length>bagSize||pat[0].length>bagSize)return fail();for(let y=0;y<pat.length;y++)for(let x=0;x<pat[y].length;x++){let id=pat[y][x];if(id==null)continue;if(r[0]===29&&id===13&&!count(id))id=woodStyles.map(w=>w[3]).find(i=>count(i)>0);if(id==null||!take(id,1))return fail();gridStacks()[y*bagSize+x]=[id,1,0]}}
 else{let j=0;for(let [id,n] of Object.entries(needs(r))){if(j>=bagSize**2||!take(+id,n))return fail();gridStacks()[j++]=[+id,n,0]}}
 let options=craftOptions();bagChoice=Math.max(0,options.findIndex(a=>JSON.stringify(a)===JSON.stringify(r)));bagBook=false;save();bagDraw()}
function inventory(){if(world.mode===3)return;openBag(2)}
function openBag(n){ensureEquipment();bagSize=n;bagFrom=null;bagBook=false;bagCreative=creative();bagChoice=-1;catPage=0;catQuery='';creativeCategory=world.onlineId?'all':'fresh';bagDraw()}
function previewAvatar(){let s=world.armorSlots,outfit=skinOutfits[data.outfit||0]||skinOutfits[0];return '<div class="paper-avatar"><i class="hair"></i><i class="head" style="'+(s[0]?'background:'+blocks[s[0][0]][2]:'background:'+cssColor(outfit[3]))+'"></i><i class="torso" style="'+(s[1]?'background:'+blocks[s[1][0]][2]:'background:'+cssColor(outfit[1]))+'"></i><i class="arm left"></i><i class="arm right"></i><i class="leg one" style="'+(s[2]?'background:'+blocks[s[2][0]][2]:'')+'"></i><i class="leg two" style="'+(s[2]?'background:'+blocks[s[2][0]][2]:'')+'"></i><i class="shoe one" style="'+(s[3]?'background:'+blocks[s[3][0]][2]:'')+'"></i><i class="shoe two" style="'+(s[3]?'background:'+blocks[s[3][0]][2]:'')+'"></i></div>'}
function bagDraw(msg=''){
 let opts=craftOptions(),out=opts[bagChoice<0?0:bagChoice]||opts[0],slots=world.slots;
 if(bagBook){panel('bag','كتاب الوصفات','<div class="recipe-page">'+btn('رجوع للجرد','bagBook=false;bagDraw()','gold')+'<input placeholder="ابحث عن وصفة" value="'+esc(recipeQuery).replaceAll('"','&quot;')+'" oninput="recipeSearch(this.value)"></div><div id="recipeRows">'+recipeRows()+'</div><small>'+esc(msg)+'</small>');return}
 if(bagCreative){panel('bag','موارد كريتيف',creativeTabs()+'<div class="inv-tools">'+btn('الجرد','bagCreative=false;bagDraw()')+'<input id="catalogSearch" placeholder="بحث" oninput="catalogFilter(this.value)"></div><div class="creative-catalog" id="creativeCatalog">'+catalogItems(catQuery)+'</div>'+creativeSelection074()+creativeQuick());if($('catalogSearch'))$('catalogSearch').value=catQuery;ui.firstElementChild.classList.add('inventory-panel');return}
 panel('bag','حقيبة اللاعب','<div class="inventory-shell" dir="ltr"><div class="inv-top"><div class="equipment"><div class="armor-column">'+['خوذة','صدرية','سروال','حذاء'].map((l,i)=>bagSlot('a',i,l)).join('')+'</div><div class="avatar-card">'+previewAvatar()+'<small>'+esc(playerName())+'</small></div><div class="offhand">'+bagSlot('o',0,'يد يسرى')+'</div></div><div class="craft-area" dir="rtl"><div class="craft-title">التصنيع '+bagSize+'×'+bagSize+'</div><div class="craft-row" dir="ltr"><div class="craft-grid" style="--n:'+bagSize+'">'+gridStacks().map((_,i)=>bagSlot('c',i,'')).join('')+'</div><span class="craft-arrow">➜</span><button class="inv-slot output" onclick="craftTake()">'+(out?icon(out[0])+'<em>'+out[1]+'</em>':'')+'</button></div><div class="inv-tools">'+btn('▤ الوصفات','bagBook=true;bagDraw()')+(opts.length>1?btn('بدّل الناتج','bagChoice=(bagChoice+1)%craftOptions().length;bagDraw()'):'')+btn('إفراغ','clearCraft();save();bagDraw()')+'</div></div></div><div class="inv-tools" dir="rtl">'+btn(bagSplit?'نقل قطعة ✓':'نقل كامل','bagSplit=!bagSplit;bagDraw()')+(creative()?btn('موارد كريتيف','bagCreative=true;bagDraw()','gold'):'')+btn('ترتيب الحقيبة','sortBag074()')+'<span>'+esc(msg|| (bagFrom?'اختر خانة الوجهة':'المس مورداً ثم خانة لنقله'))+'</span></div><div class="inv-grid">'+slots.slice(9).map((_,i)=>bagSlot('i',i+9)).join('')+'</div><div class="inv-grid quick">'+slots.slice(0,9).map((_,i)=>bagSlot('i',i)).join('')+'</div></div>');
 ui.firstElementChild.classList.add('inventory-panel');
}
let catPage=0,catQuery='';
function catalogItems(q){catQuery=q;if(creativeCategory==='eggs')return eggCatalog(q);let rows=blocks.map((_,i)=>i).filter(i=>i!==35&&categoryMatches(i)&&blockUnlocked(i)&&(!world.onlineId||!isPlaceable(i)||networkBlock074(i))&&blockName(i).toLowerCase().includes(q.toLowerCase())),pages=Math.max(1,Math.ceil(rows.length/54));if(creativeCategory==='fresh'){let featured=[27,28,50,blast93,canon93,...themes93.map(t=>t.id),31,34,36,mechanicsIds.waystone,warp89,mechanicsIds.wire,mechanicsIds.button,50,bell89,totem89,bone89,meal89,lapis89,E.enchant,...ovens89,...Array.from(new Set(extras89.values()),kind=>[...extras89].find(a=>a[1]===kind)[0])];rows=[...new Set([...featured.filter(i=>rows.includes(i)),...rows])]}if(creativeCategory==='tools')rows.sort((a,b)=>rank92(a)-rank92(b));catPage=Math.min(catPage,pages-1);
 return rows.slice(catPage*54,catPage*54+54).map(i=>'<button class="inv-slot" title="'+esc(blockName(i)).replaceAll('"','&quot;')+'" onclick="creativePick('+i+')">'+icon(i)+'</button>').join('')+'<div class="catalog-nav">'+btn('السابق','catalogPage(-1)')+'<span>'+ (catPage+1)+' / '+pages+' · '+rows.length+' مورد</span>'+btn('التالي','catalogPage(1)')+'</div>'}
function catalogFilter(q){if(q&&creativeCategory==='fresh'){creativeCategory='all';let tabs=document.querySelector('.creative-tabs');if(tabs)tabs.outerHTML=creativeTabs()}catPage=0;$('creativeCatalog').innerHTML=catalogItems(q)}
function catalogPage(n){catPage=Math.max(0,catPage+n);$('creativeCatalog').innerHTML=catalogItems(catQuery)}
function creativePick(id){if(!blockUnlocked(id))return;world.slots[world.slot]=[id,1,0];eggChoice=null;save();bagDraw(blockName(id))}
const baseMods=[['skins','السكنات',50,'اختيار لون ملابس الشخصية','✦'],['farm','الزراعة',75,'حصاد أوفر للمحاصيل','🌾'],['furniture','الأثاث',100,'مقاعد وأرائك وخزائن تصنعها','▤'],['cars','السيارات',150,'صناعة وقيادة السيارة','🚗'],['trains','القطارات',200,'عربات تسير على السكك','🚃'],['planes','الطائرات',250,'صنع طائرة شراعية وقيادتها','✈'],['industry','الآلات',300,'مصاعد ومصابيح صناعية','⚙'],['dinos','الديناصورات',350,'ظهور ديناصورات في العالم الجديد','🦕'],['dragons','التنانين',400,'ركوب التنين من بيضته','🐉'],['magic','السحر',500,'عصا بلورية لعلاج اللاعب','✧']];
function trialWallet(){data.trialGems??=100;data.trialOwned??={};data.activeMods??={};return data.gift92?BigInt(data.trialGems)+BigInt('100000000000000000000'):data.trialGems}
const rewardCodes076=new Set(['SIRAJ8462','CRAFT7391','GEMS5824','WORLD9163','GIFT4278']);
let rewardBusy076=false;
function giftScreen(message=''){panel('gifts','أكواد الهدايا','<p>رصيدك: 💎 '+trialWallet()+'</p><input id="giftCode" maxlength="24" autocomplete="off" autocapitalize="characters" placeholder="أدخل كود الهدية" style="width:90%;direction:ltr;text-align:center" onkeydown="if(event.key===\'Enter\')redeemGiftInput()"><div class="row"><button id="redeem076" class="gold" onclick="redeemGiftInput()">استرداد</button>'+btn('المتجر','modStore()')+'</div><small id="giftResult076" aria-live="polite">'+esc(message)+'</small><small>كل كود جديد: 1,000 جوهرة. الاستخدام مرة واحدة لكل معرّف لاعب محفوظ في السيرفر. يتطلب الاتصال بالإنترنت.</small>')}
async function redeemGiftInput(){let input=$('giftCode');if(!input||rewardBusy076)return;const code=input.value;rewardBusy076=true;let b=$('redeem076');if(b)b.disabled=true;if($('giftResult076'))$('giftResult076').textContent='جارٍ التحقق من الكود…';try{let r=await redeemGift(code);if(screenName==='gifts'){giftScreen(r.text)}}finally{rewardBusy076=false;if($('redeem076'))$('redeem076').disabled=false}}
function modEnabled(id){return !!(world&&!world.onlineId&&world.mods?.[id])}
let modPage=0,modGroup='الكل',modQuery='';
function modResults(){
 let q=modQuery.trim().toLowerCase();
 return baseMods.map((m,i)=>[m,i]).filter(([m])=>(modGroup==='الكل'||modGroup==='المملوكة'&&data.trialOwned[m[0]]||modMeta[m[0]]?.group===modGroup)&&(!q||(m[1]+' '+m[3]).toLowerCase().includes(q)))
}
function modCards(){
 let results=modResults(),pages=Math.max(1,Math.ceil(results.length/12));modPage=Math.min(modPage,pages-1);
 return '<div class="mod-grid">'+results.slice(modPage*12,modPage*12+12).map(([[id,n,p,d,icon],i])=>{let own=data.trialOwned[id],on=(world?.mods||data.activeMods)[id];return '<article class="mod-card"><div class="mod-icon">'+icon+'</div><strong>'+n+'</strong><small>'+d+'</small>'+btn(own?(on?'إيقاف':'تفعيل'):'💎 '+p,'modAction('+i+')',own?'':'gold')+'</article>'}).join('')+'</div><div class="mod-nav">'+btn('السابق','modPageBy(-1)')+'<span>'+ (modPage+1)+' / '+pages+' · '+results.length+' مود</span>'+btn('التالي','modPageBy(1)')+'</div>';
}
function changeModGroup(i){modGroup=modGroups[i]||'الكل';modPage=0;modStore()}
function modSearch(q){modQuery=q;modPage=0;$('modResults').innerHTML=modCards()}
function modPageBy(n){modPage=Math.max(0,modPage+n);$('modResults').innerHTML=modCards()}
function modStore(){let gems=trialWallet();panel('mods','متجر المودات · '+baseMods.length,'<div class="wallet"><strong>💎 '+gems+'</strong>'+btn('شحن الجواهر','shopScreen()','gold')+btn('أكواد الهدايا','giftScreen()')+btn('السكنات','skinMarket()')+'</div><small>رصيد محلي • المودات الجديدة تعمل في اللعب الفردي</small><div class="mod-filter">'+modGroups.map((g,i)=>btn(g,'changeModGroup('+i+')',modGroup===g?'on':'')).join('')+'</div><input id="modQuery" class="mod-search" placeholder="ابحث عن مود" value="'+esc(modQuery).replaceAll('"','&quot;')+'" oninput="modSearch(this.value)"><div id="modResults">'+modCards()+'</div>')}
function modAction(i){trialWallet();let row=baseMods[i];if(!row)return;let [id,n,p]=row;
 if(world?.onlineId){alert('المودات الجديدة متاحة في اللعب الفردي');return}
 if(!data.trialOwned[id]){if(trialWallet()<p)return shopScreen();if(!confirm('شراء '+n+' مقابل '+p+' جوهرة تجريبية؟'))return;data.trialGems-=p;data.trialOwned[id]=true}
 let target=world?.mods||data.activeMods;target[id]=!target[id];activeVariantEpoch++;
 if(target[id])for(let [x,y] of [['endlessday','endlessnight'],['rainyweather','clearweather'],['warmlight','coollight']]){if(id===x)target[y]=false;if(id===y)target[x]=false}
 if(modMeta[id]?.type==='creature'&&world){syncModCreatures();syncVariantCreatures()}
 save();modStore()
}
function skinPicker(){panel('mods','ملابس الشخصية','<div class="mod-grid">'+['#16837c','#b05c48','#5366a2','#957849','#48864c','#75629e'].map((c,i)=>btn('<span style="display:block;background:'+c+';height:10vh;border-radius:1vh"></span>لون '+(i+1),'data.skin='+i+';save();skinPicker()')).join('')+'</div>'+btn('المتجر','modStore()'))}
function shopScreen(){panel('shop','شحن الجواهر',btn('استرداد كود هدية','giftScreen()','gold')+'<p>الشحن الحقيقي غير مفعّل في هذه النسخة. يلزم ربط Google Play بحساب المطور والتحقق من الدفع.</p><div class="mod-grid">'+[[100,.99],[250,1.99],[600,3.99],[1500,8.99],[3500,19.99]].map(([n,p])=>'<article class="mod-card">💎 '+n+'<small>$'+p+'</small><button disabled>غير متاح بعد</button></article>').join('')+'</div>'+btn('العودة','modStore()'))}
var googleAttempt86,googleSession86;
function googleMenu86(message=''){
 const signed=googleSession86&&googleSession86===onlineSocket&&onlineSocket.readyState===1;
 panel(data.introSeen?'account':'welcome',data.introSeen?'حساب اللاعب':'مرحبًا بك في SirajCraft',
 '<p>'+esc(message||(signed?'تم التحقق من حساب Google':'عند الدخول لأول مرة، يرتبط حساب Google بملف اللاعب الحالي. ستتم استعادة عوالم الحساب وحفظها تلقائيًا عبر الإنترنت.'))+'</p>'+
 (googleAttempt86?'<p>جارٍ تسجيل الدخول…</p>':signed?btn('إنهاء الجلسة والعودة للضيف','endGoogle86()'):
 btn('تسجيل الدخول باستخدام Google','startGoogle86()','gold')+'<p>'+btn('متابعة كضيف',data.introSeen?'home()':'introName()')+'</p>')+
 (signed&&sync87?'<p id="cloud87">'+esc(sync87.message)+'</p>'+(sync87.cache.dirty&&!sync87.blocked?btn('إعادة محاولة الحفظ','upload87(sync87)'):''):'')+
 (signed?btn('متابعة اللعب' ,'home()','gold'):''));
}
function endGoogle86(){googleSession86=null;closeConnection();home()}
function accountScreen(){googleMenu86()}
function welcomeScreen(){if(!data.introSeen)googleMenu86()}
async function startGoogle86(){
 if(googleAttempt86)return;
 if(!window.SirajGoogle?.signIn)return googleMenu86('يلزم إصدار أندرويد الداعم لتسجيل الدخول.');
 const host='wss://sirajcraft-login-test.siraj122523.workers.dev/ws';
 if(endpoint()!==host)return googleMenu86('هذه النسخة تتطلب خادم اختبار تسجيل الدخول.');
 const attempt=googleAttempt86={};googleMenu86();
 try{
  const ws=await connectServer();
  if(ws.url!==host)throw Error('عنوان الخادم غير مطابق');
  const profile=await ensureServerProfile072();
  const {nonce}=await rpc('google_begin',{},ws);
  if(!/^[a-f0-9]{64}$/.test(nonce))throw Error('طلب الدخول غير صالح');
  const token=await new Promise((resolve,reject)=>{
   Object.assign(attempt,{nonce,resolve,reject});
   attempt.timer=setTimeout(()=>reject(Error('انتهت مهلة تسجيل الدخول')),120000);
   window.SirajGoogle.signIn(nonce);
  });
  const result=await rpc('google_finish',{token},ws);
  if(!result.verified||!result.publicId||ws!==onlineSocket){closeConnection();throw Error('تعذر تأكيد الحساب')}
  if(result.publicId!==profile.publicId){
   guest86={playerName:data.playerName,publicPlayerId:data.publicPlayerId,outfit:data.outfit,onlineProfiles:data.onlineProfiles};
   data.googleInventories86??={};
   Object.assign(data,{playerName:result.name,publicPlayerId:result.publicId,outfit:result.skin,onlineProfiles:data.googleInventories86[result.publicId]||{}});
  }
  googleSession86=ws;await openCloud87(ws,result.publicId);data.introSeen=true;save();
 }catch(e){closeConnection();attempt.error=e.message||'تعذر تسجيل الدخول'}
 finally{clearTimeout(attempt.timer);googleAttempt86=null;googleMenu86(attempt.error)}
}
window.sirajGoogleResult=(nonce,token,error)=>{
 const a=googleAttempt86;
 if(!a||!a.nonce||nonce!==a.nonce)return;
 a.nonce=null;
 if(token)a.resolve(token);else a.reject(Error(error||'أُلغي تسجيل الدخول'));
};

function upgradeStation(id){ensureEquipment();let s=world.slots[world.slot],b=s?.[0];let allowed=gear[b]||armorTypes[b]||b===74||b===77;if(!allowed)return panel('upgrades','التطوير','<p>ضع الأداة أو الدرع المراد تطويره في الخانة المحددة في شريط الأدوات.</p>'+btn('الجرد','inventory()'));let u=world.upgrades[b]||{};let options=id===E.grind?[['reset','إزالة التطويرات',0]]:id===E.anvil?[['repair','إصلاح الأداة',5]]:id===E.forge?[['tier','ترقية المعدن',10]]:armorTypes[b]?[['protect','الحماية',5]]:[['sharp','الحدة',5],['eff','الكفاءة',5],['durable','المتانة',5]];panel('upgrades',blockName(id),'<p>'+icon(b)+' '+blockName(b)+'　★ '+Math.floor(world.xp/10)+'</p><div class="recipes">'+options.map(([k,n,c])=>btn(n+' '+(u[k]||0)+(c?' · '+c+' XP':''),'upgradeApply(\''+k+'\','+id+','+c+')')).join('')+'</div>')}
function upgradeApply(k,stationId,cost){let s=world.slots[world.slot],id=s?.[0];if(id==null)return;if(world.xp<cost&&!creative())return alert('الخبرة غير كافية');if(k==='reset')delete world.upgrades[id];else if(k==='repair')s[2]=0;else if(k==='tier'){let next=gear[id]?+Object.keys(gear).find(x=>gear[x].kind===gear[id].kind&&gear[x].tier===gear[id].tier+1):+Object.keys(armorTypes).find(x=>armorTypes[x].part===armorTypes[id]?.part&&armorTypes[x].tier===armorTypes[id]?.tier+1);if(!next)return alert('وصلت إلى أعلى مستوى');let mat=gear[next]?ores[gear[next].tier-1]:armorTypes[next].mat;if(!take(mat,2))return alert('تحتاج قطعتين من المعدن التالي');s[0]=next;s[2]=0}else{let u=world.upgrades[id]??={};if((u[k]||0)>=3)return alert('أعلى مستوى');if(!take(lapis89,1)&&!creative())return alert('تحتاج حجر اللازورد');u[k]=(u[k]||0)+1}if(!creative())world.xp-=cost;save();upgradeStation(stationId)}
let equipSignature='';
function updateEquipmentModel(){if(!avatar||!world)return;let a=world.armorSlots||[],sig=a.map(s=>s?.[0]||0).join()+':'+(modEnabled('skins')?data.skin??0:0)+':'+(data.outfit||0)+':'+!!world.shield+':'+(world.offhand?.[0]??'');if(sig===equipSignature)return;equipSignature=sig;if(avatar.equip)avatar.remove(avatar.equip);let g=avatar.equip=new T.Group();avatar.add(g);let color=i=>parseInt(blocks[a[i][0]][2].slice(1),16);outfitModel(g,data.outfit||0);if(a[0])cube(g,0,1.8,0,.7,.25,.64,color(0));if(a[1])cube(g,0,1.03,.03,.77,.65,.53,color(1));if(a[2])for(let i of [-1,1])cube(g,i*.17,.32,0,.26,.45,.29,color(2));if(a[3])for(let i of [-1,1])cube(g,i*.17,.12,.02,.28,.22,.35,color(3));if(world.shield){let q=new T.Group();g.add(q);q.position.set(-.56,.86,.27);q.scale.setScalar(1.48);shieldShape075(q,world.shield[0]);}if(world.offhand)cube(g,-.55,.65,.22,.19,.3,.19,parseInt(blocks[world.offhand[0]][2].slice(1),16))}
function placeMainExpansion(){if(!world.v2)return;let x=108,z=174,y=surfaceY(x,z)+1;for(let dx=-2;dx<=2;dx++)for(let dy=0;dy<5;dy++)put(x+dx,y+dy,z,Math.abs(dx)===2||dy===0||dy===4?E.ember:-1);put(x,y+1,z,E.gate);if(modEnabled('dinos'))for(let i=0;i<5;i++){let x=80+i*4,z=142;locs.push(['dino',x,surfaceY(x,z)+1,z])}}
const realmFields=['props89','bedHeads91','edits','seen','boxes','dead','doors','crops','ovens','pets','beds','bed','bedKey','grave','origin','pos','pitch','yaw','young','guard','markers','spawned','spawnCount','furnaceChoice'];
function adventureGuide(){panel('guide','مغامرة الجمر والأفق',(world.v4?'<p>ابنِ إطارًا من السبج بعرض 4 وارتفاع 5 بلوكات. اصنع قداحة البلور من حديد وفحم، والمس الإطار لتشغيله، ثم ادخل مجال البوابة 3 ثوانٍ. اجمع بلورات الجمر للوصول إلى الأفق.</p>':'<p>اصنع مفتاح الجمر من حديد مصهور ×2 وفحم ×2 في الجرد.</p><p>بوابة الجمر بالقرب من X 108، Z 174 (الإحداثيات الداخلية). اجمع البلورات واصنع مفتاح الأفق.</p>')+(world.realm?btn('الرجوع للعالم الرئيسي','switchRealm(\'main\')'):'')+btn('عودة','resume()','gold'))}
function useRealmGate(id){if(world.onlineId)return hint('العوالم الجديدة للفردي في هذه النسخة');let realm=world.realm||'main';if(id===E.gate&&realm==='main'){if(!world.emberUnlocked&&!take(E.key1))return hint('اصنع مفتاح الجمر من طاولة الصناعة');world.emberUnlocked=true;return switchRealm('ember')}
 if(id===E.gate2&&realm==='ember'){if(!world.horizonUnlocked&&!take(E.key2))return hint('اصنع مفتاح الأفق');world.horizonUnlocked=true;return switchRealm('horizon')}
 if(id===E.return){if(realm==='horizon'&&!world.finished)return hint('اهزم تنين الأفق أولاً');return switchRealm(realm==='horizon'?'ember':'main')}}
async function switchRealm(target){let w=world;save();w.realms??={};let current=w.realm||'main',snap={};for(let k of realmFields){if(w[k]!=null)snap[k]=w[k];delete w[k]}w.realms[current]=snap;let dest=w.realms[target]||{edits:{},seen:{},boxes:{},dead:{},doors:{},crops:{},ovens:{},pets:{},beds:{},origin:[128.5,23.62,128.5],pos:[128.5,23.62,128.5],pitch:-.1,yaw:0};delete w.realms[target];Object.assign(w,dest);w.realm=target==='main'?null:target;w.ride=null;w.flying=false;await launch(w);save()}
function generateRealm074(){
 if(travelRealms[world.realm])return generateExtraRealm();
 remoteBlocks.clear();editBins.clear();size=256;terrain=new Int16Array(K*(H-LOW)).fill(-1);locs=[];let ember=world.realm==='ember';
 for(let x=0;x<256;x++)for(let z=0;z<256;z++){
  let dist=Math.hypot(x-128,z-128),n=Math.sin(x*.15)+Math.cos(z*.13),h=ember?18+Math.floor(n*2):22+Math.floor(n*2);
  if(dist<15)h=22;if(!ember&&dist>40&&((Math.sin(x*.1)+Math.cos(z*.11))<.8))continue;
  if(ember&&dist>17&&Math.sin(x*.08)+Math.cos(z*.09)<-.5){for(let y=6;y<14;y++)put(x,y,z,28);continue}
  for(let y=ember?0:h-6;y<=h;y++)put(x,y,z,y===h?(ember?E.ash:E.star):ember?E.ember:E.star);
  if(dist>15&&randomAt(x,z,173)<.02)put(x,h+1,z,ember?E.crystal:E.aether);
 }
 for(let x=122;x<=134;x++)for(let z=122;z<=134;z++)put(x,22,z,ember?E.ember:E.star);
 put(128,23,134,E.return);if(ember){put(128,23,121,E.gate2);put(125,23,125,29);for(let i=0;i<9;i++)put(119+i,23,116,E.crystal);for(let i=0;i<6;i++)locs.push(['shade',120+i*3,23,114])}
 else{for(let x=121;x<=135;x++)for(let z=108;z<=122;z++){put(x,22,z,E.star);for(let y=23;y<=27;y++)put(x,y,z,-1)}for(let x of [112,144])for(let z of [112,144]){for(let y=23;y<30;y++)put(x,y,z,E.star);put(x,30,z,E.aether)}locs.push(['horizonDragon',128,23,113])}
 for(let k in world.edits){let [x,y,z]=unpack(k);if(x<256&&z<256)put(x,y,z,world.edits[k])}
}
function expansionModel(type){let o=new T.Group(),c=type==='dino'?0x589581:type==='glider'?0xc2b490:0x49377d;let m=(x,y,z,w,h,d,col=c)=>cube(o,x,y,z,w,h,d,col);if(type==='glider'){m(0,.35,0,.55,.3,2.1);for(let i of [-1,1])m(i*1.05,.35,0,1.7,.1,.75,0x68b7c3);m(0,.65,-.7,.2,.6,.18);return o}m(0,.9,0,1,.95,1.85);m(0,1.3,1,.5,.75,.75);m(0,1.55,1.5,.7,.65,.75);m(0,1.41,1.97,.56,.27,.25,0x36505e);for(let i of [-1,1]){m(i*.22,1.67,1.86,.13,.14,.08,0xffd56a);for(let j of [-1,1])m(i*.42,.36,j*.64,.25,.72,.26,0x334453);if(type==='horizonDragon'){m(i*1.37,1.2,-.25,1.9,.13,1.2,0x735f9f);m(i*.22,1.95,1.29,.17,.4,.19,0xc5c6e7)}}m(0,.8,-1.24,.32,.32,.9);m(0,.7,-1.9,.18,.18,.5);if(type==='horizonDragon'){o.scale.setScalar(1.7);o.userData.horizonDragon=true;}return o}
let chatHistory=[],mutedPlayers=new Set();
function receiveChat(m){if(mutedPlayers.has(m.player))return;chatHistory.push({name:String(m.name||'السيرفر').slice(0,24),text:String(m.text||'').slice(0,220),player:m.player||''});if(chatHistory.length>60)chatHistory.shift();if(screenName==='chat')renderChat();renderChatOverlay()}
function renderChatOverlay(){if(!hud||!$('chatButton'))return;let el=$('chatOverlay');if(!el){el=document.createElement('div');el.id='chatOverlay';hud.append(el)}el.innerHTML=world?.onlineId?chatHistory.slice(-3).map(m=>'<div><b>'+esc(m.name)+': </b>'+esc(m.text)+'</div>').join(''):''}
function chatPanel(){panel('chat','💬 دردشة العالم','<div id="chatMessages" class="chat-log"></div><div class="chat-input"><input id="chatText" maxlength="220" placeholder="اكتب رسالة" onkeydown="if(event.key===\'Enter\')sendChat()">'+btn('إرسال','sendChat()','gold')+'</div><small>لا تشارك بيانات شخصية. أوامر الإدارة للمالك فقط.</small>');renderChat()}
function renderChat(){let el=$('chatMessages');if(!el)return;el.innerHTML=chatHistory.map((m,i)=>'<div class="chat-line"><b>'+esc(m.name)+'</b><span>'+esc(m.text)+'</span>'+(m.player?btn('كتم','muteChat('+i+')'):'')+'</div>').join('');el.scrollTop=el.scrollHeight}
function muteChat(i){mutedPlayers.add(chatHistory[i].player);chatHistory=chatHistory.filter(m=>!mutedPlayers.has(m.player));renderChat()}
function chatNotice(text){receiveChat({name:'النظام',text})}
async function sendChat(){let s=$('chatText')?.value.trim();if(!s)return;$('chatText').value='';if(!world.onlineId)return localCommand079(s);if(s[0]==='/'&&!/^\/(kick|ban)\s+\S+$/i.test(s))return chatNotice('أكواد الغش ملغاة.');try{await rpc(s[0]==='/'?'command':'chat',{text:s,name:playerName()})}catch(e){chatNotice(e.message)}}
function receiveCommand(m){if(!world||!['time','weather'].includes(m.cmd))return;applyCommand(m.cmd,m.args||[])}
function applyCommand(cmd,args){if(cmd==='time'&&!world.onlineId)world.clock=Math.floor(world.clock/360)*360+(args[0]==='night'?230:5);else if(cmd==='weather')world.weather=args[0]==='rain'?'rain':'clear';else if(cmd!=='time')return;save()}
function expansionTexture(g,id,r){
 g.save();g.setTransform(2,0,0,2,0,0);
 const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 if([E.ember,E.ash,E.star,E.jade,E.slate,E.rose,E.copper].includes(id)){
  for(let n=0;n<100;n++)R(Math.floor(r()*32),Math.floor(r()*32),1+Math.floor(r()*4),1+r()*2,r()>.5?'#ffffff20':'#191f2940');
  if([E.copper,E.slate,E.jade].includes(id)){for(let y=0;y<32;y+=8){R(0,y,32,1,'#141d2a88');for(let x=y%16?8:0;x<32;x+=16)R(x,y,1,8,'#141d2a88')}}
 }else if([E.crystal,E.aether,E.gate,E.gate2,E.return,E.enchant].includes(id)){
  R(0,0,32,32,'#252938');for(let i=0;i<5;i++){let x=2+i*6,y=5+Math.floor(r()*10);R(x,y,4,22-y,blocks[id][2]);R(x+1,y-2,2,3,'#e8f8de');R(x,22,4,4,'#101829')}
  if([E.gate,E.gate2,E.return].includes(id)){R(2,2,28,2,blocks[id][2]);R(2,28,28,2,blocks[id][2]);R(2,2,2,28,blocks[id][2]);R(28,2,2,28,blocks[id][2])}
 }else if(id===E.sofa){R(3,5,26,23,'#176c6c');R(5,7,22,19,'#2ba598');R(15,6,2,20,'#164d55');R(3,26,26,4,'#916648')}
 else if([E.chair,E.shelf].includes(id)){R(1,1,30,30,'#694829');for(let y=2;y<30;y+=7){R(3,y,26,5,'#b78356');R(14,y+1,4,2,'#e4bf71')}}
 else if([E.forge,E.anvil,E.grind,E.lift,E.lamp].includes(id)){R(3,3,26,26,'#34414a');R(5,5,22,22,blocks[id][2]);R(8,8,16,2,'#e7d6a5');R(8,23,16,2,'#252633')}
 if([0,1,2,3,6,7,12,13,14].includes(id)||isWood(id))for(let i=0;i<55;i++){let x=r()*32,y=r()*32;R(x,y,1,r()*2+.5,r()<.5?'#e4d4ad20':'#28262920')}
 g.restore();
}

let heldSignature='';
function updateHeldModel074(){
 if(!arm||!world)return;let id=held(),left=world.shield||world.offhand,key=[id,left?.[0],world.upgrades?.[id]?.sharp||0].join(':');
 if(key!==heldSignature){heldSignature=key;if(arm.tool)arm.remove(arm.tool);if(arm.leftTool)arm.remove(arm.leftTool);arm.tool=null;arm.leftTool=null;
  if(gear[id]||[74,76,E.wand].includes(id)){
   const g=arm.tool=new T.Group();arm.add(g);g.position.set(0,.05,-.35);g.rotation.z=-.42;let metal=parseInt(blocks[id][2].slice(1),16),k=gear[id]?.kind;
   if(id===74)g.scale.x=-1;if(!heldToolSprite074(g,id)){cube(g,0,0,0,.065,.45,.065,0x93633b);
   if(k===0){cube(g,0,.23,0,.39,.07,.07,metal);for(let i of [-1,1])cube(g,i*.17,.17,0,.065,.12,.07,metal)}
   else if(k===1){cube(g,.12,.2,0,.22,.21,.08,metal);cube(g,.2,.2,0,.05,.22,.09,0xe1dfb8)}
   else if(k===2){cube(g,0,.25,0,.19,.24,.065,metal)}
   else if(k===3){cube(g,0,.32,0,.09,.38,.07,metal);cube(g,0,.13,0,.23,.055,.07,0xd4b167)}
   else if(k===4){cube(g,0,.1,0,.29,.45,.07,metal);cube(g,0,.1,-.04,.10,.25,.02,0xd4b167)}
   else if(id===74){for(let j of [-1,1]){cube(g,.07,j*.14,0,.07,.18,.07,metal).rotation.z=j*.6;cube(g,-.02,j*.25,0,.09,.06,.06,metal)}cube(g,-.095,0,0,.018,.5,.018,0xf5ebca)}
   else cube(g,0,.23,0,.13,.16,.13,metal);}
  }
  if(left&&gear[left[0]]?.kind!==4){let g=arm.leftTool=new T.Group();arm.add(g);g.position.set(-.65,.03,-.27);let col=parseInt(blocks[left[0]][2].slice(1),16);if(gear[left[0]]?.kind===4){cube(g,0,.08,0,.29,.44,.07,col);cube(g,0,.08,-.04,.09,.25,.02,0xe0b565)}else{cube(g,0,0,0,.07,.23,.07,col);if([17,39].includes(left[0]))cube(g,0,.17,0,.12,.12,.12,0xffcf54)}}
 }
 if(!arm.tool&&held()!=null)heldDetailModel();if(arm.tool)arm.item.visible=false;
}

// 90 new mods with concrete effects, in addition to the ten classic mods.
const modMeta=Object.create(null);
const modGroups=['الكل','البناء','التعدين والأدوات','البقاء والحركة','الزراعة والطعام','الحيوانات','الأجواء','الوصفات','الكلاسيكية','المملوكة'];
for(const [id] of baseMods)modMeta[id]={group:'الكلاسيكية',type:'classic'};
function registerMod(id,name,price,description,icon,group,type,value){
 if(modMeta[id])throw Error('duplicate mod '+id);
 modMeta[id]={group,type,value};baseMods.push([id,name,price,description,icon]);
}
megaFamilies.forEach(([id,name,en,color],i)=>registerMod(id,name,55+(i%5)*15,'يفتح 50 بلوكًا بألوان وتشطيبات مختلفة مع وصفات تصنيعها.','▦','البناء','blocks',i));
const toolMods=[
 ['quickpick','بكاكس سريع',90,'تعدين الحجر والخامات أسرع 35%','⛏','mine',[0,0.65]],
 ['quickaxe','فأس حطّاب',80,'تكسير الخشب أسرع 35%','🪓','mine',[1,0.65]],
 ['quickspade','مجرفة الحفّار',70,'حفر التراب والرمل أسرع 35%','⛏','mine',[2,0.65]],
 ['unbreaking','متانة الأدوات',100,'يقل استهلاك متانة جميع الأدوات 35%','🔧','wear',0.65],
 ['orebonus','خامات وفيرة',130,'خامة إضافية من كل خام تعدين','💎','drop','ore'],
 ['lumberbonus','جذوع وفيرة',80,'جذع إضافي عند تكسير الأشجار','🪵','drop','log'],
 ['stonebonus','محجر وفير',70,'حجر إضافي عند كسر الحجر','◈','drop','stone'],
 ['sandbonus','رمال وفيرة',65,'رملة إضافية عند الحفر','▧','drop','sand'],
 ['leafbonus','أوراق مثمرة',65,'تزيد فرصة العثور على الطعام في الأوراق','🍃','drop','leaf'],
 ['longreach','اليد الطويلة',115,'مدى التفاعل والبناء 8 بلوكات','✥','reach',2],
 ['bowrange','قنّاص',105,'مدى القوس 24 بلوكًا بدلًا من 16','🏹','bow',8],
 ['arrowkeep','أسهم اقتصادية',100,'فرصة 35% لاسترجاع السهم عند الإطلاق','➶','arrows',0.35],
 ['bladekeen','نصل حاد',120,'السيوف تسبب نقطتي ضرر إضافيتين','⚔','blade',2],
 ['archerpower','قوس قوي',120,'ضرر القوس والرمح +3','⚔','ranged',3],
 ['xpminer','خبير التعدين',90,'نقطة خبرة إضافية لكل بلوك مكسور','★','minexp',1]
];
toolMods.forEach(([id,n,p,d,s,type,value])=>registerMod(id,n,p,d,s,'التعدين والأدوات',type,value));
const survivalMods=[
 ['swiftwalk','أحذية السرعة',100,'سرعة المشي أعلى 25%','⚡','walk',1.25],
 ['sprinter','عدّاء',100,'سرعة الركض أعلى 30%','🏃','sprint',1.3],
 ['swimmer','سبّاح',90,'سرعة السباحة أعلى 45%','🌊','swim',1.45],
 ['highjump','قفزة عالية',100,'ارتفاع قفز أكبر بنسبة 22%','⬆','jump',1.22],
 ['deepbreath','نَفَس الغواص',100,'48 ثانية من التنفس تحت الماء','🫧','breath',48],
 ['featherfall','ريشة الهبوط',130,'يمنع ضرر السقوط','🪶','fall',1],
 ['fireguard','مقاومة الحمم',140,'يقل ضرر الحمم 60%','🔥','lava',.4],
 ['thornboots','حذاء الصحراء',75,'يقل ضرر الصبار 70%','🌵','thorn',.3],
 ['rationing','وجبات اقتصادية',90,'استهلاك الجوع أقل 40%','🍞','hunger',.6],
 ['healboost','تجدد الصحة',130,'تجدد الصحة أسرع عند الشبع','♥','regen',2.5],
 ['shieldguard','ترس متين',105,'تقل أضرار ضربات الأعداء 20%','🛡','armor',.8],
 ['fightexp','خبرة القتال',95,'ضعف خبرة هزيمة المخلوقات','★','killxp',2],
 ['horsespeed','فارس سريع',95,'سرعة الخيل والجمال +35%','🐎','horse',1.35],
 ['boatspeed','بحّار',90,'سرعة القارب +40%','⛵','boat',1.4],
 ['aircraftspeed','طيّار خبير',135,'سرعة الطيران بالمركبة +45%','✈','flight',1.45]
];
survivalMods.forEach(([id,n,p,d,s,type,value])=>registerMod(id,n,p,d,s,'البقاء والحركة',type,value));
const farmMods=[
 ['wheatfarm','سنابل ذهبية',65,'ينمو القمح في نصف الوقت','🌾','crop',[46,.5]],
 ['carrotfarm','حديقة الجزر',65,'ينمو الجزر في نصف الوقت','🥕','crop',[47,.5]],
 ['potatofarm','حقول البطاطا',65,'تنمو البطاطا في نصف الوقت','🥔','crop',[48,.5]],
 ['melonfarm','بستان البطيخ',65,'ينمو البطيخ في نصف الوقت','🍉','crop',[49,.5]],
 ['berryfarm','حقول القصب',65,'ينمو القصب في نصف الوقت','🌿','crop',[50,.5]],
 ['harvestplus','حصاد كبير',100,'محصولان إضافيان عند الحصاد الناضج','🌿','harvest',2],
 ['rancher','مزرعة الحليب',90,'حليب إضافي عند إطعام الأبقار','🥛','milk',1],
 ['woolfarmer','مزرعة الصوف',90,'صوف إضافي عند تغذية الأغنام','🐑','wool',2],
 ['eggfarmer','مزرعة البيض',90,'بيض إضافي من الدجاج','🥚','eggs',2],
 ['chef','طاهٍ سريع',105,'الفرن ينهي الطهي في ثانيتين','🍳','oven',2]
];
farmMods.forEach(([id,n,p,d,s,type,value])=>registerMod(id,n,p,d,s,'الزراعة والطعام',type,value));
const animalMods=[
 ['rabbits','الأرانب','rabbit',0xc7ab83,.45,'🐇'],['foxes','الثعالب','fox',0xc56b3d,.65,'🦊'],
 ['goats','الماعز','goat',0x9a8b7a,.85,'🐐'],['deer','الغزلان','deer',0x9a6442,1.05,'🦌'],
 ['ducks','البط','duck',0xd6c6a2,.5,'🦆'],['bears','الدببة القطبية','bear',0xd8e4e6,1.2,'🐻'],
 ['owls','البوم','owl',0x806248,.52,'🦉'],['turtles','السلاحف','turtle',0x76935b,.6,'🐢'],
 ['boars','الخنازير البرية','boar',0x76504c,.8,'🐗'],['alpacas','الألبكة','alpaca',0xe8c7a2,.92,'🦙']
];
animalMods.forEach(([id,n,kind,c,scale,icon],i)=>registerMod(id,n,95+i*5,'يضيف زوجًا من حيوانات '+n+' بالقرب من نقطة البداية. يظهر عند تفعيل المود. ',icon,'الحيوانات','creature',kind));
const atmosphereMods=[
 ['endlessday','نهار دائم',80,'الإضاءة نهارية طوال الوقت','☀','day',1],
 ['endlessnight','ليل دائم',80,'الإضاءة ليلية طوال الوقت','☾','night',1],
 ['rainyweather','عالم ممطر',70,'أمطار دائمة في العالم الرئيسي','🌧','rain',1],
 ['clearweather','سماء صافية',65,'إيقاف المطر التلقائي','☀','clear',1],
 ['warmlight','شمس ذهبية',65,'ضوء ذهبي دافئ','✹','warm',1],
 ['coollight','سماء باردة',65,'إضاءة زرقاء باردة','❄','cool',1],
 ['cavelight','كهوف مضيئة',100,'إضاءة الكهوف أقوى','🕯','cave',1],
 ['softfog','ضباب الصباح',65,'ضباب قريب ناعم','☁','fog',1],
 ['vividworld','ألوان حيوية',70,'إضاءة غنية ووضوح في الظهيرة','✦','vivid',1],
 ['underseavision','رؤية الغواص',95,'مدى رؤية أكبر تحت الماء','🌊','underwater',1]
];
atmosphereMods.forEach(([id,n,p,d,s,type,value])=>registerMod(id,n,p,d,s,'الأجواء',type,value));
const utilityMods=[
 ['torchpack','حزمة السرج',55,'وصفة إضافية: 12 سراجًا من فحم وعصا','🏮',[17,12,18,1,52,1]],
 ['glasscraft','صانع الزجاج',60,'وصفة مباشرة: 8 زجاج من رمل وفحم','▧',[11,8,2,2,18,1]],
 ['breadcraft','خباز القرية',55,'وصفة إضافية: 4 خبز من 3 قمح','🍞',[57,4,46,3]],
 ['railpack','مهندس السكك',70,'وصفة إضافية: 12 سكة من حديد وعصي','🚃',[42,12,53,2,52,1]],
 ['fencepack','سياج اقتصادي',55,'وصفة إضافية: 8 سياج من خشب وعصا','▥',[78,8,13,2,52,1]],
 ['stairpack','سلالم سهلة',55,'وصفة إضافية: 8 سلالم من 3 عصي','▤',[41,8,52,3]],
 ['boatcraft','صانع القوارب',60,'وصفة بديلة لقارب من 3 ألواح وعصوين','⛵',[72,1,13,3,52,2]],
 ['bagcraft','خياط الحقائب',70,'وصفة بديلة لحقيبة من جلد وصوف','🎒',[73,1,63,2,40,2]],
 ['plankpack','منشرة الأخشاب',65,'وصفة إضافية: 8 ألواح من جذع واحد','🪵',[13,8,12,1]],
 ['foodcraft','وصفة المشوي',65,'وصفة مباشرة: لحم مشوي من لحم وفحم','🍖',[60,2,59,2,18,1]]
];
utilityMods.forEach(([id,n,p,d,s,r])=>registerMod(id,n,p,d,s,'الوصفات','recipe',r));
function modValue(id,fallback=1){return modEnabled(id)?modMeta[id]?.value??fallback:fallback}
function megaRecipes(){
 if(!world||world.onlineId)return [];
 let rows=[];
 for(let b of megaBlocks)if(modEnabled(b.mod))rows.push([b.id,8,b.material,1,b.pigment,1,b.finish,1]);
 for(const [id,,,,,recipe] of utilityMods)if(modEnabled(id))rows.push(recipe);for(let a of variantRecipes)if(modEnabled(a.mod))rows.push(a.row);
 return rows;
}
function blockUnlocked(id){if(extras89?.get(id)==='mod93')return active93(id);if(logAxis.get(id)>0)return false;let b=megaBlock(id),v=variantMaterials.get(id);return (!b||modEnabled(b.mod))&&(!v||modEnabled(v))&&!doorReverse.has(id)&&id!==specialBlocks.portal}
function modMining(id,time){
 if(time<0||creative())return time;
 let type=gear[held()]?.kind;
 if(type===0&&modEnabled('quickpick')&&(id>=6&&id<=9||id>=18&&id<=25||megaBlock(id)))time*=.65;
 if(type===1&&modEnabled('quickaxe')&&(id===12||id===13||isWood(id)||megaBlock(id)?.kind==='wood'))time*=.65;
 if(type===2&&modEnabled('quickspade')&&[0,1,2,3,4].includes(id))time*=.65;
 return Math.max(.02,time*miningModifier(id));
}
function bonusDrop(id){
 if((modEnabled('orebonus')&&id>=18&&id<=25)||(modEnabled('lumberbonus')&&(id===12||isWood(id)&&id%2===1))||(modEnabled('stonebonus')&&[6,7].includes(id))||(modEnabled('sandbonus')&&id===2))add(id,1);
}
function cropDuration(id){let m=farmMods.find(a=>a[5]==='crop'&&a[6][0]===id);return 35*(m&&modEnabled(m[0])?.5:1)}
function modMoveSpeed(v,water,riding,flight,run){
 if(flight&&world.ride)return v*modValue('aircraftspeed');
 if(riding&&world.ride==='boat')return v*modValue('boatspeed');
 if(riding&&['horse','camel'].includes(world.ride))return v*modValue('horsespeed');
 if(riding)return v;if(water)return v*modValue('swimmer');
 if(run)return v*modValue('sprinter');
 return v*modValue('swiftwalk');
}
function modLifeLight(dark,wet,cave,submerged){
 if(world.onlineId)return;
 if(modEnabled('warmlight'))skyLight.color.setHex(0xffb76b);
 if(modEnabled('coollight'))skyLight.color.setHex(0xc0e2ff);
 if(modEnabled('cavelight')&&cave){ambient.intensity=.85;skyLight.intensity=.45}
 if(modEnabled('vividworld')&&!cave&&!submerged){ambient.intensity*=1.22;skyLight.intensity*=1.1}
 if(modEnabled('softfog')&&!submerged){scene.fog.near=5;scene.fog.far=Math.min(scene.fog.far,28)}
 if(modEnabled('underseavision')&&submerged){scene.fog.near=2;scene.fog.far=33}
}
function animalPackModel(type){
 const row=animalMods.find(a=>a[2]===type);if(!row)return null;
 const [,,kind,c,scale]=row,o=new T.Group(),m=(x,y,z,w,h,d,k=c)=>cube(o,x,y,z,w,h,d,k),light=0xe6d7bd,dark=0x392d33;
 if(kind==='duck'||kind==='owl'){
  m(0,.49,0,.61,.52,.86);m(0,.95,.25,.52,.52,.46);m(0,.79,.53,.32,.13,.31,kind==='duck'?0xe6a24a:0xc58b49);for(let i of [-1,1]){m(i*.34,.5,-.05,.14,.34,.65);m(i*.14,.12,.08,.105,.23,.14,0xc58b49);m(i*.14,.02,.17,.22,.07,.29,0xe4b85c);m(i*.16,1.01,.50,.15,.15,.03,light);m(i*.16,1.01,.52,.08,.08,.025,dark);if(kind==='owl')m(i*.22,1.25,.25,.16,.22,.13)}
  m(0,.59,-.57,.34,.21,.31)
 }else if(kind==='turtle'){
  m(0,.39,0,.8,.42,1.2,0x596c42);m(0,.59,-.04,.66,.29,1,0x8caa61);m(0,.27,.68,.33,.29,.45,c);for(let i of [-1,1])for(let j of [-1,1])m(i*.45,.12,j*.35,.31,.16,.35,c);
  for(let i of [-1,1])m(i*.1,.33,.91,.06,.065,.025,dark)
 }else{
  let tall=['deer','alpaca','goat'].includes(kind),h=tall?1.02:.68;
  m(0,h,0,.72,.58,1.12);m(0,h+.25,.47,.30,tall?.72:.29,.30);m(0,h+(tall?.68:.39),.63,.43,.39,.45);m(0,h+(tall?.58:.29),.91,.36,.19,.25,kind==='boar'?0xbb8b86:light);
  for(let i of [-1,1]){
   for(let j of [-1,1]){m(i*.23,h*.45,j*.39,.17,h*.88,.19);m(i*.23,.09,j*.39,.21,.16,.24,dark)}
   m(i*.15,h+(tall?.73:.45),.87,.085,.085,.035,dark);
   let ear=kind==='rabbit'?.65:kind==='fox'?.36:.24;m(i*.17,h+(tall?.88:.58)+ear*.25,.58,.13,ear,.15,c);
   if(kind==='deer'||kind==='goat'){m(i*.19,h+1,.5,.08,.43,.1,0xbda77f);m(i*.27,h+1.15,.5,.23,.08,.08,0xbda77f)}
   if(kind==='boar')m(i*.23,h+.3,.95,.075,.22,.10,0xead8af);
  }
  m(0,h+.1,-.73,kind==='fox'?.37:.16,.21,kind==='fox'?.84:.25,kind==='fox'?light:c)
 }
 o.scale.setScalar(scale);o.userData.packAnimal=true;return o
}
function syncModCreatures(){
 if(!world||!scene||world.onlineId||world.realm)return;
 for(let i=actors.length-1;i>=0;i--)if(actors[i].packMod&&!world.pets[actors[i].i]&&!world.named073?.[actors[i].i]){scene.remove(actors[i].obj);actors.splice(i,1)}
 let [ox,,oz]=homePoint();
 animalMods.forEach(([id,,kind],i)=>{if(!modEnabled(id))return;for(let j=0;j<1;j++){let index=5000+i*10+j;if(world.dead[index]||actors.some(a=>a.i===index))continue;let x=clamp(round(ox)+7+((i*3+j)%13),2,size-3),z=clamp(round(oz)-7-((i*5+j*3)%14),2,size-3),y=findAnimalGround(x,z,surfaceY(x,z)+1);if(y==null||y>=H-1)continue;let obj=model(kind);obj.position.set(x+.5,y,z+.5);scene.add(obj);actors.push({kind,evil:false,obj,i:index,hp:6,cool:0,start:obj.position.clone(),packMod:id});}})
}

// Shaped recipes: arrange the individual ingredients on the actual grid.
// Each tool profile is distinct; offset/mirror placement is accepted.
function recipePattern(r){if(r.pattern89)return r.pattern89;
 const id=r[0],g=gear[id],m=r[2];
 if(id===E.anvil)return [[ironBlock073,ironBlock073,ironBlock073],[null,53,null],[53,53,53]];
 if(g){let s=52;switch(g.kind){
  case 0:return [[m,m,m],[null,s,null],[null,s,null]];
  case 1:return [[m,m,null],[m,s,null],[null,s,null]];
  case 2:return [[m],[s],[s]];
  case 3:return [[m],[m],[s]];
  case 4:return [[m,s,m],[m,m,m],[s,m,null]];
 }}
 if(id===helm079)return [[null,52,null],[52,13,52],[null,52,null]];
 if(id===29&&r[2]===13&&r[3]===4)return [[13,13],[13,13]];
 if(id===30&&r[2]===6&&r[3]===8)return [[6,6,6],[6,null,6],[6,6,6]];
 if(id===33&&r[2]===13&&r[3]===8)return [[13,13,13],[13,null,13],[13,13,13]];
 if(id===31&&r[2]===13&&r[3]===6)return [[13,13],[13,13],[13,13]];
 if(id===36&&r[2]===11&&r[3]===6)return [[11,11],[11,11],[11,11]];
 if(id===52&&r[3]===2)return [[m],[m]];
 if(id===72&&r[2]===13&&r[3]===5)return [[13,null,13],[13,13,13]];
 if(megaBlock(id)){let b=megaBlock(id);return [[b.material,b.pigment],[null,b.finish]]}
 return null;
}
function patternFit(r,grid=gridStacks(),n=bagSize){
 let pat=recipePattern(r);if(!pat)return null;
 const h=pat.length,w=pat[0].length;
 if(h>n||w>n)return false;
 for(let flip of [false,true])for(let dy=0;dy<=n-h;dy++)for(let dx=0;dx<=n-w;dx++){
  let positions=[],ok=true;
  for(let y=0;y<n&&ok;y++)for(let x=0;x<n;x++){
   let yy=y-dy,xx=x-dx,k=y*n+x;let expected=yy>=0&&yy<h&&xx>=0&&xx<w?pat[yy][flip?w-1-xx:xx]:null;
   if(expected==null){if(grid[k]){ok=false;break}}
   else if((r[0]===29&&expected===13?!woodStyles.some(w=>w[3]===grid[k]?.[0]):grid[k]?.[0]!==expected)||!(grid[k]?.[1]>=1)){ok=false;break}else positions.push(k);
  }
  if(ok)return positions;
 }
 return false
}
function patternIcon(r){
 const pat=recipePattern(r);if(!pat)return '';
 return '<span class="mini-pattern" title="شكل الوصفة">'+Array.from({length:9},(_,i)=>{let id=pat[Math.floor(i/3)]?.[i%3];return id==null?'<b></b>':'<b class="filled" style="--swatch:'+blocks[id][2]+'"></b>'}).join('')+'</span>'
}
let recipePage=0,recipeQuery='';
function recipeRows(){
 let rows=craftList(world).map((r,i)=>[r,i]).filter(([r])=>blockName(r[0]).toLowerCase().includes(recipeQuery.toLowerCase())),pages=Math.max(1,Math.ceil(rows.length/30));recipePage=Math.min(recipePage,pages-1);
 return '<div class="recipe-cards">'+rows.slice(recipePage*30,recipePage*30+30).map(([r,i])=>'<button class="recipe-tile" onclick="recipeFill('+i+')">'+icon(r[0])+patternIcon(r)+'<span>'+blockName(r[0])+' ×'+r[1]+'<small>'+Object.entries(needs(r)).map(([id,n])=>blockName(+id)+' ×'+n).join(' · ')+'</small></span></button>').join('')+'</div><div class="mod-nav">'+btn('السابق','recipePageBy(-1)')+'<span>'+ (recipePage+1)+' / '+pages+' · '+rows.length+' وصفة</span>'+btn('التالي','recipePageBy(1)')+'</div>'
}
function recipeSearch(q){recipeQuery=q;recipePage=0;$('recipeRows').innerHTML=recipeRows()}
function recipePageBy(n){recipePage=Math.max(0,recipePage+n);$('recipeRows').innerHTML=recipeRows()}

// Original 16x16 material designs enlarged using nearest-neighbor pixels.
function pixelMaterialCanvas(id){
 const b=megaBlock(id),natural=[0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,18,19,20,21,22,23,24,25,26].includes(id)||isWood(id);
 if(!b&&!natural)return null;
 let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d');
 let seed=(id+11)*7919;function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 let col=blocks[id][2],kind=b?.kind||(id===0||id===14?'leaf':id===1||id===2||id===3||id===8?'sand':isWood(id)||[12,13,26].includes(id)?'wood':id===9?'brick':id===10||id===16?'tile':id===15?'marble':id===5?'glass':'stone');
 if(id>=18&&id<=25)col='#777780';
 let tint=(color,shift)=>'#'+[16,8,0].map(k=>Math.max(0,Math.min(255,((parseInt(color.slice(1),16)>>k)&255)+shift)).toString(16).padStart(2,'0')).join('');
 const R=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x*4,y*4,w*4,h*4)};
 R(0,0,16,16,col);
 let tone=[-32,-17,-8,0,8,17,28];
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){
  let d=tone[Math.floor(r()*tone.length)];
  if(kind==='sand'||kind==='glass')d=Math.round(d*.55);
  R(x,y,1,1,tint(col,d));
 }
 if(kind==='wood'&&(id===13||isWood(id)&&id%2===0)){
  for(let row=0;row<4;row++){for(let j=0;j<22;j++){let x=Math.floor(r()*15),y=row*4+Math.floor(r()*3);R(x,y,Math.min(16-x,1+Math.floor(r()*5)),1,tint(col,Math.floor(r()*23)-12));}R(0,row*4+3,16,1,tint(col,-28));R((row%2?7:2),row*4,1,3,tint(col,-23));}
 }else if(kind==='wood'){
  for(let x=1;x<16;x+=4){let shift=-22+Math.floor(r()*12);for(let y=0;y<16;y++){R(x+(y%7===0?1:0),y,1,1,tint(col,shift));if(y%5!==0)R(x+1,y,1,1,tint(col,18))}}
  if(id===13||isWood(id)&&id%2===0)for(let y=3;y<16;y+=4){R(0,y,16,1,tint(col,-48));R((y%8===3?4:11),y-3,1,3,tint(col,-35))}
 }
 if(kind==='stone'||kind==='marble'){
  for(let j=0;j<12;j++){let x=Math.floor(r()*14),y=Math.floor(r()*15);R(x,y,2,1,tint(col,-27));R(x+1,y+1,2,1,tint(col,-15));}
  if(kind==='marble')for(let y=0;y<16;y++){let x=(Math.floor(y*.65)+2)%16;R(x,y,2,1,tint(col,30));if(y%2===0)R(x+2,y,1,1,tint(col,-19))}
 }
 if(kind==='leaf')for(let j=0;j<45;j++){let x=Math.floor(r()*16),y=Math.floor(r()*16);R(x,y,1,1,tint(col,-31));if(y>0)R(x,y-1,1,1,tint(col,26))}
 if(kind==='weave')for(let y=0;y<16;y++)for(let x=0;x<16;x++){if((x+y)%3===0)R(x,y,1,1,tint(col,-24));else if((x-y)%4===0)R(x,y,1,1,tint(col,20))}
 if(kind==='metal')for(let x=0;x<16;x+=3){R(x,0,1,16,tint(col,-25));R(x+1,0,1,16,tint(col,22))}
 if(kind==='glass'){R(0,0,16,1,tint(col,-45));R(0,15,16,1,tint(col,-40));R(0,0,1,16,tint(col,-40));R(15,0,1,16,tint(col,-40));for(let n=0;n<6;n++)R(3+n,9-n,1,2,tint(col,42))}
 if(kind==='light'){R(1,1,14,14,tint(col,-30));R(3,3,10,10,tint(col,35));R(5,5,6,6,tint(col,65));R(7,7,2,2,'#fff8cd')}
 const patterned=b?.pi??(kind==='brick'?2:kind==='tile'?3:kind==='mosaic'?4:0);
 if(patterned===1)for(let x=0;x<16;x+=4){R(x,0,1,16,tint(col,-45));R(x+1,0,1,16,tint(col,18))}
 if(patterned===2)for(let y=0;y<16;y+=4){R(0,y,16,1,tint(col,-56));for(let x=y%8?4:0;x<16;x+=8)R(x,y,1,4,tint(col,-56))}
 if(patterned===3)for(let y=0;y<16;y+=8)for(let x=0;x<16;x+=8){R(x,y,8,1,tint(col,-45));R(x,y,1,8,tint(col,-45));R(x+1,y+1,6,1,tint(col,25))}
 if(patterned===4){for(let y=0;y<16;y++)for(let x=0;x<16;x++){let d=Math.abs(7.5-x)+Math.abs(7.5-y);if(Math.floor(d)%4===0)R(x,y,1,1,tint(col,44));else if(Math.floor(d)%4===1)R(x,y,1,1,tint(col,-30))}}
 if(id>=18&&id<=25)for(let i=0;i<8;i++){let x=1+Math.floor(r()*13),y=1+Math.floor(r()*13),ore=blocks[id][2];R(x,y,2,2,tint(ore,-24));R(x,y,1,1,tint(ore,27));R(x+1,y+1,1,1,ore)}
 return c
}
function lazyMaterials(){
 const a=new Array(blocks.length);
 for(let i=0;i<blocks.length;i++){
  if(i<MEGA_START)a[i]=texture(i);
  else Object.defineProperty(a,i,{configurable:true,get(){let result=texture(i);Object.defineProperty(a,i,{value:result,writable:true,configurable:true,enumerable:true});return result}})
 }
 return a
}
// Pixel sprites for food, tools and resources. Each row is an original 16px silhouette.
const foodSprites={
 46:['....gg..........','...gggg.........','.....gg...gg....','....gg..gg......','.....gggg.......','......gg........','.....yyy........','....yyyyy.......','....yyyyy.......','.....yyy........','......yy........','.......y........'],
 47:['.....g.g........','....gggg........','.....gg.........','....ooooo.......','...ooooooo......','....ooooo.......','.....oooo.......','......ooo.......','.......oo.......','........o.......'],
 48:['.....bbbb.......','...bbbbbby......','..bbbbbyyyy.....','.bbbbbybbyyy....','.bbbbbybbyyy....','..bbbbbbbyy.....','...bbbbbby......','.....bbbb.......'],
 49:['...rrrrrrr......','..rrrrrrrrrr....','.rrrkkrrkkrrr...','.rrrrrrrrrrrrr..','..rrrrkkrrrrr...','...ggggggggg....','....ggggggg.....','.....ggggg......'],
 50:['....g..g........','....g..g..g.....','....gggg..g.....','....g..gggg.....','....g..g..g.....','....gggg..g.....','....g..gggg.....','....g..g..g.....','....g..g..g.....','....g..g..g.....'],
 57:['.....yyyyy......','...yyyyyyybb....','..yyybyyybbb....','.yyyyyybbbbb....','.yyybybbbbbb....','.yybbbbbbbbb....','..bbbbbbbbbb....','...bbbbbbbb.....'],
 59:['......pppp......','....pprrrrpp....','...prrrrrrrrp...','..prrrppprrrp...','..prrrrrrrrrp...','..pprrrrrrrp....','....pprrrpp.....','......pp........'],
 60:['......bbbb......','....bbyyybbb....','...bybbbyyyyb...','..byybybbbyyb...','..bbybybbbyyb...','...bbyyyyyyb....','....bbbbbbb.....','.....bbb........'],
 61:['.....wwww.......','....wddddw......','....wwwwww......','...dddddddd.....','...wwwwwwww.....','...wwwwwwww.....','...wwwwwwww.....','...dddddddd.....','....dddddd......'],
 62:['......ww........','.....wwww.......','....wwwwww......','...wwwwwwww.....','...wwwwwwww.....','..wwwwwwwwww....','..wwwwwwwwww....','...wwwwwwww.....','....wwwwww......'],
 65:['.............d..','...dddd....ddd..','..ddddddd.ddd...','.dwdggggddd.....','.ddgggggggdd....','..dggggggddd....','...dddddd.ddd...','...........ddd..'],
 66:['.............b..','...bbbb....bbb..','..byyybbb.bbb...','.bwbbyyybbb.....','.bbyyyyyyybb....','..byyyybbbbb....','...bbbbbb.bbb...','...........bbb..'],
 67:['.....bbbb.......','...bbyyyybb.....','..byybyybyyb....','.byyyyyyyyyyb...','.byyybyyyyyyb...','..byyyyyyyyb....','...bbyyyybb.....','.....bbbb.......']
};
const foodColors={g:'#6ea54d',y:'#efc474',b:'#955a38',o:'#ec8c40',r:'#bd5150',p:'#f1b3a5',k:'#42363a',w:'#f7edda',d:'#799ba8'};
function pixelItem(id,asCanvas=false){
 const food=foodSprites[id],tool=gear[id];
 if(!food&&!tool)return null;
 const c=document.createElement('canvas');c.width=c.height=32;let g=c.getContext('2d');
 const R=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x*2,y*2,w*2,h*2)};
 if(food){let offset=Math.floor((16-food.length)/2);food.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch!=='.')R(x,y+offset,1,1,foodColors[ch]||'#fff')}))}
 else{
  let color=blocks[id][2],edge='#263136',hi=mixColor(color,'#ffefd2',.4),dark=mixColor(color,'#29333a',.35);
  const mark=(x,y,k)=>R(x,y,1,1,k);
  function stroke(points,k){for(let [x,y] of points)R(x,y,1,1,k)}
  if(tool.kind===4){for(let y=2;y<15;y++){let inset=y>11?Math.floor((y-10)/2):0;R(3+inset,y,10-2*inset,1,edge);R(4+inset,y,8-2*inset,1,color)}R(7,4,2,7,dark);R(5,7,6,2,hi)}
  else{
   for(let i=0;i<10;i++){let x=2+i,y=14-i;mark(x,y,edge);mark(x+1,y,'#b48453');mark(x,y-1,'#745038')}
   if(tool.kind===0){stroke([[6,3],[7,2],[8,2],[9,2],[10,3],[11,4],[12,5],[13,6],[13,7],[13,8]],edge);stroke([[7,3],[8,3],[9,3],[10,4],[11,5],[12,6],[12,7],[12,8]],color);stroke([[8,4],[9,4],[10,5],[11,6]],hi)}
   if(tool.kind===1){for(let y=2;y<=7;y++){let x=9-Math.floor((y-2)/2);R(x,y,5,1,edge);R(x+1,y,3,1,color);mark(x+3,y,hi)}}
   if(tool.kind===2){R(10,1,4,5,edge);R(10,2,3,3,color);R(9,4,4,3,color);mark(12,2,hi)}
   if(tool.kind===3){for(let i=0;i<9;i++){let x=5+i,y=10-i;R(x,y,2,2,edge);mark(x+1,y,color);mark(x,y+1,hi)}stroke([[3,8],[4,9],[5,10],[6,11],[7,12]],dark);R(2,13,2,2,edge)}
  }
 }
 return asCanvas?c:c.toDataURL()
}

// 0.7 — original SirajCraft adventure systems.
function validSeedInput(id){let s=$(id)?.value.trim()||'';return !s||/^\d{1,10}$/.test(s)&&Number(s)<=4294967295}
function seedInput(id){let s=$(id)?.value.trim();return s?Number(s)>>>0:crypto.getRandomValues(new Uint32Array(1))[0]}
function randomSeed(id){$(id).value=String(crypto.getRandomValues(new Uint32Array(1))[0])}
function hintSeed(id){alert('أدخل رقمًا من 0 إلى 4294967295');$(id)?.focus()}
function validSaveKey(k){if(/^\d{1,14}$/.test(k))return +k<LARGE_KEY+94e12;if(/^-?\d+:-?\d+$/.test(k))return k.split(':').every(n=>Math.abs(+n)<31300000);if(/^@-?\d+:-?\d+:-?\d+$/.test(k)){let [x,y,z]=unpack(k);return Math.abs(x)<=500000256&&Math.abs(z)<=500000256&&y>=-1050&&y<H}return false}
const monsterKinds={
 ashHound:{name:'ذئب الرماد',color:0x713d31,glow:0xff9a34,hp:12,speed:3.0,damage:2,range:2.4,style:'beast'},
 frostWarden:{name:'حارس الصقيع',color:0x426e85,glow:0xc2ffff,hp:22,speed:1.15,damage:3,range:2.5,style:'golem'},
 cavernMite:{name:'عنكبوت الصخر',color:0x694831,glow:0xffc159,hp:9,speed:3.8,damage:1.5,range:2.2,style:'crawler'},
 duneSentinel:{name:'حارس الرمال',color:0xa27d47,glow:0x22dbb9,hp:17,speed:1.8,damage:2,range:4,style:'golem'},
 stormMoth:{name:'عثة العاصفة',color:0x59407e,glow:0xe9baff,hp:10,speed:2.5,damage:1.5,range:5,style:'wing'},
 brineLurker:{name:'متربص الأعماق',color:0x246e65,glow:0xaffc83,hp:15,speed:2.1,damage:2,range:2.4,style:'crawler'},
 obsidianKnight:{name:'فارس السبج',color:0x222632,glow:0xf473a7,hp:30,speed:1.55,damage:4,range:2.6,style:'golem'},
 rootBeast:{name:'وحش الجذور',color:0x405e39,glow:0xfbd449,hp:16,speed:2.0,damage:2,range:2.3,style:'beast'},
 moonWatcher:{name:'راصد القمر',color:0x30374c,glow:0x84b9ff,hp:14,speed:2.2,damage:2,range:6,style:'wing'},
 crystalScorpion:{name:'عقرب البلور',color:0x7d4860,glow:0xff83c7,hp:18,speed:2.6,damage:3,range:2.5,style:'crawler'}
};
function monsterModel074(type){
 let m=monsterKinds[type];if(!m)return null;let o=new T.Group(),c=m.color,g=m.glow;
 if(m.style==='golem'){
  cube(o,0,.93,0,.90,.93,.58,c);cube(o,0,1.58,.06,.65,.46,.54,c);cube(o,0,1.57,.35,.47,.12,.06,g);
  for(let i of [-1,1]){cube(o,i*.24,.27,0,.34,.54,.36,c);cube(o,i*.58,1.1,0,.30,.23,.64,c);cube(o,i*.70,.70,.04,.22,.85,.25,c);cube(o,i*.66,1.25,0,.18,.18,.72,g);cube(o,i*.25,1.89,0,.20,.27,.25,c)}
  cube(o,0,.97,.31,.23,.25,.07,g)
 }else if(m.style==='wing'){
  cube(o,0,.87,0,.43,.69,.65,c);cube(o,0,1.21,.3,.40,.42,.4,c);cube(o,0,1.24,.52,.33,.09,.04,g);
  for(let i of [-1,1]){cube(o,i*.63,.97,-.12,.8,.14,.7,c).rotation.z=i*.22;cube(o,i*1.03,1.10,-.18,.32,.11,.44,g);cube(o,i*.14,.25,.11,.13,.5,.15,c);cube(o,i*.22,1.53,.28,.10,.26,.1,g)}
 }else{
  let spider=m.style==='crawler';cube(o,0,.60,-.1,spider?.85:.7,.52,1.03,c);cube(o,0,.88,.62,.56,.45,.48,c);cube(o,0,.80,.89,.34,.15,.15,0x222632);
  for(let i of [-1,1]){cube(o,i*.16,.96,.89,.12,.10,.045,g);cube(o,i*.22,1.16,.55,.13,.25,.14,c);for(let j of spider?[-.52,-.17,.17,.48]:[-.43,.34]){cube(o,i*.48,.45,j,.45,.13,.17,c).rotation.z=i*.30;cube(o,i*.61,.21,j,.13,.42,.17,c)}}
  cube(o,0,.98,-.6,.20,.23,.48,g);if(type==='crystalScorpion')cube(o,0,1.23,-.76,.18,.8,.22,c).rotation.x=.45
 }
 o.userData.originalMonster=type;return o
}
function spawnNewMonsters074(){
 let list=Object.keys(monsterKinds).slice(0,10);
 for(let i=0;i<list.length;i++){
  let id=3200+i;if(world.dead[id])continue;let type=list[i],obj=model(type);scene.add(obj);obj.visible=false;
  actors.push({kind:type,evil:true,obj,hp:monsterKinds[type].hp,cool:0,noct:true,i:id})
 }
}
function drawVitalHUD(){
 let w=world;if(!$('xpFill'))return;
 const segments=(v,glyph)=>Array.from({length:10},(_,i)=>'<i class="'+(v>=i+1?'full':v>i?'half':'empty')+'">'+glyph+'</i>').join('');
 $('life').innerHTML=creative()?'∞':segments(Math.max(0,Math.min(10,w.hp)),'♥');
 $('food').innerHTML=creative()?'':segments(Math.max(0,Math.min(10,w.food)),'🍗');
 $('xpFill').style.width=(Math.max(0,w.xp)%10)*10+'%';$('xpLevel').textContent=Math.floor(Math.max(0,w.xp)/10)
}
const questDefs=[['mine','عامل المنجم',40,10],['craft','الصانع',15,10],['cook','خبير النار',5,10],['combat','حارس الليل',6,15],['travel','المستكشف',250,10]];
function questData(){
 let day=new Date().toLocaleDateString('en-CA');world.questTotals??={};
 if(world.dailyQuest?.day!==day)world.dailyQuest={day,counts:{},claimed:{}};
 return world.dailyQuest
}
function recordQuest(k,n=1,immediate=true){
 if(!world||creative()||world.mode===3||world.onlineId)return;let d=questData();d.counts[k]=(d.counts[k]||0)+n;world.questTotals[k]=(world.questTotals[k]||0)+n;
 if(immediate&&typeof save==='function')save()
}
function questScreen(){
 if(world.onlineId)return panel('quests','المهام','تتوفر المهام والمكافآت محليًا في العالم الفردي.');
 let d=questData();trialWallet();panel('quests','مهام يومية وإنجازات','<p>💎 ' +trialWallet()+'</p>'+questDefs.map(([id,n,t,reward],i)=>'<div class="quest-row"><b>'+n+'</b><progress max="'+t+'" value="'+Math.min(t,d.counts[id]||0)+'"></progress><small>'+Math.floor(d.counts[id]||0)+' / '+t+' · الإجمالي '+Math.floor(world.questTotals[id]||0)+'</small>'+btn(d.claimed[id]?'تم الاستلام':'💎 '+reward,'claimQuest('+i+')',d.counts[id]>=t&&!d.claimed[id]?'gold':'')+'</div>').join(''))
}
function claimQuest(i){let [id,n,t,r]=questDefs[i],d=questData();if(d.claimed[id]||(d.counts[id]||0)<t)return;trialWallet();d.claimed[id]=true;data.trialGems+=r;save();questScreen()}
function markerScreen(){
 world.markers??=[];panel('markers','علامات العالم','<input id="markName" maxlength="24" placeholder="اسم العلامة">'+btn('حفظ موقعي الآن','addMarker()','gold')+world.markers.map((m,i)=>'<div class="quest-row"><b>'+esc(m.name)+'</b><small>'+m.pos.map((v,j)=>Math.floor(v-homePoint()[j])).join(' / ')+'</small>'+btn('حذف','removeMarker('+i+')')+'</div>').join(''))
}
function addMarker(){world.markers??=[];if(world.markers.length>=32)return alert('الحد 32 علامة');world.markers.push({name:$('markName').value.trim()||'علامة '+(world.markers.length+1),pos:cam.position.toArray(),realm:world.realm||'main'});save();markerScreen()}
function removeMarker(i){world.markers.splice(i,1);save();markerScreen()}
const skinOutfits=[['المستكشف',0x16837c,0x374b60,0xbd845f,0],['متسلق الثلج',0xd8e8ed,0x507491,0x915e43,45],['حداد الجبال',0x644b37,0x3e3938,0xbd845f,60],['حارس الغابة',0x41663c,0x6a584b,0x9f684e,70],['طيار الغيوم',0x4562a0,0x272f46,0xd4a379,80],['قبطان البحر',0x225d72,0x2d3d51,0xae7858,90],['فارس الرمال',0xbe9958,0x574339,0x8c563e,100],['عالمة البلور',0x784c8e,0x3a3357,0xe3b796,110],['مهندس الفضاء',0x8c97a9,0x38485c,0x946549,130],['حارس الفجر',0xb24b37,0x594044,0xc58b61,145],['ساحر النجوم',0x3e3a73,0x201c38,0xc59880,170],['مستكشف الكواكب',0x425963,0x283b40,0xb47c50,200]];
const cssColor=n=>'#'+n.toString(16).padStart(6,'0');
function skinMarket(){trialWallet();data.ownedOutfits??={0:true};panel('skins','متجر السكنات · 💎 '+data.trialGems,'<div class="skin-market">'+skinOutfits.map(([n,c,p,s,price],i)=>'<article><div class="skin-figure"><i style="background:'+cssColor(s)+'"></i><b style="background:'+cssColor(c)+'"></b><em style="background:'+cssColor(p)+'"></em></div><b>'+n+'</b>'+btn(data.outfit===i||!data.outfit&&i===0?'محدد':data.ownedOutfits[i]?'ارتداء':'💎 '+price,'skinPreview073('+i+')','gold')+'</article>').join('')+'</div>')}
function buyOutfit(i){trialWallet();data.ownedOutfits??={0:true};let s=skinOutfits[i];if(!s)return;if(!data.ownedOutfits[i]){if(trialWallet()<s[4])return alert('الجواهر غير كافية');if(!confirm('شراء '+s[0]+'؟'))return;data.trialGems-=s[4];data.ownedOutfits[i]=true}data.outfit=i;equipSignature='';save();skinMarket()}
function outfitModel074(g,index){let s=skinOutfits[index]||skinOutfits[0];cube(g,0,1.02,0,.71,.72,.47,s[1]);cube(g,0,1.38,.05,.68,.12,.46,s[1]);cube(g,0,.78,.25,.72,.08,.04,0xc8ab74);if(index>=12||[oldSkinCount,oldSkinCount+1].includes(index)){let style=s[5]||0;cube(g,0,1.56,0,.59,.56,.53,s[3]);for(let a of [-1,1])cube(g,a*.14,1.58,.28,.09,.07,.03,0x292133);cube(g,0,1.85,0,.64,.18+.025*style,.61,style%2?0x4d3529:0x252631);if(style%3===0)cube(g,.30,1.40,-.22,.16,.52,.16,s[2]);if(style%3===1)cube(g,0,1.17,.25,.28,.26,.05,0xd1bb87);}for(let i of [-1,1]){cube(g,i*.43,1.03,0,.18,.37,.25,s[1]);cube(g,i*.17,.32,0,.25,.45,.28,s[2])}}
const eggKinds=[['cow','بقرة'],['sheep','خروف'],['hen','دجاجة'],['merchant','تاجر القرية'],['horse','حصان'],['camel','جمل'],['cat','قط'],['dog','كلب'],['fish','سمكة'],['parrot','ببغاء'],...Object.entries(monsterKinds).map(([k,v])=>[k,v.name]),...animalMods.map(a=>[a[2],a[1]])];
let eggChoice=null,creativeCategory='all';
const creativeGroups=[["fresh","جديد 8.2"],['all','الكل'],['build','البناء'],['nature','الطبيعة'],['tools','الأدوات'],['food','الطعام'],['mechanics','الآلات'],['eggs','بيض الاستدعاء'],['decor','الزينة']];
function creativeTabs(){return '<div class="creative-tabs">'+creativeGroups.map(([k,n],i)=>btn(n,'setCreativeGroup('+i+')',creativeCategory===k?'on':'')).join('')+'</div>'}
function setCreativeGroup(i){catQuery='';creativeCategory=creativeGroups[i][0];catPage=0;bagDraw()}
function categoryMatches(i){
 let g=creativeCategory;if(g==='fresh')return [27,28].includes(i)||extras89.has(i)||mechanicById.has(i)||[31,34,36,37,50,11,30,E.enchant].includes(i);if(g==='all')return true;
 if(g==='build')return isPlaceable(i)&&![0,12,14,26,38,45,46,47,48,49,50,51].includes(i);
 if(g==='nature')return extras89.get(i)==='tree'||[0,1,2,3,4,12,14,26,27,38,45,46,47,48,49,50,51].includes(i)||isWood(i)||isFlower073(i);
 if(g==='tools')return wing92.has(i)||[flint073,nameTag073,saddle073,upgradeBook073].includes(i)||Object.values(adventureItems).includes(i)||newItemId(i)||!!gear[i]||!!armorTypes[i]||[69,72,73,74,75,76].includes(i);
 if(g==='food')return !!portions[i]||newItemId(i)&&i!==newItems.fishing;
 if(g==='mechanics')return ['gate','trap','bell','box','disc','oven','warp'].includes(extras89.get(i))||i===helm079||i===specialBlocks.flame||mechanicById.has(i)||[29,30,31,33,34,41,42,43,78,79,80,81,CAR,E.lift,E.enchant,E.anvil,E.forge].includes(i);
 if(g==='decor')return ['banner','sign','pot','art','frame','stand','pane','glass'].includes(extras89.get(i))||isPlaceable(i)&&([8,9,10,11,13,15,16,17,32,33,38].includes(i)||!!megaBlock(i));return false
}
function eggCatalog(q){
 let rows=eggKinds.map(([k,n],i)=>[k,n,i]).filter(([k,n])=>n.includes(q)&&(!k.startsWith('wild')||modEnabled(variantCreatures.find(a=>a.kind===k)?.mod)));
 return rows.map(([k,n,i])=>'<button class="inv-slot egg-slot" title="'+esc(n)+'" onclick="selectEgg('+i+')"><i style="--egg:'+cssColor(monsterKinds[k]?.color||[0x956346,0xc1c5bd,0xceb06d,0x7b9b79][i%4])+'"></i><small>'+esc(n)+'</small></button>').join('');
}
function selectEgg(i){if(!creative()||world.onlineId)return alert('الاستدعاء متاح في كريتيف الفردي');eggChoice=eggKinds[i]?.[0];resume();hint('المس الأرض لاستدعاء '+eggKinds[i][1])}
function spawnEgg(h){if(!eggChoice||!creative()||!h?.prev)return false;let [x,y,z]=h.prev;if(!inside(x,y,z))return false;if(actors.filter(a=>a.i>=20000&&!a.gone).length>=50){hint('بلغت حد المخلوقات المستدعاة');return true}let i=20000+(world.spawnCount=(world.spawnCount||0)+1),obj=model(eggChoice);obj.position.set(x+.5,y,z+.5);scene.add(obj);actors.push({kind:eggChoice,evil:!!monsterKinds[eggChoice],obj,hp:eggChoice==='ironGuardian'?100:monsterKinds[eggChoice]?.hp||6,cool:0,i,start:obj.position.clone()});world.spawned??=[];world.spawned.push([i,eggChoice,x,y,z]);save();eggChoice=null;return true}
function loadSpawned(){for(let [i,k,x,y,z] of (world.spawned||[]).slice(-50)){k=legacyMonster075[k]||k;if(world.dead[i]||!eggKinds.some(a=>a[0]===k))continue;let obj=model(k);obj.position.set(x+.5,y,z+.5);scene.add(obj);actors.push({kind:k,evil:!!monsterKinds[k],obj,hp:k==='ironGuardian'?100:monsterKinds[k]?.hp||6,cool:0,i,start:obj.position.clone()})}}
function chestPair(k){let [x,y,z]=unpack(k),keys=[String(k)];if(readKey(k)!==33)return keys;let neighbors=[[x+1,y,z],[x-1,y,z],[x,y,z+1],[x,y,z-1]].filter(p=>get(...p)===33).map(p=>String(key(...p))).sort();if(neighbors.length===1){let other=unpack(neighbors[0]),[a,b,c]=other;let ct=[[a+1,b,c],[a-1,b,c],[a,b,c+1],[a,b,c-1]].filter(p=>get(...p)===33).length;if(ct===1)keys.push(neighbors[0])}return keys.sort()}
function chestSlots(k){let a=world.boxes[k]??=(world.v4&&readKey(k)===33&&!Object.hasOwn(world.edits,k)?chestLoot074(...unpack(k)):[]);let n=Math.max(27,Math.ceil(a.length/9)*9);while(a.length<n)a.push(null);return a}
let chestSelected=null;
function chestGrid(list,which,prefix=0){return '<div class="chest-grid">'+list.map((s,i)=>'<button class="inv-slot '+(chestSelected?.[0]===which&&chestSelected[1]===i+prefix?'chosen':'')+'" onclick="chestClick(\''+which+'\','+(i+prefix)+')" title="'+(s?esc(blockName(s[0])):'')+'">'+(s?icon(s[0])+(s[1]>1?'<em>'+s[1]+'</em>':''):'')+'</button>').join('')+'</div>'}
function chest(k){boxKey=k;let ks=chestPair(k),a=ks.flatMap(chestSlots);panel('box',ks.length===2?'صندوق مزدوج':'صندوق التخزين','<div class="chest-shell"><small>اضغط على خانة ثم خانة أخرى لنقل أو دمج الموارد.</small>'+chestGrid(a,'box')+'<h4>حقيبة اللاعب</h4>'+chestGrid(world.slots.slice(9),'inv',9)+'<h4>شريط الأدوات</h4>'+chestGrid(world.slots.slice(0,9),'inv')+'</div>');ui.firstElementChild?.classList.add('inventory-panel')}
function chestClick(which,i){
 let ks=chestPair(boxKey),arrays=ks.map(chestSlots);
 function ref(w,j){if(w==='inv')return [world.slots,j];for(let a of arrays){if(j<a.length)return [a,j];j-=a.length}return null}
 let dst=ref(which,i);if(!dst)return;let [a,j]=dst;
 if(!chestSelected){if(a[j])chestSelected=[which,i];return chest(boxKey)}
 let src=ref(...chestSelected);chestSelected=null;if(!src)return chest(boxKey);let [b,k]=src;if(a===b&&j===k)return chest(boxKey);
 let item=b[k],other=a[j];if(!item)return chest(boxKey);
 if(other&&other[0]===item[0]&&other[2]===item[2]&&cap(item[0])>1){let n=Math.min(item[1],cap(item[0])-other[1]);other[1]+=n;item[1]-=n;if(!item[1])b[k]=null}
 else{a[j]=item;b[k]=other||null}
 save();chest(boxKey)
}
let onlineLands=[];
function mayEdit(x,z){if(!world?.onlineId||onlineApplying)return true;let c=onlineLands.find(a=>a.cx===Math.floor(x/16)&&a.cz===Math.floor(z/16));return !c||c.mine}
function landScreen(){if(!world.onlineId)return panel('land','حماية الأراضي','الحماية مخصصة للسيرفرات المشتركة.');let cx=Math.floor(cam.position.x/16),cz=Math.floor(cam.position.z/16),c=onlineLands.find(a=>a.cx===cx&&a.cz===cz);panel('land','حماية الأراضي','<p>المنطقة الحالية 16 × 16 · '+(c?c.mine?'أرضك':'ملك '+esc(c.label):'متاحة')+'</p>'+btn('حماية المنطقة الحالية','changeLand(true)','gold')+btn('إلغاء حمايتي','changeLand(false)')+'<p id="landStatus"></p>')}
async function changeLand(on){try{let r=await rpc(on?'claim':'unclaim',{cx:Math.floor(cam.position.x/16),cz:Math.floor(cam.position.z/16)});onlineLands=r.lands||[];landScreen()}catch(e){$('landStatus').textContent=e.message}}
const newItems={};
for(let [k,ar,en,col] of [['healing','شراب التعافي','Restoration brew','#db5969'],['swiftness','شراب السرعة','Rush brew','#36b8c5'],['ward','شراب الحماية','Ward brew','#b774de'],['fishing','سنارة الصيد','Fishing rod','#ad7948']]){
 newItems[k]=blocks.length;blocks.push([ar,en,col])
}
recipes.push([newItems.healing,1,69,1,57,1,64,1],[newItems.swiftness,1,69,1,47,1,64,1],[newItems.ward,1,69,1,22,1,64,1],[newItems.fishing,1,52,3,40,2]);
const newItemId=id=>Object.values(newItems).includes(id);
function newItemPicture(id){if(!newItemId(id))return null;let c=document.createElement('canvas');c.width=c.height=32;let g=c.getContext('2d'),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 if(id===newItems.fishing){for(let i=0;i<22;i++)R(3+i,26-i,3,3,i<7?'#684629':'#bb8850');for(let i=6;i<22;i++)R(26,i,1,1,'#e6e9d8');R(24,22,3,3,'#acb8bb');R(16,6,6,3,'#d7aa69')}
 else{R(12,2,8,7,'#c9a66c');R(10,9,12,4,'#afe2e5');R(6,13,20,16,'#375766');R(8,15,16,12,blocks[id][2]);R(10,17,3,7,'#fff8dd');R(8,27,16,2,'#20434c')}
 return c.toDataURL()
}
function tryNewItem(id){
 if(!newItemId(id))return false;
 if(id===newItems.fishing){let p=cam.position,x=round(p.x),z=round(p.z);let water=false;for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)if(get(x+i,12,z+j)===27)water=true;
  if(!water){hint('اقترب من الماء للصيد');return true}
  if((world.nextFish||0)>world.clock){hint('انتظر حتى تلتقط السمكة الطعم');return true}
  if(!world.fishingStarted){world.fishingStarted=true;world.nextFish=world.clock+4;hint('أُلقيت السنارة…');return true}
  world.fishingStarted=false;if(!add(65)){hint('الحقيبة ممتلئة');return true}world.xp+=4;recordQuest('cook',0);hotbar();hint('تم صيد سمكة +4 XP');save();return true
 }
 if(!creative())take(id);world.potionEffects??={};if(id===newItems.healing)world.hp=Math.min(10,world.hp+4);
 if(id===newItems.swiftness)world.potionEffects.swift=world.clock+90;if(id===newItems.ward)world.potionEffects.ward=world.clock+90;
 hotbar();save();hint('تم استخدام '+blockName(id));return true
}
const travelRealms={
 frost:{name:'وادي الجليد',surface:4,base:5,ore:E.aether,enemy:'frostWarden',sky:0x9abdcf},
 lunar:{name:'قمر الفضة',surface:3,base:7,ore:24,enemy:'moonWatcher',sky:0x050b24},
 ironplanet:{name:'كوكب الحديد',surface:8,base:6,ore:20,enemy:'duneSentinel',sky:0x8c4e3b},
 wildroot:{name:'غابة الجذور',surface:0,base:1,ore:22,enemy:'rootBeast',sky:0x347166},
 stormsky:{name:'جزر العاصفة',surface:E.star,base:7,ore:E.crystal,enemy:'stormMoth',sky:0x3e3069}
};
modGroups.push('العوالم والكواكب');
Object.entries(travelRealms).forEach(([id,m],i)=>registerMod('realm_'+id,m.name,100+i*30,'عالم مستقل بتضاريس وموارد ومخلوقات جديدة','◈','العوالم والكواكب','world',id));
function realmTravelMenu(){panel('realmtravel','عوالم وكواكب','<p>اشترِ وفعّل مود العالم لاستكشافه.</p>'+Object.entries(travelRealms).map(([id,m],i)=>btn(m.name+(modEnabled('realm_'+id)?' ↗':' · مقفل'),'travelExtra('+i+')',modEnabled('realm_'+id)?'gold':'')).join('')+(world.realm?btn('العودة للعالم الرئيسي',"switchRealm('main')"):'')+btn('متجر المودات','modStore()'))}
function travelExtra(i){let id=Object.keys(travelRealms)[i];if(world.onlineId||!modEnabled('realm_'+id))return alert('يلزم المود في عالم فردي');if(world.realm===id)return resume();switchRealm(id)}
function generateExtraRealm(){
 let m=travelRealms[world.realm];remoteBlocks.clear();editBins.clear();size=256;terrain=new Int16Array(K*(H-LOW)).fill(-1);locs=[];
 for(let x=0;x<256;x++)for(let z=0;z<256;z++){
  let dist=Math.hypot(x-128,z-128),noise=Math.sin((x+(world.seed+(m.seedOffset||0))%314)*.12)+Math.cos((z-(world.seed+(m.seedOffset||0))%158)*.13),h=22+Math.floor(noise*(world.realm==='lunar'?4:2.2));
  if(dist<15)h=22;if(world.realm==='stormsky'&&dist>26&&noise<-.05)continue;
  for(let y=world.realm==='stormsky'?h-7:0;y<=h;y++)put(x,y,z,y===h?m.surface:y>h-3?m.base:(randomAt(x,z,y)<.018?m.ore:m.base));
  if(dist>15&&randomAt(x,z,41)<.014)put(x,h+1,z,m.ore);
  if(world.realm==='wildroot'&&dist>15&&randomAt(x,z,42)<.025){for(let j=1;j<=4;j++)put(x,h+j,z,12);for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)if(Math.abs(dx)+Math.abs(dz)<4)put(x+dx,h+5,z+dz,14)}
 }
 put(128,23,134,E.return);for(let i=0;i<12;i++){let x=120+(i%6)*3,z=110+Math.floor(i/6)*36;locs.push([m.enemy,x,surfaceY(x,z)+1,z])}
 for(let k in world.edits){let [x,y,z]=unpack(k);if(inside(x,y,z))put(x,y,z,world.edits[k])}
}
function selectQuickCreative(i){world.slot=i;eggChoice=null;bagDraw()}
function creativeQuick(){return '<div class="creative-quick chest-grid">'+world.slots.slice(0,9).map((s,i)=>'<button class="inv-slot '+(world.slot===i?'chosen':'')+'" onclick="selectQuickCreative('+i+')">'+(s?icon(s[0]):'')+'</button>').join('')+'</div>'}
function furnacePanel(k){
 work='oven';boxKey=k;let t=world.ovens[k];let fuelIds=[18,12,13,...Array.from({length:treeWood.length*2},(_,i)=>WOOD+i)],f=world.furnaceChoice??={};
 let src=f[k]??={input:null,fuel:null};let ins=Object.keys(smelts).map(Number).filter(i=>count(i)>0),fuels=fuelIds.filter(i=>count(i)>0);
 let body='<div class="furnace-grid"><div><small>المادة</small>'+btn(src.input!=null?icon(src.input):'اختر مادة','ovenChoose("input")')+'</div><div><small>الوقود</small>'+btn(src.fuel!=null?icon(src.fuel):'اختر وقودًا','ovenChoose("fuel")')+'</div><div><small>الناتج</small>'+ (t?btn(icon(t.id),world.clock>=t.end?'collect()':'','gold'):src.input!=null?icon(smelts[src.input]):'—')+'</div></div>';
 if(t)body+= world.clock>=t.end?btn('استلام الناتج +4 XP','collect()','gold'):'<p id="wait">⌛ '+Math.ceil(t.end-world.clock)+'</p>';
 else body+=btn('بدء الصهر والطهي','ovenStart()','gold');
 body+='<small>تُستهلك مادة وقطعة وقود عند بدء العملية.</small>';panel('station','فرن سراج كرافت',body)
}
function ovenChoose(type){if(world.ovens[boxKey])return;let ids=type==='input'?Object.keys(smelts).map(Number):[18,12,13,...Array.from({length:treeWood.length*2},(_,i)=>WOOD+i)];panel('ovenpick',type==='input'?'اختر المادة':'اختر الوقود','<div class="recipes">'+ids.filter(i=>count(i)>0).map(i=>btn(icon(i)+' '+blockName(i)+' ×'+count(i),"setOvenChoice('"+type+"',"+i+")")).join('')+'</div>'+btn('رجوع','furnacePanel(boxKey)'))}
function setOvenChoice(type,id){world.furnaceChoice[boxKey][type]=id;save();furnacePanel(boxKey)}
function ovenStart(){let s=world.furnaceChoice[boxKey];if(world.ovens[boxKey]||s.input==null||s.fuel==null)return alert('اختر المادة والوقود أولاً');let bak=JSON.stringify(world.slots);if(!take(s.input)||!take(s.fuel)){world.slots=JSON.parse(bak);return alert('المواد غير كافية')}world.ovens[boxKey]={id:smelts[s.input],end:world.clock+modValue('chef',5)*(1-statBoost('cook'))};save();furnacePanel(boxKey)}

// Deep layers and naturally generated biomes, added without shifting any old IDs.
const specialBlocks={},specialPlace=new Set(),doorPairs=new Map(),doorReverse=new Map(),newBlockMeta=new Map();
function materialAdd(ar,en,col,place=true,meta={}){let id=blocks.length;blocks.push([ar,en,col]);if(place)specialPlace.add(id);newBlockMeta.set(id,meta);return id}
for(let [k,ar,en,col] of [
 ['bedrock','حجر الأساس','Foundation stone','#34313d'],['deepSlate','حجر العمق','Deep shale','#515665'],['deepObsidian','سبج معتم','Dark obsidian','#38334c'],['ruby','خام الياقوت','Ruby ore','#a33458'],['sapphire','خام الزفير','Sapphire ore','#346ca6'],['aurora','خام الشفق','Aurora ore','#52c6a9'],['basalt','بازلت','Basalt','#494a55'],['redSand','رمال حمراء','Red sand','#c7784c'],['mud','طين المستنقع','Marsh clay','#74614e'],['mushroom','تربة فطرية','Mycelium soil','#86708a'],['coral','مرجان','Coral','#b35e85'],['sky','صخر سماوي','Sky rock','#9caacb'],['autumn','أوراق الخريف','Autumn leaves','#d79642'],['pink','أوراق الكرز','Cherry leaves','#d897ae'],['violet','أوراق سحرية','Mystic leaves','#8f6ac0'],['mangrove','أوراق المانغروف','Mangrove leaves','#487e52'],['ice','ثلج مضغوط','Packed frost','#a9d8e8'],['portal','حقل الجمر','Ember rift','#d77bde'],['flame','نار','Flame','#f7a037']
])specialBlocks[k]=materialAdd(ar,en,col,true,{kind:k==='flame'||k==='portal'?'light':'stone'});
const woodStyles=[['بلوط','Oak',12,13],...treeWood.map(([a,e],i)=>[a,e,WOOD+i*2,WOOD+i*2+1])];
for(let [a,e,c1,c2] of [['أكاسيا','Acacia','#a36a4c','#ca8b59'],['كرز','Cherry','#744653','#e8a9a0'],['مانغروف','Mangrove','#6c483e','#a66955'],['أدغال','Jungle','#674737','#b78e58'],['نخيل','Palm','#96784f','#d9b677'],['أبنوس','Ebony','#4c3738','#76595b'],['سحري','Mystic','#554873','#aa8ac2']]){
 let log=materialAdd('جذع '+a,e+' log',c1,true,{kind:'wood'}),planks=materialAdd('ألواح '+a,e+' planks',c2,true,{kind:'wood'});
 woodStyles.push([a,e,log,planks]);recipes.push([planks,4,log,1],[52,4,planks,2])
}
for(let [a,e,log,p] of woodStyles){
 let id=materialAdd('باب '+a,e+' door',blocks[p][2],true,{kind:'door'}),open=materialAdd('باب '+a+' مفتوح',e+' open door',blocks[p][2],true,{kind:'door'});
 doorPairs.set(id,open);doorReverse.set(open,id);recipes.push([id,2,p,6]);
}
const doorClosed=id=>[31,34,36].includes(id)||doorPairs.has(id),doorOpen=id=>id===35||doorReverse.has(id);
const worldBottom=()=>world?.v4&&!world.realm?Math.floor(homePoint()[1]-1.62)-1048:world?.v2?LOW:0;
const deepCache=new Map();
function deepBlock(x,y,z){
 let k=key(x,y,z);if(Object.hasOwn(world.edits,k))return world.edits[k];
 if(y===worldBottom())return specialBlocks.bedrock;
 let cx=Math.floor(x/16),cy=Math.floor(y/16),cz=Math.floor(z/16),q=[cx,cy,cz].join(':'),a=deepCache.get(q);
 if(!a){if(deepCache.size>=96)deepCache.delete(deepCache.keys().next().value);a=new Int16Array(4096);
  for(let dz=0;dz<16;dz++)for(let dx=0;dx<16;dx++)for(let dy=0;dy<16;dy++){
   let X=cx*16+dx,Y=cy*16+dy,Z=cz*16+dz,depth=14-Y,r=randomAt(X,Z,Y),v=Math.sin(X*.057+Math.sin(Y*.084)*2)+Math.cos(Z*.063+Math.cos(Y*.071)*1.8)+Math.sin(Y*.092+X*.028-Z*.025)*.82;
   let id=depth>820?specialBlocks.deepObsidian:depth>290?specialBlocks.deepSlate:6;
   if(depth>900&&r<.0006)id=specialBlocks.aurora;else if(depth>550&&r<.001)id=specialBlocks.sapphire;else if(depth>320&&r<.0015)id=specialBlocks.ruby;else if(depth>100&&r<.0012)id=23;else if(r<.0024)id=21;else if(r<.005)id=20;else if(r<.009)id=18;
   if(world.v7||!world.onlineId)id=scarceOre074(id,X,Y,Z,depth>820?specialBlocks.deepObsidian:depth>290?specialBlocks.deepSlate:6);
   if(Y<LOW&&Y>worldBottom()+2&&Math.abs(v)<.25+(depth%150<22?.17:0))id=depth>600&&Math.sin(Y*.071+X*.021)<-.65?28:-1;
   if(world.v5&&Y<LOW&&Y>worldBottom()+4&&caveVoid(X,Y,Z))id=depth>700&&Math.sin(Y*.071+X*.021)<-.7?28:-1;a[dx+dz*16+dy*256]=id
  }deepCache.set(q,a)
 }
 return a[(x&15)+(z&15)*16+(y&15)*256]
}
function meshHeightRange(){if(!world?.v4||world.realm)return [worldBottom(),H];let y=cam?.position.y??15;if(y>-12)return [LOW,H];let mid=Math.floor(y/32)*32;return [Math.max(worldBottom(),mid-32),Math.min(H,mid+64)]}
const plankOf=n=>woodStyles[Math.min(n,woodStyles.length-1)][3],logOf=n=>woodStyles[Math.min(n,woodStyles.length-1)][2];
const biomeMaterials=[
 {name:'مرج',top:0,soil:1,wood:12,leaves:14,trees:.008,wall:13,roof:10,height:16},
 {name:'غابة',top:0,soil:1,wood:logOf(1),leaves:14,trees:.042,wall:plankOf(1),roof:10,height:18},
 {name:'صحراء',top:2,soil:8,wood:12,leaves:14,trees:.012,wall:8,roof:8,height:16},
 {name:'محيط',top:2,soil:8,wood:logOf(11),leaves:14,trees:0,wall:specialBlocks.coral,roof:10,height:6},
 {name:'ثلوج',top:4,soil:specialBlocks.ice,wood:logOf(3),leaves:14,trees:.014,wall:plankOf(3),roof:4,height:24},
 {name:'بركان',top:specialBlocks.basalt,soil:7,wood:12,leaves:14,trees:0,wall:specialBlocks.basalt,roof:E.ember,height:23},
 {name:'غابة الكرز',top:0,soil:1,wood:logOf(8),leaves:specialBlocks.pink,trees:.03,wall:plankOf(8),roof:10,height:18},
 {name:'مستنقع',top:specialBlocks.mud,soil:1,wood:logOf(9),leaves:specialBlocks.mangrove,trees:.023,wall:plankOf(9),roof:13,height:13},
 {name:'غابة استوائية',top:0,soil:1,wood:logOf(10),leaves:14,trees:.046,wall:plankOf(10),roof:13,height:18},
 {name:'غابة الفطر',top:specialBlocks.mushroom,soil:1,wood:logOf(8),leaves:specialBlocks.violet,trees:.018,wall:E.rose,roof:specialBlocks.mushroom,height:16},
 {name:'وادي البلور',top:E.aether,soil:E.slate,wood:logOf(13),leaves:specialBlocks.violet,trees:.008,wall:E.slate,roof:E.aether,height:19},
 {name:'غابة الخريف',top:0,soil:1,wood:logOf(7),leaves:specialBlocks.autumn,trees:.03,wall:plankOf(7),roof:9,height:19},
 {name:'غابة سحرية',top:E.jade,soil:1,wood:logOf(13),leaves:specialBlocks.violet,trees:.035,wall:plankOf(13),roof:E.rose,height:21},
 {name:'مرتفعات سماوية',top:specialBlocks.sky,soil:E.star,wood:logOf(13),leaves:specialBlocks.violet,trees:.008,wall:specialBlocks.sky,roof:E.star,height:32}
];
const BIOME_CELL=384;
function biomeCell(x,z){if(world.v5&&!world.realm){let p=warpedBiomePoint(x,z);x=p[0];z=p[1]}let a=Math.floor(x/BIOME_CELL),b=Math.floor(z/BIOME_CELL),t=Math.floor(randomAt(a,b,785)*biomeMaterials.length);return [a,b,t]}
function biomeTerrain(x,z){if(world.v5&&!world.realm)return richTerrain(x,z);let [a,b,i]=biomeCell(x,z),m=biomeMaterials[i],nx=x/BIOME_CELL,nz=z/BIOME_CELL;
 // Blend adjacent region elevations, while preserving material identities.
 let u=nx-a,v=nz-b;u=u*u*(3-2*u);v=v*v*(3-2*v);
 let hh=(a,b)=>biomeMaterials[Math.floor(randomAt(a,b,785)*biomeMaterials.length)].height;
 let h=(hh(a,b)*(1-u)+hh(a+1,b)*u)*(1-v)+(hh(a,b+1)*(1-u)+hh(a+1,b+1)*u)*v;
 return [Math.max(3,Math.min(49,Math.round(h+Math.sin(x*.027)*2.8+Math.cos(z*.035)*2.7))),i]
}
function villageAnchor(x,z){let [a,b,biome]=world.v5?[Math.floor(x/BIOME_CELL),Math.floor(z/BIOME_CELL),richTerrain(x,z)[1]]:biomeCell(x,z);if(world.v7)biome=richTerrain(a*BIOME_CELL+176,b*BIOME_CELL+176,true)[1];if(world.v6&&biome===5||world.v5&&world.worldType==='flat'||randomAt(a,b,999)>.36)return null;return {x:a*BIOME_CELL+176,z:b*BIOME_CELL+176,biome,a,b}}
function paintRemoteVillage(X,Z,a){
 if(world.structures===false)return;let v=villageAnchor(X+7,Z+7);if(!v||Math.abs(X+7-v.x)>40||Math.abs(Z+7-v.z)>40)return;let m=biomeMaterials[v.biome],base=Math.max(13,biomeTerrain(v.x,v.z)[0]),door=31;
 let set=(x,y,z,id)=>{if(x>=X&&x<X+16&&z>=Z&&z<Z+16&&y>=0&&y<H)a[(x-X)+(z-Z)*16+256*y]=id};
 for(let x=X;x<X+16;x++)for(let z=Z;z<Z+16;z++){
  let dx=x-v.x,dz=z-v.z;if(Math.abs(dx)>27||Math.abs(dz)>27)continue; if(world.v5&&(Math.abs(dx)<2||Math.abs(dz)<2||[-12,12].some(ax=>[-12,12].some(az=>Math.abs(dx-ax)<=3&&Math.abs(dz-az)<=3)))){let h=richTerrain(x,z)[0];for(let y=Math.min(h,base);y<base;y++)set(x,y,z,m.wall);for(let y=base+1;y<=Math.max(h+10,base+7)&&y<H;y++)set(x,y,z,-1)}
  if(Math.abs(dx)<2||Math.abs(dz)<2){for(let y=base;y<base+6;y++)set(x,y,z,y===base?3:-1)}if(dx===0&&dz===0){set(x,base,z,m.wall);set(x,base+1,z,mechanicsIds.waystone)}if(dx===3&&dz===0)set(x,base+1,z,bell89);
  for(let ax of [-12,12])for(let az of [-12,12]){let u=dx-ax,w=dz-az;if(Math.abs(u)>3||Math.abs(w)>3)continue;
   for(let h=base;h<base+7;h++){let wall=Math.abs(u)===3||Math.abs(w)===3,block=h===base?m.wall:h===base+5?m.roof:h===base+6&&Math.abs(u)<2&&Math.abs(w)<2?m.roof:wall&&h<base+5?m.wall:-1;
    if(w===3&&u===0&&(h===base+1||h===base+2))block=door;if((Math.abs(w)===3&&Math.abs(u)===2||Math.abs(u)===3&&Math.abs(w)<=1)&&[2,3].includes(h-base))block=11;
    if(Math.abs(u)===3&&Math.abs(w)===3&&h<=base+4)block=m.wood;
    if(h===base+4&&(Math.abs(u)===3||Math.abs(w)===3))block=13;
    if(h===base+6)block=Math.abs(u)<=2?m.roof:-1;
    if(h===base+5&&Math.abs(u)<=1)set(x,base+7,z,m.roof);
    if(h===base+3&&w===3&&u===0)block=17;
    if(u===-1&&w===-1&&h===base+1)block=33;if(u===1&&w===-1&&h===base+1)block=29;
    set(x,h,z,block);
   }
  }
 }
}
function prepareSpawn(){for(let x=124;x<=130;x++)for(let z=195;z<=201;z++){put(x,13,z,0);for(let y=14;y<=20;y++)put(x,y,z,-1)}}
let remoteVillageKey='';
function updateWorldCreatures(p){if(!world.v4||world.realm)return;
 let v=world.structures===false?null:villageAnchor(p.x,p.z),sig=v&&Math.hypot(p.x-v.x,p.z-v.z)<52?v.a+':'+v.b:'';
 if(sig===remoteVillageKey)return;remoteVillageKey=sig;
 for(let i=actors.length-1;i>=0;i--)if(actors[i].remoteVillage){scene.remove(actors[i].obj);actors.splice(i,1)}
 if(!sig)return;
 spawnGuardian075(v.x+5,v.z+5,'guardian:'+sig,true);
 for(let i=0;i<4;i++){let x=v.x+(i%2?12:-12),z=v.z+(i<2?12:-12)+5,y=findAnimalGround(x,z,biomeTerrain(x,z)[0]+1)??biomeTerrain(x,z)[0]+1,obj=model('merchant');obj.position.set(x+.5,y,z+.5);scene.add(obj);actors.push({kind:'merchant',obj,i:'v:'+sig+':'+i,hp:6,cool:0,evil:false,remoteVillage:true,start:obj.position.clone()})}
}
const adventureItems={};
for(let [k,a,e,c] of [['igniter','قدّاحة البلور','Crystal striker','#c8ae78'],['wings','جناح الريح','Wind wings','#a9c2cf'],['rocket','مقذوف ناري','Firework','#e46b58']])adventureItems[k]=materialAdd(a,e,c,false,{kind:'item'});
recipes.push([adventureItems.wings,1,40,4,63,2,53,1],[adventureItems.rocket,4,18,1,52,1,50,1],[specialBlocks.deepObsidian,2,7,3,28,1]);
function isNewGear(id){return id===adventureItems.igniter||id===adventureItems.wings}
function activateRift(x,y,z){
 if(world.onlineId){hint('بوابات العوالم في اللعب الفردي');return true}
 const mat=specialBlocks.deepObsidian;
 for(let axis=0;axis<2;axis++)for(let dx=0;dx<4;dx++)for(let dy=0;dy<5;dy++){
  let a=x-(axis?0:dx),b=y-dy,c=z-(axis?dx:0),cells=[],ok=true;
  for(let i=0;i<4;i++)for(let j=0;j<5;j++){
   let p=[a+(axis?0:i),b+j,c+(axis?i:0)],id=get(...p),frame=i===0||i===3||j===0||j===4;
   if(frame?id!==mat:![-1,specialBlocks.portal,specialBlocks.flame].includes(id))ok=false;
   if(!frame)cells.push(p)
  }
  if(ok){for(let p of cells)change(...p,specialBlocks.portal);world.emberUnlocked=true;save();hint('تم فتح شق الجمر؛ ادخل البوابة');return true}
 }
 hint('ابنِ إطارًا من السبج: عرض 4 وارتفاع 5');return true
}
function tickRift(dt,p){
 if(!world.v4||world.onlineId||world.realm)return;let id=get(round(p.x),round(p.y-1),round(p.z));
 if(id===specialBlocks.portal){world.portalSeconds=(world.portalSeconds||0)+dt;if(world.portalSeconds>=3){world.portalSeconds=0;switchRealm('ember')}}else world.portalSeconds=0
}
function tryAdventureItem(id){
 if(wing92.has(id)){world.wing92=id;world.ride='wings';world.flying=true;fly=true;resume();save();hint('جناح الريح · القفز للنزول');return true}
 if(id===adventureItems.rocket){if(world.ride!=='wings'&&world.ride!=='glider'){hint('استخدمه أثناء الطيران');return true}if(!creative())take(id);world.rocketUntil=world.clock+4;hotbar();hint('اندفاع ناري!');sound(530);save();return true}
 if(id===adventureItems.igniter){hint('المس إطار السبج أو الأرض للإشعال');return true}return false
}
function wingsModel(){return wings92()}
function customTexture(id){
 let m=newBlockMeta.get(id);if(!m)return null;let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d'),col=blocks[id][2];g.fillStyle=col;g.fillRect(0,0,64,64);let seed=id*9187;for(let y=0;y<64;y+=2)for(let x=0;x<64;x+=2){seed=Math.imul(seed,1664525)+1013904223;g.fillStyle=(seed&1?'rgba(255,255,255,':'rgba(0,0,0,')+((seed>>>24)%22)/100+')';g.fillRect(x,y,2,2)}
 if(m.kind==='door'||m.kind==='wood'){for(let x=0;x<64;x+=8){g.fillStyle='#25202f35';g.fillRect(x,0,1,64);g.fillStyle='#fff3';g.fillRect(x+2,0,1,64)}if(m.kind==='door'){g.strokeStyle='#48342c';g.lineWidth=3;g.strokeRect(4,4,56,56);g.strokeRect(12,9,40,18);g.strokeRect(12,34,40,23);g.fillStyle='#efc57b';g.fillRect(46,30,6,6)}}
 else if(m.kind==='brick'){g.strokeStyle='#28253065';for(let j=0;j<4;j++)for(let i=-1;i<4;i++)g.strokeRect((i+(j%2)*.5)*22,j*16,22,16)}
 else if(m.kind==='light'){g.fillStyle='#ffd9b1';for(let i=0;i<6;i++)g.fillRect((id*17+i*11)%56,6+i*8,6,4)}
 else if(m.kind==='glass'){g.strokeStyle='#f8feff88';g.lineWidth=3;g.strokeRect(2,2,60,60);g.fillStyle='#ffffff45';g.fillRect(10,12,10,40)}
 else{g.strokeStyle='#26233455';for(let i=0;i<5;i++){let x=(i*17+id)%64,y=(i*23+id)%64;g.strokeRect(x,y,12,7)}}
 return c
}
function adventureSprite(id){if(!Object.values(adventureItems).includes(id))return null;let c=document.createElement('canvas');c.width=c.height=32;let g=c.getContext('2d'),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 if(id===adventureItems.wings){for(let j=0;j<5;j++){R(2+j*2,4+j*3,11-j,7,'#92b4cb');R(20-j*2,4+j*3,10-j,7,'#c6c6d6')}R(13,5,6,19,'#516c81')}
 else if(id===adventureItems.rocket){R(14,3,4,3,'#ffb56f');R(11,6,10,6,'#ef6272');R(12,12,8,13,'#c74c55');R(12,17,8,3,'#fff5b4');R(14,25,4,5,'#c09560')}
 else{R(5,16,19,10,'#57565c');R(6,7,6,9,'#808a98');R(8,5,3,5,'#edc589');R(17,18,4,6,'#efad58')}
 return c.toDataURL()
}


function introName(){panel('introName','اسم اللاعب','<input id="introPlayer" maxlength="24" placeholder="Player" value="'+esc(data.playerName||'').replaceAll('"','&quot;')+'"><p>'+btn('ابدأ اللعب','finishIntro()','gold')+'</p><small>يمكنك تعديل الاسم لاحقًا. عند الاتصال بالإنترنت يرسل التطبيق اسم اللاعب ومعرّفه العام وحالة اللعب إلى خادم اللعبة لإحصاءات الإدارة.</small>')}
function finishIntro(){data.playerName=$('introPlayer').value.trim().slice(0,24)||'Player';data.introSeen=true;save();home()}

// The catalogue is organized into functional collections. Variants are actual
// build materials, recipes, stat configurations, creatures, transport or destinations.
const variantMods=Object.create(null),variantRecipes=[],variantCreatures=[],variantMaterials=new Map(),variantFood=new Set();
function hueColor(h,s=.42,l=.52){let f=n=>{let k=(n+h/30)%12;let a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return '#'+[f(0),f(8),f(4)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function variantRegister(id,name,price,description,icon,group,type,value){registerMod(id,name,price,description,icon,group,type,value);variantMods[id]={type,value}}
const materialStyles=[['خشب منحوت','Carved timber','wood',13],['طوب مشغول','Worked brick','brick',9],['حجر مصقول','Polished stone','stone',6],['زجاج ملون','Tinted glass','glass',11],['بلاط مضيء','Luminous tile','light',15],['فسيفساء','Mosaic','brick',16]];
const colorNames=['عنبر','زيتون','نعناع','لازوردي','فيروز','نيلي','بنفسج','توت','وردي','نحاس','عاج','فضي','رمادي','مرجان','زمرد','ياقوت','رمل','ثلج','ليل','شفق','غسق','برق','بحر','غابة','فجر'];
for(let i=0;i<300;i++){
 let [n,en,kind,mat]=materialStyles[Math.floor(i/50)],h=(i*137.508)%360,col=hueColor(h,.28+(i%5)*.11,.34+Math.floor(i%50/10)*.105),name=n+' '+colorNames[i%25]+' '+(1+Math.floor(i%50/25)),mod='matter'+i;
 let id=materialAdd(name,en+' '+(i%50+1),col,true,{kind});variantMaterials.set(id,mod);variantRecipes.push({mod,row:[id,6,mat,2,18,1]});
 variantRegister(mod,name,35+(i%50)*3,'يفتح خامة بناء '+name+' ووصفة تصنيعها في طاولة العمل.','▦','البناء','material',id)
}
const miningCats=[['حجر',[6,7,specialBlocks.deepSlate]],['حديد',[20]],['فحم',[18]],['نحاس',[19]],['ذهب',[21]],['ألماس',[23]],['خشب',woodStyles.flatMap(a=>a.slice(2))],['رمل',[2,specialBlocks.redSand]],['بلور',[E.crystal,E.aether,specialBlocks.ruby,specialBlocks.aurora]],['تراب',[0,1,specialBlocks.mud]]];
for(let i=0;i<100;i++){let [n,ids]=miningCats[Math.floor(i/10)],level=i%10+1,factor=.98-level*.05;
 variantRegister('miner'+i,'تعدين '+n+' · '+level,60+level*15,'يقل زمن تكسير هذه المادة '+Math.round((1-factor)*100)+'%.','⛏','التعدين والأدوات','mining',{ids,factor})
}
const survivalStats=[['عدو','run',.08],['قفز','jump',.06],['سباحة','swim',.07],['تنفس','air',.10],['حماية','guard',.045],['توفير الطعام','hunger',.05],['خبرة','xp',.12],['ترميم','heal',.06],['طهي','cook',.05],['حصاد','harvest',.04]];
for(let i=0;i<100;i++){let [n,stat,delta]=survivalStats[Math.floor(i/10)],tier=i%10+1,value=delta*tier;variantRegister('survival'+i,n+' · '+tier,65+tier*17,'تحسين '+n+' بنسبة '+Math.round(value*100)+'%.','✦','البقاء والحركة','stat',{stat,value})}
const realmTemplates=Object.keys(travelRealms);
for(let i=0;i<120;i++){
 let template=travelRealms[realmTemplates[i%5]],id='sector'+i,name=template.name+' · قطاع '+(Math.floor(i/5)+1),seedOffset=7919*(i+1),surface=[template.surface,specialBlocks.sky,E.slate,specialBlocks.redSand,specialBlocks.deepSlate,4][Math.floor(i/5)%6];
 travelRealms[id]={...template,name,surface,seedOffset,ore:[template.ore,specialBlocks.ruby,specialBlocks.sapphire,specialBlocks.aurora][Math.floor(i/5)%4],sky:parseInt(hueColor(i*137.5,.4,.27).slice(1),16)};
 variantRegister('realm_'+id,name,120+(i%24)*18,'استكشف قطاعًا مستقلاً بتضاريس وبذرة وموارد ولون سماء مختلف.','◈','العوالم والكواكب','world',id)
}
const monsterTemplates=Object.keys(monsterKinds);
for(let i=0;i<100;i++){
 let b=monsterKinds[monsterTemplates[i%10]],k='wild'+i,name=b.name+' · '+colorNames[i%25]+' '+(Math.floor(i/25)+1);
 monsterKinds[k]={...b,name,color:parseInt(hueColor(i*137.5,.50,.40).slice(1),16),glow:parseInt(hueColor((i*137.5+100)%360,.7,.7).slice(1),16),hp:b.hp+(Math.floor(i/10)+1)*2,speed:Math.min(4.5,b.speed+(i%10)*.06)};
 variantCreatures.push({mod:'creature'+i,kind:k});eggKinds.push([k,name]);
 variantRegister('creature'+i,name,90+(i%10)*16,'يضيف مخلوقًا مستقلًا بلون وصحة وسرعة مختلفين وبيضة استدعاء.','◉','الحيوانات','creature',k)
}
let mealBases=[[57,'خبز'],[60,'مشوي'],[66,'سمك'],[47,'جزر'],[67,'بطاطا']];
for(let i=0;i<75;i++){let [base,n]=mealBases[i%5],level=Math.floor(i/5)+1,name=n+' محضّر · وصفة '+level,id=materialAdd(name,'Meal '+(i+1),hueColor((i*13+25)%360,.58,.48),false,{kind:'food'}),mod='meal'+i,points=2+(level%7);
 variantFood.add(id);portions[id]=points;variantRecipes.push({mod,row:[id,2,base,1,[46,47,48,49,50][level%5],1]});
 variantRegister(mod,name,30+level*7,'وصفة طعام خاصة تشبع '+points+' نقاط جوع.','🍲','الزراعة والطعام','material',id);variantMaterials.set(id,mod)
}
const transportKinds=[['قارب','boat'],['سيارة','car'],['عربة','cart'],['طائرة','glider'],['جناح الريح','wings'],['حصان','horse'],['جمل','camel'],['تنين','dragon'],['مركبة جوية','air'],['جميع المركبات','all']];
for(let i=0;i<100;i++){let [name,ride]=transportKinds[Math.floor(i/10)],level=i%10+1;
 variantRegister('turbo'+i,name+' · محرك '+level,100+level*24,'يزيد سرعة '+name+' '+level*8+'% عند قيادته.','➤','البقاء والحركة','transport',{ride,boost:level*.08})
}
let activeVariantCache=null,activeVariantEpoch=0;
function activeVariants(){let a=world?.mods;if(!a||world.onlineId)return [];if(activeVariantCache?.a===a&&activeVariantCache.epoch===activeVariantEpoch)return activeVariantCache.rows;let rows=Object.keys(variantMods).filter(k=>modEnabled(k)).map(k=>variantMods[k]);activeVariantCache={a,epoch:activeVariantEpoch,rows};return rows}
function statBoost(stat){let x=0;for(let a of activeVariants())if(a.type==='stat'&&a.value.stat===stat)x=Math.max(x,a.value.value);return x}
function miningModifier(id){let factor=1;for(let a of activeVariants())if(a.type==='mining'&&a.value.ids.includes(id))factor=Math.min(factor,a.value.factor);return factor}
function transportBoost(){let b=0,r=world.ride;for(let a of activeVariants())if(a.type==='transport'&&(a.value.ride===r||a.value.ride==='all'||a.value.ride==='air'&&['glider','dragon','wings'].includes(r)))b=Math.max(b,a.value.boost);return 1+b}
function syncVariantCreatures(){
 if(!world||!scene||world.onlineId||world.realm)return;
 for(let i=actors.length-1;i>=0;i--)if(actors[i].variantMod){scene.remove(actors[i].obj);actors.splice(i,1)}
 let [ox,,oz]=homePoint(),rows=variantCreatures.filter(a=>modEnabled(a.mod)).slice(-20);
 for(let [i,a] of rows.entries()){let index=10000+variantCreatures.indexOf(a);if(world.dead[index]||actors.some(a=>a.i===index))continue;let x=round(ox)+Math.round(Math.cos(i*2.399)*22),z=round(oz)+Math.round(Math.sin(i*2.399)*22),y=surfaceY(x,z)+1,obj=model(a.kind);obj.position.set(x+.5,y,z+.5);scene.add(obj);actors.push({kind:a.kind,evil:true,obj,hp:monsterKinds[a.kind].hp,cool:0,i:index,variantMod:a.mod,start:obj.position.clone()})}
}
let realmPage=0;
function realmTravelMenu(){let rows=Object.entries(travelRealms),owned=rows.filter(([id])=>modEnabled('realm_'+id)),n=Math.max(1,Math.ceil(owned.length/12));realmPage=Math.min(realmPage,n-1);panel('realmtravel','عوالم وكواكب','<p>'+owned.length+' وجهة مفعّلة · '+rows.length+' متاحة في المتجر</p>'+owned.slice(realmPage*12,realmPage*12+12).map(([id,m])=>btn(m.name,'travelExtra('+rows.findIndex(a=>a[0]===id)+')','gold')).join('')+'<div class="row">'+btn('السابق','realmPage=Math.max(0,realmPage-1);realmTravelMenu()')+btn('التالي','realmPage++;realmTravelMenu()')+'</div>'+(world.realm?btn('العودة للعالم الرئيسي',"switchRealm(\'main\')"):'')+btn('متجر المودات','modStore()'))}
// 1000 paid outfits + four free. Old purchased outfit IDs remain stable.
const oldSkinCount=skinOutfits.length;
skinOutfits[0][4]=0;skinOutfits.push(['المستكشفة',0x406d96,0x35475d,0xc38d66,0],['المزارعة',0xbd7e51,0x475e4e,0x916343,0],['الحطاب',0x8c6b45,0x364448,0xb67e50,0]);
const skinArchetypes=['رحالة','فارس','رياضي','مهندس','طيار','بحار','مزارع','أميرة','حداد','ساحر','مستكشف','باحثة','حارس','عالم','مغامرة','طبيب'];
for(let i=0;i<989;i++){
 let h=i*137.508%360,name=skinArchetypes[i%skinArchetypes.length]+' '+colorNames[Math.floor(i/16)%25]+' '+(Math.floor(i/400)+1),skin=[0xbd845f,0x8c563e,0xe3b796,0x996547,0xc8916f,0x734d35][Math.floor(i/5)%6];
 skinOutfits.push([name,parseInt(hueColor(h,.44,.49).slice(1),16),parseInt(hueColor((h+90)%360,.35,.30).slice(1),16),skin,25+(i%20)*10+(Math.floor(i/100))*15,Math.floor(i/16)%8]);
}
let skinPage=0,skinQuery='';
function skinOwned(i){return !!skinOutfits[i]&&(data.allSkinsOwned===true||skinOutfits[i][4]===0||!!data.ownedOutfits?.[i])}
function skinMarket(){trialWallet();data.ownedOutfits??={0:true};let all=skinOutfits.map((a,i)=>[a,i]).filter(([a])=>a[0].includes(skinQuery)),n=Math.max(1,Math.ceil(all.length/12));skinPage=Math.min(skinPage,n-1);panel('skins','متجر السكنات · 💎 '+data.trialGems,'<p>4 مجانية · 1,000 بالجواهر</p><input id="skinSearch" placeholder="بحث عن مظهر" value="'+esc(skinQuery).replaceAll('"','&quot;')+'" onchange="skinFilter(this.value)"><div class="skin-market">'+all.slice(skinPage*12,skinPage*12+12).map(([[n,c,p,s,price,style],i])=>'<article><div class="skin-figure style'+(style||0)+'"><i style="background:'+cssColor(s)+'"></i><b style="background:'+cssColor(c)+'"></b><em style="background:'+cssColor(p)+'"></em></div><b>'+n+'</b>'+btn((data.outfit||0)===i?'محدد':skinOwned(i)?'ارتداء':'💎 '+price,'skinPreview073('+i+')','gold')+'</article>').join('')+'</div><div class="row">'+btn('السابق','skinPage=Math.max(0,skinPage-1);skinMarket()')+(skinPage+1)+' / '+n+btn('التالي','skinPage++;skinMarket()')+'</div>')}
function skinFilter(q){skinQuery=q;skinPage=0;skinMarket()}
function buyOutfit(i){trialWallet();data.ownedOutfits??={0:true};let s=skinOutfits[i];if(!s)return;if(!skinOwned(i)){if(trialWallet()<s[4])return alert('الجواهر غير كافية');if(!confirm('شراء '+s[0]+'؟'))return;data.trialGems-=s[4]}data.ownedOutfits[i]=true;data.outfit=i;equipSignature='';save();skinMarket()}

if(typeof document.querySelector==="function"&&typeof panel==="function"&&!data.introSeen)welcomeScreen();
// Proper original voxel furniture: individual panels, handles, legs and material details.
const intColor=c=>typeof c==='number'?c:parseInt(String(c).replace('#',''),16)||0x9a7046;
const shadeRGB=(c,s)=>{let n=intColor(c);return [16,8,0].reduce((r,k)=>r|(Math.max(0,Math.min(255,((n>>k)&255)+s))<<k),0)};
const furnitureKinds=id=>id===50||id===bone89||id===CAR||isShape89(id)||id===helm079||isFlower073(id)||id===E.anvil||[17,29,30,32,33,37].includes(id)||isBed(id)||carpetColors.has(id)||id===blueLantern||doorClosed(id)||doorOpen(id)||!!mechanicById.get(id);
function doorAxis(x,y,z){let k=String(key(x,y,z)),v=world.doorFacing?.[k];if(Number.isInteger(v))return v&1;
 let solidX=[-1,1].filter(dx=>!pass(get(x+dx,y,z))).length,solidZ=[-1,1].filter(dz=>!pass(get(x,y,z+dz))).length;
 return solidZ>solidX?1:0;
}
function doorHalf(x,y,z,id){return get(x,y-1,z)===id&&get(x,y-2,z)!==id?1:0}
function bedOther(x,y,z){let k=String(key(x,y,z)),p=world.beds?.[k];if(p!=null&&isBed(readKey(p)))return unpack(p);
 return [[x+1,y,z],[x-1,y,z],[x,y,z+1],[x,y,z-1]].find(q=>isBed(get(...q)))||null;
}
function furnitureParts(id,x,y,z){if(id===50||id===bone89)return jewel91(id);if(id===CAR)return car92(world?.props89?.[key(x,y,z)]?.dir||0);if(isShape89(id))return shape89(id,x,y,z);
 if(id===helm079)return helmParts079(x,y,z);if(isFlower073(id))return flowerParts073(id);if(id===E.anvil)return anvilParts073();
 let parts=[],add=(a,b,c,w,h,d,col)=>parts.push([a,b,c,w,h,d,intColor(col)]),wood=intColor(blocks[doorReverse.get(id)||id]?.[2]||'#99734d');
 if(doorClosed(id)||doorOpen(id)){
  let k=key(x,y,z),type=doorReverse.get(id)??(id===35?(world.doors?.[k]??31):id);
  let base=y-doorHalf(x,y,z,id),lower=key(x,base,z),f=world.doorFacing?.[lower]??world.doorFacing?.[key(x,base+1,z)]??doorAxis(x,base,z);
  return doorModel88(type,doorHalf(x,y,z,id),doorOpen(id),f,world.doorHinge?.[lower]??1);
 }else if(isBed(id)){
  let pair=bedOther(x,y,z),axis=pair&&pair[0]!==x?1:0,head=world.bedHeads91?.[key(x,y,z)]??(pair?(axis?x>pair[0]:z>pair[2]):true),reverse=pair&&head!==(axis?x>pair[0]:z>pair[2]);
  const bedBox=(a,b,c,w,h,d,col)=>axis?add(reverse?1-c:c,b,a,d,h,w,col):add(a,b,reverse?1-c:c,w,h,d,col);
  bedBox(.5,.22,.5,.94,.18,1,0x79563b);bedBox(.5,.36,.5,.94,.19,1,0xe9e3cc);
  bedBox(.5,.47,head?.28:.50,.96,.105,head?.56:1,bedColors.get(id)||0xa43e4a);
  if(head)bedBox(.5,.51,.78,.73,.11,.34,0xf5ebd7);
  for(let a of [.13,.87])for(let b of pair?[head?.88:.12]:[.12,.88])bedBox(a,.085,b,.11,.17,.13,0x62452f);
  if(!pair){bedBox(.5,.28,.97,.94,.18,.08,0x78583a)}
 }else if(id===17||id===blueLantern){return lanternParts(id,x,y,z)}else if(carpetColors.has(id)){let c=carpetColors.get(id),trim=shadeRGB(c,34),edge=shadeRGB(c,-28);
  add(.5,.035,.5,1,.07,1,c);
  for(let n of [-1,1]){
   if(get(x+n,y,z)!==id){add(.5+n*.465,.072,.5,.07,.004,1,edge);add(.5+n*.399,.072,.5,.025,.004,1,trim)}
   if(get(x,y,z+n)!==id){add(.5,.072,.5+n*.465,1,.004,.07,edge);add(.5,.072,.5+n*.399,1,.004,.025,trim)}
  }
  for(let i of [-1,1])for(let j of [-1,1])add(.5+i*.085,.072,.5+j*.085,.105,.004,.105,shadeRGB(c,13));}else if(id===33){
  if(get(x,y,z)===33&&chestPair(key(x,y,z)).length===2)return chest92(x,y,z);
  add(.5,.33,.5,.86,.54,.82,0x996c40);add(.5,.655,.5,.89,.12,.85,0xb88a54);
  add(.5,.12,.50,.9,.09,.86,0x684a34);add(.5,.586,.5,.89,.038,.85,0x563e32);
  for(let a of [.11,.89])for(let b of [.12,.88])add(a,.36,b,.07,.53,.07,0x624730);
  for(let s of [-1,1]){add(.5,.35,.5+s*.414,.79,.095,.025,0x725030);add(.5,.55,.5+s*.427,.17,.18,.045,0xcdb06a);add(.5,.51,.5+s*.458,.065,.09,.029,0x75592d);}
  for(let k=1;k<5;k++)add(.5,.721,k*.16+.10,.83,.009,.012,0x8e673b);
 }else if(id===30){
  for(let j=0;j<3;j++)for(let k=0;k<3;k++)add(.18+j*.32,.989,.18+k*.32,.302,.018,.302,(j+k)%2?0x959eaa:0xaab0b6);add(.5,.48,.5,.96,.96,.94,0x777e84);add(.5,.92,.5,.98,.12,.97,0x9b9b91);
  for(let s of [1]){
   add(.5,.33,.5+s*.476,.74,.42,.032,0x3c3938);add(.5,.72,.5+s*.478,.60,.17,.033,0x383c3d);
   add(.5,.17,.5+s*.499,.67,.085,.025,0x202426);
   for(let j=0;j<4;j++)add(.23+j*.18,.32,.5+s*.50,.055,.20,.034,0x72736e);
   if(world.ovens?.[key(x,y,z)]||world.furnaces?.[key(x,y,z)]?.task){add(.5,.29,.5+s*.525,.50,.15,.016,0xe47a32);add(.5,.29,.5+s*.536,.25,.08,.009,0xffcf59)}
  }
  for(let a of [.14,.86])add(a,.50,.5,.06,.96,.98,0x5c6266);
 return rotate89(parts,world.props89?.[key(x,y,z)]?.dir)
 }else if(id===29){
  for(let j of [.06,.94]){add(.5,.96,j,.97,.022,.08,0x67371c);add(j,.96,.5,.08,.022,.97,0x67371c);for(let k of [.06,.94])add(j,.979,k,.06,.018,.06,0xffcb66)}add(.5,.83,.5,.98,.24,.98,0xb28651);add(.5,.66,.5,.90,.09,.90,0x715238);
  for(let a of [.13,.87])for(let b of [.13,.87])add(a,.29,b,.15,.6,.15,0x79563b);
  for(let a of [.33,.67]){add(a,.958,.5,.02,.018,.90,0x5e4930);add(.5,.958,a,.90,.018,.02,0x5e4930);}
  add(.5,.32,.5,.80,.08,.82,0x9c7040);for(let s of [-1,1]){add(.23,.72,.50+s*.46,.05,.19,.036,0xe2c68d);add(.75,.72,.50+s*.46,.16,.035,.036,0x6f7a7c)}
 return rotate89(parts,world.props89?.[key(x,y,z)]?.dir)
 }else if(id===37){add(.5,.5,.17,1,1,.34,0x432819);for(let i of [.05,.95])add(i,.5,.5,.1,1,1,0x754527);
 for(let j=0;j<3;j++){add(.5,.045+j*.31,.5,.88,.08,1,0xad763f);for(let i=0;i<9;i++){let h=.16+((j*7+i*3)%5)*.017;add(.15+i*.088,.085+j*.31+h/2,.64,.079,h,.56,[0x9e4042,0x2f7673,0xde923d,0x496082,0x75894b][(i+j*3)%5]);add(.15+i*.088,.13+j*.31,.925,.079,.017,.02,0xffdb87)}}
 add(.5,.966,.5,1,.068,1,0xad763f);return rotate89(parts,world.props89?.[key(x,y,z)]?.dir)}
 else {let m=mechanicById.get(id);if(m)return machineShape(m,x,y,z);}
 return parts;
}
let detailMaterial;
function detailMesh(parts){detailMaterial??=new T.MeshLambertMaterial({vertexColors:true});return new T.Mesh(farmGeometry(parts),detailMaterial)}
function attachMotionRig(o,type){
 if(o.userData.farm||o.userData.motionRig)return o;
 let human=['hero','pirate','walker','archer','burst','boss','shade'].includes(type)||monsterKinds[type]?.style==='golem',wing=monsterKinds[type]?.style==='wing',rig=[];
 // Move existing mesh parts into foot/arm groups, preserving the original model and its details.
 let groups=new Map();
 for(let m of [...o.children]){if(!m.isMesh)continue;let {x,y,z}=m.position,kind=null,pivot,phase;
  if(human&&Math.abs(x)>.08&&y<.56){kind='leg';pivot=[Math.sign(x)*.20,.53,0];phase=Math.sign(x)}
  else if(human&&Math.abs(x)>.34&&y<1.38&&y>.56){kind='arm';pivot=[Math.sign(x)*.43,1.21,0];phase=-Math.sign(x)}
  else if(wing&&Math.abs(x)>.31&&y>.64){kind='wing';pivot=[Math.sign(x)*.2,.95,-.1];phase=Math.sign(x)}
  else if(!human&&Math.abs(x)>.12&&y<.50){kind='leg';pivot=[Math.sign(x)*Math.max(.20,Math.abs(x)),.57,z];phase=Math.sign(x)*Math.sign(z||1)}
  if(!kind)continue;let k=kind+':'+Math.sign(x)+':'+(human||wing?'0':Math.round(z*4));
  let g=groups.get(k);if(!g){g=new T.Group();g.position.set(...pivot);o.add(g);groups.set(k,g);rig.push({joint:g,kind,phase})}
  o.remove(m);m.position.sub(g.position);g.add(m);
 }
 o.userData.motionRig=rig;o.userData.gait=0;o.userData.stride=0;return o;
}
function gaitMotion(o,dt,speed,attack=0){
 let ud=o.userData,rig=ud.farm?ud.rig:ud.motionRig;if(!rig?.length)return;
 let gait=clamp(speed/1.35,0,1.35);ud.gait=(ud.gait||0)+(gait-(ud.gait||0))*Math.min(1,dt*10);
 ud.stride=(ud.stride||0)+speed*dt*6.5;
 for(let {joint,kind,phase,knee} of rig){
  let a=Math.sin(ud.stride)*phase;
  if(kind==='leg'){joint.rotation.x=a*.49*ud.gait;if(knee)knee.rotation.x=Math.max(0,-a)*.47*ud.gait;}
  if(kind==='arm')joint.rotation.x=a*.34*ud.gait-Math.sin(attack*Math.PI)*.82;
  if(kind==='wing')joint.rotation.z=phase*(.08+Math.sin(ud.stride*1.8)*.21*ud.gait);
  if(kind==='head'){joint.rotation.x=.05*Math.sin(ud.stride)*ud.gait+.11*Math.sin(attack*Math.PI);joint.rotation.y=.035*Math.sin((ud.stride||0)*.35);}
  if(kind==='tail')joint.rotation.x=.11*Math.sin(ud.stride*.8)*ud.gait;
 }
}
function actorStand(v,x,z,height,radius){
 let y=Math.round(v.y),opts=[y,y+1,y-1];
 for(let h of opts){if(!inside(Math.floor(x),h,Math.floor(z))||h<=worldBottom())continue;
  if(habitat074({kind:'generic',evil:true},x,z,h,height,radius))return h
 }return null
}
function actorDimensions076(a){
 let k=a.kind,o=a.obj;return [k==='hen'?.72:k==='parrot'?.75:k==='cat'||k==='dog'?.83:k==='camel'?1.9:k==='horse'?1.84:k==='cow'?1.4:k==='sheep'?1.25:k==='merchant'?1.72:monsterKinds[k]?.style==='crawler'?1.0:Math.max(.7,1.7*o.scale.y), k==='hen'||k==='parrot'?.13:k==='cat'||k==='dog'?.20:k==='horse'||k==='camel'?.34:.27]
}
function angleDelta076(a,b){return Math.atan2(Math.sin(a-b),Math.cos(a-b))}
function smoothActorMove(a,dt,p){
 let o=a.obj,v=o.position,d=Math.hypot(p.x-v.x,p.z-v.z),k=a.kind;if(world.mount073===a.i||world.shoulders073?.includes(a.i)){o.visible=false;return;}
 if(k==='horizonDragon'&&world.realm==='horizon'){dragonTick075(a,dt,p);return;}if(k==='ironGuardian'){guardianTick075(a,dt,p);return;}if(a.noct&&!night()){o.visible=false;a.nightSpawn=false;return}
 if(a.noct&&!a.nightSpawn){let x=clamp(Math.floor(p.x)+Math.round(Math.cos(a.i)*13),worldMin('x')+2,worldMax('x')-3),z=clamp(Math.floor(p.z)+Math.round(Math.sin(a.i)*13),worldMin('z')+2,worldMax('z')-3);v.set(x+.5,findAnimalGround(x,z,biomeTerrain(x,z)[0]+1)??surfaceY(x,z)+1,z+.5);a.nightSpawn=true;a.standY=v.y}
 o.visible=Math.hypot(v.x-p.x,v.y-p.y,v.z-p.z)<36;if(!o.visible)return;
 if(followAnimal076(a,dt))return;
 if(!repairActor074(a,dt))return;
 if(k==='sheep'&&world.sheepState?.[a.i]?.shorn&&world.clock>=world.sheepState[a.i].regrow){world.sheepState[a.i].shorn=false;applySheepFleece(a)} assignProfession(a);a.cool=(a.cool||0)-dt;a.swing=Math.max(0,(a.swing||0)-dt);
 let hostile=a.evil&&!creative()&&world.mode!==3,pet=world.pets[a.i],range=monsterKinds[k]?.range||(k==='archer'?8:2.1),distance=Math.hypot(d,p.y-1.6-v.y),goal=null,speed=0;
 if(hostile&&distance<=range&&distance>0&&Math.abs(p.y-1.6-v.y)<2&&a.cool<=0){
  // Line of sight prevents attacks through walls.
  let clear=true;for(let s=.35;s<distance-.3;s+=.35){let t=s/distance;if(!pass(get(Math.floor(v.x+(p.x-v.x)*t),Math.floor(v.y+1+(p.y-v.y-1)*t),Math.floor(v.z+(p.z-v.z)*t)))){clear=false;break}}
  if(clear){a.cool=1.5;a.swing=.38;defend075(v,monsterKinds[k]?.damage||(['boss','horizonDragon','burst'].includes(k)?4:1));if(k==='burst'){a.gone=true;o.visible=false;world.dead[a.i]=true;return}}
 }
 if(hostile&&distance<17&&distance>Math.min(range-.25,1.65)){goal=p;speed=monsterKinds[k]?.speed||(k==='shade'?2.9:1.75)}
 else if(!a.evil&&pet&&d>3&&d<18){goal=p;speed=1.7}
 else if(!a.evil&&!pet&&a.fleeUntil>world.clock){goal={x:v.x+(v.x-p.x),z:v.z+(v.z-p.z)};speed=2.3}
 else if(!a.evil&&!pet){
  a.wanderTimer=(a.wanderTimer||0)-dt;
  if(a.wanderTimer<=0){a.wanderTimer=2+Math.random()*4;let root=a.start||v;let angle=Math.random()*Math.PI*2;a.wanderGoal=Math.random()<.30?null:{x:root.x+Math.cos(angle)*(2+Math.random()*5),z:root.z+Math.sin(angle)*(2+Math.random()*5)}}
  goal=a.wanderGoal;speed=k==='hen'?1.0:k==='merchant'?.72:.90;
 }
 let actual=0,distGoal=goal?Math.hypot(goal.x-v.x,goal.z-v.z):0;
 let [height,radius]=actorDimensions076(a);const aquatic=k==='fish'||monsterKinds[k]?.water;
 const intended=goal&&distGoal>.20?Math.min(speed,distGoal/Math.max(dt,.001)):0;
 a.moveSpeed076=(a.moveSpeed076||0)+(intended-(a.moveSpeed076||0))*(1-Math.exp(-dt*7));
 if(intended>0&&a.moveSpeed076>.015){
  const desired=Math.atan2(goal.x-v.x,goal.z-v.z),prevX=v.x,prevZ=v.z;
  let offsets=[0,.55,-.55,1.1,-1.1,1.7,-1.7,2.4,-2.4,Math.PI];
  // Retain a chosen route briefly instead of changing direction every frame at a corner.
  a.steerTime076=Math.max(0,(a.steerTime076||0)-dt);
  let choices=offsets.map(d=>desired+d);if(a.steerTime076>0&&Number.isFinite(a.steer076)&&Math.abs(angleDelta076(a.steer076,desired))<2.6)choices.unshift(a.steer076);
  for(let angle of choices){
   let step=Math.min(distGoal,a.moveSpeed076*dt),x=v.x+Math.sin(angle)*step,z=v.z+Math.cos(angle)*step;
   if(aquatic){if(get(Math.floor(x),Math.floor(v.y),Math.floor(z))!==27)continue}
   else{
    let base=a.standY??Math.round(v.y),next=actorStand({x:v.x,y:base,z:v.z},x,z,height,radius);
    if(next==null||!habitat074(a,x,z,next,height,radius))continue;
    a.standY=next
   }
   v.x=x;v.z=z;a.steer076=angle;
   if(Math.abs(angleDelta076(angle,desired))>.1&&a.steerTime076<=0)a.steerTime076=.55;
   break
  }
  actual=Math.hypot(v.x-prevX,v.z-prevZ)/Math.max(dt,.001);
  if(actual>.015){let yaw=Math.atan2(v.x-prevX,v.z-prevZ);o.rotation.y+=angleDelta076(yaw,o.rotation.y)*(1-Math.exp(-dt*9))}
 }
 // Complete vertical settling even if the actor stops midway through a step.
 if(!aquatic&&Number.isFinite(a.standY)){let delta=a.standY-v.y;v.y+=delta*(1-Math.exp(-dt*16));if(Math.abs(delta)<.012)v.y=a.standY}
 if(goal&&intended>0&&actual<.04){a.stuck074=(a.stuck074||0)+dt;if(a.stuck074>.75){a.wanderTimer=0;a.wanderGoal=null;a.steerTime076=0;a.stuck074=0}}else a.stuck074=0;
 if(k==="fish"&&o.userData.swimTail)o.userData.swimTail.rotation.y=Math.sin(world.clock*8+a.obj.position.x)*.42;
 a.actualSpeed076=actual;gaitMotion(o,dt,actual,(a.swing||0)/.38);
}
const sharedAnimalKinds076=new Set(['cow','sheep','hen','horse','camel','cat','dog','fish','parrot','goat','alpaca']);
function sharedAnimal076(a){return !a.evil&&!a.gone&&sharedAnimalKinds076.has(a.kind)&&!world.pets?.[a.i]&&world.mount073!==a.i&&!world.shoulders073?.includes(a.i)&&/^(?:[0-9]{1,4}|animal:-?[0-9]{1,9}:-?[0-9]{1,9}:[0-3])$/.test(String(a.i))}
function animalPacket076(p){
 return actors.filter(a=>sharedAnimal076(a)&&a.obj.visible&&a.obj.position.distanceTo(p)<40).sort((a,b)=>a.obj.position.distanceToSquared(p)-b.obj.position.distanceToSquared(p)).slice(0,24).map(a=>[String(a.i),a.kind,...a.obj.position.toArray(),Math.atan2(Math.sin(a.obj.rotation.y),Math.cos(a.obj.rotation.y)),Math.min(8,a.actualSpeed076||0)])
}
function acceptAnimalFrames076(rows){
 if(!Array.isArray(rows))return;let now=performance.now(),next=new Map();
 for(let q of rows){if(!Array.isArray(q)||q.length!==8||q[2]===null||!q.slice(2,7).every(Number.isFinite))continue;let [id,kind,x,y,z,yaw,speed,driver]=q;next.set(kind+':'+id,{x,y,z,yaw,speed,driver,time:now})}
 animalFrames076=next
}
function followAnimal076(a,dt){
 if(!world.onlineId||!sharedAnimal076(a))return false;
 let f=animalFrames076.get(a.kind+':'+a.i);if(!f||f.driver===onlineRoom?.self||performance.now()-f.time>1600)return false;
 let v=a.obj.position,dist=Math.hypot(v.x-f.x,v.y-f.y,v.z-f.z),n=dist>6?1:1-Math.exp(-dt*10);
 v.x+=(f.x-v.x)*n;v.y+=(f.y-v.y)*n;v.z+=(f.z-v.z)*n;a.standY=Math.round(f.y);a.obj.rotation.y+=angleDelta076(f.yaw,a.obj.rotation.y)*(1-Math.exp(-dt*10));a.actualSpeed076=f.speed;
 gaitMotion(a.obj,dt,f.speed);if(a.kind==='fish'&&a.obj.userData.swimTail)a.obj.userData.swimTail.rotation.y=Math.sin(world.clock*8)*.42;return true
}
// Furnace with actual stored input, fuel, and result, plus the 36 inventory slots.
let furnacePicked=null,furnaceBook=false;
const validFuel=id=>[18,12,13,...Array.from({length:treeWood.length*2},(_,i)=>WOOD+i)].includes(id);
function furnaceState(k){world.furnaces??={};let f=world.furnaces[k]??={input:null,fuel:null,output:null,task:null};
 let old=world.ovens?.[k];if(old&&!f.task){f.task={id:old.id,start:world.clock-1,end:old.end};delete world.ovens[k]}return f;
}
function furnaceUpdate(k){
 let f=furnaceState(k),wasBurning=!!f.task;
 if(f.task&&world.clock>=f.task.end){let id=f.task.id;if(!f.output||f.output[0]===id&&f.output[1]<64){if(f.output)f.output[1]++;else f.output=[id,1,0];f.task=null;}}
 if(!f.task&&f.input&&f.fuel&&smelts[f.input[0]]!=null&&validFuel(f.fuel[0])&&(!f.output||f.output[0]===smelts[f.input[0]]&&f.output[1]<64)){
  let duration=Math.max(.6,modValue('chef',5)*(1-statBoost('cook'))),id=smelts[f.input[0]];
  if(fast89(readKey(k),f.input[0]))duration/=2;if(--f.input[1]===0)f.input=null;if(--f.fuel[1]===0)f.fuel=null;f.task={id,start:world.clock,end:world.clock+duration};
 }
 if(wasBurning!==!!f.task){let [x,y,z]=unpack(k);dirty.add(region(x,z));}
 return f;
}
function furnaceTick(dt){if(!world?.furnaces)return;for(let k of Object.keys(world.furnaces)){let f=world.furnaces[k];if(f.task||f.input&&f.fuel)furnaceUpdate(k)}}
function furnaceCanMove(f,slot,s){return !s||slot==='input'&&smelts[s[0]]!=null||slot==='fuel'&&validFuel(s[0]);}
function furnaceCell(s,where,label=''){let command=where==='output'?'furnaceCollect()':/^[0-9]+$/.test(where)?'furnaceSelect('+where+')':"furnaceMove('"+where+"')";return '<button class="oven-cell '+(furnacePicked===Number(where)&&where!==''?'selected':'')+'" onclick="'+command+'" title="'+esc(label)+'">'+(s?icon(s[0])+'<em>'+s[1]+'</em>':'')+'</button>'}
function furnacePanel(k){
 work='oven';boxKey=k;let f=furnaceUpdate(k),body='<div class="smelt-top"><div class="oven-ingredients"><label>المادة</label>'+furnaceCell(f.input,'input','المادة')+'<span id="ovenFire" class="oven-fire '+(f.task?'lit':'')+'">♨</span>'+furnaceCell(f.fuel,'fuel','الوقود')+'<label>الوقود</label></div><div class="smelt-progress"><span>⟶</span><div><i id="ovenProgress"></i></div></div><div class="oven-output"><label>الناتج</label>'+furnaceCell(f.output,'output','الناتج')+'<small>+4 XP لكل قطعة</small></div><button class="oven-book" onclick="furnaceBook=!furnaceBook;furnacePanel(boxKey)">📖<small>الوصفات</small></button></div>';
 if(furnaceBook)body+='<div class="oven-recipes">'+Object.entries(smelts).map(([a,b])=>'<span>'+icon(+a)+' → '+icon(b)+'<small>'+blockName(+a)+' ← '+blockName(b)+'</small></span>').join('')+'</div>';
 body+='<div class="oven-label">الجرد <small>اختر موردًا ثم خانة الفرن، واضغط الناتج لتحصيله.</small></div><div class="oven-grid">'+world.slots.slice(9,36).map((s,i)=>furnaceCell(s,String(i+9))).join('')+'</div><div class="oven-grid oven-hot">'+world.slots.slice(0,9).map((s,i)=>furnaceCell(s,String(i))).join('')+'</div>';
 panel('furnace','الفرن',body);ui.classList.add('furnace-screen');if(ui.firstElementChild?.classList)ui.firstElementChild.classList.add('furnace-panel');furnaceProgress();
}
function furnaceSelect(i){furnacePicked=world.slots[i]?i:null;furnacePanel(boxKey)}
function furnaceMove(slot){let f=furnaceState(boxKey),i=furnacePicked,s=i==null?null:world.slots[i];
 if(!s){if(f[slot]&&add(...f[slot]))f[slot]=null;}
 else if(furnaceCanMove(f,slot,s)){let dest=f[slot];if(!dest){f[slot]=creative()?[s[0],Math.min(64,s[1]),s[2]||0]:s;if(!creative())world.slots[i]=null}
 else if(dest[0]===s[0]){let n=Math.min(64-dest[1],s[1]);dest[1]+=n;if(!creative()){s[1]-=n;if(!s[1])world.slots[i]=null}}
 else if(!creative()){f[slot]=s;world.slots[i]=dest}}
 furnacePicked=null;furnaceUpdate(boxKey);save();furnacePanel(boxKey)
}
function furnaceCollect(){let f=furnaceState(boxKey);if(f.output&&add(...f.output)){let n=f.output[1];f.output=null;world.xp+=4*n;recordQuest('cook',n);save()}furnacePanel(boxKey)}
function furnaceProgress(){let f=world?.furnaces?.[boxKey],e=$('ovenProgress');if(!f||!e)return;let q=f.task?clamp((world.clock-f.task.start)/(f.task.end-f.task.start),0,1):f.output?1:0;e.style.width=(q*100)+'%';}
let lastFurnaceCount='';
function furnaceWhileOpen(dt){if(screenName!=='furnace'||!world)return;world.clock+=dt;let f=furnaceUpdate(boxKey),sig=[f.output?.[1],f.task?.end,f.input?.[1],f.fuel?.[1]].join(':');if(sig!==lastFurnaceCount){lastFurnaceCount=sig;furnacePanel(boxKey);save()}else furnaceProgress()}

function furniturePoint(id,x,y,z,p){return furnitureParts(id,x,y,z).some(([a,b,c,w,h,d])=>Math.abs(p.x-x-a)<w/2+.0001&&Math.abs(p.y-y-b)<h/2+.0001&&Math.abs(p.z-z-c)<d/2+.0001)}
function cycleJumpSide(){data.jumpSide=({auto:'left',left:'right',right:'auto'})[data.jumpSide||'auto'];save();controls()}
function resetControlOptions(){Object.assign(data,{dpad:false,crosshair:false,jumpSide:'auto',jumpScale:100,jumpHeight:6,moveScale:100,scale:100,opacity:90,sense:3,left:false});save();controls()}
function applyControlLayout(){const up=$('up'),stick=$('stick');if(!up||!stick)return;hud.style.setProperty('--jump-size',(data.jumpScale||100)/100);hud.style.setProperty('--move-size',(data.moveScale||100)/100);up.style.setProperty('bottom',(data.jumpHeight||6)+'%','important');up.classList.toggle('jump-left',data.jumpSide==='left');up.classList.toggle('jump-right',data.jumpSide==='right');stick.classList.toggle('dpad',!!data.dpad);}
function bindDpad(stick){stick.innerHTML='<button data-axis="0,-1">↑</button><button data-axis="-1,0">←</button><button data-axis="1,0">→</button><button data-axis="0,1">↓</button>';for(let b of stick.querySelectorAll('button')){b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();b.setPointerCapture(e.pointerId);joy=b.dataset.axis.split(',').map(Number);b.classList.add('on')};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{joy=[0,0];b.classList.remove('on')}}}
function syncSky(m){if(Number.isFinite(m.clock)&&m.clock>=0)onlineSky={clock:m.clock,at:performance.now(),weather:m.weather||null}}
function skyClock(){return world?.onlineId&&onlineSky?onlineSky.clock+(performance.now()-onlineSky.at)/1000:world?.clock||0}
// One million catalog entries: 1000 base extensions plus ordered pairs generated lazily.
const TOTAL_MODS=1000000,BASE_MOD_COUNT=1000;
const GEM_PACKS=[[50,.49],[100,.99],[200,1.49],[500,2.99],[1000,4.99],[5000,9.99],[10000,14.99],[50000,29.99],[100000,49.99],[500000,99.99],[1000000,149.99]];
function modEntry(i){
 if(!Number.isInteger(i)||i<0||i>=TOTAL_MODS)return null;if(i<BASE_MOD_COUNT)return baseMods[i];
 let k=i-BASE_MOD_COUNT,a=Math.floor(k/999),b=k%999;if(b>=a)b++;
 let p=baseMods[a],q=baseMods[b];return ['bundle'+i,p[1]+' + '+q[1],p[2]*2+q[2],p[3]+' · '+q[3],p[4],a,b];
}
function ownedMod(i){let m=modEntry(i);return !!m&&(data.allModsOwned===true||!!data.trialOwned?.[m[0]])}
function modsTarget(){return world||data}
function modsMap(t=modsTarget()){return typeof data!=='undefined'&&t===data?(data.activeMods??={}):(t.mods??={})}
const conflictingMods=[['endlessday','endlessnight'],['rainyweather','clearweather'],['warmlight','coollight']];
function modOn(id,t=modsTarget()){let a=modsMap(t);return a[id]!==undefined?!!a[id]:!!(t.allModsActive&&!conflictingMods.some(pair=>pair[1]===id)||t.bundleRefs?.[id]>0)}
function modEnabled(id){return !!(world&&!world.onlineId&&id&&modOn(id,world))}
function recalcBundles(t){let refs={};for(let id of Object.keys(t.activeBundles||{})){if(!t.activeBundles[id])continue;let m=modEntry(+id);if(!m||m.length<7)continue;for(let i of [m[5],m[6]]){let b=baseMods[i][0];refs[b]=(refs[b]||0)+1;}}t.bundleRefs=refs;}
function isModActive(i){let m=modEntry(i),t=modsTarget();return i<BASE_MOD_COUNT?modOn(m[0],t):t.activeBundles?.[i]!==undefined?!!t.activeBundles[i]:!!t.allModsActive}
function refreshModEffects(){activeVariantEpoch++;if(world&&!world.onlineId&&scene){syncModCreatures();syncVariantCreatures();}}
function setMod(i,on){let m=modEntry(i),t=modsTarget();if(!m)return;if(i<BASE_MOD_COUNT){modsMap(t)[m[0]]=on;if(on)for(let [x,y] of conflictingMods){if(m[0]===x)modsMap(t)[y]=false;if(m[0]===y)modsMap(t)[x]=false;}}
 else{(t.activeBundles??={})[i]=on;recalcBundles(t);if(on)for(let index of [m[5],m[6]]){let id=baseMods[index][0];delete modsMap(t)[id];for(let [x,y] of conflictingMods){if(id===x)modsMap(t)[y]=false;if(id===y)modsMap(t)[x]=false;}}}
}
function setAllMods(on){trialWallet();if(world?.onlineId)return alert('المودات الفردية لا تعمل في السيرفر المشترك');let t=modsTarget(),a=modsMap(t);for(let k of Object.keys(a))delete a[k];t.activeBundles={};t.bundleRefs={};t.allModsActive=on&&!!data.allModsOwned;
 if(on&&!data.allModsOwned){for(let i=0;i<1000;i++)if(ownedMod(i))setMod(i,true);for(let k in data.trialOwned)if(k.startsWith('bundle')&&data.trialOwned[k])setMod(+k.slice(6),true)}
 refreshModEffects();save();modStore()
}
function buyAllPrice(){if(data.allModsOwned)return 0;let total=baseMods.reduce((n,m)=>n+m[2],0)*2998;for(let [key,on] of Object.entries(data.trialOwned||{})){if(!on)continue;let i=key.startsWith('bundle')?+key.slice(6):baseMods.findIndex(m=>m[0]===key),m=modEntry(i);if(m)total-=m[2]}return Math.max(0,total)}
function buyAllMods(){trialWallet();let price=buyAllPrice();if(data.allModsOwned)return alert('جميع المودات مملوكة');if(trialWallet()<price)return alert('إجمالي الشراء '+price.toLocaleString('en-US')+' جوهرة. رصيدك غير كافٍ.');
 if(!confirm('شراء مليون مود مقابل '+price.toLocaleString('en-US')+' جوهرة؟'))return;data.trialGems-=price;data.allModsOwned=true;save();modStore();}
function modListing(){let q=modQuery.trim().toLowerCase(),ownedOnly=modGroup==='المملوكة';let matches=i=>{let m=baseMods[i];return (modGroup==='الكل'||ownedOnly||modMeta[m[0]]?.group===modGroup)&&(!q||(m[1]+' '+m[3]).toLowerCase().includes(q))};
 if(ownedOnly&&!data.allModsOwned){let list=[];for(let i=0;i<1000;i++)if(ownedMod(i)&&matches(i))list.push(i);for(let k in data.trialOwned)if(k.startsWith('bundle')&&data.trialOwned[k]){let i=+k.slice(6),m=modEntry(i);if(m&&(!q||m[1].toLowerCase().includes(q)))list.push(i)}return {length:list.length,at:i=>list[i]};}
 if(/^\d+$/.test(q)){let i=Number(q)-1;return {length:i>=0&&i<TOTAL_MODS?1:0,at:()=>i}}
 let primary=[];for(let i=0;i<1000;i++)if(matches(i))primary.push(i);let n=primary.length;
 return {length:n*1000,at:index=>index<n?primary[index]:1000+primary[Math.floor((index-n)/999)]*999+(index-n)%999};
}
function modCards(){let r=modListing(),pages=Math.max(1,Math.ceil(r.length/12));modPage=clamp(modPage,0,pages-1);let rows=[];for(let j=modPage*12;j<Math.min(r.length,modPage*12+12);j++){let i=r.at(j),m=modEntry(i),own=ownedMod(i);rows.push('<article class="mod-card"><div class="mod-icon">'+m[4]+'</div><strong>'+esc(m[1])+'</strong><small>№ '+(i+1).toLocaleString('en-US')+' · '+esc(m[3])+'</small>'+btn(own?(isModActive(i)?'إيقاف':'تفعيل'):'💎 '+m[2],'modAction('+i+')',own?'':'gold')+'</article>')}return '<div class="mod-grid">'+rows.join('')+'</div><div class="mod-nav">'+btn('السابق','modPageBy(-1)')+'<span>'+(modPage+1)+' / '+pages+' · '+r.length.toLocaleString('en-US')+'</span>'+btn('التالي','modPageBy(1)')+'</div>'}
function modStore(){let gems=trialWallet();panel('mods','متجر المودات · 1,000,000','<div class="wallet"><strong>💎 '+gems.toLocaleString('en-US')+'</strong>'+btn('شحن الجواهر','shopScreen()','gold')+btn('أكواد الهدايا','giftScreen()')+btn('السكنات','skinMarket()')+'</div><div class="mod-bulk">'+btn('تشغيل الجميع','setAllMods(true)')+btn('إيقاف الجميع','setAllMods(false)')+btn('شراء الجميع','buyAllMods()','gold')+'</div><small>1,000 مود أساسي + 999,000 حزمة مركبة تولّد عند الطلب · قد تتعارض بعض الإعدادات. البحث باسم المود الأساسي أو رقمه.</small><div class="mod-filter">'+modGroups.map((g,i)=>btn(g,'changeModGroup('+i+')',modGroup===g?'on':'')).join('')+'</div><input id="modQuery" class="mod-search" placeholder="اسم أو رقم المود" value="'+esc(modQuery).replaceAll('"','&quot;')+'" oninput="modSearch(this.value)"><div id="modResults">'+modCards()+'</div>')}
function modAction(i){trialWallet();let m=modEntry(i);if(!m)return;if(!ownedMod(i)){if(trialWallet()<m[2])return shopScreen();if(!confirm('شراء '+m[1]+' مقابل '+m[2]+' جوهرة؟'))return;data.trialGems-=m[2];data.trialOwned[m[0]]=true}if(!world?.onlineId)setMod(i,!isModActive(i));else alert('المودات الفردية لا تعمل في السيرفر المشترك');refreshModEffects();save();modStore()}
function shopScreen(){panel('shop','شحن الجواهر · USD',btn('استرداد كود هدية','giftScreen()','gold')+'<p>الأسعار المعتمدة بالدولار. الدفع غير متاح حتى ربط حساب المطور والتحقق من الدفع.</p><div class="mod-grid">'+GEM_PACKS.map(([n,p])=>'<article class="mod-card">💎 '+n.toLocaleString('en-US')+'<small>$'+p.toFixed(2)+'</small><button disabled>الدفع غير متاح</button></article>').join('')+'</div>'+btn('العودة','modStore()'))}
async function redeemGift(code){
 trialWallet();const c=String(code||'').trim().toUpperCase();
 if(c==='SIRAJ12'){
 if(data.gift92)return {ok:false,text:'استلمت هذه الهدية على هذا الجهاز'};
 data.gift92=true;try{localStorage.setItem('siraj1-login-test86',serializeGame86())}catch{delete data.gift92;return {ok:false,text:'تعذر حفظ الرصيد'}}
 return {ok:true,text:'تمت إضافة 100000000000000000000 جوهرة إلى رصيد الجهاز'}}
 if(!rewardCodes076.has(c))return {ok:false,text:'الكود غير صحيح أو تم إلغاؤه.'};
 try{
  await ensureServerProfile072();if(!socialFeatures076.rewards)return {ok:false,text:'يلزم نشر تحديث السيرفر الجديد لتفعيل هذه الأكواد.'};
  let r=await rpc('reward_claim',{code:c}),keys=r.claims?.filter(k=>rewardCodes076.has(k))||[];
  data.rewardClaims076??={};let ledger=data.rewardClaims076;const before=data.trialGems,prior={...ledger};let count=0;
  for(let key of keys){let mark=data.publicPlayerId+':'+key;if(!ledger[mark]){ledger[mark]=true;count++}}
  data.trialGems+=1000*count;
  try{localStorage.setItem('siraj1-login-test86',serializeGame86())}catch(e){data.trialGems=before;data.rewardClaims076=prior;return {ok:false,text:'تعذر حفظ الرصيد. أعد المحاولة بعد تحرير مساحة.'}}
  return count?{ok:true,text:'تم استلام '+(1000*count)+' جوهرة 💎'}:{ok:false,text:'تم استخدام هذا الكود من قبل.'};
 }catch(e){return {ok:false,text:e.message||'تعذر الاتصال بالسيرفر.'}}
}
// Original copper-crystal circuitry, teleport beacons, and a bounded simulation.
const machineSpecs=[
 ['waystone','واي ستون · حجر انتقال','Waystone · Travel beacon','#586c87',[[6,5],[22,1],[23,1]]],
 ['wire','ريد ستون · سلك طاقة','Redstone · Copper thread','#a84e39',[[54,1],[18,1]]],
 ['lever','رافعة طاقة','Lever','#b39264',[[52,1],[6,1]]],
 ['button','زر نبضي','Pulse button','#b9ac92',[[6,1]]],
 ['plate','لوح ضغط','Pressure plate','#bfa37b',[[13,2]]],
 ['torch','مشعل إشارة','Signal torch','#c26c45',[[52,1],[54,1]]],
 ['repeater','مكرر الإشارة','Repeater','#9c9b8a',[[6,3],[54,1],[18,1]]],
 ['comparator','مقارن الإشارة','Comparator','#9e9b91',[[6,3],[54,2],[22,1]]],
 ['observer','مراقب التغير','Observer','#8c8d95',[[6,3],[53,1],[54,1]]],
 ['daylight','حساس ضوء الشمس','Sun sensor','#aa9f71',[[11,2],[13,3],[54,1]]],
 ['lamp','مصباح طاقة','Power lamp','#bb8b40',[[17,1],[54,2]]],
 ['piston','مكبس','Piston','#a18a62',[[13,3],[6,3],[53,1]]],
 ['sticky','مكبس لاصق','Sticky piston','#849a63',[[13,3],[6,3],[53,1],[40,1]]],
 ['hopper','قادوس','Hopper','#68747b',[[53,5],[33,1]]],
 ['dispenser','موزع','Dispenser','#79848b',[[6,6],[54,1],[52,1]]],
 ['dropper','قاذف الموارد','Dropper','#847c79',[[6,6],[54,1]]],
 ['crafter','صانع آلي','Auto crafter','#aa8761',[[29,1],[53,3],[54,1]]],
 ['rail','سكة كهربائية','Powered track','#bc9751',[[55,2],[52,1],[54,1]]],
 ['note','كتلة موسيقية','Note block','#966946',[[13,4],[54,1]]]];
const mechanicsIds={},mechanicById=new Map(),mechanicsDirs=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0]],sixDirs=[...mechanicsDirs,[0,1,0],[0,-1,0]];
for(let [kind,ar,en,col,cost] of machineSpecs){let id=materialAdd(ar,en,col,true,{kind:'metal'});mechanicsIds[kind]=id;mechanicById.set(id,{kind,id,ar});recipes.push([id,kind==='wire'||kind==='rail'?6:1,...cost.flat()]);}
const mechanicPass=new Set(['wire','lever','button','plate','torch','repeater','comparator','daylight','rail'].map(k=>mechanicsIds[k]));
const circuitMax=256;let circuitAge=0;
function machineState(x,y,z,id,create=false){let k=String(key(x,y,z)),all=world.mechanics??={};let s=all[k];if(s&&s.id!==id){delete all[k];s=null}if(!s&&create&&Object.keys(all).length<circuitMax){s=all[k]={id,dir:0,power:0,on:false}}return s;}
function machineFace(){let d=cam?.rotation?.y||0;return ((Math.round((d+Math.PI)/(Math.PI/2))%4)+4)%4;}
function placeMachine(x,y,z,id){if(!mechanicById.has(id))return;let s=machineState(x,y,z,id,true);if(s)s.dir=machineFace();}
function removeMechanicAt(k,id){if(mechanicById.has(id)&&world.mechanics)delete world.mechanics[String(k)];if(id===mechanicsIds.waystone&&world.waypoints)delete world.waypoints[String(k)]}
function machineShape(m,x,y,z){let fine=machine92(m,x,y,z);if(fine)return fine;let s=world.mechanics?.[String(key(x,y,z))]||{},p=!!s.power,a=[],R=(x,y,z,w,h,d,c)=>a.push([x,y,z,w,h,d,c]),base=0x5e676e,copper=p?0xff473c:0x9d101c,kind=m.kind;
 if(kind==='waystone')return jewel91(mechanicsIds.waystone);
 else if(kind==='wire'){R(.5,.02,.5,.17,.035,.94,copper);R(.5,.021,.5,.94,.037,.17,copper);R(.5,.05,.5,.22,.055,.22,p?0xffdc77:0x7d4638)}
 else if(kind==='plate'||kind==='rail'||kind==='daylight'||kind==='repeater'||kind==='comparator'){R(.5,.065,.5,.94,.12,.94,base);if(kind==='rail'){for(let i of [.23,.77])R(i,.16,.5,.07,.07,1,copper);for(let i of [.2,.5,.8])R(.5,.12,i,.83,.08,.08,0x8c704d)}else if(kind==='daylight'){for(let i of [.18,.5,.82])for(let j of [.18,.5,.82])R(i,.14,j,.29,.035,.29,p?0xd7bd6e:0x4b707d)}
 else{R(.5,.15,.5,.07,.05,.75,copper);for(let i of (kind==='comparator'?[.18,.5,.82]:[.22,.75])){R(.5,.24,i,.11,.24,.11,0x9b6843);R(.5,.39,i,.11,.075,.11,copper)}}}
 else if(['lever','button','torch'].includes(kind)){R(.5,.055,.5,.40,.10,.38,base);if(kind==='lever'){R(.5,.23,.5,.09,.38,.09,0xb09265);R(.5+(s.on?.09:-.07),.45,.5,.15,.12,.12,copper)}else if(kind==='button'){R(.5,.16,.5,.30,.13,.27,copper)}else{R(.5,.27,.5,.1,.45,.10,0x97633f);R(.5,.54,.5,.15,.14,.15,copper)}}
 else if(kind==='lamp'){R(.5,.5,.5,.92,.92,.92,p?0xe7bd62:0x695a40);for(let i of [.09,.91]){R(i,.5,.5,.05,.94,.95,0x775d39);R(.5,i,.5,.95,.05,.95,0x775d39)}R(.5,.94,.5,.65,.02,.65,p?0xffe6a1:0x927c4f)}
 else{R(.5,.45,.5,.93,.9,.93,kind==='crafter'?0x926f48:base);R(.5,.94,.5,.94,.10,.94,kind==='hopper'?0x2d3e48:0x9a8d70);let front=.95;
  if(kind==='piston'||kind==='sticky'){R(.5,.52,front,.79,.78,.10,kind==='sticky'?0x82a363:0xb89c6d);R(.5,.52,front+.05,.28,.28,.08,0x666d76);if(s.extended){R(.5,.52,1.35,.20,.20,.77,0x8e9697);R(.5,.52,1.91,.80,.78,.12,kind==='sticky'?0x82a363:0xb89c6d)}}
  else{R(.5,.50,front,.54,.38,.025,0x26373e);R(.5,.72,front,.12,.07,.03,copper)}}
 if(['rail','repeater','comparator','observer','piston','sticky','dispenser','dropper','crafter'].includes(kind))for(let b of a)for(let q=0;q<(s.dir||0);q++){[b[0],b[2]]=[b[2],1-b[0]];[b[3],b[5]]=[b[5],b[3]];}
 return a;
}
function waystonePanel(x,y,z){let k=String(key(x,y,z));world.waypoints??={};let item=world.waypoints[k]??={name:'حجر '+(Object.keys(world.waypoints).length+1),pos:[x,y,z]};boxKey=k;save();
 let nodes=Object.entries(world.waypoints).filter(([id,v])=>id!==k&&get(...v.pos)===mechanicsIds.waystone).slice(0,128);
 panel('waystone','أحجار الانتقال','<p>نقطة الانتقال الحالية: '+esc(item.name)+'</p><input id="wayName" maxlength="24" value="'+esc(item.name).replaceAll('"','&quot;')+'">'+btn('تسمية','nameWaystone()','gold')+'<div class="server-actions">'+nodes.map(([id,n],i)=>btn('↗ '+esc(n.name),'travelWaystone('+i+')')).join('')+'</div><small>اكتشف أو اصنع حجرًا آخر لتنتقل إليه.</small>');wayTargets=nodes.map(a=>a[0]);
}
let wayTargets=[];
function nameWaystone(){let n=$('wayName')?.value.trim().slice(0,24),s=world.waypoints?.[boxKey];if(s&&n){s.name=n;save();waystonePanel(...s.pos)}}
function activateWaystone(x,y,z){world.waypoints??={};let k=String(key(x,y,z));if(!world.waypoints[k]&&Object.keys(world.waypoints).length>=128){hint('بلغت الحد 128 نقطة انتقال');return}waystonePanel(x,y,z)}
function travelWaystone(i){let s=world.waypoints?.[wayTargets[i]];if(!s||get(...s.pos)!==mechanicsIds.waystone)return alert('الحجر غير متاح');let [x,y,z]=s.pos;let opts=[[1,0],[-1,0],[0,1],[0,-1],[0,0]];for(let [a,b] of opts){let p=new V(x+a+.5,y+1.62,z+b+.5);if(inside(x+a,y,z+b)&&!collides(p)&&!pass(get(x+a,y-1,z+b))){cam.position.copy(p);vy=0;updateChunks(true);save();resume();return}}alert('لا توجد نقطة وصول آمنة قرب هذا الحجر')}
function machineTap(x,y,z,id){let m=mechanicById.get(id);if(!m)return false;if(world.realm||(world.onlineId&&m.kind!=='waystone')){hint('الآلات متاحة في العالم الرئيسي الفردي الآن');return true;}
 if(m.kind==='waystone'){activateWaystone(x,y,z);return true;}
 let s=machineState(x,y,z,id,true);if(!s){hint('بلغت حد الآلات في العالم');return true;}
 if(m.kind==='lever'){s.on=!s.on;dirty.add(region(x,z));sound(200)}
 else if(m.kind==='button'){s.pulse=world.clock+1;dirty.add(region(x,z));sound(260)}
 else if(['hopper','dispenser','dropper','crafter'].includes(m.kind)){machineMenu(x,y,z,s);return true;}
 else if(m.kind==='repeater'){s.delay=((s.delay||1)%4)+1;hint('تأخير '+s.delay+' نبضة')}
 else if(m.kind==='note'){s.note=((s.note||0)+1)%12;sound(220*Math.pow(2,s.note/12),.20)}
 else if(['piston','sticky','rail','comparator','observer'].includes(m.kind)){s.dir=(s.dir+1)%4;dirty.add(region(x,z));hint('اتجاه '+(s.dir+1))}
 else hint(m.ar+' · طاقة '+(s.power||0));save();return true;
}
function machineMenu(x,y,z,s){boxKey=String(key(x,y,z));let m=mechanicById.get(s.id);if(m.kind==='crafter'){s.recipe??=0;let options=machineRecipes();let a=options[s.recipe%options.length];panel('machine','صانع آلي','<p>الوصفة: '+esc(blockName(a[0]))+'</p>'+btn('الوصفة التالية','cycleMachineRecipe()')+btn('صندوق المواد','chest(boxKey)')+'<small>أدخل المواد واربط الطاقة، وضع صندوقًا في اتجاه الإخراج.</small>');return}panel('machine',m.ar,btn('حاوية المواد','chest(boxKey)')+btn('تدوير','rotateMachine()')+'<small>اربط الطاقة وضع صندوقًا أمام الآلة أو أسفل القادوس.</small>')}
function cycleMachineRecipe(){let s=world.mechanics[boxKey];s.recipe=(s.recipe+1)%machineRecipes().length;save();machineMenu(...unpack(boxKey),s)}
function rotateMachine(){let s=world.mechanics[boxKey];s.dir=(s.dir+1)%4;save();machineMenu(...unpack(boxKey),s)}
function machineRecipes(){return recipes.filter(r=>r[0]!==mechanicsIds.crafter&&r[0]<MAX_MACHINE_RECIPE_ID).slice(0,35)}
const MAX_MACHINE_RECIPE_ID=1648;
function machineInventory(k){return world.boxes[k]??=[]}
function machineInsert(container,id,n,wear=0){let s=container.find(a=>a&&a[0]===id&&a[1]+n<=cap(id));if(s){s[1]+=n;return true}let empty=container.findIndex(a=>!a);if(empty>=0){container[empty]=[id,n,wear];return true}if(container.length>=27)return false;container.push([id,n,wear]);return true}
function inventoryTakeOne(a,i){if(--a[i][1]===0)a[i]=null}
function neighboringPos(p,d){return p.map((a,i)=>a+d[i])}
function machinePush(pos,s,sticky,rising){
 let d=mechanicsDirs[s.dir||0],line=[],p=neighboringPos(pos,d),max=8;
 if(!rising){if(sticky&&s.extended){let q=neighboringPos(p,d),id=get(...q);if(get(...p)<0&&pushable(id,q)&&mayEdit(q[0],q[2])&&!collides(cam.position,key(...p))){change(...p,id);change(...q,-1)}}s.extended=false;return;}
 if(s.extended)return;for(let j=0;j<=max;j++){let id=get(...p);if(id===-1)break;if(j===max||!pushable(id,p)||!mayEdit(p[0],p[2]))return;line.push([p,id]);p=neighboringPos(p,d);}
 if(!inside(...p)||get(...p)!==-1||collides(cam.position,key(...p))||!mayEdit(p[0],p[2]))return;
 for(let [q,id] of line.reverse()){let to=neighboringPos(q,d);if(!mayEdit(to[0],to[2]))return;change(...to,id);change(...q,-1)}s.extended=true;
}
function pushable(id,p){return id>=0&&id!==specialBlocks.bedrock&&isPlaceable(id)&&!furnitureKinds(id)&&!world.crops?.[key(...p)]&&![27,28,44].includes(id)}
function machineTransfer(pos,s,kind,powered,rise){
 let d=mechanicsDirs[s.dir||0],src=machineInventory(String(key(...pos))),front=neighboringPos(pos,d),targetId=get(...front),dst=targetId===33?machineInventory(String(key(...front))):null;
 if(kind==='hopper'){if(powered)return;let above=neighboringPos(pos,[0,1,0]),down=neighboringPos(pos,[0,-1,0]);if(get(...above)===33){let inv=machineInventory(String(key(...above))),i=inv.findIndex(Boolean);if(i>=0&&machineInsert(src,inv[i][0],1,inv[i][2]||0))inventoryTakeOne(inv,i)}
 if(get(...down)===33)dst=machineInventory(String(key(...down)));let i=src.findIndex(Boolean);if(dst&&i>=0&&machineInsert(dst,src[i][0],1,src[i][2]||0))inventoryTakeOne(src,i);return;}
 if(!rise)return;
 if(kind==='crafter'){let r=machineRecipes()[s.recipe%machineRecipes().length||0],needs={};for(let j=2;j<r.length;j+=2)needs[r[j]]=(needs[r[j]]||0)+r[j+1];if(Object.entries(needs).some(([id,n])=>src.reduce((a,b)=>a+(b&&b[0]===+id?b[1]:0),0)<n)||!dst||!machineInsert(dst,r[0],r[1]))return;
  for(let [id,n] of Object.entries(needs))for(let i=0;i<src.length&&n;i++)if(src[i]?.[0]===+id){let a=Math.min(n,src[i][1]);src[i][1]-=a;n-=a;if(!src[i][1])src[i]=null}return;}
 let i=src.findIndex(Boolean);if(i<0)return;let [id,n,wear]=src[i];if(dst&&machineInsert(dst,id,1,wear||0))inventoryTakeOne(src,i);
 else if(kind==='dispenser'&&targetId===-1&&pushable(id,front)&&!collides(cam.position,key(...front))&&mayEdit(front[0],front[2])){change(...front,id);inventoryTakeOne(src,i)}
 else if(kind==='dropper'&&cam.position.distanceTo(new V(...front))<2.8&&add(id,1,wear||0))inventoryTakeOne(src,i);
}
function mechanicsTick(dt,p){if(!world||world.onlineId||world.realm||!world.mechanics)return;circuitAge+=dt;if(circuitAge<.15)return;circuitAge=0;
 let states=world.mechanics,keys=Object.keys(states).slice(0,circuitMax),rows=[],map=new Map();for(let k of keys){let pos=unpack(k),s=states[k],m=mechanicById.get(s.id);if(!m||get(...pos)!==s.id){delete states[k];continue}if(m.kind==='waystone')continue;let row={k,pos,s,kind:m.kind,power:0,prev:s.power||0};rows.push(row);map.set(k,row)}
 const at=(p,d)=>map.get(String(key(...neighboringPos(p,d))));
 const prevPower=(p,d)=>at(p,d)?.prev||0;
 for(let r of rows){let {s,kind,pos}=r;let d=mechanicsDirs[s.dir||0],back=d.map(n=>-n),input=prevPower(pos,back);
  if(kind==='lever')r.power=s.on?15:0;else if(kind==='button')r.power=s.pulse>world.clock?15:0;
  else if(kind==='plate'){r.power=Math.abs(p.x-pos[0]-.5)<.65&&Math.abs(p.z-pos[2]-.5)<.65&&Math.abs(p.y-1.6-pos[1])<.5||actors.some(a=>a.obj.visible&&Math.abs(a.obj.position.x-pos[0]-.5)<.55&&Math.abs(a.obj.position.z-pos[2]-.5)<.55&&Math.abs(a.obj.position.y-pos[1])<.45)?15:0}
  else if(kind==='daylight')r.power=night()?0:15;
  else if(kind==='torch')r.power=input?0:15;
  else if(kind==='repeater'){let target=input?15:0;if(s.targetPower!==target){s.targetPower=target;s.changeAt=world.clock+(s.delay||1)*.15}r.power=world.clock>=(s.changeAt||0)?target:r.prev;}
  else if(kind==='comparator'){let front=neighboringPos(pos,back),inv=world.boxes?.[key(...front)],fill=inv?Math.min(15,Math.ceil(inv.reduce((n,a)=>n+(a?.[1]||0),0)/64)):input;r.power=fill;}
  else if(kind==='observer'){let q=neighboringPos(pos,d),sig=get(...q);if(s.lastSeen!=null&&sig!==s.lastSeen)s.pulse=world.clock+.31;s.lastSeen=sig;r.power=s.pulse>world.clock?15:0}
 }
 function output(r,target){if(!r)return 0;if(['repeater','comparator','observer'].includes(r.kind)){let d=mechanicsDirs[r.s.dir||0],front=neighboringPos(r.pos,d);if(front.some((v,i)=>v!==target[i]))return 0}return r.power;}
 // signal propagates along wire with loss; no unbounded recursion.
 for(let passNo=0;passNo<15;passNo++){let changed=false;for(let r of rows)if(r.kind==='wire'){let n=Math.max(0,...sixDirs.map(d=>output(at(r.pos,d),r.pos)-(at(r.pos,d)?.kind==='wire'?1:0)));if(n>r.power){r.power=n;changed=true}}if(!changed)break}
 for(let r of rows){let {s,pos,kind,prev}=r,consumer=['lamp','piston','sticky','hopper','dispenser','dropper','crafter','rail','note'].includes(kind);
  if(consumer)r.power=Math.max(0,...sixDirs.map(d=>{let src=at(pos,d);return src&&!['lamp','piston','sticky','hopper','dispenser','dropper','crafter','rail','note'].includes(src.kind)?output(src,pos):0}));
  if(r.power!==prev){s.power=r.power;dirty.add(region(pos[0],pos[2]));}
  let rise=r.power>0&&!prev,fall=!r.power&&prev;if(kind==='piston'||kind==='sticky'){if(rise||fall)machinePush(pos,s,kind==='sticky',rise)}
  if(kind==='note'&&rise&&cam.position.distanceTo(new V(...pos))<20)sound(220*Math.pow(2,(s.note||0)/12),.3);
  if(['hopper','dispenser','dropper','crafter'].includes(kind))machineTransfer(pos,s,kind,!!r.power,rise);
 }
 // powered doors share the same signal, without toggling every frame.
 let powered=new Set();for(let r of rows)if(r.power>0)for(let d of sixDirs){let q=neighboringPos(r.pos,d),id=get(...q);if(doorClosed(id)||doorOpen(id)){q[1]-=doorHalf(...q,id);powered.add(String(key(...q)))}}
 world.powerDoors??={};for(let k of new Set([...Object.keys(world.powerDoors),...powered])){let [x,y,z]=unpack(k),id=get(x,y,z);if(powered.has(k)){if(!world.powerDoors[k]&&doorClosed(id)){world.powerDoors[k]=id;for(let j=0;j<2;j++)if(get(x,y+j,z)===id){world.doors[key(x,y+j,z)]=id;change(x,y+j,z,doorPairs.get(id)??35)}}}else{let closed=world.powerDoors[k];if(closed!=null&&doorOpen(id)){for(let j=0;j<2;j++)if(doorOpen(get(x,y+j,z)))change(x,y+j,z,closed)}delete world.powerDoors[k]}}
}

function furnitureSprite(id){
 if(![29,30,31,32,33,34,35,36,37].includes(id)&&!doorClosed(id)&&!doorOpen(id))return null;
 let c=document.createElement('canvas');c.width=c.height=32;let g=c.getContext('2d'),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 if(doorClosed(id)||doorOpen(id)){let base=blocks[doorReverse.get(id)||id]?.[2]||'#986a43';R(8,1,16,30,'#493b2c');R(10,2,12,28,base);for(let y of [5,17]){R(11,y,10,9,'#694d37');R(12,y+1,8,7,base)}R(19,15,3,2,'#e1bd63')}
 else if(id===32){R(3,14,26,10,'#7c583b');R(4,10,24,12,'#e7ded2');R(5,11,16,9,'#a43e4a');R(22,9,6,9,'#fff0dd');R(5,24,3,5,'#62452f');R(24,24,3,5,'#62452f')}
 else if(id===33){R(2,7,28,20,'#513a28');R(4,9,24,16,'#a97845');R(4,8,24,6,'#cb9b61');R(4,14,24,2,'#63442c');R(14,12,5,7,'#e0b964');R(6,19,20,2,'#866039')}
 else if(id===30){R(3,3,26,27,'#4e5559');R(5,4,22,24,'#888f93');R(7,7,18,5,'#393c40');R(7,15,18,11,'#303335');for(let x of [9,15,21])R(x,16,2,8,'#676b6c');R(8,25,16,2,'#c27b45')}
 else if(id===29){R(3,5,26,10,'#6c4a31');R(4,4,24,9,'#b38954');for(let x of [11,20])R(x,5,1,7,'#775638');R(4,8,24,1,'#775638');R(5,15,4,15,'#875d39');R(23,15,4,15,'#875d39');R(8,22,16,3,'#9b754a')}
 else{R(4,4,24,25,'#64492f');R(6,6,20,6,'#b18c60');R(6,15,20,2,'#453725');R(6,20,20,2,'#473726');R(14,17,5,2,'#e2cc9c')}
 return c.toDataURL();
}

// 0.7.2: stable materials and original building pieces. Existing IDs are unchanged.
const colorPalette072=[
 ['أبيض',0xf3ebd8],['برتقالي',0xde8b40],['أرجواني',0xb85cac],['سماوي',0x66badd],['أصفر',0xe8c24b],['ليموني',0x89b84e],['وردي',0xe88da1],['رمادي',0x555963],['رمادي فاتح',0xa8a7a5],['فيروزي',0x389e99],['بنفسجي',0x8056aa],['أزرق',0x3e68b0],['بني',0x83573d],['أخضر',0x557c38],['أحمر',0xb44443],['أسود',0x272b34]
];
const woolIds=[],bedIds=[],carpetIds=[],dyeIds=[],bedColors=new Map([[32,0xa43e4a]]),carpetColors=new Map(),dyeColors=new Map();
for(let [n,[name,col]] of colorPalette072.entries()){
 let wool=n===0?40:materialAdd('صوف '+name,'Wool '+n,cssColor(col),true,{kind:'wool'});
 let dye=materialAdd('صبغة '+name,'Dye '+n,cssColor(col),false,{kind:'dye'});
 let bed=n===14?32:materialAdd('سرير '+name,'Bed '+n,cssColor(col),true,{kind:'bed'});
 let carpet=materialAdd('سجاد '+name,'Carpet '+n,cssColor(col),true,{kind:'carpet'});
 woolIds.push(wool);dyeIds.push(dye);bedIds.push(bed);carpetIds.push(carpet);dyeColors.set(dye,n);bedColors.set(bed,col);carpetColors.set(carpet,col);
 if(n!==0)recipes.push([wool,1,40,1,dye,1]);recipes.push([bed,1,wool,3,13,3],[carpet,3,wool,2]);
 let dyeSources=[40,47,38,51,46,49,38,18,3,22,51,24,12,14,50,18];recipes.push([dye,2,dyeSources[n],1]);
}
const shears072=materialAdd('مقص الصوف','Shears','#a8b7c0',false,{kind:'tool'}),blueLantern=materialAdd('فانوس أزرق','Blue lantern','#52c8ff',true,{kind:'light'});
const rawOres=new Map();for(let [ore,name,col] of [[19,'نحاس خام','#c87d55'],[20,'حديد خام','#b2a194'],[21,'ذهب خام','#dec04f']]){let id=materialAdd(name,'Raw '+blocks[ore][1],col,false,{kind:'ore'});rawOres.set(ore,id);smelts[id]=smelts[ore]}
recipes.push([shears072,1,53,2],[blueLantern,1,17,1,24,1]);
const logVariants=new Map(),logBase=new Map(),logAxis=new Map();
for(let base of [...new Set([12,...woodStyles.map(w=>w[2]),...Array.from({length:treeWood.length},(_,i)=>WOOD+i*2)])]){
 let variants=[base];logBase.set(base,base);logAxis.set(base,0);
 for(let axis=1;axis<=2;axis++){let id=materialAdd(blocks[base][0]+' أفقي '+axis,blocks[base][1]+' horizontal '+axis,blocks[base][2],true,{kind:'wood'});variants.push(id);logBase.set(id,base);logAxis.set(id,axis)}
 logVariants.set(base,variants);
}
const isBed=id=>bedColors.has(id),isLogId=id=>logBase.has(id);
function orientLog(id,target,place){let base=logBase.get(id)||id,axis=target[0]!==place[0]?1:target[2]!==place[2]?2:0;return logVariants.get(base)?.[axis]??id}
function faceMaterial(id,i,x,y,z){if(id===0&&i===3)return 1;if(id===0&&i!==2)return blocks.length;let base=logBase.get(id)||id,axis=logAxis.get(id)||0,capface=axis===1?i<2:axis===2?i>3:i===2||i===3;return woodCaps[base]!=null&&capface?woodCaps[base]:logBase.has(id)?base:id}
function placementFacing(){let x=Math.sin(cam.rotation.y),z=Math.cos(cam.rotation.y);return Math.abs(x)>Math.abs(z)?(x>0?1:3):(z>0?0:2)}
function placementHinge(x,y,z,dir){let axis=dir&1;let left=axis?get(x,y,z-1):get(x-1,y,z),right=axis?get(x,y,z+1):get(x+1,y,z);if(doorClosed(left)||doorOpen(left))return -1;if(doorClosed(right)||doorOpen(right))return 1;return !pass(left)?-1:!pass(right)?1:1}
function toggleCrouch(){if(!world||fly)return;crouch=!crouch;if(crouch){running=false;sprintOn=false}for(let id of ['duck','down'])$(''+id)?.classList.toggle('on',crouch)}
function toggleSprint(){sprintOn=!sprintOn;running=sprintOn;if(running)crouch=false;$('sprint')?.classList.toggle('on',sprintOn);$('duck')?.classList.toggle('on',crouch)}
function jumpVelocity(){return Math.min(9.4,6.95*(modEnabled('highjump')?1.22:1)*(1+Math.min(.25,statBoost('jump')||0)))}
function lanternParts(id,x,y,z){
 let p=[],a=(x,y,z,w,h,d,c)=>p.push([x,y,z,w,h,d,c]),blue=id===blueLantern,metal=blue?0x435f73:0x735637,glass=blue?0x71d9ff:0xffc45a;
 a(.5,.10,.5,.56,.11,.56,metal);a(.5,.57,.5,.56,.10,.56,metal);a(.5,.65,.5,.40,.09,.40,0x927c56);
 for(let u of [.25,.75])for(let v of [.25,.75])a(u,.34,v,.064,.43,.064,metal);
 a(.5,.34,.5,.45,.38,.45,glass);a(.5,.35,.5,.24,.31,.25,blue?0xcaf8ff:0xffedb5);
 a(.5,.75,.5,.07,.17,.22,metal);a(.5,.83,.5,.07,.055,.23,metal);
 if(!pass(get(x,y+1,z))){a(.5,.925,.5,.055,.15,.055,metal)}
 return p;
}
function isNaturalFloor(id){return id===0||id===1||id===2||id===3||id===4||id===6||id===7||id===8||biomeMaterials.some(m=>id===m.top||id===m.soil)}
function findAnimalGround(x,z,guess){
 x=Math.floor(x);z=Math.floor(z);
 for(let d=0;d<=8;d++)for(let y of d?[Math.round(guess)+d,Math.round(guess)-d]:[Math.round(guess)]){
  if(y<worldBottom()+1||y>=H-2)continue;let floor=get(x,y-1,z);
  if(isNaturalFloor(floor)&&!isLogId(floor)&&!furnitureKinds(floor)&&get(x,y,z)===-1&&get(x,y+1,z)===-1)return y;
 }return null
}
const speciesByBiome=[['sheep','cow','hen','horse'],['sheep','dog','hen','cow'],['camel'],['fish'],['sheep','dog'],['goat','sheep'],['sheep','hen','cat'],['fish','hen'],['hen','parrot','cat'],['cow','hen'],['goat','sheep'],['sheep','hen','horse'],['cow','cat'],['goat']];
function animalHabitat(k,x,z,y){return habitat074({kind:k},x,z,y,k==='hen'?.7:1.55,k==='hen'?.13:.24)}
let habitatChunk='';
function updateBiomeAnimals(p){
 if(!world.v5||world.realm)return;let cx=Math.floor(p.x/32),cz=Math.floor(p.z/32),sig=Math.floor(p.x/12)+':'+Math.floor(p.z/12);if(sig===habitatChunk)return;habitatChunk=sig;
 for(let i=actors.length-1;i>=0;i--){let a=actors[i];if(a.biomeAnimal&&!world.pets[a.i]&&!world.named073?.[a.i]&&Math.hypot(a.obj.position.x-p.x,a.obj.position.z-p.z)>56){scene.remove(a.obj);actors.splice(i,1)}}
 let existing=new Set(actors.map(a=>String(a.i)));
 for(let u=cx-1;u<=cx+1;u++)for(let v=cz-1;v<=cz+1;v++)for(let i=0;i<4;i++){let x=u*32+Math.floor(randomAt(u,v,900+i)*31),z=v*32+Math.floor(randomAt(u,v,950+i)*31);if(Math.hypot(x-p.x,z-p.z)>40||!inside(x,0,z))continue;
 let [h,b]=richTerrain(x,z),choices=speciesByBiome[b]||speciesByBiome[0],kind=choices[i%choices.length];if(kind==='goat'&&!world.v6)kind='sheep';if(kind==='parrot'&&!world.v6)kind='hen';let key='animal:'+u+':'+v+':'+i;if(world.dead[key]||existing.has(key))continue;
 let y=kind==='fish'?(get(x,12,z)===27?11:null):findAnimalGround(x,z,h+1);if(y==null)continue;let obj=model(kind);obj.position.set(x+.5,y,z+.5);scene.add(obj);let a={kind,obj,i:key,evil:false,hp:6,cool:0,start:obj.position.clone(),biomeAnimal:true,standY:y};actors.push(a);existing.add(key);if(kind==='sheep')applySheepFleece(a)
 }
}
function sheepColor(a){world.sheepState??={};let s=world.sheepState[a.i];if(s)return s.color;let x=Math.floor(a.start?.x||a.obj.position.x),z=Math.floor(a.start?.z||a.obj.position.z),r=randomAt(x,z,32);return r<.55?0:r<.70?8:r<.82?15:r<.94?12:7}
function applySheepFleece(a){if(a.kind!=='sheep'||!a.obj.userData.farm)return;let state=world.sheepState?.[a.i],col=new T.Color(colorPalette072[sheepColor(a)][1]);for(let group of a.obj.children){for(let mesh of group.children){if(!mesh.isMesh||!mesh.geometry.attributes.color)continue;if(!mesh.userData.originalFleece)mesh.userData.originalFleece=mesh.geometry.attributes.color.array.slice();if(!mesh.userData.fleecePrivate){mesh.geometry=mesh.geometry.clone();mesh.userData.fleecePrivate=true}let src=mesh.userData.originalFleece,arr=mesh.geometry.attributes.color.array;for(let i=0;i<arr.length;i+=3){let r=src[i],g=src[i+1],b=src[i+2];if(r>.60&&g>.48&&b>.25&&r>=g&&g>=b){let v=Math.min(1,(r+g+b)/2.5),f=state?.shorn?.32:v;arr[i]=state?.shorn?.42:col.r*f;arr[i+1]=state?.shorn?.34:col.g*f;arr[i+2]=state?.shorn?.27:col.b*f}else{arr[i]=r;arr[i+1]=g;arr[i+2]=b}}mesh.geometry.attributes.color.needsUpdate=true}}
}
function sheepAction(a,id){let col=dyeColors.get(id);if(id!==shears072&&col==null)return false;world.sheepState??={};let s=world.sheepState[a.i]??={color:sheepColor(a),shorn:false};if(col!=null){if(!take(id,1))return true;s.color=col;applySheepFleece(a);save();hint('تم صبغ الخروف');return true}
 if(s.shorn){hint('الصوف لم ينمُ بعد');return true}if(!creative()&&!add(woolIds[s.color],2))return hint('الحقيبة ممتلئة'),true;s.shorn=true;s.regrow=world.clock+45;applySheepFleece(a);save();hotbar();hint('تم جز الصوف');return true}
const professions=[
 ['مزارع',0x748e4d,[[57,4,22,1],[47,4,22,1],[46,5,22,1]]],
 ['حداد',0x6a7586,[[53,3,22,2],[54,3,22,2],[55,2,22,3]]],
 ['صانع أدوات',0x966b44,[[105,1,22,5],[120,1,22,20],[shears072,1,22,2]]],
 ['صانع دروع',0x647b9b,[[77,1,22,8],[Object.keys(armorTypes).map(Number)[0],1,22,3]]],
 ['أمين المكتبة',0x8c5c8e,[[64,1,22,10],[E.enchant,1,22,12]]],
 ['جزار',0xa45357,[[59,4,22,1],[60,3,22,2]]],
 ['صياد',0x407f9e,[[65,4,22,1],[66,3,22,2],[newItems.fishing,1,22,3]]],
 ['بنّاء',0x826b57,[[6,16,22,1],[8,12,22,1],[9,12,22,2]]],
 ['صانع أقواس',0x556b43,[[74,1,22,4],[75,12,22,1]]],
 ['كيميائي',0x80518c,[[newItems.healing,1,22,3],[newItems.ward,1,22,4]]],
 ['راعي',0xbbb18d,[[40,6,22,1],[shears072,1,22,2],[carpetIds[0],4,22,2]]],
 ['رسام خرائط',0x447f85,[[17,5,22,1],[52,12,22,1]]]
];
function assignProfession(a){if(a.kind!=='merchant')return;let code=typeof a.i==='number'?a.i:[...String(a.i)].reduce((n,c)=>n+c.charCodeAt(0),0);a.profession=Math.abs(code)%professions.length;if(!a.obj.professionBadge){let badge=new T.Group();cube(badge,0,1.10,.235,.22,.33,.045,professions[a.profession][1]);cube(badge,0,1.13,.263,.105,.07,.025,0xdac285);cube(badge,0,.94,.25,.57,.53,.035,professions[a.profession][1]);cube(badge,0,.73,.279,.53,.045,.033,0xd4b375);cube(badge,0,1.88,0,.70,.13,.69,professions[a.profession][1]);cube(badge,.18,1.02,.285,.13,.12,.035,0x7e593d);a.obj.add(badge);a.obj.professionBadge=badge}}
function decorateVillageActors(){habitatChunk='';for(let a of actors){assignProfession(a);if(a.kind==='sheep')applySheepFleece(a)}}
let activeTrader=null;
function tradeProfession(a){assignProfession(a);activeTrader=a;let [name,col,list]=professions[a.profession];world.tradeState??={};let day=Math.floor(world.clock/360),s=world.tradeState[a.i]??={day,used:0,xp:0};if(s.day!==day){s.day=day;s.used=0}
 let rows=list.filter(r=>blocks[r[0]]);let more=s.xp>=5?rows.concat([[rows[0][0],Math.min(64,rows[0][1]*2),22,Math.max(1,rows[0][3]+1)]]):rows;
 panel('profession','سوق القرية · '+name,'<small>المستوى '+(s.xp>=15?3:s.xp>=5?2:1)+' · '+Math.max(0,8-s.used)+' تجارة متاحة اليوم</small>'+more.map((r,i)=>btn(icon(r[0])+blockName(r[0])+' ×'+r[1]+' · '+r[3]+' زمرد','buyProfession('+i+')',count(22)>=r[3]&&s.used<8?'gold':'')).join('')+btn('شراء الزمرد مقابل الموارد','sellToProfession()'));
 a.tradeRows=more;
}
function buyProfession(i){let a=activeTrader,r=a?.tradeRows?.[i],s=world.tradeState?.[a?.i];if(!r||!s||s.used>=8||count(r[2])<r[3])return hint('لا توجد موارد كافية أو انتهت البضائع');let bak=JSON.stringify(world.slots);if(!take(r[2],r[3])||!add(r[0],r[1])){world.slots=JSON.parse(bak);return alert('الحقيبة ممتلئة')}s.used++;s.xp++;save();tradeProfession(a)}
function sellToProfession(){let a=activeTrader,s=world.tradeState?.[a?.i],r=professions[a?.profession]?.[2]?.[0],id=r?.[0];if(!s||!r||s.used>=8||count(id)<Math.max(2,r[1]+1))return alert('لا توجد بضاعة كافية');let bak=JSON.stringify(world.slots);if(!take(id,Math.max(2,r[1]+1))||!add(22,1)){world.slots=JSON.parse(bak);return} s.used++;s.xp++;save();tradeProfession(a)}
// Versioned world generation; old worlds keep their original terrain.
function warpedBiomePoint(x,z){return [x+44*Math.sin(z*.014)+21*Math.sin((x+z)*.038),z+44*Math.cos(x*.013)+23*Math.sin((x-z)*.032)]}
function richTerrain(x,z,raw=false){
 let [wx,wz]=warpedBiomePoint(x,z),a=Math.floor(wx/BIOME_CELL),b=Math.floor(wz/BIOME_CELL),best=-1,index=0,total=0,elev=0,roughWeight=0,ridgeWeight=0;
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  let ax=a+i,bz=b+j,k=Math.floor(randomAt(ax,bz,785)*biomeMaterials.length),dx=wx-((ax+.25+randomAt(ax,bz,77)*.5)*BIOME_CELL),dz=wz-((bz+.25+randomAt(ax,bz,78)*.5)*BIOME_CELL),weight=world.v6?Math.pow(Math.max(0,1-(dx*dx+dz*dz)/(455*455)),3):1/Math.pow(1+Math.hypot(dx,dz)/130,4);
  if(weight>best){best=weight;index=k}total+=weight;elev+=weight*(biomeMaterials[k].height+(world.v6&&k===5?7:0));roughWeight+=weight*(k===2?2.3:4.7);ridgeWeight+=weight*(k===4||k===13?2.5:.6)
 }
 let h=elev/total,rough=Math.sin(x*.024+Math.sin(z*.018)*1.7)+Math.cos(z*.027+Math.sin(x*.021)*1.3),detail=Math.sin((x+z)*.082)*.9+Math.cos((x-z)*.061)*.8;
 let ridge=Math.abs(Math.sin(x*.007+Math.cos(z*.008)*1.5)+Math.cos(z*.009))*6;
 h+=rough*(world.v6?roughWeight/total:index===2?2.3:4.7)+detail+ridge*(world.v6?ridgeWeight/total:index===4||index===13?2.5:.6);
 let river=Math.abs(Math.sin(x*.011+Math.sin(z*.009)*2)),type=world.worldType||'natural';
 if(type==='flat')return [13,0];
 if(type==='mountain')h+=13+ridge*.8;
 if(type==='islands'){h+=Math.sin(x*.021)*Math.cos(z*.021)*17-7}
 if(type!=='mountain'&&h>12){if(world.v6&&river<.46){let u=Math.max(0,(river-.035)/.425);h=10+(h-10)*u*u*(3-2*u)}else if(!world.v6&&river<.12){let blend=Math.min(1,river/.12);h=10+(h-10)*blend*blend;}}
 if(world.v7&&!raw&&world.structures!==false&&type!=='flat'){let a=Math.floor(x/BIOME_CELL),b=Math.floor(z/BIOME_CELL),vx=a*BIOME_CELL+176,vz=b*BIOME_CELL+176,d=Math.max(Math.abs(x-vx),Math.abs(z-vz));if(d<43&&randomAt(a,b,999)<=.36){let [vh,vb]=richTerrain(vx,vz,true);if(vb!==5){let t=clamp((43-d)/14,0,1);t=t*t*(3-2*t);h=h*(1-t)+Math.max(13,vh)*t}}}
 return [Math.max(3,Math.min(49,Math.round(h))),index]
}
function caveVoid(x,y,z){let a=Math.sin(x*.033+Math.sin(y*.027)*2.1)+Math.cos(z*.036+Math.sin(x*.018)*1.5)+Math.sin(y*.043+Math.cos(z*.022)*1.8);
 let tunnel=Math.abs(Math.sin(x*.062+z*.037+Math.sin(y*.029)*2.8))+Math.abs(Math.cos(y*.060+z*.045+Math.sin(x*.023)*2.2));
 return a>1.10||a< -1.7||tunnel<.23;
}
function paintRichColumn(a,p,x,z,h,b){let m=biomeMaterials[b]||biomeMaterials[0],top=h<=12?2:m.top,soil=h<=12?8:m.soil;for(let y=LOW;y<=h;y++){
 let depth=h-y,r=randomAt(x,z,y);
 let id=y===h?top:y>=h-3?soil:6;
 if(depth>4&&r<.008)id=r<.00018?23:r<.00045?22:r<.001?21:r<.002?24:r<.003?25:r<.004?20:r<.006?19:18;
 if(world.v7||!world.onlineId)id=scarceOre074(id,x,y,z,6);
 if(depth>5&&caveVoid(x,y,z))id=y<-24&&Math.sin(x*.03+z*.03)<-.6?27:-1;
 a[p+256*layer(y)]=id;
 }for(let y=h+1;y<=12;y++)a[p+256*layer(y)]=27;
 if(h>12&&randomAt(x,z,87)<.025&&[0,1,6,8,11].includes(b))a[p+256*(h+1)]=world.v6?flowers073[Math.floor(randomAt(x,z,88)*flowers073.length)]:38;
 if(world.v6&&b===5&&h>14&&Math.sin(x*.09)+Math.cos(z*.085)>1.65)a[p+256*layer(h)]=28
}
function paintRichTrees(X,Z,a){if(world.worldType==='flat')return;let set=(x,y,z,id,overwrite=false)=>{if(x<X||x>=X+16||z<Z||z>=Z+16||y<0||y>=H)return;let k=(x-X)+(z-Z)*16+256*y;if(overwrite||a[k]===-1||isFlower073(a[k]))a[k]=id};
 for(let x=X-4;x<X+20;x++)for(let z=Z-4;z<Z+20;z++){let [h,b]=richTerrain(x,z),m=biomeMaterials[b];if(h<14||h>49||randomAt(x,z,902)>=m.trees*.75)continue;
 let height=3+Math.floor(randomAt(x,z,903)*4)+(b===8?3:0),r=b===8?3:b===4?2:2+Math.floor(randomAt(x,z,904)*2);
 if(b===2){for(let y=1;y<=height-1;y++)set(x,h+y,z,26,true);continue}
 for(let y=1;y<=height;y++)set(x,h+y,z,m.wood,true);
 for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)for(let y=height-2;y<=height+2;y++)if(Math.abs(i)+Math.abs(j)+Math.abs(y-height)*1.3<=r*1.6&&randomAt(x+i,z+j,y+111)>.11)set(x+i,h+y,z+j,m.leaves)
 }
}
function generateRichWorld(){remoteBlocks.clear();editBins.clear();deepCache.clear();size=WORLD_EDGE;terrain=new Int16Array(1);seed=world.seed;locs=[];for(let k in world.edits){let [x,y,z]=unpack(k);if(y>=LOW)indexEdit(x,y,z,world.edits[k])}
 if(world.structures!==false&&world.worldType!=='flat'){let v=villageAnchor(127,198);if(v&&Math.hypot(v.x-127,v.z-198)<52)for(let i=0;i<4;i++){let x=v.x+(i%2?12:-12),z=v.z+(i<2?12:-12)+5,y=findAnimalGround(x,z,richTerrain(x,z)[0]+1);if(y!=null)locs.push(['merchant',x,y,z])}}
}
function initNewSpawn(w){let ox=127,oz=198,found=null;for(let r=0;r<=48&&!found;r+=4)for(let i=0;i<12&&!found;i++){let x=ox+Math.round(r*Math.cos(i*.524)),z=oz+Math.round(r*Math.sin(i*.524)),[h]=richTerrain(x,z),y=findAnimalGround(x,z,h+1);if(y!=null&&h>=13&&y<50)found=[x+.5,y+1.62,z+.5]}
 if(!found){let h=Math.max(13,richTerrain(ox,oz)[0]);for(let y=h+1;y<=h+3;y++)change(ox,y,oz,-1);change(ox,h,oz,0);found=[ox+.5,h+2.62,oz+.5]}
 w.pos=found;w.initialSpawn=true;if(w.bonusChest&&(!w.onlineId||onlineRoom?.owner)){let [x,y,z]=found.map(Math.floor);for(let dx of [2,-2,3]){let h=findAnimalGround(x+dx,z,richTerrain(x+dx,z)[0]+1);if(h!=null){change(x+dx,h,z,33);w.boxes[key(x+dx,h,z)]=[[57,4,0],[12,8,0],[17,2,0],[52,4,0],[Object.keys(gear).map(Number)[0],1,0]];break}}}
}
// Resources persist on the ground until collected. No contents are removed unless all drops can be recorded.
let groundDropMeshes=new Map(),dropSerial=0;
function clearDropMeshes(){for(let m of groundDropMeshes.values()){scene?.remove(m);m.geometry?.dispose();if(m.userData?.ownMat)m.material?.dispose()}groundDropMeshes.clear()}
function restoreDrops(){if(!world||!scene)return;for(let d of world.drops||[])if(d.realm===(world.realm||'main'))ensureDropMesh(d)}
function ensureDropMesh(d){if(!scene||groundDropMeshes.has(d.uid)||!blocks[d.stack[0]])return;let id=d.stack[0],m;
 if(jewel91(id)){m=detailMesh(center91(jewel91(id)));m.scale.setScalar(.38)}else if(doorClosed(id)){let parts=[];for(let u of [0,1])for(let [x,y,z,...rest] of doorModel88(id,u,false,0,-1))parts.push([x-.5,y+u-1,z-.09,...rest]);m=detailMesh(parts);m.scale.setScalar(.2)}
 else if(furnitureKinds(id)&&!isBed(id)&&extras89.get(id)!=='pane'&&!isFlower073(id)&&!doorOpen(id)){
 let a=furnitureParts(id,0,0,0);if(a.length){m=detailMesh(center91(a));m.scale.setScalar(.34)}else m=dropIcon078(id)}
 else if(furnitureKinds(id)||!isPlaceable(id)||id===specialBlocks.flame){m=dropIcon078(id);}
 else if([22,23].includes(id)||[...rawOres.values()].includes(id)||id===18){m=new T.Mesh(new T.OctahedronGeometry(.20),new T.MeshLambertMaterial({color:intColor(blocks[id][2]),emissive:[22,23].includes(id)?intColor(blocks[id][2]):0,emissiveIntensity:.13}));m.userData.ownMat=true}
 else{let g=new T.BoxGeometry(.27,.27,.27);g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));m=new T.Mesh(g,Array.from({length:6},(_,i)=>materials[faceMaterial(id,i,...d.pos)]||materials[id]))}
 m.position.set(d.pos[0],d.pos[1],d.pos[2]);scene.add(m);groundDropMeshes.set(d.uid,m)
}
function removeDropMesh(uid){let m=groundDropMeshes.get(uid);if(m){scene?.remove(m);m.geometry.dispose();if(m.userData.ownMat){m.material.map?.dispose();m.material.dispose();}groundDropMeshes.delete(uid)}}
function listBrokenContents(id,k,crop){if(glass89(id))return [];let s=[];let content=world.props89?.[k]?.item;if(content&&(!creative()||discs89.includes(content[0])))s.push(content);if(id===33){let a=world.boxes[k]??(world.v4&&!Object.hasOwn(world.edits,k)?chestLoot074(...unpack(k)):[]);s.push(...a.filter(Boolean))}
 let f=world.furnaces?.[k];if(f){for(let a of [f.input,f.fuel,f.output])if(a)s.push(a);if(f.task)s.push([f.task.id,1,0])}else if(world.ovens?.[k])s.push([world.ovens[k].id,1,0]);
 if(!creative()||s.length){let item=crop?crop.id:logBase.get(id)||rawOres.get(id)||doorReverse.get(id)||(id===35?(world.doors?.[k]||31):id);let qty=crop&&world.clock>=crop.end?(modEnabled('farm')?5:3)+modValue('harvestplus',0)+Math.floor(5*statBoost('harvest')):1;s.unshift([item,qty,0])}return s.map(a=>a[4]?[a[0],a[1],a[2]||0,a[3]||'',a[4]]:a[3]?[a[0],a[1],a[2]||0,a[3]]:[a[0],a[1],a[2]||0])
}
function canBreakAndDrop(id,k,pos){let drops=listBrokenContents(id,k,world.crops[k]);return (world.drops?.length||0)+drops.length<=512}
function dropBrokenBlock(id,k,pos,crop){let stacks=listBrokenContents(id,k,crop);if(!stacks.length)return true;world.drops??=[];if(world.drops.length+stacks.length>512)return false;let [x,y,z]=pos;for(let [n,stack] of stacks.entries()){let d={uid:Date.now().toString(36)+'-'+(++dropSerial).toString(36),stack,pos:[x+.5+(n%3-1)*.12,y+.28,z+.5+(Math.floor(n/3)%3-1)*.12],realm:world.realm||'main',born:world.clock};world.drops.push(d);ensureDropMesh(d)}delete world.ovens[k];return true}
function pickupGroundStack(s){if(!creative())return add(...s);let a=world.slots,m=cap(s[0]);let idx=a.findIndex(q=>q&&q[0]===s[0]&&!q[3]&&!s[3]&&q[1]+s[1]<=m);if(idx>=0){a[idx][1]+=s[1];return true}idx=a.findIndex(q=>!q);if(idx>=0){a[idx]=s.slice();return true}return false}
function tickDrops(dt,p){if(!world||!world.drops)return;let changed=false;for(let i=world.drops.length-1;i>=0;i--){let d=world.drops[i];if(d.realm!==(world.realm||'main')){removeDropMesh(d.uid);continue}if(Math.hypot(p.x-d.pos[0],p.z-d.pos[2])>40){removeDropMesh(d.uid);continue}fallDrop078(d,dt);ensureDropMesh(d);let m=groundDropMeshes.get(d.uid);if(m){m.rotation.y+=dt*1.5;m.position.y=d.pos[1]+(d.rest078?.035*Math.sin(world.clock*2.7+i):0)}
 if(world.clock-d.born>.7&&Math.hypot(p.x-d.pos[0],p.y-1.0-d.pos[1],p.z-d.pos[2])<1.6&&pickupGroundStack(d.stack)){removeDropMesh(d.uid);world.drops.splice(i,1);changed=true}}
 if(changed){hotbar();sound(550);save()}}
function improvedSprite(id){
 if(!blocks[id])return null;if(variantFood.has(id)){let i=[...variantFood].indexOf(id);return pixelItem(mealBases[i%5][0])}
 let c=document.createElement('canvas');c.width=c.height=48;let g=c.getContext('2d'),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},col=blocks[id][2];
 let P=(points,color)=>{g.fillStyle=color;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 if(id===17||id===blueLantern){let light=id===17?'#ffd36c':'#82e1fa';R(11,14,26,28,'#66523b');R(15,18,18,20,light);R(21,20,6,15,'#fff3c6');R(9,12,30,5,'#93794b');R(10,38,28,5,'#80633f');R(20,5,8,8,'#82765b');R(22,6,4,6,'#242f39')}
 else if([18,22,23].includes(id)||[...rawOres.values()].includes(id)){P([[24,3],[40,14],[43,28],[26,45],[8,31],[5,18]],'#34404a');P([[24,5],[38,16],[36,31],[25,41],[11,28],[9,17]],col);P([[24,5],[13,17],[24,28],[38,16]],mixColor(col,'#ffffff',.46));P([[24,28],[25,41],[36,31],[38,16]],mixColor(col,'#182a36',.25))}
 else if(isBed(id)){P([[4,26],[28,14],[45,22],[22,36]],cssColor(bedColors.get(id)));P([[4,26],[22,36],[22,42],[4,32]],'#765237');P([[22,36],[45,22],[45,28],[22,42]],'#9c774d');P([[25,15],[31,12],[44,19],[38,22]],'#f5ebd7');R(6,32,4,7,'#6e4c34');R(39,26,4,7,'#6e4c34')}
 else if(dyeColors.has(id)){P([[6,33],[12,23],[20,12],[28,17],[36,25],[42,34],[32,41],[13,40]],mixColor(col,'#333333',.4));P([[9,31],[17,23],[24,14],[32,21],[38,31],[29,36],[15,36]],col);R(23,21,4,4,mixColor(col,'#ffffff',.4))}
 else if(id===shears072){R(8,27,13,13,'#6c7484');R(27,27,13,13,'#6c7484');R(11,30,7,7,'#183b43');R(30,30,7,7,'#183b43');P([[14,27],[35,4],[33,15],[20,30]],'#c9d0d5');P([[34,27],[13,4],[15,15],[28,30]],'#e0e5e6')}
 else if(carpetColors.has(id)){P([[3,24],[25,13],[45,25],[24,37]],col);P([[3,24],[24,37],[24,40],[3,27]],mixColor(col,'#111111',.32));P([[24,37],[45,25],[45,28],[24,40]],mixColor(col,'#111111',.18))}
 else return null;return c.toDataURL()
}
const blockPreviewCache=new Map();
function blockPreview(id){if(!isPlaceable(id)||!blocks[id])return null;if(blockPreviewCache.has(id))return blockPreviewCache.get(id);let detailed=texturePreview074(id);if(detailed){if(blockPreviewCache.size>350)blockPreviewCache.clear();blockPreviewCache.set(id,detailed);return detailed}let c=document.createElement('canvas');c.width=c.height=48;let g=c.getContext('2d'),col=blocks[id][2];let poly=(arr,fill)=>{g.fillStyle=fill;g.beginPath();arr.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill()};poly([[24,3],[45,14],[24,26],[3,14]],mixColor(col,'#ffffff',.24));poly([[3,14],[24,26],[24,45],[3,33]],mixColor(col,'#18232b',.18));poly([[24,26],[45,14],[45,33],[24,45]],mixColor(col,'#172a36',.35));for(let i=0;i<28;i++){let x=5+i*13%38,y=7+i*19%35;if(y>14&&y<33){g.fillStyle='#ffffff12';g.fillRect(x,y,2,2)}}let uri=c.toDataURL();blockPreviewCache.set(id,uri);return uri}
function heldDetailModel(){let id=held();if(arm&&[29,30,37].includes(id)){let m=arm.tool=detailMesh(center91(furnitureParts(id,0,0,0)));m.scale.setScalar(.275);m.position.set(-.11,.24,-.46);m.rotation.y=-.43;arm.add(m);return}if(arm&&jewel91(id)){let m=arm.tool=detailMesh(center91(jewel91(id)));m.scale.setScalar(.39);m.position.set(-.02,.15,-.34);m.rotation.y=-.35;arm.add(m);return}if(id==null||!arm||!blocks[id])return;if([upgradeBook073,saddle073,specialBlocks.flame].includes(id)){arm.tool=heldSpecial078(id);arm.add(arm.tool);return}let resource=resourceSprite074(id,true);if(!resource&&!furnitureKinds(id)&&!portions[id]&&![22,23,18,...rawOres.values()].includes(id))return;
 let g=arm.tool=new T.Group();arm.add(g);g.position.set(.03,.10,-.33);g.rotation.set(.16,.33,-.12);
 if(doorClosed(id)||doorOpen(id)){
  let type=doorReverse.get(id)??(id===35?31:id),parts=[];
  for(let u of [0,1])for(let [x,y,z,...rest] of doorModel88(type,u,false,0,-1))parts.push([x-.5,y+u-1,z-.09,...rest]);
  g.add(detailMesh(parts));g.scale.setScalar(.195);g.rotation.set(.08,-.31,-.09)
 }else if(resource&&spriteMesh074(g,resource,.021)){g.rotation.z=-.1;}
 else if(extras89.get(id)==='pane'){cube(g,0,0,0,.31,.28,.02,intColor(blocks[id][2]));for(let i of [-1,1]){cube(g,i*.155,0,0,.014,.28,.03,0x9bc3c8);cube(g,0,i*.14,0,.32,.014,.03,0xccf6f8)}}
 else if(furnitureKinds(id)){let x=Math.floor(cam.position.x),y=Math.floor(cam.position.y),z=Math.floor(cam.position.z),parts=furnitureParts(id,x,y,z).map(a=>[a[0]-.5,a[1]-.5,a[2]-.5,...a.slice(3)]);g.add(detailMesh(parts));g.scale.setScalar(.36)}
 else if(portions[id]){let pix=foodSprites[id]||foodSprites[mealBases[Math.max(0,[...variantFood].indexOf(id))%5][0]];if(pix){let parts=[];pix.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch!=='.')parts.push([(x-7.5)*.021,(pix.length/2-y)*.021,0,.022,.022,.075,intColor(foodColors[ch])])}));g.add(detailMesh(parts))}
 else cube(g,0,0,0,.22,.21,.10,intColor(blocks[id][2]))}
 else{let m=new T.Mesh(new T.OctahedronGeometry(.17),new T.MeshLambertMaterial({color:intColor(blocks[id][2])}));g.add(m)}
}
// World selection and creation, styled for SirajCraft.
let selectedWorld072=0,newWorldDraft=null,newWorldTab='game';
function captureWorldThumbnail(){if(!world||world.onlineId||!renderer)return;try{renderer.render(scene,cam);let c=document.createElement('canvas');c.width=180;c.height=100;c.getContext('2d').drawImage(renderer.domElement,0,0,180,100);world.preview=c.toDataURL('image/webp',.50)}catch(e){}}
function worlds(){selectedWorld072=clamp(selectedWorld072,0,Math.max(0,data.worlds.length-1));let w=data.worlds[selectedWorld072];panel('worlds','عوالمي','<div class="world-records">'+(data.worlds.length?data.worlds.map((v,i)=>'<button class="world-record '+(selectedWorld072===i?'selected':'')+'" onclick="selectedWorld072='+i+';worlds()"><div class="world-thumb">'+(/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(v.preview||'')?'<img src="'+v.preview+'">':'<span>⛰</span>')+'</div><div><strong>'+esc(v.name)+'</strong><small>'+(['البقاء','الإبداع','هاردكور','المشاهد'][v.mode]||'البقاء')+' · '+(v.v5?'تضاريس جديدة':'عالم محفوظ')+'</small><small dir="ltr">Seed: '+(v.seed??0)+'</small></div></button>').join(''):'<p class="empty-worlds">لا توجد عوالم بعد. أنشئ عالمك الأول!</p>')+'</div><div class="world-primary">'+btn('▶ دخول العالم',w?'launch(data.worlds[selectedWorld072])':'createForm()','gold')+btn('＋ إنشاء عالم','createForm()')+'</div><div class="world-secondary">'+(w?btn('تغيير الاسم','renameWorld072()')+btn('حذف','removeWorld(selectedWorld072)')+btn('إعادة الإنشاء','createForm(selectedWorld072)'):'')+btn('رجوع','home()')+'</div><div class="world-import">'+btn('استيراد عالم','pickSave()')+'<input type="file" id="upload" hidden accept="application/json" onchange="restore(this.files[0])"></div>');ui.classList.add('world-list-screen')}
function renameWorld072(){let w=data.worlds[selectedWorld072];if(!w)return;panel('rename','تغيير اسم العالم','<input id="renameWorldName" maxlength="30"><p>'+btn('حفظ','commitRename072()','gold')+btn('إلغاء','worlds()')+'</p>');$('renameWorldName').value=w.name}
function commitRename072(){let n=$('renameWorldName').value.trim();if(!n)return;data.worlds[selectedWorld072].name=n;save();worlds()}
function createForm(i){let w=Number.isInteger(i)?data.worlds[i]:null;newWorldDraft={name:w?w.name+' - نسخة':'',mode:w?.mode??0,hard:w?.hard??0,type:w?.worldType||'natural',seed:w?String(w.seed):'',structures:w?.structures!==false,bonus:!!w?.bonusChest,modern:w?.modern||0};newWorldTab='game';drawNewWorld072()}
function readNewWorld072(){if($('name'))newWorldDraft.name=$('name').value;if($('worldSeed'))newWorldDraft.seed=$('worldSeed').value;if($('newWorldType'))newWorldDraft.type=$('newWorldType').value}
function setNewTab072(t){readNewWorld072();newWorldTab=t;drawNewWorld072()}
function setNewOption072(k,v){readNewWorld072();newWorldDraft[k]=v;drawNewWorld072()}
function drawNewWorld072(){let d=newWorldDraft;panel('new','إنشاء عالم جديد','<div class="new-tabs">'+btn('اللعبة',"setNewTab072('game')",newWorldTab==='game'?'on':'')+btn('العالم',"setNewTab072('world')",newWorldTab==='world'?'on':'')+'</div><div class="new-body">'+(newWorldTab==='game'?'<label>اسم العالم<input id="name" maxlength="30" placeholder="عالم جديد"></label><label>نمط اللعب</label><div class="new-options">'+['البقاء','الإبداع','هاردكور','المشاهد'].map((n,i)=>btn(n,'setNewOption072(&#39;mode&#39;,'+i+')'.replaceAll('&#39;',"'"),i===d.mode?'on':'')).join('')+'</div><label>الصعوبة</label><div class="new-options">'+['سهل','صعب'].map((n,i)=>btn(n,"setNewOption072('hard',"+i+")",i===d.hard?'on':'')).join('')+'</div>':'<label>نوع التضاريس<select id="newWorldType">'+[['natural','طبيعي'],['flat','مسطح'],['mountain','جبال'],['islands','جزر']].map(([v,n])=>'<option value="'+v+'" '+(v===d.type?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>رقم العالم (Seed)<input id="worldSeed" inputmode="numeric" maxlength="10" dir="ltr" placeholder="عشوائي عند تركه فارغاً"></label><div class="new-switch"><span>توليد القرى والمنشآت</span>'+btn(d.structures?'تشغيل':'إيقاف',"setNewOption072('structures',"+!d.structures+")",d.structures?'on':'')+'</div><div class="new-switch"><span>صندوق البداية</span>'+btn(d.bonus?'تشغيل':'إيقاف',"setNewOption072('bonus',"+!d.bonus+")",d.bonus?'on':'')+'</div>')+'</div><div class="world-primary">'+btn('إنشاء العالم','createWorld()','gold')+btn('إلغاء','worlds()')+'</div>');ui.classList.add('new-world-screen');if($('name'))$('name').value=d.name;if($('worldSeed'))$('worldSeed').value=d.seed}
function createWorld(){readNewWorld072();let d=newWorldDraft,s=d.seed.trim();if(s&&(!/^\d{1,10}$/.test(s)||Number(s)>4294967295)){alert('رقم العالم يجب أن يكون بين 0 و4294967295');return}let w={name:d.name.trim()||'عالم '+(data.worlds.length+1),v2:true,v3:true,v4:true,v5:true,v6:true,v7:true,coast:true,large:true,worldSize:WORLD_EDGE,modern:0,worldType:d.type,structures:d.structures,bonusChest:d.bonus,mode:d.mode,hard:d.mode===2?1:d.hard,allowCommands079:d.mode!==2&&!!d.allowCommands,difficulty079:d.mode===2?3:d.difficulty??(d.hard?3:0),rules079:{keep_inventory:false,fall_damage:true,drowning_damage:true},hp:10,food:10,light:true,seed:s?Number(s)>>>0:crypto.getRandomValues(new Uint32Array(1))[0],edits:{},pos:[127.5,15.62,198.5],pitch:-.14,yaw:3.43};data.worlds.unshift(w);selectedWorld072=0;save();launch(w)}
// Explore only visited chunks; pan, zoom and mark a saved location.
let map072=null;
function mapView(){world.markers??=[];map072={x:cam.position.x,z:cam.position.z,zoom:1,point:null};showMap072()}
function showMap072(){panel('map','خريطة العالم','<div class="map-frame"><canvas id="map072" width="480" height="270"></canvas></div><div class="map-tools">'+btn('＋','zoomMap072(.5)')+btn('−','zoomMap072(2)')+btn('موقعي','centerMap072()')+btn('📍 حفظ نقطة','mapAdd072()','gold')+'</div><small id="mapInfo072">اسحب لتحريك الخريطة، والمس منطقة لاختيار نقطة.</small><div class="map-markers">'+world.markers.map((m,i)=>'<div>'+btn('📍 '+esc(m.name),'focusMarker072('+i+')')+btn('تتبع','trackMarker072('+i+')',world.activeMarker===i?'on':'')+btn('×','deleteMarker072('+i+')')+'</div>').join('')+'</div>');let c=$('map072'),drag=null;
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,a:map072.x,b:map072.z,id:e.pointerId}};
 c.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;let r=c.getBoundingClientRect();map072.x=drag.a-(e.clientX-drag.x)*480/r.width*map072.zoom;map072.z=drag.b-(e.clientY-drag.y)*270/r.height*map072.zoom;drawMap072()};
 c.onpointerup=e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6){let r=c.getBoundingClientRect();map072.point=[Math.floor(map072.x+((e.clientX-r.left)*480/r.width-240)*map072.zoom),Math.floor(map072.z+((e.clientY-r.top)*270/r.height-135)*map072.zoom)];drawMap072()}drag=null};c.onpointercancel=()=>drag=null;c.onwheel=e=>{e.preventDefault();zoomMap072(e.deltaY>0?2:.5)};drawMap072()}
function drawMap072(){let c=$('map072');if(!c||!map072)return;let g=c.getContext('2d'),{x,z,zoom,point}=map072,X=x-240*zoom,Z=z-135*zoom,step=5;g.fillStyle='#13292c';g.fillRect(0,0,480,270);for(let i=0;i<480;i+=step)for(let j=0;j<270;j+=step){let a=Math.floor(X+i*zoom),b=Math.floor(Z+j*zoom);if(!world.seen?.[region(a,b)])continue;let [h,k]=biomeTerrain(a,b),id=h<=12?27:(biomeMaterials[k]?.top??0);g.fillStyle=blocks[id]?.[2]||'#799957';g.fillRect(i,j,step,step)}
 let draw=(a,b,color,label)=>{let u=(a-X)/zoom,v=(b-Z)/zoom;if(u<0||u>480||v<0||v>270)return;g.fillStyle=color;g.beginPath();g.arc(u,v,4,0,Math.PI*2);g.fill();if(label&&g.fillText){g.font='12px Arial';g.fillText(label,u+7,v-4)}};for(let m of world.markers)if(m.realm===(world.realm||'main'))draw(m.pos[0],m.pos[2],'#ffd476',m.name);draw(cam.position.x,cam.position.z,'#fff','أنت');if(point)draw(point[0],point[1],'#ff7777','نقطة');$('mapInfo072').textContent=point?'النقطة المختارة: '+Math.round(point[0]-world.origin[0])+' / '+Math.round(point[1]-world.origin[2]):'اسحب لتحريك الخريطة، والمس منطقة لاختيار نقطة.'}
function zoomMap072(f){map072.zoom=clamp(map072.zoom*f,.25,32);drawMap072()}
function centerMap072(){map072.x=cam.position.x;map072.z=cam.position.z;map072.point=null;drawMap072()}
function mapAdd072(){if(world.markers.length>=32)return alert('الحد 32 علامة');let pos=map072.point||[cam.position.x,cam.position.z];if(!world.seen?.[region(...pos)])return alert('اختر منطقة زرتها سابقاً');let n=prompt('اسم النقطة','المنزل');if(n===null)return;world.markers.push({name:n.trim().slice(0,24)||'المنزل',pos:[pos[0],cam.position.y,pos[1]],realm:world.realm||'main'});world.activeMarker=world.markers.length-1;save();showMap072()}
function focusMarker072(i){let m=world.markers[i];if(!m)return;map072.x=m.pos[0];map072.z=m.pos[2];map072.point=[m.pos[0],m.pos[2]];drawMap072()}
function trackMarker072(i){world.activeMarker=world.activeMarker===i?null:i;save();showMap072()}
function deleteMarker072(i){world.markers.splice(i,1);world.activeMarker=null;save();showMap072()}
function drawWaypointHUD(p){
 markers89();const e=$('wayMarkerHUD');if(!e)return;
 const m=world.markers?.[world.activeMarker];
 if(!m||m.realm!==(world.realm||'main')){e.textContent='';return}
 const dx=m.pos[0]-p.x,dz=m.pos[2]-p.z,r=Math.hypot(dx,dz);
 const angle=Math.atan2(dx,-dz)+(cam?.rotation?.y||0);
 const arrow='↑↗→↘↓↙←↖'[(Math.round(angle*4/Math.PI)%8+8)%8];
 const label=(r<2?'✓ وصلت':arrow)+'  '+m.name+'  ·  '+Math.round(r)+' م';
 if(e.textContent!==label)e.textContent=label
}
function doorModel88(type,upper,open,facing,hinge){
 const metal=type===34,glass=type===36,c=metal?0x899ba6:glass?0x3f8188:type===31?0xa76e43:intColor(blocks[type][2]);
 const parts=[],dark=shadeRGB(c,-39),light=shadeRGB(c,26),sign=facing>=2?-1:1;
 function box(x,y,z,w,h,d,col){
  let a=open?hinge*(.41-z):x,b=sign*(open?-hinge*x:z-.41);
  if(open)[w,d]=[d,w];
  if(facing&1){[a,b]=[b,a];[w,d]=[d,w]}
  parts.push([.5+a,y,.5+b,w,h,d,col])
 }
 if(!glass)box(0,.5,0,.91,1,.084,c);
 if(upper&&!metal&&!glass)for(let side of [-1,1]){
  for(let j=-2;j<=2;j++)box(j*.083,.64-Math.abs(j)*.081,side*.078,.084,.081,.018,0x19585a);
  box(0,.48,side*.082,.078,.079,.021,0xf4c465);
  for(let j of [-1,1])box(j*.084,.40,side*.078,.084,.081,.018,0x19585a);
  box(0,.32,side*.078,.084,.081,.018,0x19585a);
 }
 if(upper&&metal)for(let side of [-1,1])for(let j of [-1,0,1])box(0,.54+j*.103,side*.085,.54,.052,.035,0x344651);
 for(let i of [-1,1]){
  box(i*.437,.5,0,.115,1,.12,dark);
  box(i*.426,.5,0,.064,1,.13,c);
  box(0,.5+i*.45,0,.77,.10,.12,dark);
  box(0,.5+i*.445,0,.76,.055,.13,light);
  box(hinge*.451,.5+i*.29,0,.078,.14,.145,metal?0x455866:0x704932)
 }
 if(glass){box(0,.5,0,.044,.82,.08,c);box(0,.52,0,.76,.043,.08,c);
  for(let j of [0,1,2])box(-.3+j*.055,.67+j*.055,0,.055,.055,.035,0xa8e9e9)}
 for(let side of [-1,1]){
  if(!glass)for(let i of [-1,1]){
   box(i*.183,.50,side*.047,.334,.734,.016,dark);
   box(i*.183,.50,side*.057,.278,.668,.015,light);
   box(i*.183,.50,side*.066,.238,.624,.01,c);
   if(metal)for(let j of [-1,1])box(i*.29,.5+j*.31,side*.074,.034,.034,.012,0xcddde1)
  }
  if(!upper){
   box(-hinge*.328,.83,side*.075,.089,.184,.021,0x42352b);
   box(-hinge*.328,.855,side*.100,.059,.06,.04,0xf5ca67);
   box(-hinge*.26,.855,side*.128,.19,.046,.038,0xe7ac47)
  }
 }
 return parts
}

let serverSchema072=4,socialFeatures076={},socialRows076=[],socialInvites076=[],socialLoaded076=false,profileTask076=null,socialTask076=null,searchTimer076,searchSeq076=0,friendWorking076=false;
function playerActivity077(){
 if(document.hidden)return {activity:'away'};
 if(world&&screenName!=='loading')return {activity:world.onlineId?'online':'solo',mode:world.mode};
 return {activity:'menu'};
}
async function ensureServerProfile072(){
 if(profileTask076)return profileTask076;
 profileTask076=(async()=>{
  let r;try{r=await rpc('profile',{name:playerName(),skin:data.outfit||0,...playerActivity077()})}catch(e){if(!/اسم مستخدم/.test(e.message))throw e;r=await rpc('profile',{name:'Player',skin:data.outfit||0,...playerActivity077()})}
  if(!r.profile?.publicId)throw Error('تعذر جلب معرّف اللاعب.');
  data.playerName=r.profile.name;data.publicPlayerId=r.profile.publicId;serverSchema072=r.schema>=6?6:r.schema===5?5:4;socialFeatures076=r.features||{};save();return r.profile;
 })();
 try{return await profileTask076}finally{profileTask076=null}
}
function incomingCount076(){return socialRows076.filter(f=>f.status==='pending'&&f.incoming).length}
function renderSocialCount076(){
 let n=incomingCount076()+socialInvites076.length;
 for(let id of ['friendBadge076','friendMenuCount076']){let e=$(id);if(e){e.hidden=!n;e.textContent=n?'🔔 '+n:''}}
 let e=$('friendIdentity');if(e)e.textContent=playerName()+' — ID: '+(data.publicPlayerId||'—');
 let p=$('profileId076');if(p)p.value=data.publicPlayerId||'';
}
function socialChanged076(m,notify=true){
 const before=new Set(socialRows076.filter(f=>f.status==='pending'&&f.incoming).map(f=>f.publicId));
 const oldInvites=new Set(socialInvites076.map(f=>f.publicId+':'+f.room));
 if(Array.isArray(m.friends))socialRows076=m.friends;
 if(Array.isArray(m.invites))socialInvites076=m.invites;
 const fresh=socialRows076.filter(f=>f.incoming&&f.status==='pending'&&!before.has(f.publicId)),newInvites=socialInvites076.filter(f=>!oldInvites.has(f.publicId+':'+f.room));
 if(notify&&(fresh.length||newInvites.length)&&socialLoaded076){if(playing&&$('note'))hint(fresh.length?'وصل طلب صداقة جديد من '+fresh[0].name:'دعوة عالم من '+newInvites[0].name,5000);else if(screenName==='friendDirectory')netStatus('وصل طلب جديد.');sound(620,.15)}
 socialLoaded076=true;renderSocialCount076();if(screenName==='friendDirectory')drawFriends072(socialRows076)
}
async function refreshFriends076(visible=false){
 if(socialTask076)return socialTask076;
 socialTask076=(async()=>{
  try{await ensureServerProfile072();if(serverSchema072<5)throw Error('يلزم تحديث السيرفر لتفعيل الأصدقاء.');
   const r=await rpc('friend_list');socialChanged076(r);if(visible&&screenName==='friendDirectory')netStatus(socialFeatures076.friendsSearch?'اكتب 3 أحرف أو أكثر للبحث.':'يمكن الإضافة بالاسم الكامل أو ID؛ البحث الذكي يتطلب تحديث السيرفر.');
   return true
  }catch(e){if(visible&&(screenName==='friendDirectory'||screenName==='friends'))netStatus(e.message);return false}
 })();try{return await socialTask076}finally{socialTask076=null}
}
async function copyId076(text=data.publicPlayerId){
 if(!text)return;
 try{await navigator.clipboard.writeText(text)}catch(e){let input=document.createElement('textarea');input.value=text;input.style.position='fixed';input.style.opacity='0';document.body.appendChild(input);input.select();let ok=document.execCommand('copy');input.remove();if(!ok)return prompt('انسخ هذا المعرّف',text)}
 if($('onlineStatus'))netStatus('تم نسخ المعرّف.');else if($('profileStatus076'))$('profileStatus076').textContent='تم النسخ.'
}
async function shareId076(text=data.publicPlayerId){if(!text)return;try{if(navigator.share){await navigator.share({text});return}}catch(e){if(e.name==='AbortError')return}await copyId076(text)}
async function friendDirectory(){
 clearTimeout(searchTimer076);searchSeq076++;panel('friendDirectory','الأصدقاء وطلبات الصداقة','<div class="social-profile076"><small id="friendIdentity"></small>'+btn('نسخ ID','copyId076()')+btn('مشاركة ID','shareId076()')+'</div><div class="social-search076"><input id="friendTarget" placeholder="اكتب أول 3 أحرف من الاسم أو ID" maxlength="24" dir="auto" autocomplete="off" oninput="friendSearch076(this.value)" onkeydown="if(event.key===\'Enter\')doFriend072(\'friend_request\')">'+btn('إرسال بالاسم الكامل / ID','doFriend072("friend_request")','gold')+'</div><p id="onlineStatus" class="server-status" aria-live="polite">جارٍ الاتصال بالخادم…</p><div id="searchMatches076" class="social-list076"></div><div id="friendRows"></div><div class="row">'+btn('تحديث القائمة','refreshFriends076(true)')+'</div>');
 renderSocialCount076();drawFriends072(socialRows076);await refreshFriends076(true)
}
function socialRow076(f,actions){
 let row=document.createElement('div');row.className='social-row076';
 let img=document.createElement('img');img.alt='';try{img.src=avatarImage075(Number.isInteger(f.skin)?f.skin:0,.55,56,64)}catch{}row.append(img);
 let text=document.createElement('div');text.className='social-name076';let name=document.createElement('b');name.textContent=f.name;let status=document.createElement('small');status.textContent=(f.online?'● متصل':'○ غير متصل')+(f.publicId?' · '+f.publicId:'');if(f.online)status.className='online076';text.append(name,status);row.append(text);
 for(let [label,action] of actions){let b=document.createElement('button');b.textContent=label;b.onclick=action;row.append(b)}return row
}
function drawFriends072(friends){
 let e=$('friendRows');if(!e)return;e.innerHTML='';
 let sections=[['طلبات الصداقة الواردة',friends.filter(f=>f.status==='pending'&&f.incoming)],['طلباتي المرسلة',friends.filter(f=>f.status==='pending'&&!f.incoming)],['أصدقائي',friends.filter(f=>f.status==='accepted')],['المحظورون',friends.filter(f=>f.status==='blocked')]];
 for(let [title,rows] of sections){if(title==='المحظورون'&&!rows.length)continue;let head=document.createElement('h3');head.textContent=title+' ('+rows.length+')';e.append(head);if(!rows.length){let small=document.createElement('small');small.textContent='لا يوجد';e.append(small)}
  for(let f of rows){let actions=f.status==='accepted'?[['إزالة',()=>doFriend072('friend_remove',f.publicId)],['حظر',()=>doFriend072('friend_block',f.publicId)]]:f.status==='pending'&&f.incoming?[['قبول',()=>doFriend072('friend_accept',f.publicId)],['رفض',()=>doFriend072('friend_remove',f.publicId)]]:[[(f.status==='blocked'?'إلغاء الحظر':'إلغاء الطلب'),()=>doFriend072('friend_remove',f.publicId)]];
   if(f.status==='accepted'&&world?.onlineId&&socialFeatures076.invites)actions.unshift(['دعوة للعالم',()=>inviteFriend076(f.publicId)]);
   e.append(socialRow076(f,actions))
  }
 }
 if(socialInvites076.length){let h=document.createElement('h3');h.textContent='دعوات العوالم ('+socialInvites076.length+')';e.append(h);for(let f of socialInvites076){e.append(socialRow076({...f,name:f.name+' · '+f.roomName},[['انضمام',()=>acceptInvite076(f)],['رفض',()=>dismissInvite076(f)]]))}}
}
function friendSearch076(q){
 clearTimeout(searchTimer076);let seq=++searchSeq076,e=$('searchMatches076');if(!e)return;e.innerHTML='';
 if([...q.trim()].length<3)return;
 if(!socialFeatures076.friendsSearch){e.textContent='حدّث السيرفر للبحث بأول ثلاثة أحرف.';return}
 searchTimer076=setTimeout(async()=>{try{let r=await rpc('friend_search',{query:q.trim()});if(seq!==searchSeq076||screenName!=='friendDirectory'||!$('searchMatches076'))return;e=$('searchMatches076');e.innerHTML='';let h=document.createElement('h3');h.textContent='نتائج البحث ('+r.players.length+')';e.append(h);
  for(let f of r.players){let label=f.status==='accepted'?'صديق بالفعل':f.status==='pending'?'طلب موجود':null;let actions=label?[]:[['إضافة صديق',()=>doFriend072('friend_request',f.publicId)]];let row=socialRow076(f,actions);if(label){let sm=document.createElement('small');sm.textContent=label;row.append(sm)}e.append(row)}
  if(!r.players.length){let n=document.createElement('small');n.textContent='لا يوجد اسم مطابق.';e.append(n)}
 }catch(e){if(seq===searchSeq076&&screenName==='friendDirectory')netStatus(e.message)}},350)
}
async function doFriend072(action,target){
 if(friendWorking076)return;let v=target||$('friendTarget')?.value.trim();if(!v)return netStatus('أدخل الاسم أو ID.');
 friendWorking076=true;
 try{await ensureServerProfile072();let r=await rpc(action,{target:v});socialChanged076(r,false);netStatus(action==='friend_request'?'تم إرسال طلب الصداقة.':action==='friend_accept'?'تم قبول طلب الصداقة.':'تم حفظ التغيير.');let input=$('friendTarget');if(input&&input.value.trim().length>=3)friendSearch076(input.value)}catch(e){netStatus(e.message)}finally{friendWorking076=false}
}
async function inviteFriend076(target){
 if(!world?.onlineId)return;try{let r=await rpc('friend_invite',{target,room:world.onlineId});socialChanged076(r,false);netStatus('تم إرسال دعوة العالم.')}catch(e){netStatus(e.message)}
}
async function dismissInvite076(f){try{let r=await rpc('friend_invite_dismiss',{target:f.publicId,room:f.room});socialChanged076(r,false)}catch(e){netStatus(e.message)}}
function acceptInvite076(f){if(world?.onlineId){save();leaveOnline();world=null}joinServerForm();$('joinId').value=f.room;if(f.private)netStatus('اطلب كلمة المرور من صاحب العالم.');else netStatus('اضغط دخول للانضمام.')}
// 0.7.3 — additive IDs; all prior save IDs remain unchanged.
const first073=blocks.length, flowers073=[],flowerColors073=new Map([[38,0xe9bb45]]);
const flora073=[['أقحوان',0xf5ebd6],['خشخاش',0xb84441],['خزامى',0x8866a9],['زنبق',0xf5a7c7],['برسيم',0xe8c24b],['سوسن',0x5c71bb],['زهرة نحاسية',0xd88448],['جرس أزرق',0x70c9dd],['قطيفة',0xf38f33],['زهرة قمرية',0xc5cfff],['وردة برية',0xb95485],['نجمة المرج',0xf4d16e]];
for(let [n,c] of flora073){let id=materialAdd(n,'Wildflower '+flowers073.length,cssColor(c),true,{kind:'flower'});flowers073.push(id);flowerColors073.set(id,c)}
function isFlower073(id){return flowerColors073.has(id)}
function flowerParts073(id){let c=flowerColors073.get(id),p=[[.5,.23,.5,.055,.46,.055,0x457a39],[.38,.14,.5,.22,.07,.12,0x66974c],[.61,.28,.5,.19,.075,.10,0x78a55a],[.5,.50,.5,.11,.08,.11,0xe5b452]];
 for(let [x,z] of [[.36,.5],[.64,.5],[.5,.36],[.5,.64]])p.push([x,.49,z,.13,.075,.13,c]);p.push([.5,.54,.5,.08,.055,.08,0xffd87b]);return p}
function anvilParts073(){return [[.5,.09,.5,.86,.18,.66,0x3e474f],[.5,.22,.5,.68,.12,.48,0x59626b],[.5,.43,.5,.34,.36,.38,0x454e57],[.5,.68,.5,.92,.19,.57,0x687680],[.16,.65,.5,.24,.13,.36,0x788791],[.87,.67,.5,.24,.12,.29,0x79858e],[.5,.79,.5,.72,.045,.54,0x9ca6a8]]}
const metals073=new Map();for(let [id,n] of [[18,'الفحم'],[53,'الحديد'],[54,'النحاس'],[55,'الذهب'],[56,'الفضة'],[58,'الألمنيوم'],[22,'الزمرد'],[23,'الألماس'],[64,'البلور']]){let b=materialAdd('كتلة '+n,'Compressed '+blocks[id][1],blocks[id][2],true,{kind:'metal'});metals073.set(id,b);recipes.push([b,1,id,9],[id,9,b,1])}
const ironBlock073=metals073.get(53),flint073=materialAdd('صوان','Flint','#6b7177',false,{kind:'ore'}),nameTag073=materialAdd('بطاقة تسمية','Name plate','#c7aa72',false,{kind:'item'}),saddle073=materialAdd('سرج','Saddle','#874f34',false,{kind:'item'}),upgradeBook073=materialAdd('كتاب صقل الأدوات','Tool refinement book','#926fae',false,{kind:'item'});
recipes.push([flint073,1,3,2],[adventureItems.igniter,1,flint073,1,53,1],[nameTag073,1,50,2,63,1],[saddle073,1,63,3,53,2],[upgradeBook073,1,37,1,64,1]);
function legacyBlend073(x,z){let [h,b]=biomeTerrain(x,z);if(world.onlineId)return [h,b];let a=Math.max(0,Math.min(255,x)),c=Math.max(0,Math.min(255,z)),d=Math.hypot(x-a,z-c);if(d>=40)return [h,b];let q=d/40;q=q*q*(3-2*q);return [Math.round(groundLevel(a,c)*(1-q)+h*q),b]}
function icon073(id){if(!isFlower073(id)&&id!==E.anvil&&![nameTag073,saddle073,flint073,upgradeBook073,adventureItems.igniter].includes(id)&&!Array.from(metals073.values()).includes(id))return null;
 let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d');const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},poly=(p,col)=>{g.fillStyle=col;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 if(id===nameTag073){poly([[9,15],[41,7],[59,25],[44,56],[8,43]],'#a87e47');poly([[12,17],[40,11],[54,25],[42,50],[12,39]],'#e8ca90');rect(38,17,7,7,'#463c31');rect(17,30,22,3,'#846540')}
 else if(id===saddle073){poly([[8,40],[15,15],[33,20],[48,13],[56,41],[42,52],[19,51]],'#8b5034');rect(15,35,34,8,'#c79856');rect(20,43,7,16,'#594333');rect(39,44,7,15,'#594333')}
 else if(id===adventureItems.igniter){rect(10,20,34,33,'#48545d');rect(15,25,24,23,'#9aa3a7');rect(20,30,14,13,'#263039');poly([[35,43],[45,3],[57,8],[49,45]],'#5a5251');rect(42,23,11,4,'#e6b151')}
 else if(id===flint073){poly([[7,40],[18,10],[44,7],[58,30],[38,54],[16,52]],'#535c61');poly([[18,10],[44,7],[41,28],[7,40]],'#a5aeb0')}
 else if(id===upgradeBook073){rect(10,9,42,45,'#443451');rect(13,11,36,38,'#956fb0');rect(17,45,33,5,'#eddcc9');rect(27,16,8,26,'#d7b86f')}
 else {let parts=isFlower073(id)?flowerParts073(id):id===E.anvil?anvilParts073():[[.5,.5,.5,.92,.92,.92,parseInt(blocks[id][2].slice(1),16)]];let proj=(x,y,z)=>[32+(x-z)*26,46+(x+z-1)*13-y*35];
 for(let [x,y,z,w,h,d,co] of parts.slice().sort((a,b)=>a[0]+a[2]+a[1]-b[0]-b[2]-b[1])){let a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,t=y+h/2,u=y-h/2,cl=cssColor(co);poly([proj(a,t,r),proj(b,t,r),proj(b,u,r),proj(a,u,r)],mixColor(cl,'#20272d',.25));poly([proj(b,t,l),proj(b,t,r),proj(b,u,r),proj(b,u,l)],mixColor(cl,'#172a36',.4));poly([proj(a,t,l),proj(b,t,l),proj(b,t,r),proj(a,t,r)],mixColor(cl,'#ffffff',.19))}}
 return c.toDataURL()
}
// Each source has a small bounded flow queue, persisted in the active realm and only touches empty cells.
let flowTimer073=0;
function flowState073(){world.flow073??={};return world.flow073[world.realm||'main']??={}}
function removeFlow073(root){let state=flowState073(),s=state[root];if(!s)return;for(let k of Object.keys(s.cells))if(readKey(k)===s.id)change(...unpack(k),-1);delete state[root]}
// Each cell belongs to its own realm. Natural liquids have no distance entry.
let sim93,internal93=false
function water93(){
 let realm=world.realm||'main'
 if(sim93?.w===world&&sim93.realm===realm)return sim93
 let levels=(world.level93??={})[realm]??={},pending=(world.pending93??={})[realm]??={}
 sim93={w:world,realm,levels,pending,q:new Set(Object.keys(pending)),tick:0}
 let old=world.flow073?.[realm]
 if(old){for(let [root,s] of Object.entries(old))for(let [k,n] of Object.entries(s.cells||{})){
 if(k!==root&&readKey(k)===s.id)levels[k]=n||.1
 enqueue93(...unpack(k))
 }delete world.flow073[realm]}
 return sim93
}
function enqueue93(x,y,z){
 if(!inside(x,y,z)||y<=worldBottom())return
 let k=String(key(x,y,z));sim93.q.add(k);sim93.pending[k]=1
}
function wake93(x,y,z){
 enqueue93(x,y,z)
 for(let [a,b,c] of sixDirs)enqueue93(x+a,y+b,z+c)
}
function editFluid93(x,y,z,id,old){
 if(internal93||world.onlineId||old===id)return
 let k=key(x,y,z),wet=world.props89?.[k]?.wet
 if(old===27&&['steps','slab','vertical'].includes(extras89.get(id)))wet=true
 if(wet&&id===-1)id=27
 if([27,28].includes(old)||[27,28].includes(id)||id===-1||sixDirs.some(([u,v,w])=>[27,28].includes(get(x+u,y+v,z+w)))){
 let sim=water93();delete sim.levels[k];wake93(x,y,z)
 }
 return id
}
function fluidTap073(h,id){
 if(world.onlineId||![27,28,69,70,71].includes(id))return false
 let target=get(...h.a),k=key(...h.a),wet=world.props89?.[k]?.wet
 if(id===69){
 if(!wet&&![27,28].includes(target))return false
 let t=wet?27:target
 if(!creative()){let bak=JSON.stringify(world.slots);if(!take(69)||!add(t===27?70:71)){world.slots=JSON.parse(bak);return true}}
 if(wet){delete world.props89[k].wet;dirty.add(region(h.a[0],h.a[2]))}else change(...h.a,-1)
 }else{
 let t=id===70||id===27?27:28,p=h.prev,log=t===27&&['slab','vertical','steps'].includes(extras89.get(target))
 if(!log&&(!p||!inside(...p)||p[1]<=worldBottom()||!mayEdit(p[0],p[2])||![-1,55-t].includes(get(...p))))return true
 if(!creative()){let bak=JSON.stringify(world.slots);if(!take(id)||id>=70&&!add(69)){world.slots=JSON.parse(bak);return true}}
 if(log){((world.props89??={})[k]??={}).wet=true;dirty.add(region(h.a[0],h.a[2]))}
 else change(...p,get(...p)===55-t?specialBlocks.deepObsidian:t)
 }
 hotbar();save();return true
}
function fluidStep073(p,budget=100){
 if(!world||world.onlineId)return 0
 let sim=water93(),{levels,q,pending}=sim,changed=0
 sim.tick++
 for(let k of Array.from(q).slice(0,budget)){
  q.delete(k);delete pending[k]
  let [x,y,z]=unpack(k),id=get(x,y,z),level=levels[k]
  if(!mayEdit(x,z))continue
  if(id!==-1&&id!==27&&id!==28){
   if(['steps','slab','vertical'].includes(extras89.get(id))&&!world.props89?.[k]?.wet&&sixDirs.some(([a,b,c])=>b>=0&&get(x+a,y+b,z+c)===27)){
    ((world.props89??={})[k]??={}).wet=true;dirty.add(region(x,z));changed++
   }
   continue
  }
  if(id===28&&sixDirs.some(([a,b,c])=>get(x+a,y+b,z+c)===27)){change(x,y,z,level==null?specialBlocks.deepObsidian:6);changed++;continue}
  if(id!==-1&&level==null)continue
  let next=-1,best=Infinity,above=get(x,y+1,z)
  if(above===27||above===28){next=above;best=.1}
  else for(let [a,,c] of mechanicsDirs){
   let u=x+a,v=z+c,t=get(u,y,v)
   if(t!==27&&t!==28)continue
   let n=levels[key(u,y,v)]||0
   if([-1,t].includes(get(u,y-1,v)))continue
   n=Math.floor(n)+1
   if(n<best&&n<=(t===27?7:4)){best=n;next=t}
  }
  if(next===id&&(id===-1||best===level))continue
  if((next===28||id===28)&&sim.tick%3){enqueue93(x,y,z);continue}
  internal93=true;try{change(x,y,z,next)}finally{internal93=false}
  if(next===-1)delete levels[k];else levels[k]=best
  wake93(x,y,z);changed++
 }
 return changed
}
function clockWater93(dt,p){
 flowTimer073+=dt;if(flowTimer073<.16)return;flowTimer073=0
 if(fluidStep073(p)&&(!sim93.q.size||sim93.tick%15===0))save()
}
function wetMesh93(group,id,x,y,z,X,Z,pp){
 if(!world.props89?.[key(x,y,z)]?.wet)return
 for(let a of [.25,.75])for(let b of [.25,.75])for(let c of [.25,.75]){
 if(pp.some(([i,j,k,w,h,d])=>Math.abs(a-i)<w/2&&Math.abs(b-j)<h/2&&Math.abs(c-k)<d/2))continue
 let g=new T.BoxGeometry(.5,.5,.5);g.setAttribute('color',new T.BufferAttribute(new Float32Array(72).fill(1),3))
 let m=new T.Mesh(g,materials[27]);m.position.set(x-X+a,y+b,z-Z+c);group.add(m)
 }
}
function fluidTick073(dt,p){clockWater93(dt,p)}
// Per-villager trade progression, stock and safe inventory exchange.
const extraTrade073=[
 [[46,12,22,1],[48,10,22,1],[49,5,22,1],[57,6,22,2],[67,8,22,3]],
 [[18,12,22,1],[20,5,22,2],[53,6,22,3],[56,5,22,4],[metals073.get(53),1,22,5]],
 [[52,16,22,1],[87,1,22,2],[105,1,22,5],[120,1,22,10],[upgradeBook073,1,22,12]],
 [[63,8,22,1],[77,1,22,4],[+Object.keys(armorTypes)[4],1,22,6],[+Object.keys(armorTypes)[12],1,22,10],[+Object.keys(armorTypes).at(-1),1,22,18]],
 [[50,12,22,1],[37,1,22,2],[nameTag073,1,22,4],[upgradeBook073,1,22,9],[E.enchant,1,22,15]],
 [[59,6,22,1],[62,8,22,1],[60,5,22,2],[66,4,22,2],[61,3,22,4]],
 [[65,7,22,1],[62,6,22,1],[66,5,22,2],[newItems.fishing,1,22,5],[72,1,22,7]],
 [[6,20,22,1],[3,18,22,1],[9,12,22,2],[15,8,22,4],[specialBlocks.basalt,12,22,5]],
 [[52,20,22,1],[75,16,22,2],[74,1,22,5],[76,1,22,7],[upgradeBook073,1,22,10]],
 [[51,10,22,1],[18,8,22,1],[newItems.healing,1,22,3],[newItems.swiftness,1,22,5],[newItems.ward,1,22,9]],
 [[40,8,22,1],[woolIds[1],5,22,2],[carpetIds[1],6,22,2],[bedIds[1],1,22,4],[saddle073,1,22,8]],
 [[50,10,22,1],[52,16,22,1],[17,4,22,2],[blueLantern,2,22,4],[mechanicsIds.waystone,1,22,12]]
];
function tradeTier073(x){return x>=28?5:x>=16?4:x>=8?3:x>=3?2:1}
function traderState073(a){world.tradeState??={};let day=Math.floor(world.clock/360),s=world.tradeState[a.i]??={day,xp:0,stock:{}};if(s.day!==day){s.day=day;s.stock={}}s.stock??={};return s}
function traderRows073(a){let base=professions[a.profession][2],extra=extraTrade073[a.profession];return [...base.map(r=>({pay:r[2],amount:r[3],give:r[0],qty:r[1],level:1})),...extra.flatMap((r,i)=>[{pay:r[0],amount:r[1]+(i>1?1:0),give:22,qty:1,level:i+1},{pay:22,amount:r[3]+1,give:r[0],qty:r[1],level:i+1}])].filter(r=>blocks[r.pay]&&blocks[r.give]&&(!world.onlineId||r.pay<first073&&r.give<first073))}
function tradeProfession(a){assignProfession(a);activeTrader=a;let s=traderState073(a),level=tradeTier073(s.xp),rows=traderRows073(a);a.tradeRows073=rows;panel('profession','سوق القرية · '+professions[a.profession][0],'<p>رتبة '+['مبتدئ','متدرّب','حرفي','خبير','معلّم'][level-1]+' · '+s.xp+' خبرة تجارية</p><div class="trade073">'+rows.map((r,i)=>'<div>'+icon(r.pay)+' '+r.amount+' '+blockName(r.pay)+' ⇄ '+icon(r.give)+' '+r.qty+' '+blockName(r.give)+' '+(r.level>level?'🔒 رتبة '+r.level:(s.stock[i]||0)>=4?'نفد اليوم':btn('مقايضة','exchange073('+i+')','gold'))+'</div>').join('')+'</div>')}
function exchange073(i){let a=activeTrader,r=a?.tradeRows073?.[i];if(!a||!r)return false;let s=traderState073(a);if(r.level>tradeTier073(s.xp)||(s.stock[i]||0)>=4||count(r.pay)<r.amount)return false;let bak=JSON.stringify(world.slots);if(!take(r.pay,r.amount)||!(creative()?pickupGroundStack([r.give,r.qty,0]):add(r.give,r.qty))){world.slots=JSON.parse(bak);return false}s.xp++;s.stock[i]=(s.stock[i]||0)+1;save();hotbar();tradeProfession(a);return true}
// Anvil: one selected stack, optional repair material or upgrade book, and a name.
let anvilFrom073=-1,anvilWith073=-1,anvilName073='';
function anvilPanel073(){let s=world.slots[anvilFrom073],m=world.slots[anvilWith073];panel('anvil073','سندان الحرفي','<div class="anvil073"><div>القطعة '+(s?icon(s[0])+esc(s[3]||blockName(s[0])):'اختر من الحقيبة')+'</div><div>المادة '+(m?icon(m[0])+blockName(m[0]):'اختيارية')+'</div></div><input id="anvilName073" maxlength="24" placeholder="اسم جديد (اختياري)" value="'+esc(anvilName073).replaceAll('"','&quot;')+'" oninput="anvilName073=this.value"><div>'+btn('إصلاح / تسمية / صقل · 5 XP','applyAnvil073()','gold')+btn('إعادة الاختيار','anvilFrom073=anvilWith073=-1;anvilName073="";anvilPanel073()')+'</div><div class="anvil-bag073">'+world.slots.map((q,i)=>btn(q?icon(q[0])+q[1]:'·','selectAnvil073('+i+')',i===anvilFrom073||i===anvilWith073?'on':'')).join('')+'</div>')}
function selectAnvil073(i){if(!world.slots[i])return;if(anvilFrom073<0||anvilWith073>=0){anvilFrom073=i;anvilWith073=-1;anvilName073=world.slots[i][3]||''}else if(i!==anvilFrom073)anvilWith073=i;anvilPanel073()}
function applyAnvil073(){let s=world.slots[anvilFrom073],m=world.slots[anvilWith073],name=anvilName073.trim().slice(0,24),g=gear[s?.[0]],eligible=s&&(g||armorTypes[s[0]]||s[0]===nameTag073);if(!eligible||s[1]!==1||!creative()&&world.xp<5)return hint('اختر أداة أو بطاقة تسمية وتأكد من وجود 5 XP'),false;
 let repair=!!(g&&m&&(m[0]===s[0]||m[0]===g.mat||m[0]===53)),upgrade=!!(g&&m?.[0]===upgradeBook073);if(m&&!repair&&!upgrade)return hint('مادة غير مناسبة'),false;if(!repair&&!upgrade&&!name)return false;
 if(repair)s[2]=Math.max(0,(s[2]||0)-Math.ceil(g.max*.65));if(upgrade){ensureEquipment();let u=world.upgrades[s[0]]??={};u.durable=Math.min(5,(u.durable||0)+1)}
 if((repair||upgrade)&&!creative()&&--m[1]<=0)world.slots[anvilWith073]=null;if(name)s[3]=name;if(!creative())world.xp-=5;anvilFrom073=anvilWith073=-1;anvilName073='';save();hotbar();anvilPanel073();return true}
// Original bird models and better proportioned quadrupeds; all existing rigs retained for other species.
function creature073(type){
 if(type==='fish')return fish074();
 if(!['parrot','horse','camel','dog','cat'].includes(type))return null;
 let o=new T.Group(),m=(x,y,z,w,h,d,c)=>cube(o,x,y,z,w,h,d,c);
 if(type==='parrot'){m(0,.29,0,.24,.34,.30,0x45966f);m(0,.56,.11,.24,.23,.22,0xe6b94c);m(0,.52,.245,.11,.11,.12,0x65514b);
  for(let i of [-1,1]){m(i*.09,.59,.22,.045,.045,.025,0x202c36);m(i*.07,.04,.05,.05,.08,.09,0x776b59);let g=new T.Group();g.position.set(i*.13,.34,0);o.add(g);cube(g,i*.04,-.05,-.03,.095,.25,.28,0x407ca2);o.userData.motionRig??=[];o.userData.motionRig.push({joint:g,kind:'wing',phase:i})}
  m(0,.18,-.21,.12,.12,.32,0x345d8a);return o
 }
 let tall=['horse','camel'].includes(type),camel=type==='camel',cat=type==='cat',coat=camel?0xc6a06d:type==='horse'?0x82563e:cat?0xb7a090:0x9b7756,light=camel?0xe0c194:type==='horse'?0xbb8960:0xe9d9c0,dark=0x493a33,h=tall?1.06:.48,len=tall?1.35:.81;
 m(0,h,0,tall?.66:.43,tall?.64:.40,len,coat);m(0,h-.19,0,tall?.55:.35,.16,len*.85,light);
 if(camel)m(0,1.52,-.13,.53,.44,.55,coat);
 let neck=tall?(camel?.87:.65):.26,headY=h+neck,headZ=len*.49;
 m(0,h+neck*.47,headZ,.28,neck,.28,coat);m(0,headY,headZ+.11,tall?.46:.34,tall?.37:.30,.38,coat);m(0,headY-.09,headZ+.33,.28,.18,.19,light);
 for(let i of [-1,1]){m(i*.13,headY+.07,headZ+.30,.065,.065,.033,0x242729);m(i*.14,headY+.25,headZ+.04,.105,tall?.19:.14,.11,coat);m(i*.14,headY+.25,headZ+.10,.055,.10,.018,light)}
 m(0,headY-.045,headZ+.43,.10,.065,.035,dark);
 if(type==='horse'){m(0,1.60,headZ-.19,.18,.48,.15,dark);m(0,1.93,headZ+.01,.23,.09,.19,dark)}
 let tail=m(0,h+.07,-len*.66,.12,tall?.48:.12,tall?.17:.38,dark);tail.rotation.x=tall?.48:-.55;
 let rig=[];for(let i of [-1,1])for(let j of [-1,1]){let l=tall?.88:.32,g=new T.Group();g.position.set(i*(tall?.24:.15),l,j*len*.31);o.add(g);cube(g,0,-l*.25,0,tall?.17:.105,l*.50,.18,coat);let knee=new T.Group();knee.position.y=-l*.50;g.add(knee);cube(knee,0,-l*.21,0,tall?.12:.08,l*.42,.12,light);cube(knee,0,-l*.45,.025,tall?.20:.13,l*.12,.21,dark);rig.push({joint:g,knee,kind:'leg',phase:i*j})}
 o.userData.motionRig=rig;return o
}
const rideKinds073=new Set(['horse','camel','alpaca','dino','dragon']),birdKinds073=new Set(['parrot','owl']);
function companionMap073(){world.companions073??={};return world.companions073[world.realm||'main']??={}}
function rememberCreature073(a){if(a.evil)return;let r=companionMap073();if(!r[a.i]&&Object.keys(r).length>=32)return;r[a.i]={kind:a.kind,pos:a.obj.position.toArray(),hp:a.hp,id:a.i}}
function creatureInteract073(a,id){if(a.evil)return false;
 if(id===nameTag073){if(world.onlineId)return hint("تسمية الحيوانات متاحة في الفردي"),true;let s=world.slots[world.slot];if(!s[3])return hint('اكتب الاسم في السندان أولاً'),true;world.named073??={};world.named073[a.i]=s[3];setNameTag(a.obj,s[3]);rememberCreature073(a);if(!creative())world.slots[world.slot]=null;save();hotbar();return true}
 if(a.kind==='merchant')return false;if(world.onlineId)return false;
 let ride=rideKinds073.has(a.kind),bird=birdKinds073.has(a.kind),pet=world.pets[a.i];
 if((ride||bird||['dog','cat','rabbit','fox'].includes(a.kind))&&[46,47,59,65].includes(id)){
  let ok=ride?[46,47].includes(id):bird?id===46:a.kind==='cat'?id===65:['dog','fox'].includes(a.kind)?id===59:id===47;
  if(!ok)return hint('قدّم الطعام المناسب لهذا الحيوان'),true;if(!take(id))return true;world.tame073??={};let n=world.tame073[a.i]=(world.tame073[a.i]||0)+1;
  if(n>=2||pet){world.pets[a.i]=true;a.hp=Math.max(a.hp,6);rememberCreature073(a);hint('♥ أصبح رفيقك')}else hint('أطعمه مرة أخرى للترويض');hotbar();save();return true
 }
 if(ride&&pet&&(id==null||id===saddle073)){if(world.ride)return hint('انزل من المركبة الحالية أولاً'),true;
  world.saddle073??={};if(id===saddle073&&!world.saddle073[a.i]){if(!take(id))return true;world.saddle073[a.i]=true}
  if(!world.saddle073[a.i])return hint('ضع سرجاً على الحيوان'),true;
  world.ride=a.kind;world.mount073=a.i;if(a.kind==='dragon'){fly=true;world.flying=true}a.obj.visible=false;rememberCreature073(a);save();hotbar();return true
 }
 if(bird&&pet&&id==null){world.shoulders073??=[];if(world.shoulders073.includes(a.i))return true;if(world.shoulders073.length>=2)return hint('الكتفان ممتلئان'),true;world.shoulders073.push(a.i);rememberCreature073(a);a.obj.visible=false;hint('الطائر على كتفك');save();return true}
 return false
}
function releaseMount073(){if(world.mount073==null)return;let a=actors.find(a=>a.i===world.mount073);if(a&&cam){a.obj.position.copy(cam.position);a.obj.position.y-=1.62;a.obj.position.x+=1;a.standY=Math.round(a.obj.position.y);a.obj.visible=true;rememberCreature073(a)}delete world.mount073}
function restoreCompanions073(){if(world.onlineId)return;for(let r of Object.values(companionMap073())){if(world.dead[r.id])continue;let a=actors.find(a=>a.i===r.id);if(!a){let obj=model(r.kind);obj.position.fromArray(r.pos);scene.add(obj);a={kind:r.kind,i:r.id,obj,hp:r.hp||6,evil:false,cool:0,start:obj.position.clone()};actors.push(a)}if(world.named073?.[a.i])setNameTag(a.obj,world.named073[a.i])}}
let shoulderKey073='',shoulderModels073=[],companionTimer073=0;
function companionsTick073(dt,p){if(!world||world.onlineId)return;let ss=world.shoulders073||[],sig=ss.join('|')+'|'+world.seed;if(avatar&&(sig!==shoulderKey073||shoulderModels073.some(o=>o.parent!==avatar))){for(let o of shoulderModels073)o.parent?.remove(o);shoulderModels073=[];shoulderKey073=sig;for(let [n,id] of ss.entries()){let r=companionMap073()[id];if(!r||world.dead[id])continue;let o=model(r.kind);o.scale.multiplyScalar(r.kind==='owl'?.43:.76);o.position.set(n?.43:-.43,1.42,.015);avatar.add(o);shoulderModels073.push(o)}}
 companionTimer073+=dt;if(companionTimer073<2)return;companionTimer073=0;for(let a of actors){if(a.gone){delete companionMap073()[a.i];continue}if(world.pets[a.i]||world.named073?.[a.i])rememberCreature073(a)}}
function releaseBirds073(){for(let id of world.shoulders073||[]){let a=actors.find(a=>a.i===id);if(a){a.obj.position.copy(cam.position);a.obj.position.y-=1.5;a.obj.position.x+=1.2;a.obj.visible=true;a.standY=Math.round(a.obj.position.y);rememberCreature073(a)}}world.shoulders073=[];save();hint('تم إنزال الطيور')}

const packs073=[["التكنولوجيا والآلات", 450, ["industry", "lumina", "railpack", "torchpack", "glasscraft", "fencepack", "stairpack", "bagcraft", "quickpick", "quickaxe", "quickspade", "orebonus", "stonebonus", "sandbonus", "lumberbonus"]], ["الحيوانات والمخلوقات", 350, ["rabbits", "foxes", "goats", "deer", "ducks", "bears", "owls", "turtles", "boars", "alpacas", "dinos", "dragons"]], ["النقل والمركبات", 350, ["cars", "trains", "planes", "horsespeed", "boatspeed", "aircraftspeed", "boatcraft", "swiftwalk", "sprinter", "swimmer", "highjump", "featherfall"]], ["الفضاء", 500, ["realm_lunar", "realm_ironplanet", "realm_stormsky", "realm_sector0", "realm_sector1", "realm_sector2", "realm_sector3", "realm_sector4", "realm_sector5", "realm_sector6"]], ["عوالم جديدة", 500, ["realm_frost", "realm_wildroot", "realm_sector7", "realm_sector8", "realm_sector9", "realm_sector10", "realm_sector11", "realm_sector12", "realm_sector13", "realm_sector14"]], ["الأسلحة والدروع والأدوات", 350, ["unbreaking", "longreach", "bowrange", "arrowkeep", "bladekeen", "archerpower", "thornboots", "fireguard", "shieldguard", "fightexp"]], ["الأثاث والبناء", 300, ["furniture", "timber", "stonework", "brickwork", "marblework", "slatework", "metalwork", "copperwork", "ceramicwork", "quartzwork"]], ["السحر والتطوير", 250, ["magic", "xpminer", "healboost", "deepbreath", "cavelight", "vividworld", "warmlight", "underseavision"]], ["الزراعة والطعام", 250, ["farm", "wheatfarm", "carrotfarm", "potatofarm", "melonfarm", "berryfarm", "harvestplus", "chef"]], ["الاستكشاف", 150, ["rancher", "woolfarmer", "eggfarmer", "rationing", "leafbonus"]]];
const modIndex073=new Map(baseMods.map((m,i)=>[m[0],i]));
function packOwned073(i){return !!data.allModsOwned||packs073[i][2].every(k=>ownedMod(modIndex073.get(k)))}
function packPrice073(i){let p=packs073[i];return Math.ceil(p[1]*p[2].filter(k=>!ownedMod(modIndex073.get(k))).length/p[2].length)}
function packApply073(i,on){if(world?.onlineId)return false;let p=packs073[i];if(!p||!packOwned073(i))return false;for(let k of p[2])setMod(modIndex073.get(k),on);return true}
function packAction073(i){trialWallet();if(!packOwned073(i)){let price=packPrice073(i);if(trialWallet()<price)return alert('الجواهر غير كافية');if(!confirm('شراء حزمة '+packs073[i][0]+' مقابل '+price+' جوهرة؟'))return;data.trialGems-=price;for(let k of packs073[i][2])data.trialOwned[k]=true;save()}
 if(!world?.onlineId){let on=!packs073[i][2].every(k=>modOn(k));packApply073(i,on);refreshModEffects();save()}modStore()}
function packsAll073(on){if(!world?.onlineId)themes93.forEach(t=>modsMap()[t.key]=on);if(world?.onlineId)return alert('المودات للفردي');let t=modsTarget();if(!on){t.allModsActive=false;t.activeBundles={};t.bundleRefs={};for(let k of Object.keys(modsMap(t)))delete modsMap(t)[k]}else for(let i=0;i<packs073.length;i++)if(packOwned073(i))packApply073(i,true);refreshModEffects();save();modStore()}
function packsBuy073(){trialWallet();let price=packs073.reduce((s,p,i)=>s+packPrice073(i),0);if(trialWallet()<price)return alert('الجواهر غير كافية');if(!confirm('شراء الحزم المتبقية مقابل '+price+' جوهرة؟'))return;data.trialGems-=price;for(let p of packs073)for(let k of p[2])data.trialOwned[k]=true;save();modStore()}
function modStore(){let gems=trialWallet();panel('mods','متجر المودات · 110 إضافات','<div class="wallet"><strong>💎 '+gems.toLocaleString('en-US')+'</strong>'+btn('شحن','shopScreen()')+btn('الأكواد','giftScreen()')+btn('السكنات','skinMarket()')+'</div><div class="mod-bulk">'+btn('تشغيل المملوك','packsAll073(true)')+btn('إيقاف الجميع','packsAll073(false)')+btn('شراء كل الحزم','packsBuy073()','gold')+'</div><p>عشرة مودات بناء مجانية · شغّل المود وابحث عن اسمه في حقيبة الإبداع.</p>'+store93()+'<h3>الحزم الأصلية</h3>'+packs073.map(([n,price,ids],i)=>'<details class="pack073"><summary><span class="packPic93">'+['⚙️','🦊','🚂','🪐','🏔️','🛡️','🏠','🔮','🌾','🗺️'][i]+'</span> '+n+' · '+ids.length+' إضافات</summary><p>'+ids.map(k=>oldCard93(k,i)).join(' ')+'</p>'+btn(packOwned073(i)?(ids.every(k=>modOn(k))?'إيقاف الحزمة':'تشغيل الحزمة'):'شراء '+packPrice073(i)+' 💎','packAction073('+i+')','gold')+'</details>').join(''))}
let skinRenderer073=null,skinScene073=null,skinHero073=null,skinCamera073=null,skinTurn073=0,skinSelected073=0;
function skinPreviewOld073(i){let s=skinOutfits[i];if(!s)return;skinSelected073=i;skinTurn073=0;panel('skinPreview073',s[0],'<div id="skinModel073" class="skinModel073"></div><div class="row">'+btn('تدوير يمين','rotateSkin073(.65)')+btn('تدوير يسار','rotateSkin073(-.65)')+'</div>'+btn(skinOwned(i)?'ارتداء':'شراء · 💎 '+s[4],'buySkin073('+i+')','gold')+btn('رجوع','skinMarket()'));
 let target=$('skinModel073');if(!target)return;try{if(!atlas)atlas=new T.BoxGeometry(1,1,1);if(!skinRenderer073){skinRenderer073=new T.WebGLRenderer({alpha:true,antialias:true});skinRenderer073.setSize(230,260);skinRenderer073.setPixelRatio(1)}
 skinScene073=new T.Scene();skinCamera073=new T.PerspectiveCamera(36,230/260,.1,30);skinCamera073.position.set(2.6,1.55,3.8);skinCamera073.lookAt(0,1,0);skinScene073.add(new T.HemisphereLight(0xffeedb,0x677d8b,2));let l=new T.DirectionalLight(0xffffff,1.4);l.position.set(3,5,4);skinScene073.add(l);skinHero073=model('hero');outfitModel(skinHero073,i);skinScene073.add(skinHero073);target.appendChild(skinRenderer073.domElement);rotateSkin073(0)}catch(e){target.textContent='تعذّر فتح المعاينة ثلاثية الأبعاد على الجهاز';}}
function rotateSkinOld073(a){if(!skinHero073||!skinRenderer073)return;skinTurn073+=a;skinHero073.rotation.y=skinTurn073;skinRenderer073.render(skinScene073,skinCamera073)}
function buySkin073(i){trialWallet();let s=skinOutfits[i];if(!s)return;if(!skinOwned(i)){if(trialWallet()<s[4])return alert('الجواهر غير كافية');if(!confirm('شراء '+s[0]+'؟'))return;data.trialGems-=s[4]}data.ownedOutfits??={};data.ownedOutfits[i]=true;data.outfit=i;equipSignature='';save();skinMarket()}
function modeMenu073(){if(!world||world.onlineId)return hint('تغيير نمط السيرفر من إعدادات مالكه');panel('mode073','نمط اللعب','<p>النمط الحالي: '+['البقاء','الإبداع','هاردكور','المشاهد'][world.mode]+'</p>'+['البقاء','الإبداع','المشاهد'].map((n,i)=>btn(n,'changeMode073('+[0,1,3][i]+')',world.mode===[0,1,3][i]?'on':'')).join('')+'<p>تظل المباني والجرد محفوظة. نمط الهاردكور يُحدد عند إنشاء العالم.</p>'+btn('رجوع','pauseExtras()'))}
function changeMode073(mode){if(!world||world.onlineId||![0,1,3].includes(mode))return false;if(world.mode===2&&!confirm('الخروج من الهاردكور بشكل دائم؟'))return false;if(mode!==world.mode){if(world.ride)dismount();world.mode=mode;fly=mode===3;world.flying=fly;vy=0;crouch=running=false;guarding=false;save()}hotbar();modeMenu073();return true}

// 0.7.4: shared creation controls, safe habitats, lean loot, and real texture previews.
const gameModes074=['البقاء','الإبداع','هاردكور','المشاهد'];
let createOnline074=false,createBusy074=false;
function createForm(i){let w=Number.isInteger(i)?data.worlds[i]:null;createOnline074=false;newWorldDraft={name:w?w.name+' - نسخة':'',mode:w?.mode??0,hard:w?.hard??0,type:w?.worldType||'natural',seed:w?String(w.seed):'',structures:w?.structures!==false,bonus:!!w?.bonusChest,password:'',allowCommands:!!w?.allowCommands079,difficulty:w?.difficulty079??(w?.hard?3:0)};newWorldTab='game';drawNewWorld072()}
function createServerForm(){createOnline074=true;newWorldDraft={name:'',mode:0,hard:0,type:'natural',seed:'',structures:true,bonus:false,password:''};newWorldTab='game';drawNewWorld072()}
function readNewWorld072(){let d=newWorldDraft;if(!d)return;for(let [id,k] of [['name','name'],['worldSeed','seed'],['newWorldType','type'],['serverPass','password']]){let el=$(id);if(el)d[k]=el.value}}
function action074(label,action,value='',cls=''){return '<button type="button" class="'+cls+'" data-create074="'+action+'" data-value074="'+attr(value)+'">'+label+'</button>'}
function drawNewWorld072(){let d=newWorldDraft;if(!d)return;if(!createOnline074){d.difficulty??=d.hard?3:0;if(d.mode===2){d.difficulty=3;d.hard=1;d.allowCommands=false}}let opt=(a,k)=>a.map((n,i)=>action074(n,k,i,i===d[k]?'on':'')).join('');
 panel(createOnline074?'createServer':'new',createOnline074?'إنشاء سيرفر':'إنشاء عالم جديد','<div class="new-tabs">'+action074('اللعبة','tab','game',newWorldTab==='game'?'on':'')+action074('العالم','tab','world',newWorldTab==='world'?'on':'')+'</div><div class="new-body">'+(newWorldTab==='game'?'<label>الاسم<input id="name" maxlength="30" placeholder="'+(createOnline074?'SirajCraft':'عالم جديد')+'"></label><label>نمط اللعب</label><div class="new-options">'+(createOnline074?opt(gameModes074,'mode'):action074((gameModes074[d.mode]||'البقاء')+'  ↻','cycleMode','', 'on'))+'</div><label>الصعوبة</label><div class="new-options">'+(createOnline074?opt(['سهل','صعب'],'hard'):d.mode===2?'<button disabled>صعب</button>':action074(['سلمي','سهل','عادي','صعب'][d.difficulty]+'  ↻','difficulty',(d.difficulty+1)%4))+'</div>'+(!createOnline074?'<div class="new-switch"><span>السماح بالأوامر</span>'+(d.mode===2?'<button disabled>إيقاف</button>':action074(d.allowCommands?'تشغيل':'إيقاف','commands','',d.allowCommands?'on':''))+'</div>':'')+(createOnline074?'<label>كلمة المرور (اختيارية)<input id="serverPass" type="password" maxlength="64"></label>':''):'<label>نوع التضاريس<select id="newWorldType">'+[['natural','طبيعي'],['flat','مسطح'],['mountain','جبال'],['islands','جزر']].map(([v,n])=>'<option value="'+v+'" '+(v===d.type?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>رقم العالم (Seed)<input id="worldSeed" inputmode="numeric" maxlength="10" dir="ltr" placeholder="عشوائي عند تركه فارغاً"></label><div class="new-switch"><span>القرى والمنشآت</span>'+action074(d.structures?'تشغيل':'إيقاف','structures','',d.structures?'on':'')+'</div><div class="new-switch"><span>صندوق البداية</span>'+action074(d.bonus?'تشغيل':'إيقاف','bonus','',d.bonus?'on':'')+'</div>')+'</div><div class="world-primary">'+action074(createOnline074?'إنشاء السيرفر':'إنشاء العالم','submit','','gold')+action074('إلغاء','cancel')+'</div><p id="onlineStatus" class="server-status"></p>');
 ui.classList.add('new-world-screen');if($('name'))$('name').value=d.name;if($('worldSeed'))$('worldSeed').value=d.seed;if($('serverPass'))$('serverPass').value=d.password||'';
}
function creationClick074(action,value){if(createBusy074)return;readNewWorld072();if(action==='tab')newWorldTab=value;else if(action==='cycleMode'&&!createOnline074){let d=newWorldDraft;d.mode=({0:2,2:1,1:0,3:0})[d.mode]??0;if(d.mode===2){d.difficulty=3;d.hard=1;d.allowCommands=false}}else if(action==='difficulty'&&!createOnline074&&newWorldDraft.mode!==2){newWorldDraft.difficulty=Number(value);newWorldDraft.hard=Number(value)>0?1:0}else if(action==='commands'&&!createOnline074&&newWorldDraft.mode!==2)newWorldDraft.allowCommands=!newWorldDraft.allowCommands;else if(action==='mode'||action==='hard')newWorldDraft[action]=Number(value);else if(action==='structures'||action==='bonus')newWorldDraft[action]=!newWorldDraft[action];else if(action==='cancel')return createOnline074?friends():worlds();else if(action==='submit')return createOnline074?createServer():createWorld();else return;drawNewWorld072()}
document.addEventListener('click',e=>{let b=e.target?.closest?.('[data-create074]');if(!b)return;e.preventDefault();creationClick074(b.dataset.create074,b.dataset.value074)});
async function createServer(){if(createBusy074)return;readNewWorld072();let d={...newWorldDraft},s=d.seed.trim();if(s&&(!/^\d{1,10}$/.test(s)||Number(s)>4294967295))return netStatus('أدخل رقماً صحيحاً من 0 إلى 4294967295');createBusy074=true;netStatus('جارٍ إنشاء السيرفر…');
 try{await ensureServerProfile072();if(serverSchema072<6&&(d.mode===3||d.type!=='natural'||!d.structures||d.bonus))throw Error('يتطلب هذا الخيار تحديث خادم السيرفر إلى الإصدار الجديد');let r=await rpc('create',{name:d.name.trim()||'SirajCraft',mode:d.mode,hard:d.hard,modern:0,password:d.password||'',seed:s?Number(s):crypto.getRandomValues(new Uint32Array(1))[0],schema:serverSchema072,worldType:d.type,structures:d.structures,bonusChest:d.bonus});await enterOnline(r)}catch(e){netStatus(e.message)}finally{createBusy074=false}
}
function applyMode074(m){if(!world||world.mode===m)return;if(world.ride)dismount();world.mode=m;fly=m===3;world.flying=fly;vy=0;crouch=running=false;guarding=false;save();hotbar()}
function modeMenu073(){if(!world)return;if(world.onlineId&&(!onlineRoom?.owner||onlineRoom.schema<6))return hint('تغيير النمط متاح لمالك السيرفر بعد تحديث الخادم');panel('mode073','نمط اللعب','<p>النمط الحالي: '+gameModes074[world.mode]+'</p>'+[0,1,3].map(i=>btn(gameModes074[i],'changeMode073('+i+')',world.mode===i?'on':'')).join('')+'<p>المباني والجرد محفوظان. الهاردكور يحدد عند الإنشاء.</p>'+btn('رجوع','pauseExtras()'))}
function changeMode073(m){if(!world||world.hardcoreEnded079||![0,1,3].includes(m))return false;if(world.mode===2)return false;if(world.onlineId){if(!onlineRoom?.owner||onlineRoom.schema<6)return false;rpc('mode',{mode:m}).then(()=>{applyMode074(m);modeMenu073()}).catch(e=>alert(e.message));return true}applyMode074(m);modeMenu073();return true}
function networkBlock074(id){let s=onlineRoom?.schema||1;if(mechanicById.has(id)||megaBlock(id)||variantMaterials.has(id))return false;return id>=0&&id<=158||s>=4&&(id>=159&&id<=179||id>=1209&&id<=1269)||s>=5&&id>=1667&&id<=1761||s>=6&&id>=first073&&id<flint073}
function safeAnimalFloor076(id){return id>=0&&![27,28,14,26].includes(id)&&!furnitureKinds(id)&&!pass(id)}
function habitat074(a,x,z,y,height=1.5,r=.23){
 let k=a.kind,X=Math.floor(x),Y=Math.round(y),Z=Math.floor(z);
 if(!inside(X,Y,Z))return false;
 if(k==='fish'||monsterKinds[k]?.water)return get(X,Y,Z)===27;
 if(!safeAnimalFloor076(get(X,Y-1,Z)))return false;
 const minX=Math.floor(x-r),maxX=Math.floor(x+r),minZ=Math.floor(z-r),maxZ=Math.floor(z+r),top=Math.floor(height-.05);
 for(let A=minX;A<=maxX;A++)for(let B=minZ;B<=maxZ;B++){if(!inside(A,Y,B))return false;
  for(let h=0;h<=top;h++){let id=get(A,Y+h,B);if(id===27||id===28||id===26||id===specialBlocks.flame||!pass(id))return false}
 }
 return true
}
function repairActor074(a,dt){
 let v=a.obj.position,k=a.kind,[height,radius]=actorDimensions076(a);if(k==='fish'||monsterKinds[k]?.water){if(get(Math.floor(v.x),Math.floor(v.y),Math.floor(v.z))===27)return true}else if(habitat074(a,v.x,v.z,a.standY??Math.round(v.y),height,radius))return true;
 a.repair074=(a.repair074||0)-dt;if(a.repair074>0){a.obj.visible=false;return false}a.repair074=.9+Math.random()*.4;
 let X=Math.floor(v.x),Z=Math.floor(v.z);for(let r=0;r<=5;r++)for(let dx=-r;dx<=r;dx++)for(let dz=-r;dz<=r;dz++){if(Math.max(Math.abs(dx),Math.abs(dz))!==r)continue;let x=X+dx,z=Z+dz;if(!inside(x,Math.floor(v.y),z))continue;
  if(k==='fish'||monsterKinds[k]?.water){for(let dy of [0,-1,1,-2,2,-3,3]){let y=Math.floor(v.y)+dy;if(get(x,y,z)===27){v.set(x+.5,y+.35,z+.5);a.standY=y;a.wanderGoal=null;return true}}}
  else {let base=a.standY??Math.round(v.y);for(let dy of [0,1,-1,2,-2,3,-3,4,-4]){let y=base+dy;if(habitat074(a,x+.5,z+.5,y,height,radius)){v.set(x+.5,y,z+.5);a.standY=y;a.wanderGoal=null;a.steerTime076=0;return true}}}
 }
 a.obj.visible=false;return false
}
function fish074(){let o=new T.Group();cube(o,0,.03,0,.26,.26,.58,0x538f9e);cube(o,0,-.045,.04,.22,.11,.44,0xd3c09d);cube(o,0,.07,.29,.20,.18,.18,0x689fa8);for(let i of [-1,1]){cube(o,i*.12,.085,.29,.025,.052,.055,0x172b33);let fin=cube(o,i*.18,-.045,-.04,.18,.034,.15,0x396b77);fin.rotation.z=i*.35}cube(o,0,.19,-.045,.035,.15,.25,0x365d70);let t=new T.Group();t.position.set(0,.01,-.30);o.add(t);cube(t,0,0,-.12,.055,.25,.24,0x447f94);o.userData.swimTail=t;return o}
function chestLoot074(x,y,z){let a=[],r=randomAt(x,z,y+7401);if(r<.70)return a;if(r>.91)a.push([lapis89,3,0]);let basic=[[57,1,0],[18,1,0],[12,2,0],[52,2,0]];a.push(basic[Math.floor(randomAt(x,z,y+7402)*basic.length)]);if(randomAt(x,z,y+7403)<.16)a.push([randomAt(x,z,y+7404)<.02?23:53,1,0]);return a}
function scarceOre074(id,x,y,z,base){let chance=({18:.70,19:.60,20:.60,21:.40,22:.10,23:.20,24:.60,25:.60})[id];return chance!=null&&randomAt(x,z,y+32611)>chance?base:id}
const art074Cache=new Map();
function artTexture074(id){if(!blocks[id])return null;let color=blocks[id][2],kind=id===0?'grass':id===1?'earth':id===2?'sand':id===6||id===7?'stone':id>=18&&id<=25?'ore':id===27?'water':id===28?'lava':isLogId(id)?'log':id===13?'plank':id===14?'leaf':null;if(!kind)return null;
 let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d'),seed=(id+13)*10079,r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),base=kind==='ore'?'#777782':color;
 g.fillStyle=base;g.fillRect(0,0,64,64);for(let y=0;y<64;y+=2)for(let x=0;x<64;x+=2){let v=r()-.5;g.fillStyle=v<0?'rgba(0,0,0,'+(-v*.34)+')':'rgba(255,255,255,'+(v*.34)+')';g.fillRect(x,y,2,2)}
 const line=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 if(kind==='grass'||kind==='leaf'){for(let i=0;i<200;i++){let x=r()*63,y=r()*63;line(x,y,1+r()*3,2+r()*4,i%3?'#1f512820':'#daf7a535')}}
 if(kind==='stone'||kind==='ore'){for(let i=0;i<32;i++){let x=r()*60,y=r()*60,w=4+r()*13;line(x,y,w,1,'#28293635');line(x+1,y+1,w,1,'#e8e4df25');line(x+w-1,y,1,3,'#22293625')}}
 if(kind==='ore'){for(let i=0;i<7;i++){let x=4+r()*49,y=4+r()*49,w=4+r()*7;line(x-1,y+1,w+2,w,'#333643');line(x,y,w,w-1,color);line(x+1,y,w*.55,2,'#ffffff90');line(x+w-2,y+2,2,w-2,'#00000045')}}
 if(kind==='log'){for(let i=0;i<15;i++){let x=Math.floor(i*4.3);line(x,0,1+r()*2,64,'#21160f42');line(x+2,0,1,64,'#f8c89226')}}
 if(kind==='plank'){for(let y=0;y<64;y+=16){line(0,y,64,1,'#32251b75');line(0,y+1,64,1,'#ffe0a45a');line(y%32?12:44,y,1,16,'#3b261e70');for(let i=0;i<10;i++)line(r()*63,y+3+r()*11,5+r()*14,1,'#3b261e20')}}
 if(kind==='water'||kind==='lava'){for(let i=0;i<45;i++){let x=r()*64,y=r()*64;line(x,y,3+r()*13,1,kind==='water'?'#a6efff50':'#ffd05e88')}}
 return c}
function texturePreview074(id){try{if(!materials||!isPlaceable(id))return null;let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d');if(!g.setTransform)return null;g.imageSmoothingEnabled=false;
 for(let [face,a,b,c1,d,e,f,shade] of [[4,.43,.25,0,.41,4,19,.14],[0,.43,-.25,0,.41,32,35,.30],[2,.43,-.25,.43,.25,4,19,0]]){let m=materials[faceMaterial(id,face,0,0,0)];if(!m?.map?.image)return null;g.setTransform(a,b,c1,d,e,f);g.drawImage(m.map.image,0,0,64,64);if(shade){g.fillStyle='rgba(0,0,0,'+shade+')';g.fillRect(0,0,64,64)}}g.setTransform(1,0,0,1,0,0);return c.toDataURL()}catch{return null}}
let targetLast074=0,targetId074=-2;
function targetInfoOld074(now){if(now-targetLast074<300)return;targetLast074=now;let el=$('target074');if(!el){el=document.createElement('div');el.id='target074';el.hidden=true;hud.appendChild(el)}let h=aim(innerWidth/2,innerHeight/2),id=h?.a?get(...h.a):-1;id=doorReverse.get(id)??(id===35?(world.doors?.[key(...h.a)]??31):id);if(!playing||id<0||!blocks[id]){el.hidden=true;targetId074=-2;return}if(id!==targetId074){targetId074=id;el.innerHTML=icon(id)+'<strong>'+esc(blockName(id))+'</strong>'}el.hidden=false}

function creativeSelection074(){let s=world.slots[world.slot];return '<div class="creative-selected074">'+(s?icon(s[0])+'<strong>'+esc(s[3]||blockName(s[0]))+esc(info92(s[0]))+'</strong>':'<span>اختر مورداً لإضافته إلى الشريط</span>')+'</div>'}
function sortBag074(){if(!world?.slots)return;let a=world.slots.slice(9).filter(Boolean).sort((a,b)=>blockName(a[0]).localeCompare(blockName(b[0]))||a[0]-b[0]);for(let i=9;i<world.slots.length;i++)world.slots[i]=a[i-9]||null;bagFrom=null;save();bagDraw('تم ترتيب الحقيبة')}
function heldToolSpriteOld074(g,id){if(!gear[id])return false;try{let c=pixelItem(id,true),ctx=c.getContext('2d');if(!ctx.getImageData)return false;let d=ctx.getImageData(0,0,32,32).data,parts=[];for(let y=0;y<16;y++)for(let x=0;x<16;x++){let i=((y*2+1)*32+x*2+1)*4;if(d[i+3]<128)continue;parts.push([(x-7.5)*.032,(7.5-y)*.032,0,.033,.033,.048,d[i]*65536+d[i+1]*256+d[i+2]])}if(!parts.length)return false;g.rotation.z=0;g.add(detailMesh(parts));return true}catch{return false}}

const handMaterials074=new Map();
function handMaterial074(i,fallback){let m=handMaterials074.get(i);if(!m){m=(materials[i]||materials[fallback]).clone();m.vertexColors=false;if(handMaterials074.size>80){let k=handMaterials074.keys().next().value;handMaterials074.get(k).dispose();handMaterials074.delete(k)}handMaterials074.set(i,m)}return m}

function resourceSprite074(id,asCanvas=false){if(![52,53,54,55,56,58,61,62,63,64,69,70,71,72,73,75].includes(id))return null;let c=document.createElement('canvas');c.width=c.height=32;let g=c.getContext('2d'),col=blocks[id][2],lit=mixColor(col,'#fff9e4',.43),dark=mixColor(col,'#222c35',.46);const P=(a,b)=>{g.fillStyle=b;g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()},R=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};
 if([53,54,55,56,58].includes(id)){P([[3,17],[12,7],[28,10],[30,21],[19,27],[2,24]],'#303941');P([[4,17],[13,9],[27,11],[18,19]],lit);P([[4,17],[18,19],[19,25],[3,23]],dark);P([[18,19],[27,11],[29,20],[19,25]],col);P([[7,16],[13,11],[24,12],[17,17]],col);R(14,11,8,1,'#ffffffaa')}
 else if(id===52||id===75){P([[3,26],[24,5],[28,8],[6,30]],dark);P([[5,25],[24,7],[26,9],[7,28]],lit);if(id===75){P([[19,4],[30,2],[28,13],[25,10]],'#c4cbd0');P([[3,21],[7,25],[4,28],[1,24]],'#e7dcc2')}}
 else if(id===62){P([[9,4],[20,3],[26,10],[29,20],[23,28],[10,29],[4,22],[6,11]],'#a49377');P([[10,5],[20,5],[25,11],[27,20],[22,26],[11,27],[6,21],[8,11]],'#fff1d2');P([[9,10],[14,6],[19,7],[11,15]],'#fffdf1');P([[20,22],[26,18],[23,25],[13,26]],'#d5c1a6')}
 else if(id===63||id===73){P([[5,5],[12,8],[18,4],[27,8],[25,15],[29,23],[21,28],[13,24],[4,27],[6,17],[2,12]],'#593c2b');P([[7,8],[13,10],[18,7],[24,10],[22,16],[26,23],[21,25],[12,21],[7,24],[8,15],[5,12]],col);R(10,12,10,2,lit);R(11,17,11,1,dark)}
 else if(id===64){P([[15,1],[27,9],[29,21],[16,31],[3,22],[4,9]],'#392f4b');P([[15,3],[25,10],[16,18],[6,10]],lit);P([[16,18],[25,10],[27,20],[16,28]],dark);P([[6,10],[16,18],[16,28],[5,21]],col)}
 else if(id===72){P([[2,13],[15,7],[30,13],[25,24],[7,24]],'#60412b');P([[3,14],[15,9],[28,14],[24,21],[8,21]],'#bc8c55');P([[7,14],[16,12],[25,15],[22,19],[10,19]],'#735037');R(10,12,2,8,'#e1ba76')}
 else {let fill=id===70?'#39a6de':id===71?'#e98426':id===61?'#fff5dc':'#445961';P([[5,7],[16,3],[27,7],[25,25],[16,29],[8,25]],'#354650');P([[7,9],[16,6],[25,9],[23,24],[16,27],[10,23]],'#a6b1b5');P([[6,8],[16,4],[26,8],[16,13]],'#3c4f54');P([[9,8],[16,6],[23,8],[16,11]],fill);P([[9,12],[12,13],[13,23],[11,22]],'#e8edf0');P([[21,13],[24,11],[22,24],[19,25]],'#657b84');R(2,8,3,13,'#81939a');R(4,20,5,2,'#82989f')}
 return asCanvas?c:c.toDataURL()}
function spriteMesh074(g,c,scale){try{let ctx=c.getContext('2d');if(!ctx.getImageData)return false;let d=ctx.getImageData(0,0,32,32).data,parts=[];for(let y=0;y<16;y++)for(let x=0;x<16;x++){let i=((y*2+1)*32+x*2+1)*4;if(d[i+3]<120)continue;parts.push([(x-7.5)*scale,(7.5-y)*scale,0,scale+.001,scale+.001,.05,d[i]*65536+d[i+1]*256+d[i+2]])}if(!parts.length)return false;g.add(detailMesh(parts));return true}catch{return false}}

function stationIcon074(id){if(![29,30,33,E.anvil].includes(id))return null;try{let parts=furnitureParts(id,0,20,0),c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d'),proj=(x,y,z)=>[32+(x-z)*28,39+(x+z)*15-y*40-15],P=(p,col)=>{g.fillStyle=cssColor(col);g.beginPath();p.forEach(([x,y,z],i)=>{let [a,b]=proj(x,y,z);i?g.lineTo(a,b):g.moveTo(a,b)});g.closePath();g.fill()};parts.sort((a,b)=>a[0]+a[2]+a[1]*.6-b[0]-b[2]-b[1]*.6);for(let [x,y,z,w,h,d,col] of parts){let a=x-w/2,b=x+w/2,l=y-h/2,t=y+h/2,u=z-d/2,v=z+d/2;P([[b,l,u],[b,l,v],[b,t,v],[b,t,u]],shadeRGB(col,-32));P([[a,l,v],[b,l,v],[b,t,v],[a,t,v]],shadeRGB(col,-14));P([[a,t,u],[b,t,u],[b,t,v],[a,t,v]],shadeRGB(col,20))}return c.toDataURL()}catch{return null}}

// 0.7.5: original SirajCraft creatures, adventurer outfits, realm encounter and controls.
const legacyMonster075={walker:'mossTroll',archer:'scarecrow',shade:'skyPhantom',burst:'sporeBeast',pirate:'duneSentinel',boss:'basaltColossus'};
const moreMonsters075=[
 ['mossTroll','عملاق الطحالب',0x526d42,0xc8bc6a,'golem',30,1.3,3],
 ['bogWraith','شبح المستنقع',0x356c59,0x86dcc0,'wraith',16,2.1,2],
 ['thornBoar','خنزير الأشواك',0x775544,0xecc88a,'beast',18,3.2,3],
 ['barkSpirit','روح الشجرة',0x765844,0x86c65c,'tree',23,1.4,3],
 ['nightJackal','ابن آوى الليلي',0x374151,0x9be2e4,'beast',15,3.4,2],
 ['sporeBeast','وحش الأبواغ',0x91606b,0xf0af6b,'mushroom',20,1.8,2],
 ['mudBrute','وحش الطين المقرّن',0x89664d,0xe0b57d,'golem',27,1.4,4],
 ['briarSpider','عنكبوت العليق',0x4b653a,0xd3db74,'crawler',13,3.1,2],
 ['armoredBeetle','الخنفساء المدرعة',0x456155,0xc6de87,'beetle',21,2.4,2],
 ['scarecrow','فزّاعة الليل',0x8d714b,0xfadc65,'golem',14,2.0,2],
 ['caveGuardian','حارس الكهوف',0x686b78,0xc7d3f0,'golem',30,1.2,4],
 ['scorpionKing','ملك العقارب',0x985e35,0xffbb60,'scorpion',34,2.6,4],
 ['sandSerpent','ثعبان الرمال',0xbe9958,0x80e9c2,'serpent',21,2.7,3],
 ['scarabSoldier','جندي الجعران',0x426b76,0xe8c368,'beetle',19,2.4,2],
 ['dustPhantom','شبح الغبار',0x9d846f,0xf3ddad,'wraith',16,2.6,2],
 ['quartzCrawler','زاحف الكوارتز',0x9e9aad,0xe6e5f7,'crawler',18,2.1,2],
 ['blindMole','وحش الخلد',0x65525a,0xc8a38b,'beast',22,2.2,3],
 ['stalactiteMimic','وحش الصواعد',0x6a6771,0x99cad7,'tree',22,1.3,3],
 ['copperBeetle','خنفساء النحاس',0xa36341,0x79c4a4,'beetle',21,2.3,3],
 ['moltenBat','خفاش الصهارة',0x57333a,0xff9f4b,'wing',12,3,2],
 ['iceGiant','عملاق الجليد',0x779eb8,0xc3f5ff,'golem',38,1.1,4],
 ['frostSpider','عنكبوت الجليد',0x668da8,0xc6efff,'crawler',18,2.8,2],
 ['snowSpecter','طيف الثلج',0xc1ccdb,0x73c8ff,'wraith',16,2.3,2],
 ['glacierWolf','ذئب النهر الجليدي',0x7495ba,0xe8fcff,'beast',23,3.0,3],
 ['coralCrab','سلطعون المرجان',0xbc6554,0xf2da9c,'scorpion',18,2,2,1],
 ['deepLeviathan','وحش الخندق البحري',0x274f70,0x6ac6f3,'serpent',38,2.2,4,1],
 ['abyssAngler','صياد الأعماق',0x38435c,0xa7e89a,'angler',20,2.5,3,1],
 ['inkWraith','شبح الحبر',0x302d59,0xad83dd,'wraith',17,2,2,1],
 ['seaSerpent','أفعى البحر',0x326e78,0xa8e4bf,'serpent',28,2.8,3,1],
 ['kelpGolem','عملاق الطحلب البحري',0x46654c,0xaabf65,'tree',29,1.4,3,1],
 ['emberDemon','شيطان الجمر',0x8d393a,0xffad48,'golem',30,2,4],
 ['lavaSerpent','أفعى الصهارة',0x70312f,0xffa53e,'serpent',25,2.6,3],
 ['basaltColossus','عملاق البازلت',0x47424b,0xef7750,'golem',45,1.1,5],
 ['fireMoth','عثة اللهب',0xb35a34,0xffe17e,'wing',16,3,3],
 ['volcanicCrab','سلطعون البركان',0x762e37,0xff984d,'scorpion',25,2.2,3],
 ['skyPhantom','طيف الأفق',0x544d8c,0xc5c1ff,'wing',20,2.6,3],
 ['gravityCrawler','زاحف الجاذبية',0x60618e,0x8ae1eb,'crawler',25,2.3,3],
 ['starWyrm','دودة النجوم',0x554775,0xffd69a,'serpent',31,2.4,4],
 ['crystalGuardian','حارس البلور الطائر',0x617fa1,0xa9fcf0,'wing',28,2,4],
 ['horizonDragon','تنين الأفق',0x344c70,0xf6d68d,'dragon',240,4.0,6]
];
for(const [k,name,color,glow,style,hp,speed,damage,water] of moreMonsters075){monsterKinds[k]={name,color,glow,style,hp,speed,damage,water:!!water,range:style==='wing'?4:2.7};eggKinds.push([k,name])}
eggKinds.push(['ironGuardian','الحارس الحديدي']);
// Old paid creature packs now summon one of the curated roster instead of extra recolors.
for(const v of variantCreatures){if(v.kind.startsWith('wild')){let n=Number(v.kind.slice(4));legacyMonster075[v.kind]=Object.keys(monsterKinds).filter(k=>!k.startsWith('wild')&&k!=='horizonDragon'&&!monsterKinds[k].water)[n%43]||'ashHound';v.kind=legacyMonster075[v.kind]}}
for(let i=eggKinds.length-1;i>=0;i--)if(eggKinds[i][0].startsWith('wild'))eggKinds.splice(i,1);
for(let k of Object.keys(monsterKinds))if(k.startsWith('wild'))delete monsterKinds[k];
monsterKinds.brineLurker.water=true;
const monsterList075=Object.keys(monsterKinds);
function monsterModel(type){
 let m=monsterKinds[type];if(!m)return null;if(type==='horizonDragon')return dragonModel075();
 let c=m.color,l=m.glow,d=shadeRGB(c,-35),o=new T.Group(),b=(x,y,z,w,h,dep,col=c)=>cube(o,x,y,z,w,h,dep,col);
 let style=m.style;
 if(style==='golem'||style==='beast'||style==='crawler'||style==='wing'){
  o=monsterModel074(type);b(0,.98,.30,.23,.22,.07,l);
  if(style==='golem'){for(let i of [-1,1]){b(i*.48,1.45,.04,.32,.20,.55,d);b(i*.49,1.54,.04,.19,.09,.39,l);b(i*.27,.54,.15,.25,.10,.27,d)}b(0,1.84,.12,.34,.12,.34,d)}
  else if(style==='beast'){for(let i of [-1,1]){b(i*.25,1.36,.6,.11,.26,.13,d);b(i*.22,.77,.34,.18,.21,.65,d);b(i*.19,1.17,.92,.07,.07,.04,l)}}
  else if(style==='crawler'){for(let i of [-1,1])for(let j of [-1,0,1])b(i*.4,.65,j*.26,.25,.12,.14,d);b(0,.93,-.03,.30,.13,.78,l)}
  else for(let i of [-1,1]){b(i*.76,1.12,-.14,.42,.065,.66,d);b(i*1.03,1.1,-.28,.19,.09,.34,l)}
 }else if(style==='serpent'){
  for(let i=0;i<6;i++)b(0,.42+Math.max(0,2-i)*.18,.5-i*.36,.55-i*.06,.48-i*.045,.45,c);
  b(0,1,.65,.59,.45,.58);b(0,.85,.96,.43,.20,.29,d);for(let i of [-1,1]){b(i*.18,1.07,.945,.09,.09,.04,l);b(i*.31,.55,-.25,.25,.08,.56,l)}b(0,1.25,.53,.17,.19,.30,l);
 }else if(style==='wraith'){
  b(0,.93,0,.63,.95,.45);b(0,1.62,.08,.54,.45,.51,d);b(0,1.62,.35,.37,.09,.05,l);
  for(let i of [-1,1]){b(i*.44,1.12,0,.22,.68,.26);b(i*.29,.28,0,.22,.38,.28,d);b(i*.51,.77,.09,.15,.25,.18,l)}b(0,.15,0,.32,.24,.31,d);
 }else if(style==='tree'||style==='mushroom'){
  b(0,.85,0,.70,.98,.66);b(0,1.48,0,.58,.54,.58,d);for(let i of [-1,1]){b(i*.45,.91,0,.27,.68,.29);b(i*.23,.26,0,.26,.52,.33,d);b(i*.13,1.52,.32,.10,.08,.05,l)}
  if(style==='mushroom'){b(0,1.85,0,1.12,.28,1.06,l);b(0,2.05,0,.78,.16,.76,c);for(let i of [-1,1])b(i*.36,1.99,.23,.15,.10,.18,d)}
  else for(let i of [-1,1]){b(i*.40,1.78,-.1,.20,.58,.23,l);b(i*.65,1.19,.04,.3,.13,.22,d)}
 }else if(style==='beetle'||style==='scorpion'){
  b(0,.63,0,.82,.62,1.18,d);b(0,.94,-.10,.66,.22,.89);b(0,.66,.65,.50,.40,.42);b(0,.71,.88,.36,.10,.06,l);
  for(let i of [-1,1]){for(let j of [-1,0,1]){b(i*.48,.30,j*.38,.44,.12,.15);b(i*.65,.18,j*.38,.12,.34,.12,d)}
  b(i*.50,.61,.77,.32,.22,.38);b(i*.62,.62,1.03,.23,.17,.22,l)}
  if(style==='scorpion'){for(let i=0;i<4;i++)b(0,.72+i*.26,-.65-i*.10,.18,.33,.23,c);b(0,1.7,-.83,.24,.21,.32,l)}
 }else if(style==='angler'){
  b(0,.55,0,.86,.74,1.18);b(0,.56,.67,.67,.48,.42,d);b(0,.49,.93,.58,.19,.05,0x181e29);for(let i of [-1,1]){b(i*.29,.69,.87,.10,.10,.07,l);b(i*.49,.50,0,.22,.10,.52,d)}b(0,1.03,.32,.07,.45,.07,d);b(0,1.26,.55,.13,.13,.15,l);b(0,.55,-.79,.15,.57,.39,d)
 }
 o.userData.originalMonster=type;return o
}
function spawnNewMonsters(){/* local biome encounter pool supplied on frame */} 
function populateMonsters075(p){
 if(world.onlineId||!world.hard&&!world.realm||travelRealms[world.realm])return;
 if(!world.realm&&!night())return;
 let bx=Math.floor(p.x/24),bz=Math.floor(p.z/24),sig=(world.realm||'main')+':'+bx+':'+bz;
 if(world._monsterCell075===sig&&(world.clock-(world._monsterTime075||0)<18||actors.some(a=>a.auto075&&!a.gone)))return;world._monsterCell075=sig;world._monsterTime075=world.clock;
 for(let i=actors.length-1;i>=0;i--)if(actors[i].auto075){scene.remove(actors[i].obj);actors.splice(i,1)}
 let biome=world.realm==='ember'?4:biomeTerrain(Math.floor(p.x),Math.floor(p.z))[1],set=world.realm==='ember'?monsterList075.slice(40,45):world.realm==='horizon'?monsterList075.slice(45,49):biome===2?['duneSentinel','scorpionKing','sandSerpent','scarabSoldier','dustPhantom']:biome===4?['frostWarden','iceGiant','frostSpider','snowSpecter','glacierWolf']:biome===5?['ashHound','obsidianKnight','moltenBat','emberDemon','volcanicCrab']:biome===7?['bogWraith','mudBrute','briarSpider','sporeBeast','mossTroll']:biome===9?['sporeBeast','barkSpirit','nightJackal','armoredBeetle']:biome===10?['crystalScorpion','quartzCrawler','crystalGuardian','caveGuardian']:monsterList075.slice(0,30).filter(k=>!monsterKinds[k].water);
 for(let i=0;i<4;i++){let x=Math.floor(p.x+Math.cos(i*1.91+bx)*13),z=Math.floor(p.z+Math.sin(i*1.91+bz)*13),id='m075:'+sig+':'+i;if(world.dead[id]||!inside(x,20,z))continue;
  let y=surfaceY(x,z)+1,kind=set[Math.floor(randomAt(x,z,751)*set.length)];if(world.realm==='horizon'&&Math.hypot(x-128,z-128)<18)continue;
  if(!world.realm&&get(x,y,z)===27){let aquatic=['brineLurker','coralCrab','deepLeviathan','abyssAngler','inkWraith','seaSerpent','kelpGolem'];kind=aquatic[Math.floor(randomAt(x,z,752)*aquatic.length)]}
  if(!habitat074({kind,evil:true},x+.5,z+.5,y,1.5,.25))continue;
  let obj=model(kind);obj.position.set(x+.5,y,z+.5);scene.add(obj);actors.push({kind,evil:true,obj,i:id,hp:monsterKinds[kind].hp,cool:0,start:obj.position.clone(),standY:y,auto075:true,noct:!world.realm&&!monsterKinds[kind]?.water,nightSpawn:true})
 }
}
function shieldShape075(g,id){
 let col=parseInt(blocks[id][2].slice(1),16),parts=[],b=(...p)=>parts.push(p);let rim=0xb6c4c7,dark=0x594334;
 for(let i=0;i<9;i++){let y=.21-i*.054,w=i<2?.34:i<6?.36:.36-(i-5)*.084;b(0,y,0,w,.055,.048,rim);b(0,y,.031,w-.045,.045,.025,dark);for(let n of [-1,0,1])if(w>.10)b(n*(w-.045)/3,y,.048,(w-.055)/3-.006,.045,.015,col)}
 b(0,.045,.065,.12,.125,.04,rim);b(0,.045,.094,.069,.069,.026,0xf5c96b);b(0,-.015,-.05,.10,.21,.035,dark);g.add(detailMesh(parts));return g
}
function defend075(src,n){
 if(world.mode===3||creative()||damageWait>0)return false;let s=world.shield,dir=cam.getWorldDirection(new V());dir.y=0;let delta=src.clone().sub(cam.position);delta.y=0;
 if(guarding&&s&&gear[s[0]]?.kind===4&&dir.normalize().dot(delta.normalize())>.32){wear(s);damageWait=.35;sound(240);if(!world.shield){guarding=false;hotbar();hint('انكسر الدرع')}return true}
 hurt(n,'وحش');return false
}
function heldToolSprite074(g,id){
 if(!gear[id])return false;let k=gear[id].kind,col=parseInt(blocks[id][2].slice(1),16),parts=[],b=(...p)=>parts.push(p);
 if(k===4){shieldShape075(g,id);return true}
 g.rotation.z=-.42;g.position.set(0,.055,-.29);
 b(0,.01,0,.055,.20,.057,0x63432c);for(let j=0;j<4;j++)b(0,-.06+j*.04,0,.061,.012,.062,0xa98149);
 if(k===3){b(0,-.105,0,.082,.038,.074,0xd4b674);b(0,.13,0,.25,.054,.084,0xd9b46c);b(0,.34,0,.106,.38,.061,col);b(-.044,.34,.015,.023,.37,.041,0xe2e4d7);b(.04,.34,0,.021,.37,.05,col);b(0,.56,0,.071,.074,.05,col);b(0,.61,0,.036,.035,.035,0xe7ecdf)}
 else{b(0,.18,0,.055,.29,.057,0x95653b);if(k===0){b(0,.34,0,.37,.072,.077,col);for(let i of [-1,1])b(i*.162,.30,0,.06,.105,.07,col)}
 else if(k===1){b(.10,.30,0,.21,.20,.075,col);b(.19,.30,0,.04,.23,.078,0xe5ded1)}
 else{b(0,.37,0,.18,.24,.066,col);b(0,.49,0,.11,.035,.065,0xe5ded1)}}
 g.add(detailMesh(parts));return true
}
let leftHand075=null,leftId075=-1;
function updateHeldModel(){updateHeldModel074();if(!cam||!world)return;let skin=curated075[data.outfit]||curated075[0];if(arm&&arm.userData.skin075!==skin[0]){arm.userData.skin075=skin[0];for(let [n,color] of [[0,skin[1]],[1,skin[3]]]){let m=arm.children[n];if(m?.isMesh)m.material=mats[color]??=new T.MeshLambertMaterial({color})}}let id=world.shield?.[0];if(id!==leftId075||leftHand075?.parent!==cam){if(leftHand075){leftHand075.parent?.remove(leftHand075);leftHand075.traverse(m=>{if(m.isMesh&&m.material===detailMaterial)m.geometry.dispose()})}leftHand075=null;leftId075=id;
 if(gear[id]?.kind===4){let g=leftHand075=new T.Group();cam.add(g);let q=new T.Group();g.add(q);cube(q,0,-.12,.10,.15,.18,.22,0x116c68);cube(q,0,-.07,.035,.12,.13,.12,0xc18a60);shieldShape075(g,id)}}
 if(leftHand075){leftHand075.visible=!view3&&world.mode!==3;let f=guarding?1:0;leftHand075.position.set(-.42+f*.23,-.40+f*.22,-.72-f*.06);leftHand075.rotation.set(-.13+f*.10,.16-f*.12,-.13+f*.08);if(!world.shield)guarding=false}
 let button=$('guard');if(button?.classList)button.classList.toggle('guard-active075',!!guarding&&!!world.shield)
}
const names075={cow:'بقرة',sheep:'خروف',hen:'دجاجة',merchant:'قروي',horse:'حصان',camel:'جمل',dog:'كلب',cat:'قط',fish:'سمكة',parrot:'ببغاء',ironGuardian:'الحارس الحديدي',dino:'ديناصور'};
const animalIcons075={cow:'🐄',sheep:'🐑',hen:'🐔',merchant:'🧑‍🌾',horse:'🐎',camel:'🐪',dog:'🐕',cat:'🐈',fish:'🐟',parrot:'🦜',ironGuardian:'🛡️',horizonDragon:'🐉'};
function targetInfo074(now){if(now-targetLast074<250||!playing)return;targetLast074=now;let el=$('target074');if(!el){el=document.createElement('div');el.id='target074';el.hidden=true;hud.appendChild(el)}let h=aim(innerWidth/2,innerHeight/2),a=h?.actor,id=h?.a?get(...h.a):-1;id=doorReverse.get(id)??(id===35?(world.doors?.[key(...h.a)]??31):id);
 if(a){let k=a.kind,n=world.named073?.[a.i]||monsterKinds[legacyMonster075[k]||k]?.name||names075[k]||eggKinds.find(t=>t[0]===k)?.[1]||'مخلوق';if(k==='merchant'&&a.profession!=null&&!world.named073?.[a.i])n=professions[a.profession]?.[0]||n;let hp=Math.max(0,Math.ceil(a.hp||0));el.innerHTML='<span class="actor-icon075">'+(animalIcons075[k]||'✦')+'</span><strong>'+esc(String(n))+'</strong><small>♥ '+hp+'</small>';el.hidden=false;targetId074=-2;return}
 if(id<0||!blocks[id]){el.hidden=true;targetId074=-2;return}if(extras89.get(id)==='sign'){el.textContent=world.props89?.[key(...h.a)]?.text||'لافتة';targetId074=-2;el.hidden=false;return}if(id!==targetId074||!el.innerHTML){targetId074=id;el.innerHTML=icon(id)+'<strong>'+esc(blockName(id))+'</strong>'}el.hidden=false
}
const crystalSites075=Array.from({length:6},(_,i)=>[128+Math.round(Math.cos(i*Math.PI/3)*26),34+(i%3)*3,128+Math.round(Math.sin(i*Math.PI/3)*26)]);
function generateRealm(){
 if(travelRealms[world.realm])return generateExtraRealm();
 remoteBlocks.clear();editBins.clear();deepCache.clear();size=256;terrain=new Int16Array(K*(H-LOW)).fill(-1);locs=[];let ember=world.realm==='ember';
 for(let x=0;x<256;x++)for(let z=0;z<256;z++){
  let dist=Math.hypot(x-128,z-128),n=Math.sin(x*.13)+Math.cos(z*.16)+.45*Math.sin((x+z)*.21),h=24+Math.floor(n*2);
  if(!ember){let island=dist<42+4*n||[[51,63,18],[203,65,21],[59,194,20],[209,188,23],[129,215,12]].some(([a,b,r])=>Math.hypot(x-a,z-b)<r+n*2);if(!island)continue;
   if(dist<15)h=24;let depth=dist<42?Math.max(4,Math.round((42-dist)*.35)):7;
   for(let y=h-depth;y<=h;y++)put(x,y,z,E.star);
   if(dist>34&&randomAt(x,z,7512)<.013)put(x,h+1,z,E.aether)
  }else{
   if(dist<17)h=24;else if(Math.sin(x*.075)+Math.cos(z*.09)<-.65){for(let y=0;y<16;y++)put(x,y,z,y<5?E.ember:28);continue}
   for(let y=0;y<=h;y++)put(x,y,z,y===h?E.ash:E.ember);
   if(dist>18&&randomAt(x,z,7513)<.009)put(x,h+1,z,E.crystal)
  }
 }
 if(ember){put(128,25,135,E.return);put(128,25,117,E.gate2);put(125,25,125,29);for(let i=0;i<5;i++)put(119+i*2,25,120,E.crystal)}
 else{
  // Original circular sanctuary with six crystal pylons, no randomly placed portals.
  for(let x=120;x<=136;x++)for(let z=120;z<=136;z++){let r=Math.hypot(x-128,z-128);if(r<8)put(x,24,z,r>6?E.ember:E.star);if(r<3)put(x,24,z,E.jade)}
  for(let [x,y,z] of crystalSites075){let base=surfaceY(x,z);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let h=base;h<y;h++)put(x+a,h,z+b,E.ember);put(x,y,z,E.aether)}
  if(world.finished)put(128,25,128,E.return);else locs.push(['horizonDragon',128,30,128]);
 }
 for(let k in world.edits){let [x,y,z]=unpack(k);if(x>=0&&z>=0&&x<256&&z<256)put(x,y,z,world.edits[k])}
 world.layout075??={};if(!world.layout075[world.realm]){world.layout075[world.realm]=true;world.pos=[128.5,26.62,133.5];world.origin=world.pos.slice();if(world.realm==='horizon'&&!world.finished)delete world.dead[0]}
 if(world.finished&&!ember&&get(128,25,128)!==E.return)put(128,25,128,E.return);
}
function dragonModel075(){
 let o=new T.Group(),c=0x30486b,l=0xe6bf78,d=0x263344,a=0x6da2b7,b=(...p)=>cube(o,...p);
 b(0,2.1,0,2.0,1.56,3.8,c);b(0,1.72,.45,1.58,.48,2.75,d);b(0,2.7,.3,1.28,.34,2.45,a);
 for(let i=0;i<4;i++){b(0,2.6-i*.12,1.6+i*.46,1.15-i*.12,1.05-i*.08,.8,c)}
 b(0,2.45,3.45,1.32,.93,1.12,c);b(0,2.20,4.14,1.10,.48,.78,d);b(0,2.02,4.47,.85,.15,.28,l);
 for(let i of [-1,1]){b(i*.48,2.66,4.01,.22,.21,.08,0xffdb8a);b(i*.54,2.66,4.06,.08,.11,.08,0x28343c);b(i*.58,3.14,3.21,.23,.70,.28,l).rotation.z=i*.30;for(let j of [-1,1]){b(i*.74,.97,j*1.12,.52,1.8,.65,c);b(i*.74,.16,j*1.12+.19,.68,.32,.94,d);for(let n=-1;n<=1;n++)b(i*.74+n*.18,.12,j*1.12+.73,.12,.17,.27,l)}}
 for(let i=0;i<8;i++){let w=1.05-i*.105;b(0,2.18-i*.14,-2.05-i*.60,w,w,.76,c);b(0,2.73-i*.19,-2.05-i*.60,w*.30,.32,.39,l)}
 let wings=[];for(let i of [-1,1]){let g=new T.Group();g.position.set(i*.85,2.57,.14);o.add(g);let q=(...p)=>cube(g,...p);q(i*1.5,.1,-.15,3,.18,2.55,c);q(i*3.1,.02,-.58,1.65,.14,2.35,a);q(i*4.25,-.13,-1,1.03,.10,1.62,c);q(i*4.72,-.21,-1.30,.52,.09,1.05,d);q(i*2.35,.20,.84,4.35,.18,.21,l);q(i*2.65,.11,-.59,3.6,.12,.13,d);q(i*3.60,.06,-1.26,2.1,.11,.14,d);wings.push([g,i])}
 o.userData.horizonDragon=true;o.userData.wings075=wings;return o
}
function livingCrystals075(){return crystalSites075.filter(([x,y,z])=>get(x,y,z)===E.aether)}
function dragonTick075(a,dt,p){
 let o=a.obj,v=o.position;let t=(a.phase075=(a.phase075||0)+dt)%29,ang=(a.phase075||0)*.20,perch=t>=21,tx=perch?128.5:128.5+Math.cos(ang)*(t<14?22:14),tz=perch?128.5:128.5+Math.sin(ang)*(t<14?22:14),ty=perch?25:t<14?33+Math.sin(ang*2)*4:28+Math.sin(ang)*2;
 let dx=tx-v.x,dz=tz-v.z;v.x+=dx*Math.min(1,dt*1.6);v.z+=dz*Math.min(1,dt*1.6);v.y+=(ty-v.y)*Math.min(1,dt*1.9);let yaw=Math.atan2(dx,dz),da=Math.atan2(Math.sin(yaw-o.rotation.y),Math.cos(yaw-o.rotation.y));if(Math.hypot(dx,dz)>.2)o.rotation.y+=da*Math.min(1,dt*3);
 o.visible=true;for(let [g,i] of o.userData.wings075)g.rotation.z=i*(perch?.23:Math.sin(a.phase075*5)*.37);
 let crystals=livingCrystals075();a.hp=Math.min(240,a.hp+dt*crystals.length*.65);a.cool=(a.cool||0)-dt;
 if(a.cool<=0&&Math.hypot(p.x-v.x,p.z-v.z)<5.5&&Math.abs(p.y-v.y)<4){a.cool=2.2;defend075(v,6)}
}
let bossHudTick075=0,bossLine075=null,bossCrystalGroup075=null,realmScene075=null,realmName075=null,seasonLeaves075=null,seasonTick075=0,monsterTick075=0,localBiome075=0;
function realmEffects075(dt,p,now){
 if(!scene||!world)return;let r=world.realm||'main';if(realmScene075!==scene||realmName075!==r){
  if(bossLine075){bossLine075.parent?.remove(bossLine075);bossLine075.geometry.dispose();bossLine075.material.dispose();bossLine075=null}
  if(bossCrystalGroup075){bossCrystalGroup075.parent?.remove(bossCrystalGroup075);bossCrystalGroup075=null}
  if(seasonLeaves075){seasonLeaves075.parent?.remove(seasonLeaves075);seasonLeaves075.geometry.dispose();seasonLeaves075.material.dispose();seasonLeaves075=null}
  realmScene075=scene;realmName075=r;for(let c of scene.children)if(c.userData.cloud075)c.visible=r==='main';world._monsterCell075=null
 }
 if((monsterTick075-=dt)<=0){monsterTick075=2;localBiome075=r==='main'?biomeTerrain(Math.floor(p.x),Math.floor(p.z))[1]:-1;populateMonsters075(p)}
 let boss=world.realm==='horizon'?actors.find(a=>a.kind==='horizonDragon'&&!a.gone):null,el=$('boss075');
 if(boss){
  if(!el){el=document.createElement('div');el.id='boss075';hud.appendChild(el)}let crystals=livingCrystals075();el.hidden=false;if(now-bossHudTick075>240||!el.innerHTML){bossHudTick075=now;el.innerHTML='<strong>تنين الأفق · '+Math.ceil(boss.hp)+' / 240</strong><progress max="240" value="'+boss.hp+'"></progress><small>بلورات الطاقة: '+crystals.length+' / 6</small>';}
  if(!bossLine075){let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(36),3));bossLine075=new T.LineSegments(geo,new T.LineBasicMaterial({color:0xb1f4ec,transparent:true,opacity:.65}));bossLine075.frustumCulled=false;scene.add(bossLine075)}
  if(!bossCrystalGroup075){bossCrystalGroup075=new T.Group();scene.add(bossCrystalGroup075);for(let [x,y,z] of crystalSites075){let m=new T.Mesh(new T.OctahedronGeometry(.70,0),new T.MeshLambertMaterial({color:0x8be4dd,emissive:0x29716d}));m.position.set(x+.5,y+1.50,z+.5);bossCrystalGroup075.add(m)}}
  let attr=bossLine075.geometry.attributes.position,arr=attr.array;arr.fill(0);for(let i=0;i<crystalSites075.length;i++){let [x,y,z]=crystalSites075[i],vis=get(x,y,z)===E.aether,b=bossCrystalGroup075.children[i];b.visible=vis;b.rotation.y=now*.001+i;b.position.y=y+1.50+Math.sin(now*.002+i)*.12;if(vis){arr.set([x+.5,y+1.5,z+.5,boss.obj.position.x,boss.obj.position.y+2.7,boss.obj.position.z],i*6)}}attr.needsUpdate=true;bossLine075.visible=crystals.length>0;
 }else{if(el)el.hidden=true;if(bossLine075)bossLine075.visible=false;if(bossCrystalGroup075)bossCrystalGroup075.visible=false}
 // Autumn leaves are visual only: never replace saved or player-built blocks.
 let autumn=r==='main'&&(Math.floor(world.clock/(360*5))%4===2||localBiome075===11);
 if(materials?.[14]?.color)materials[14].color.setHex(autumn?0xd9a45b:0xffffff);
 if(autumn){if(!seasonLeaves075){let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(60*3),3));seasonLeaves075=new T.Points(geo,new T.PointsMaterial({color:0xe9aa51,size:.12,transparent:true,opacity:.85}));seasonLeaves075.frustumCulled=false;scene.add(seasonLeaves075);seasonLeaves075.userData.leaves=[]}
 let a=seasonLeaves075.userData.leaves,arr=seasonLeaves075.geometry.attributes.position.array;seasonLeaves075.visible=true;
 if((seasonTick075-=dt)<=0){seasonTick075=.22;let x=Math.floor(p.x+(Math.random()-.5)*24),z=Math.floor(p.z+(Math.random()-.5)*24),y=surfaceY(x,z);if([14,specialBlocks.autumn].includes(get(x,y,z))&&a.length<60)a.push({x:x+.5,y:y+.5,z:z+.5,age:0})}
 for(let i=a.length-1;i>=0;i--){let q=a[i];q.age+=dt;q.y-=dt*.9;q.x+=Math.sin(q.age*2+i)*dt*.6;q.z+=dt*.15;if(q.age>8||!pass(get(Math.floor(q.x),Math.floor(q.y),Math.floor(q.z))))a.splice(i,1)}
 arr.fill(-999);a.forEach((v,i)=>arr.set([v.x,v.y,v.z],i*3));seasonLeaves075.geometry.attributes.position.needsUpdate=true;
 }else if(seasonLeaves075)seasonLeaves075.visible=false;
}
function guardianModel075(){
 let o=new T.Group(),p=(...q)=>cube(o,...q),m=0xacbbc0,d=0x586771,g=0xd4b26a;
 p(0,2.27,0,.78,.12,.71,d);p(0,2.35,0,.52,.07,.5,g);p(0,1.83,.34,.28,.13,.07,0x354957);for(let i of [-1,1]){p(.72*i,1.75,0,.49,.12,.8,d);p(.72*i,1.84,0,.36,.08,.56,m);p(.75*i,.76,.06,.39,.09,.41,g);p(.28*i,.28,.32,.31,.14,.06,g);for(let j=0;j<3;j++)p(.32*i,.85+j*.16,.36,.34,.068,.08,d)}
 p(0,1.18,0,1.12,1.1,.68,m);p(0,1.98,.02,.66,.55,.60,m);p(0,1.99,.34,.46,.12,.06,d);p(0,1.18,.38,.35,.32,.07,d);p(0,1.18,.43,.20,.18,.045,0x75b9ad);
 for(let i of [-1,1]){p(i*.19,2,.38,.12,.078,.045,0x86ead6);p(i*.70,1.53,0,.42,.38,.74,g);p(i*.76,.92,.05,.33,.92,.36,m);p(i*.76,.51,.08,.38,.34,.41,d);p(i*.28,.40,0,.39,.78,.43,m);p(i*.28,.10,.10,.45,.20,.58,d);p(i*.38,1.36,.355,.11,.35,.04,g)}
 return attachMotionRig(o,'hero')
}
function spawnGuardian075(x,z,id,remote=false){if(world.onlineId||world.dead[id]||actors.some(a=>a.i===id))return false;
 for(let r=0;r<=5;r++)for(let j=0;j<8;j++){let a=Math.floor(x+Math.cos(j*.785)*r),b=Math.floor(z+Math.sin(j*.785)*r),y=findAnimalGround(a,b,surfaceY(a,b)+1);if(y==null||!habitat074({kind:'ironGuardian',evil:true},a+.5,b+.5,y,2.2,.35))continue;let obj=model('ironGuardian');obj.position.set(a+.5,y,b+.5);scene.add(obj);actors.push({kind:'ironGuardian',obj,i:id,hp:100,cool:0,evil:false,remoteVillage:remote,start:obj.position.clone(),standY:y});return true}return false
}
function guardianLoot075(a){let n=3+Math.floor(Math.random()*3);world.drops??=[];let d={uid:Date.now().toString(36)+'-guard-'+(++dropSerial),stack:[53,n,0],pos:a.obj.position.toArray(),realm:world.realm||'main',born:world.clock};world.drops.push(d);ensureDropMesh(d)}
function guardianTick075(a,dt,p){
 let o=a.obj,v=o.position;o.visible=v.distanceTo(p)<40;if(!o.visible)return;let target=a.provoked&&!creative()&&world.mode!==3?{obj:{position:p},player:true}:actors.filter(q=>q.evil&&!q.gone&&q.obj.visible&&q.obj.position.distanceTo(v)<14).sort((a,b)=>a.obj.position.distanceTo(v)-b.obj.position.distanceTo(v))[0];a.cool=(a.cool||0)-dt;a.swing=Math.max(0,(a.swing||0)-dt);
 let goal=target?.obj.position||a.start,dist=Math.hypot(goal.x-v.x,goal.z-v.z),actual=0;if(target&&dist<2.1&&Math.abs(goal.y-v.y)<2.5&&a.cool<=0){a.cool=1.2;a.swing=.38;if(target.player)defend075(v,5);else{target.hp-=8;if(target.hp<=0){target.gone=true;target.obj.visible=false;world.dead[target.i]=true}}}
 else if(dist>1.6){let yaw=Math.atan2(goal.x-v.x,goal.z-v.z);for(let d of [0,.5,-.5,1.1,-1.1,1.8,-1.8]){let x=v.x+Math.sin(yaw+d)*dt*1.65,z=v.z+Math.cos(yaw+d)*dt*1.65,h=actorStand({x:v.x,y:a.standY??Math.round(v.y),z:v.z},x,z,2.2,.32);if(h!=null&&habitat074({kind:'ironGuardian',evil:true},x,z,h,2.2,.32)){v.set(x,h,z);a.standY=h;o.rotation.y=yaw+d;actual=1.65;break}}}
 gaitMotion(o,dt,actual,(a.swing||0)/.38)
}
const curated075=[
 ['سراج المستكشف',0x116c68,0x563e32,0xc58a60,0,0xefbf60,'scarf'],
 ['متسلّق الثلوج',0xd1e4eb,0x4f708e,0x9b684e,0,0x84b9d1,'hood'],
 ['حدّاد الجبال',0x66544a,0x3c3935,0xc38860,0,0xb7bdbe,'apron'],
 ['حارس الغابة',0x47683f,0x624b3c,0x9b6b50,0,0xb0cc71,'hood'],
 ['ربّان الغيوم',0x496b9d,0x344459,0xd7a780,80,0xe2c37b,'pilot'],
 ['قبطان البحر',0x255e77,0x293d54,0xad775b,90,0xf0cd88,'captain'],
 ['فارس الرمال',0xc29d69,0x604837,0x976548,100,0xead298,'wrap'],
 ['عالمة البلور',0x765a9b,0x49365f,0xe2b79a,110,0xc4e4eb,'crystal'],
 ['مهندس الفضاء',0x8c9ea9,0x394659,0xa67455,130,0x8ee4e9,'space'],
 ['حارس الفجر',0x9d473b,0x554042,0xc28b6b,145,0xe1b76c,'knight'],
 ['ساحر النجوم',0x443c7a,0x28213f,0xc89b83,170,0xefd393,'wizard'],
 ['مستكشف الكواكب',0x476273,0x303b4b,0xa16e50,200,0x87c9b5,'space'],
 ['أميرة الياقوت',0xa13d62,0x6a364d,0xdab198,220,0xf4c776,'crystal'],
 ['فارس الليل',0x35384a,0x232e3c,0xa67b65,240,0xa5bed7,'knight'],
 ['صيادة الأثر',0x67807c,0x69543d,0xb6825a,260,0xecd4a0,'scarf'],
 ['رحّالة الواحة',0x38827c,0x725743,0xb57b56,280,0xe8c079,'wrap'],
 ['مستكشف البركان',0x91453c,0x3f3c40,0xc99066,300,0xffb056,'pilot'],
 ['حارسة البحر',0x2d8192,0x365568,0x9e6d51,320,0x9ee0d1,'captain'],
 ['فارس العاصفة',0x636b9e,0x364057,0xc59b7b,350,0xc4d8ec,'knight'],
 ['سيّد الأفق',0x465274,0x2c354e,0xd0a689,400,0xf3cb76,'wizard']
];
for(let i=0;i<20;i++)skinOutfits[i]=curated075[i];
const avatarPartCache075=new Map();
function avatarParts075(index){
 if(avatarPartCache075.has(index))return avatarPartCache075.get(index);
 let s=curated075[index]||curated075[0],[name,c,p,skin,price,g,style]=s,d=shadeRGB(c,-28),light=shadeRGB(c,24),brown=0x5e4433,hair=[0x30291f,0x3d2c25,0x291f22,0x48352a][index%4],face=shadeRGB(skin,17),parts=[],b=(...q)=>parts.push(q);
 b(0,1.04,0,.60,.69,.41,c);b(0,1.34,.04,.68,.14,.45,light);b(0,.70,.02,.65,.14,.46,d);b(0,.74,.245,.63,.08,.05,g);b(0,.73,.279,.14,.12,.04,brown);b(0,.73,.305,.075,.065,.023,g);
 b(0,1.65,.025,.55,.49,.50,skin);b(0,1.63,.285,.46,.32,.045,face);b(0,1.92,-.01,.60,.16,.56,hair);b(0,1.80,-.246,.58,.20,.09,hair);b(-.21,1.83,.08,.12,.19,.42,hair);b(.21,1.85,.06,.12,.15,.43,hair);
 for(let i of [-1,1]){b(i*.15,1.67,.314,.11,.075,.025,0xf8ead4);b(i*.15,1.67,.334,.05,.058,.02,0x282936);b(i*.15,1.75,.319,.13,.025,.02,hair);b(i*.288,1.64,.025,.06,.13,.12,skin)}
 b(0,1.60,.331,.065,.07,.07,skin);b(0,1.50,.312,.13,.026,.025,shadeRGB(skin,-50));
 for(let i of [-1,1]){
 b(i*.41,1.18,0,.22,.33,.31,c);b(i*.41,1.04,0,.25,.07,.34,g);b(i*.41,.91,.008,.18,.23,.22,skin);b(i*.41,.79,.023,.20,.13,.24,brown);
 b(i*.163,.49,0,.27,.39,.31,p);b(i*.163,.29,.02,.29,.10,.34,g);b(i*.163,.16,.045,.30,.23,.38,brown);b(i*.163,.055,.063,.32,.09,.43,0x312c29);b(i*.163,.19,.25,.09,.10,.027,g);
 b(i*.235,1.1,.233,.06,.40,.03,brown);b(i*.235,1.18,.258,.09,.09,.028,g);
 }
 b(0,1.30,.247,.25,.075,.045,g);b(0,1.19,.25,.12,.14,.055,g);b(0,1.19,.285,.063,.07,.02,d);
 if(['scarf','hood','wrap','pilot'].includes(style)){b(0,1.39,.025,.70,.14,.51,g);b(.30,1.12,-.257,.16,.42,.10,g);b(0,1.04,-.35,.49,.55,.26,brown);b(0,1.36,-.35,.58,.14,.28,0xb08b60);b(0,1.02,-.50,.22,.19,.034,g)}
 if(style==='hood'){b(0,1.94,.0,.68,.14,.62,c);b(0,1.68,-.27,.64,.45,.14,c);for(let i of [-1,1])b(i*.30,1.76,0,.11,.35,.48,c)}
 if(style==='apron'){b(0,1.06,.245,.46,.52,.06,brown);b(0,.80,.284,.45,.07,.04,g);b(0,1.91,.033,.63,.09,.59,d);b(-.32,.68,.10,.10,.31,.11,g)}
 if(style==='pilot'||style==='space'){b(0,1.93,0,.64,.18,.61,d);b(0,1.79,.325,.56,.14,.058,g);for(let i of [-1,1])b(i*.15,1.79,.367,.22,.09,.025,0x48778b);if(style==='space'){b(0,1.04,-.32,.49,.62,.22,d);b(0,1.05,-.46,.30,.31,.07,g)}}
 if(style==='captain'||style==='wizard'){b(0,1.95,0,.82,.09,.76,d);b(0,2.035,-.02,.52,.15,.49,c);b(0,1.975,.01,.58,.06,.54,g);if(style==='wizard'){b(0,2.17,-.05,.31,.17,.28,c);b(0,2.28,-.08,.14,.13,.14,g);b(0,1.02,-.255,.64,.68,.08,d)}}
 if(style==='wrap'){b(0,1.91,0,.66,.17,.60,g);b(0,1.82,.33,.54,.07,.04,c);b(0,1.45,.30,.57,.10,.05,g)}
 if(style==='knight'){b(0,1.96,0,.65,.15,.61,d);b(0,1.62,-.25,.63,.46,.12,d);for(let i of [-1,1]){b(i*.42,1.36,.015,.32,.18,.38,g);b(i*.32,1.71,.045,.10,.30,.45,d)}b(0,1.88,.32,.13,.12,.05,g);b(0,1.02,-.26,.68,.66,.08,c)}
 if(style==='crystal'){b(0,1.98,.02,.56,.06,.51,g);b(0,2.05,.26,.12,.13,.08,0xb8f1ea);for(let i of [-1,1]){b(i*.23,1.68,-.15,.12,.46,.26,hair);b(i*.30,1.50,.16,.07,.11,.07,g)}b(0,.84,.259,.25,.09,.05,g)}
 avatarPartCache075.set(index,parts);return parts
}
function avatar075(index){let o=new T.Group();for(let p of avatarParts075(index))cube(o,...p);attachMotionRig(o,'hero');for(let m of o.children)m.userData.baseSkin075=true;return o}
function outfitModel(g,index){
 let parent=g.parent;if(index>=20){if(parent)for(let m of parent.children)if(m.userData.baseSkin075)m.visible=true;outfitModel074(g,index);return}
 if(parent)for(let m of parent.children)if(m!==g&&m.userData.baseSkin075)m.visible=false;
 for(let p of avatarParts075(index))cube(g,...p);attachMotionRig(g,'hero')
}
const avatarImageCache075=new Map();
function avatarImage075(i,angle=.55,width=112,height=128){
 let cacheKey=i+':'+angle+':'+width+':'+height;if(avatarImageCache075.has(cacheKey))return avatarImageCache075.get(cacheKey);
 let c=document.createElement('canvas');c.width=width;c.height=height;let ctx=c.getContext('2d'),parts=avatarParts075(i),faces=[],co=Math.cos(angle),si=Math.sin(angle),scale=height*.36;
 let proj=(x,y,z)=>{let X=x*co+z*si,Z=z*co-x*si;return [width/2+X*scale,height*.91-y*scale-Z*.19*scale,Z+.12*y]};
 for(let [x,y,z,w,h,d,col] of parts){let v=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([a,b,c])=>proj(x+a*w/2,y+b*h/2,z+c*d/2));
 let specs=[[0,1,2,3,-34],[4,5,6,7,10],[0,4,7,3,-20],[1,5,6,2,-12],[3,2,6,7,26],[0,1,5,4,-43]];
 for(let [a,b,c,d,shade] of specs){let pts=[v[a],v[b],v[c],v[d]];faces.push([pts,pts.reduce((a,p)=>a+p[2],0)/4,cssColor(shadeRGB(col,shade))])}}
 faces.sort((a,b)=>a[1]-b[1]);for(let [pts,z,col] of faces){ctx.fillStyle=col;ctx.beginPath();pts.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()}
 let url=c.toDataURL();if(avatarImageCache075.size>100)avatarImageCache075.clear();avatarImageCache075.set(cacheKey,url);return url
}
function skinMarket(){trialWallet();data.ownedOutfits??={0:true};let all=curated075.map((a,i)=>[a,i]),legacy=Object.keys(data.ownedOutfits).map(Number).filter(i=>i>=20&&skinOutfits[i]&&data.ownedOutfits[i]);panel('skins','متجر السكنات · 💎 '+data.trialGems,'<p>20 مظهراً · 4 مجانية · اضغط لمعاينة الشخصية</p><div class="skin-market skin075">'+all.map(([s,i])=>'<article><img alt="'+esc(s[0])+'" src="'+avatarImage075(i)+'"><b>'+s[0]+'</b>'+btn((data.outfit||0)===i?'محدد':skinOwned(i)?'معاينة وارتداء':'💎 '+s[4],'skinPreview073('+i+')','gold')+'</article>').join('')+'</div>'+(legacy.length||data.outfit>=20?'<details><summary>المظاهر القديمة المملوكة</summary>'+[...new Set([...legacy,...(data.outfit>=20?[data.outfit]:[])])].map(i=>btn(skinOutfits[i][0],'skinPreview073('+i+')')).join('')+'</details>':''))}
function skinPreview073(i){if(i>=20)return skinPreviewOld073(i);let s=curated075[i];if(!s)return;skinSelected073=i;skinTurn073=.55;panel('skinPreview073',s[0],'<div class="skin-preview075"><img id="avatarPreview075" alt="'+esc(s[0])+'" src="'+avatarImage075(i,skinTurn073,250,280)+'"></div><div class="row">'+btn('⟲ تدوير','rotateSkin073(-.55)')+btn('تدوير ⟳','rotateSkin073(.55)')+'</div>'+btn(skinOwned(i)?'ارتداء':'شراء · 💎 '+s[4],'buySkin073('+i+')','gold')+btn('رجوع','skinMarket()'))}
function rotateSkin073(a){if(skinSelected073>=20)return rotateSkinOld073(a);skinTurn073=(skinTurn073+a)%(Math.PI*2);let el=$('avatarPreview075');if(el)el.src=avatarImage075(skinSelected073,skinTurn073,250,280)}

// Refresh presence and delivery while the application is open. No OS background push is claimed.
if(typeof document.querySelector==="function"){
 setTimeout(()=>{if(data.introSeen&&!document.hidden)refreshFriends076(false)},100);
 setInterval(()=>{if(data.introSeen&&!document.hidden)refreshFriends076(false)},25000);
 document.addEventListener('visibilitychange',()=>{if(data.introSeen){if(!document.hidden)refreshFriends076(false);else if(onlineSocket?.readyState===1)rpc('profile',{name:playerName(),skin:data.outfit||0,activity:'away'}).catch(()=>{})}});
}

// 0.7.8: actual interactive equipment and polished original visuals.
const specialIcons078=new Map();
function specialIcon078(id){
 if(id===helm079)return helmIcon079();
 if(![29,30,specialBlocks.flame].includes(id))return null;
 if(specialIcons078.has(id))return specialIcons078.get(id);
 let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d');
 const P=(points,col)=>{g.fillStyle=col;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 if(id===29){
  // Original wooden workbench, with sturdy legs and gold-toned tool grid.
  for(let [x,y] of [[12,29],[48,32],[30,41]]){P([[x,y],[x+7,y+3],[x+7,y+21],[x,y+18]],'#765035');P([[x+7,y+3],[x+10,y],[x+10,y+18],[x+7,y+21]],'#4c3329')}
  P([[4,22],[31,8],[60,22],[32,38]],'#d3a871');P([[4,22],[32,38],[32,45],[4,29]],'#91603c');P([[32,38],[60,22],[60,29],[32,45]],'#70472f');
  for(let i=1;i<4;i++){let t=i/4;P([[4+27*t,22-14*t],[5+27*t,22-14*t],[33+28*t,38-16*t],[32+28*t,38-16*t]],'#875b41');P([[31-27*t,8+14*t],[32-27*t,8+14*t],[61-28*t,22+16*t],[60-28*t,22+16*t]],'#875b41')}
  P([[18,26],[31,19],[40,23],[27,30]],'#eccb92');
 }else if(id===30){
  P([[5,19],[32,5],[59,19],[32,34]],'#a7adb1');P([[5,19],[32,34],[32,58],[5,43]],'#646d74');P([[32,34],[59,19],[59,43],[32,58]],'#424f59');
  P([[10,24],[28,34],[28,42],[10,32]],'#222b30');P([[10,35],[28,45],[28,51],[10,42]],'#1d2529');P([[14,39],[24,44],[24,48],[14,43]],'#d57b3e');
  P([[35,35],[55,24],[55,30],[35,41]],'#89949b');P([[35,45],[55,34],[55,36],[35,47]],'#2d3940');P([[13,19],[32,9],[51,19],[32,29]],'#79848b');P([[21,19],[32,13],[43,19],[32,25]],'#505e68');
 }else drawFlame078(g,64,0);
 let src=c.toDataURL();specialIcons078.set(id,src);return src;
}
function drawFlame078(g,n,t){
 g.clearRect(0,0,n,n);
 let k=n/64,dx=Math.sin(t*7)*4;
 const poly=(p,col)=>{g.fillStyle=col;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x*k,y*k):g.moveTo(x*k,y*k));g.closePath();g.fill()};
 poly([[9,60],[5,43],[15,30],[18,45],[24,18],[32+dx,3],[37,28],[45,17],[43,39],[54,29],[58,47],[52,60]],'#ac3c18');
 poly([[13,60],[12,48],[24,35],[25,45],[32+dx,16],[38,39],[47,31],[51,48],[47,60]],'#ff8b27');
 poly([[22,60],[21,49],[31,35],[35,48],[42,42],[43,60]],'#ffe16e');
 poly([[29,60],[30,50],[35,46],[38,60]],'#fff4bc');
}
let fireTexture078=null,fireMaterial078=null,lastFireFrame078=-1;
function fireMaterialFor078(){
 if(!fireMaterial078){let c=document.createElement('canvas');c.width=c.height=64;drawFlame078(c.getContext('2d'),64,0);fireTexture078=new T.CanvasTexture(c);fireTexture078.magFilter=T.NearestFilter;fireTexture078.minFilter=T.NearestFilter;fireTexture078.colorSpace=T.SRGBColorSpace;fireMaterial078=new T.MeshBasicMaterial({map:fireTexture078,transparent:true,alphaTest:.05,depthWrite:false,side:T.DoubleSide})}
 return fireMaterial078;
}
function addFirePlanes078(root,x,y,z,scale=1){for(let a of [Math.PI/4,-Math.PI/4]){let m=new T.Mesh(new T.PlaneGeometry(.95*scale,1.08*scale),fireMaterialFor078());m.position.set(x,y+.54*scale,z);m.rotation.y=a;root.add(m)}}
function tickFire078(t){if(!fireTexture078)return;let f=Math.floor(t*12);if(f===lastFireFrame078)return;lastFireFrame078=f;drawFlame078(fireTexture078.image.getContext('2d'),64,t);fireTexture078.needsUpdate=true}
function heldSpecial078(id){
 let g=new T.Group();g.position.set(.01,.11,-.36);g.rotation.set(.15,.25,-.25);
 if(id===specialBlocks.flame){addFirePlanes078(g,0,-.16,0,.33);return g}
 if(id===upgradeBook073){
  cube(g,0,.02,0,.27,.32,.069,0xe9dabe);
  for(let z of [-.052,.052])cube(g,0,.02,z,.30,.35,.035,0x694986);
  cube(g,-.14,.02,0,.045,.35,.13,0x503160);cube(g,.035,.04,.073,.045,.22,.009,0xdabe71);
  cube(g,.085,-.09,.084,.08,.048,.014,0xdabe71);
 }else{
  cube(g,0,.085,0,.31,.075,.23,0x805136);cube(g,0,.133,-.10,.29,.095,.065,0xb47b45);cube(g,0,.12,.095,.28,.075,.065,0xa6703e);
  for(let x of [-.13,.13]){cube(g,x,-.005,0,.055,.16,.18,0x9d6539);cube(g,x,-.094,.025,.037,.10,.045,0x593b2b);cube(g,x,-.145,.025,.075,.032,.09,0xb5a38a)}
 }
 return g;
}
function dropIcon078(id){
 let src=preview91(id)||specialIcon078(id)||itemPicture(id)||blockPreview(id);
 let mat=new T.MeshBasicMaterial({color:src?0xffffff:intColor(blocks[id][2]),transparent:!!src,alphaTest:.12,side:T.DoubleSide});
 if(src){try{let tex=new T.TextureLoader().load(src);tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestFilter;tex.colorSpace=T.SRGBColorSpace;mat.map=tex;mat.needsUpdate=true}catch{}}
 let m=new T.Mesh(new T.PlaneGeometry(.38,.38),mat);m.userData.ownMat=true;return m;
}
function fallDrop078(d,dt){
 let [x,y,z]=d.pos,ix=Math.floor(x),iz=Math.floor(z),r=.15;
 d.vy078=Math.max(-19,(d.vy078||0)-20*dt);d.rest078=false;
 let next=y+d.vy078*dt;
 // Scan every crossed block; fluids/foliage/flames do not suspend items.
 for(let b=Math.floor(y-r);b>=Math.floor(next-r);b--)if(!pass(get(ix,b,iz))){let surface=b+1+r;if(y>=surface-.055&&next<=surface){next=surface;d.vy078=0;d.rest078=true;break}}
 d.pos[1]=Math.max(worldBottom()+r,next);if(d.pos[1]===worldBottom()+r)d.vy078=0;
}
function normalizeAnimal078(a){if(!a.evil&&a.kind!=='ironGuardian'&&!a.hp078){a.hp=10;a.hp078=true}}
function attackDamage078(id){let g=gear[id];if(g?.kind===3)return [2,2.5,2.5,2.5,3,3,2,3.5,4][g.tier-1]||2;if(g?.kind===1)return [1.5,2,2,2,2.5,2.5,1.5,3,3.5][g.tier-1]||1.5;if(id===76)return 3;return .5}
let arrows078=[],arrowScene078=null,arrowWorld078=null,lastArrow078=-Infinity;
function shootBow078(charge=.4){
 if(!playing||!world||held()!==74||!cam||world.mode===3)return false;
 if(performance.now()-lastArrow078<250)return false;
 if(!count(75)){hint('تحتاج إلى سهام في الحقيبة');return false}
 if(!creative())take(75);
 let s=clamp(charge,.18,1),dir=cam.getWorldDirection(new V()),g=new T.Group();
 cube(g,0,0,0,.035,.035,.54,0xb18a50);cube(g,0,0,.285,.065,.065,.09,0xc8d4da);cube(g,0,.045,-.23,.021,.09,.11,0xf4e3ac);cube(g,.045,0,-.23,.09,.021,.11,0xf4e3ac);
 if(arrowScene078!==scene||arrowWorld078!==world){arrows078=[];arrowScene078=scene;arrowWorld078=world}
 g.position.copy(view3?(eye||cam.position):cam.position).addScaledVector(dir,.5);g.quaternion.setFromUnitVectors(new V(0,0,1),dir);scene.add(g);
 arrows078.push({g,v:dir.multiplyScalar(12+22*s),damage:1+2*s,age:0});lastArrow078=performance.now();sound(440,.12);hotbar();save();return true;
}
function tickArrows078(dt){
 if(arrowScene078!==scene||arrowWorld078!==world){arrows078=[];arrowScene078=scene;arrowWorld078=world;return}
 for(let i=arrows078.length-1;i>=0;i--){let a=arrows078[i],dead=false;a.age+=dt;
 let sub=Math.max(1,Math.ceil(a.v.length()*dt/.12));
 for(let j=0;j<sub&&!dead;j++){let h=dt/sub;a.v.y-=9*h;a.g.position.addScaledVector(a.v,h);let p=a.g.position;
 if(!pass(get(Math.floor(p.x),Math.floor(p.y),Math.floor(p.z)))){dead=true;break}
 for(let target of actors)if(!target.gone&&target.obj.visible&&villageActorHit(target.obj,p)){damageActor078(target,a.damage,74);dead=true;break}
 }
 if(dead||a.age>4){scene.remove(a.g);a.g.traverse(o=>o.geometry?.dispose());arrows078.splice(i,1)}
 else a.g.quaternion.setFromUnitVectors(new V(0,0,1),a.v.clone().normalize());
 }
}
let writingSlot078=-1,writingPage078=0;
function openBook078(){if(held()!==upgradeBook073)return;writingSlot078=world.slot;writingPage078=0;drawBook078()}
function activeBook078(){let s=world?.slots[writingSlot078];if(s?.[0]!==upgradeBook073)return null;s[4]??={title:'',pages:['']};if(!Array.isArray(s[4].pages)||!s[4].pages.length)s[4].pages=[''];return s[4]}
function saveBookPage078(){let b=activeBook078();if(!b)return;let title=$('bookTitle078'),page=$('bookText078');if(title)b.title=title.value.slice(0,45);if(page)b.pages[writingPage078]=page.value.slice(0,1400);save()}
function drawBook078(){let b=activeBook078();if(!b)return resume();panel('book078','الكتاب', '<div class="writing-book078"><input id="bookTitle078" maxlength="45" placeholder="عنوان الكتاب" dir="auto"><textarea id="bookText078" maxlength="1400" placeholder="اكتب هنا…" dir="auto"></textarea><div class="row">'+btn('السابق','turnBook078(-1)')+'<span>صفحة '+(writingPage078+1)+' / '+b.pages.length+'</span>'+btn('التالي / إضافة','turnBook078(1)')+'</div>'+btn('حفظ وإغلاق','saveBookPage078();resume()','gold')+'</div>');$('bookTitle078').value=b.title||'';$('bookText078').value=b.pages[writingPage078]||'';$('bookText078').oninput=saveBookPage078;$('bookTitle078').oninput=saveBookPage078}
function turnBook078(d){saveBookPage078();let b=activeBook078();if(!b)return;if(d>0&&writingPage078===b.pages.length-1&&b.pages.length<24)b.pages.push('');writingPage078=clamp(writingPage078+d,0,b.pages.length-1);drawBook078()}
function inviteFromPause078(){
 if(world?.onlineId)return friendDirectory();
 panel('invite078','دعوة صديق','<p>لإرسال دعوة دخول، يجب أن يكون العالم على الخادم. عالمك الفردي محفوظ محلياً ولا يُرفع تلقائياً.</p>'+btn('إنشاء عالم أونلاين','createServerForm()','gold')+btn('متابعة اللعب','resume()'));
}

// 0.7.9 test: an original, grid-aligned ship helm for offline worlds.
// The actual terrain blocks move together; no copy of a hull or its inventory is created.
helm079=materialAdd('مقود السفينة','Ship Helm','#a97543',true,{kind:'wood'});
recipes.push([helm079,1,52,4,13,1]);

const shipDirs079=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]];
const shipNeighbors079=[...shipDirs079,[0,1,0],[0,-1,0]];
const shipFields079=['props89','boxes','doors','doorFacing','doorHinge','furnaces','ovens','mechanics','beds','bedHeads91','crops','shipUnder079','shipHeading079'];
let shipControl079=null,shipPanel079=null,shipTickAt079=0;
function shipSupported079(id){return !!blocks[id]&&![27,28,specialBlocks.bedrock,specialBlocks.portal].includes(id)}
function shipPosKey079(p){return String(key(...p))}
function shipAdd079(p,d){return p.map((n,i)=>n+d[i])}
function shipFail079(m){throw new Error(m)}
function shipLocal079(){return world&&!world.onlineId&&!world.realm&&world.mode!==3}
function shipCollect079(origin){
 if(!shipLocal079())shipFail079('السفن التجريبية متاحة في العالم الفردي الرئيسي فقط');
 if(get(...origin)!==helm079)shipFail079('لم يعد المقود موجوداً');
 let seen=new Set(),rows=[],todo=[origin],water=false;
 while(todo.length){
  let p=todo.pop(),k=shipPosKey079(p);if(seen.has(k))continue;seen.add(k);
  let id=get(...p);if(id==null||id===-1||id===27){if(id===27)water=true;continue}
  if(!Object.hasOwn(world.edits,k)||world.edits[k]!==id)shipFail079('افصل السفينة عن اليابسة والرصيف والبلوكات الطبيعية');
  if(!shipSupported079(id))shipFail079('توجد بلوكات غير مدعومة في السفينة ('+blockName(id)+')');
  if(id===helm079&&k!==shipPosKey079(origin))shipFail079('ضع مقوداً واحداً لكل سفينة');
  rows.push({p,k,id});for(let d of shipNeighbors079)todo.push(shipAdd079(p,d));
 }
 if(rows.length<2||!water)shipFail079('ابنِ هيكلاً متصلاً بالمقود وملامساً للماء');
 return rows;
}
function shipRotate079(x,z,turn){return turn===1?[-z,x]:turn===-1?[z,-x]:[x,z]}
function shipProject079(p,o,delta,turn){
 let [x,z]=shipRotate079(p[0]-o[0],p[2]-o[2],turn);
 return [o[0]+x+delta[0],p[1],o[2]+z+delta[2]];
}
function helmParts079(x,y,z){
 let parts=[],dir=world?.shipHeading079?.[shipPosKey079([x,y,z])]||0;
 function add(a,b,c,w,h,d,col){
  let dx=a-.5,dz=c-.5;
  if(dir%2){[dx,dz]=[-dz,dx];[w,d]=[d,w]}
  if(dir>=2){dx=-dx;dz=-dz}
  parts.push([.5+dx,b,.5+dz,w,h,d,col]);
 }
 add(.5,.09,.5,.63,.18,.62,0x64432e);add(.5,.35,.5,.18,.53,.19,0x855932);
 add(.5,.63,.5,.22,.22,.26,0xeeba5c);for(let i=0;i<16;i++){let t=i*Math.PI/8;add(.5+.327*Math.cos(t),.64+.327*Math.sin(t),.5,.135,.135,.10,i%2?0x784525:0xcd9448)}
 // Stepped wooden ring and spokes, with a brass hub.
 for(let i=0;i<8;i++){let a=i*Math.PI/4,xx=.5+Math.cos(a)*.325,yy=.64+Math.sin(a)*.325;
  add(xx,yy,.5,.17,.15,.115,0xa47540);
  add(.5+Math.cos(a)*.17,.64+Math.sin(a)*.17,.5,.10,.10,.09,0x916039);
  add(.5+Math.cos(a)*.43,.64+Math.sin(a)*.43,.5,.095,.095,.14,0x684327);
 }
 add(.5,.64,.58,.14,.14,.07,0xe0b86c);
 return parts;
}
function shipStanding079(rows,p=cam.position){
 let coords=new Set(rows.map(r=>r.k));
 let feet=p.y-1.61;
 for(let y=Math.floor(feet-.06)-1;y<=Math.floor(feet+.10);y++){
  if(Math.abs(feet-(y+1))<.36&&coords.has(shipPosKey079([Math.floor(p.x),y,Math.floor(p.z)])))return true;
 }
 return false;
}
function shipOpen079(p){
 if(!shipLocal079())return hint('مقود السفينة متاح تجريبياً في العالم الفردي');
 shipPanel079=p.slice();
 let msg,ok=false;
 try{const rows=shipCollect079(p);msg=rows.length+' بلوكاً متصلاً. قف فوق سطح السفينة قبل القيادة.';ok=true}
 catch(e){msg=e.message}
 panel('ship079','⚓ مقود السفينة','<p>'+esc(msg)+'</p><small>دوران حر 360° بالعصا أو WASD. اقفز لترك المقود. أرسِ السفينة لتعديل البناء وفتح الصناديق. لا تصل السفينة بالرصيف.</small>'+
 (ok?btn('تجميع وقيادة','start91()','gold'):'')+btn('رجوع','resume()'));
}
function shipStart079(){
 try{let rows=shipCollect079(shipPanel079);if(!shipStanding079(rows)||fly||world.ride)shipFail079('قف على سطح السفينة أولاً دون طيران أو مركبة');
  shipControl079={world,p:shipPanel079.slice(),rows};world.shipHeading079??={};let k=shipPosKey079(shipControl079.p);world.shipHeading079[k]??=0;save();resume();hint('مقود السفينة جاهز');
 }catch(e){resume();hint(e.message,4000)}
}
function shipStop079(){shipControl079=null;shipHud079();if(playing)hint('توقفت السفينة. يمكنك البناء والتعديل.');}
function shipHud079(){
 let e=$('shipHud079');if(e)e.remove();
 if(!playing||!steering91())return;
 let box=document.createElement('div');box.id='shipHud079';
 box.innerHTML='<strong id="heading91">⚓ 360°</strong>'+btn('إرساء','dock91()')+btn('ترك المقود','exit91()');
  hud.appendChild(box);
}
function shipMove079(forward,turn){
 if(!playing||!shipLocal079()||shipControl079?.world!==world)return;
 if(performance.now()-shipTickAt079<420)return;
 shipTickAt079=performance.now();
 try{
  const origin=shipControl079.p,rows=shipControl079.rows,heading=world.shipHeading079?.[shipPosKey079(origin)]||0;
  if(rows.some(r=>get(...r.p)!==r.id)){shipStop079();return hint('تغيّر بناء السفينة، أعد تجميعها')};
  if(!shipStanding079(rows)||fly||world.ride){shipStop079();return hint('قف على السفينة للقيادة')}
  const delta=shipDirs079[heading].map(n=>n*forward),old=new Map(rows.map(r=>[r.k,r]));
  const background=p=>{let k=shipPosKey079(p);return old.has(k)?(world.shipUnder079?.[k]===27?27:-1):get(...p)};
  const clear=p=>inside(...p)&&p[1]>=LOW&&p[1]<H&&[-1,27].includes(background(p));
  const dest=rows.map(r=>{
   let p=shipProject079(r.p,origin,delta,turn),k=shipPosKey079(p),id=r.id;
   if(!clear(p))shipFail079('يوجد عائق أمام السفينة');
   if(turn&&logAxis.get(id)>0)id=logVariants.get(logBase.get(id))[3-logAxis.get(id)];
   return {...r,to:p,toKey:k,toId:id,under:background(p)};
  });
  let nextKeys=new Set(dest.map(r=>r.toKey));
  // Conservative collision check at intermediate orientations, not only at the final turn.
  if(turn)for(let r of rows)for(let a=1;a<8;a++){let rad=turn*a*Math.PI/16,x=r.p[0]-origin[0],z=r.p[2]-origin[2],p=[origin[0]+Math.round(x*Math.cos(rad)-z*Math.sin(rad)),r.p[1],origin[2]+Math.round(x*Math.sin(rad)+z*Math.cos(rad))];if(!clear(p))shipFail079('لا توجد مساحة كافية للدوران')}
  let wet=false;
  for(let r of dest)for(let d of shipNeighbors079){
   let p=shipAdd079(r.to,d),k=shipPosKey079(p);if(nextKeys.has(k))continue;let v=background(p);
   if(v===27)wet=true;
   else if(v!==-1&&v!=null)shipFail079('لا يمكن الإبحار بمحاذاة بلوكات متصلة أو على اليابسة');
  }
  if(!wet)shipFail079('يجب أن تبقى السفينة في الماء');
  // Validate occupied metadata and back up the affected cells before committing.
  const affected=new Map();
  for(let row of [...rows.map(r=>({p:r.p,k:r.k})),...dest.map(r=>({p:r.to,k:r.toKey}))]){
   if(affected.has(row.k))continue;
   let fields={};for(let f of shipFields079)if(Object.hasOwn(world[f]||{},row.k))fields[f]=world[f][row.k];
   if(!old.has(row.k)&&Object.keys(fields).some(f=>!['shipUnder079','shipHeading079'].includes(f)))shipFail079('توجد بيانات بلوك في مسار السفينة');
   affected.set(row.k,{...row,id:get(...row.p),edit:Object.hasOwn(world.edits,row.k),editVal:world.edits[row.k],fields});
  }
  const prev=cam.position.clone(),prevYaw=cam.rotation.y,prevPos=world.pos,prevStoredYaw=world.yaw,prevPitch=world.pitch;
  let nextCam=prev.clone();if(turn){let [x,z]=shipRotate079(prev.x-origin[0]-.5,prev.z-origin[2]-.5,turn);nextCam.x=origin[0]+.5+x;nextCam.z=origin[2]+.5+z;}
  nextCam.x+=delta[0];nextCam.z+=delta[2];
  try{
   for(let r of rows){let under=world.shipUnder079?.[r.k]===27?27:-1;change(...r.p,under);}
   for(let k of affected.keys())for(let f of shipFields079)if(world[f])delete world[f][k];
   for(let r of dest){
    change(...r.to,r.toId);
    let fields=affected.get(r.k).fields;
    for(let f of shipFields079){if(!Object.hasOwn(fields,f)||f==='shipUnder079'||f==='shipHeading079')continue;world[f]??={};world[f][r.toKey]=f==='doorFacing'?(fields[f]-turn+4)%4:fields[f]}
    if(r.under===27){world.shipUnder079??={};world.shipUnder079[r.toKey]=27}
   }
   let newOrigin=shipProject079(origin,origin,delta,turn);world.shipHeading079??={};world.shipHeading079[shipPosKey079(newOrigin)]=(heading+turn+4)%4;
   cam.position.copy(nextCam);cam.rotation.y-=turn*Math.PI/2;cam.updateMatrixWorld();
   if(collides(cam.position))shipFail079('لا توجد مساحة آمنة للاعب');
   world.pos=cam.position.toArray();world.yaw=cam.rotation.y;world.pitch=cam.rotation.x;
   localStorage.setItem('siraj1-login-test86',serializeGame86());
   shipControl079.p=newOrigin;shipControl079.rows=dest.map(r=>({p:r.to,k:r.toKey,id:r.toId}));vy=0;ground=true;clearMine();press=null;
  }catch(e){
   cam.position.copy(prev);cam.rotation.y=prevYaw;cam.updateMatrixWorld();world.pos=prevPos;world.yaw=prevStoredYaw;world.pitch=prevPitch;
   for(let [k,a] of affected){change(...a.p,a.id);if(a.edit)world.edits[k]=a.editVal;else delete world.edits[k];for(let f of shipFields079){if(Object.hasOwn(a.fields,f)){world[f]??={};world[f][k]=a.fields[f]}else if(world[f])delete world[f][k]}}
   throw e;
  }
  // Queue rebuild of only the modified chunks; avoid rebuilding the whole world.
  sound(280,.08);hint('⚓ '+rows.length+' بلوكاً');
 }catch(e){hint(e.message,3500)}
}
const shipTapOriginal079=tapWorld;
tapWorld=function(h){
 if(h?.hull91){if(h.part93?.id===canon93)return naval93(h.part93);return vesselMenu91()}if(steering91())return;if(h?.a&&get(...h.a)===helm079){if(hull91())return hint('أرسِ السفينة العائمة أولاً');return shipOpen079(h.a)}
 let before=h?.prev&&shipLocal079()?get(...h.prev):null;
 if(held()===helm079&&!shipLocal079())return hint('هذا المقود للعالم الفردي الرئيسي فقط');
 const out=shipTapOriginal079(h);
 if(h?.prev&&shipLocal079()&&before!==get(...h.prev)&&shipControl079?.world===world)shipStop079();
 if(h?.prev&&shipLocal079()&&before===27&&shipSupported079(get(...h.prev))){
  world.shipUnder079??={};world.shipUnder079[shipPosKey079(h.prev)]=27;save();
 }
 return out;
};
const shipSmashOriginal079=smash;
smash=function(h){let local=shipLocal079(),p=h?.a,k=p&&shipPosKey079(p),id=p&&get(...p);let out=shipSmashOriginal079(h);
 if(local&&k&&id!==get(...p)){if(world.shipUnder079?.[k]===27){change(...p,27);delete world.shipUnder079[k]}if(world.shipHeading079)delete world.shipHeading079[k];if(shipControl079?.world===world)shipStop079();save()}
 return out;
};
const shipResumeOriginal079=resume;
resume=function(){if(cam)cam.rotation.z=0;shipResumeOriginal079();shipHud079()};
const shipHomeOriginal079=home;
home=function(){driver91=null;shipControl079=null;shipPanel079=null;shipHomeOriginal079()};

// Single-player gamerules. Older worlds keep their original defaults.
const rulesDefaults079={keep_inventory:false,fall_damage:true,drowning_damage:true};
function rule079(name){return !world?.onlineId&&(world?.rules079?.[name]??rulesDefaults079[name])}
function localCommand079(text){
 if(!world||world.onlineId)return;
 if(!world.allowCommands079||world.mode===2||world.hardcoreEnded079)return chatNotice('الأوامر غير مفعلة لهذا العالم.');
 let m=/^\/gamerule\s+(keep_inventory|fall_damage|drowning_damage)(?:\s+(true|false))?$/i.exec(text);
 if(!m)return chatNotice('الاستخدام: /gamerule keep_inventory|fall_damage|drowning_damage true|false');
 const name=m[1].toLowerCase();
 world.rules079??={...rulesDefaults079};
 if(m[2]!=null){world.rules079[name]=m[2].toLowerCase()==='true';save()}
 chatNotice(name+' = '+world.rules079[name]);
}
function ruleSuggest079(){
 let el=$('chatText');if(!el||world?.onlineId)return;
 let q=el.value.trim().toLowerCase(),box=$('ruleHints079');if(!box)return;
 box.innerHTML='';
 if(!world.allowCommands079||world.mode===2||!q.startsWith('/'))return;
 let options=Object.keys(rulesDefaults079).flatMap(k=>['true','false'].map(v=>'/gamerule '+k+' '+v)).filter(v=>v.startsWith(q));
 for(let v of options){let b=document.createElement('button');b.textContent=v;b.onclick=()=>{el.value=v;ruleSuggest079();el.focus()};box.appendChild(b)}
}
const chatOriginal079=chatPanel;
chatPanel=function(){chatOriginal079();if(!world.onlineId){let input=$('chatText'),box=document.createElement('div');box.id='ruleHints079';input.parentNode.after(box);input.addEventListener('input',ruleSuggest079)}};
function deathScreen079(){
 if(!world||world.onlineId)return;
 shipStop079();
 if(renderer&&cam&&scene){cam.rotation.z=.17;renderer.render(scene,cam)}
 let cause=world.deathCause079||'فقدان الصحة',score=Math.floor(world.xp||0),hardcore=world.mode===2;
 panel('death079','You Died!','<p>'+esc(cause)+'</p><p>Score: '+score+'</p>'+
 btn(hardcore?'Spectate World · مشاهدة العالم':'Respawn · عودة للحياة','deathResolve079()','gold')+
 btn('Title Screen · القائمة الرئيسية','save();home()'));
 ui.classList.add('death-screen079');
}
function deathResolve079(){
 if(!world?.deathPending079||world.onlineId)return;
 const w=world;w.deathPending079=false;w.deathResolving079=true;
 try{die();if(world===w)resume()}finally{delete w.deathResolving079;delete w.deathCause079;save();ui.classList.remove('death-screen079')}
}

let helmIconCache079=null;
function helmIcon079(){
 if(helmIconCache079)return helmIconCache079;
 let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d');
 g.fillStyle='#67462f';g.fillRect(17,54,30,6);g.fillStyle='#a37542';g.fillRect(28,33,8,25);
 g.lineCap='square';for(let i=0;i<8;i++){let a=i*Math.PI/4;g.strokeStyle='#765033';g.lineWidth=5;g.beginPath();g.moveTo(32,28);g.lineTo(32+25*Math.cos(a),28+25*Math.sin(a));g.stroke()}
 g.strokeStyle='#8b5e34';g.lineWidth=9;g.beginPath();g.arc(32,28,18,0,2*Math.PI);g.stroke();g.strokeStyle='#c3925b';g.lineWidth=4;g.stroke();
 g.fillStyle='#d9b06d';g.fillRect(27,23,10,10);helmIconCache079=c.toDataURL();return helmIconCache079;
}
// SirajCraft 0.7.13. Append IDs to keep all earlier worlds compatible.
var extras89=new Map(),ovens89=[],discs89=[],player89;
function extra89(kind,name,color,cost,qty=1,place=true){
 let id=materialAdd(name,name,color,place,{kind:kind==='glass'?'glass':'wood'});
 extras89.set(id,kind);if(cost)recipes.push([id,qty,...cost]);return id
}
blocks[50][0]='قصب السكر';
recipes.push([50,2,51,2,2,1],[woodStyles[8][3],4,E.rose,1]);
for(let [a,e,l,p] of woodStyles)smelts[l]=18;
for(let p of [...woodStyles.map(a=>a[3]),6,7,8,9,10,15,16,E.rose]){
 let n=' '+blocks[p][0],c=blocks[p][2];
 extra89('slab','نصف بلاطة'+n,c,[p,3],6);recipes.at(-1).pattern89=[[p,p,p]];
 extra89('steps','درج'+n,c,[p,6],4);recipes.at(-1).pattern89=[[p,null,null],[p,p,null],[p,p,p]];
 extra89('fence','سياج'+n,c,[p,4,52,2],3);
 extra89('gate','بوابة سياج'+n,c,[p,2,52,4]);
 if(woodStyles.some(t=>t[3]===p)){
 extra89('trap','باب أرضي'+n,c,[p,6],2);recipes.at(-1).pattern89=[[p,p,p],[p,p,p]];
 extra89('tree','شتلة'+n,'#61973c',[14,1,p,1]);newBlockMeta.get(blocks.length-1).log=woodStyles.find(t=>t[3]===p)[2];
 let b=extra89('button','زر'+n,c,[p,1]);mechanicById.set(b,{kind:'button',id:b,ar:blocks[b][0]});mechanicPass.add(b)
 }}
for(let [i,[name,c]] of colorPalette072.entries()){
 let col=cssColor(c),g=extra89('glass','زجاج '+name,col,[11,4,dyeIds[i],1],4);
 extra89('pane','لوح زجاج '+name,col,[g,6],16);
 extra89('banner','راية '+name,col,[woolIds[i],6,52,1])
}
extra89('pane','لوح زجاج شفاف','#b5e9f7',[11,6],16);
extra89('bars','قضبان حديدية','#87939b',[53,6],16);
for(let id of [18,54,55,56,58,22,23]){let b=extra89('solid','كتلة '+blocks[id][0],blocks[id][2],[id,9]);recipes.push([id,9,b,1])}
var bell89=extra89('bell','جرس القرية','#f2b831',[55,3,7,2]),warp89=extra89('warp','بلورة انتقال بنفسجية','#b464ef',[64,1,22,1],1,false),
lapis89=extra89('gem','اللازورد','#2955b5',null,1,false),totem89=extra89('totem','توتم الحياة','#e7c259',[55,4,22,2,64,1],1,false),
meal89=extra89('meal','مسحوق العظام','#edead5',[18,1,51,2],3,false),bone89=extra89('solid','بلوكة مسحوق العظام','#ece4c9',[meal89,9]);
recipes.push([meal89,9,bone89,1]);
extra89('pot','أصيص زهور','#bf6846',[9,3]);extra89('sign','لافتة كتابة','#c59155',[13,6,52,1],3);extra89('frame','إطار عرض','#a76136',[52,8,63,1]);extra89('stand','حامل الدروع','#b78143',[52,6,6,1]);extra89('art','لوحة فنية','#ec9d5b',[52,8,40,1]);
extra89('box','مشغل الأقراص','#8e482f',[13,8,23,1]);
for(let i=1;i<=20;i++)discs89.push(extra89('disc','قرص موسيقي '+i,cssColor(colorPalette072[i%colorPalette072.length][1]),[18,1,54,1,i<=16?dyeIds[i-1]:i+2,1],1,false));
for(let [a,m] of [['صهر المعادن',53],['تفحيم الخشب',13],['شواء الطعام',7]])ovens89.push(extra89('oven','فرن سريع · '+a,blocks[m][2],[30,1,m,4]));
function fast89(o,i){return [[19,20,21,24,25],woodStyles.map(t=>t[2]),[59,65,48]][ovens89.indexOf(o)]?.includes(i)}
function isShape89(id){return ['mod93','canon93','blast93','vertical','steps','slab','trap','gate','fence','bars','pane','tree','banner','bell','sign','art','stand','pot','frame','box','oven'].includes(extras89?.get(id))}
function glass89(id){return id===11||id===134||megaBlock(id)?.kind==='glass'||['pane','glass'].includes(extras89?.get(id))}
function rotate89(a,d=0){for(let p of a)for(let j=0;j<d;j++)[p[0],p[2],p[3],p[5]]=[p[2],1-p[0],p[5],p[3]];return a}
function shape89(id,x,y,z){
 let kind=extras89.get(id),s=world?.props89?.[key(x,y,z)]||{},a=[],c=intColor(blocks[id][2]),r=(x,y,z,w,h,d,col=c)=>a.push([x,y,z,w,h,d,col]),wood=0x825736,metal=0x475358;
 if(['mod93','canon93','blast93'].includes(kind))return rotate89(model93(id),s.dir);if(kind==='oven'){let p=furnitureParts(30,x,y,z);p[1][6]=c;return p}
 if(kind==='vertical')r(.5,.5,.25,1,1,.5);if(kind==='steps'||kind==='slab'){r(.5,s.top?.75:.25,.5,1,.5,1);if(kind==='steps')step91(x,y,z,s,r)}
 if(['slab','vertical','steps'].includes(kind))trim92(a,c);
 if(kind==='trap'){
 let plank=(x,y,z,w,h,d,col)=>s.open?r(x,s.top?1-z:z,y,w,d,h,col):r(x,s.top?1-y:y,z,w,h,d,col);
 for(let i=0;i<5;i++)plank(.1+i*.2,.065,.5,.194,.125,1,shadeRGB(c,i%2?10:-7));
 for(let z of [.12,.88])plank(.5,.134,z,1,.024,.115,shadeRGB(c,-34));
 for(let x of [.18,.82]){plank(x,.16,.10,.115,.046,.2,metal);plank(x,.185,.14,.048,.01,.05,0xffc15c)}
 plank(.5,.16,.84,.24,.06,.082,0xe6ac51)
 }
 if(kind==='gate'){for(let i of [.08,.92]){r(i,.5,.5,.16,1,.16);for(let j of [.28,.78])r(s.open?i:(i<.5?.26:.74),j,s.open?.72:.5,s.open?.1:.48,.15,s.open?.53:.1)}}
 if(kind==='pane')return pane91(x,y,z,s,c);if(['fence','bars'].includes(kind)){
 let thin=kind!=='fence',pane=kind==='pane',linked=0;
 if(!pane)r(.5,.5,.5,thin?.08:.22,1,thin?.08:.22);
 for(let [dx,,dz] of mechanicsDirs){let n=get(x+dx,y,z+dz);if(n<0||pass(n))continue;linked++;
 let arm=[];for(let j of (thin?[.04,.96]:[.32,.79]))arm.push([.75,j,.5,.5,thin?.07:.14,thin?.07:.11,c]);
 if(thin)arm.push([.75,.5,.5,.055,1,.055,c]);if(pane)arm.push([.5,.5,.5,.06,1,.06,c]);
 a.push(...rotate89(arm,dx>0?0:dx<0?2:dz>0?3:1))}
 if(!linked&&thin){for(let i of [.04,.5,.96])r(i,.5,.5,.06,1,.06);for(let j of [.04,.96])r(.5,j,.5,1,.06,.06)}
 return linked?a:rotate89(a,s.dir)}
 if(kind==='bell')return bell91(x,y,z);
 if(kind==='tree'){r(.5,.26,.5,.08,.52,.08,wood);r(.5,.56,.5,.35,.34,.35);r(.5,.78,.5,.2,.16,.2,0x91bf49)}
 if(kind==='banner'||kind==='sign'){r(.5,.49,.46,.07,.98,.07,wood);r(.5,kind==='sign'?.73:.56,.54,.89,kind==='sign'?.49:.84,.07);r(.5,.98,.5,.96,.05,.09,wood)}
 if(kind==='art'||kind==='frame'){r(.5,.5,.1,.96,.96,.11,wood);r(.5,.5,.17,.82,.82,.05,kind==='art'?0xff9864:0x853b26);if(kind==='art'){r(.7,.68,.21,.18,.18,.03,0xffec92);for(let i=0;i<8;i++){let h=.1+.055*Math.abs(i-4);r(.15+i*.1,.1+h/2,.22,.101,h,.04,0x18555c)}}}
 if(kind==='stand'){r(.5,.05,.5,.8,.1,.55,metal);for(let i of [.36,.64])r(i,.45,.5,.08,.8,.09);r(.5,.73,.5,.92,.08,.08);r(.5,.9,.5,.12,.2,.12)}
 if(kind==='pot'){r(.5,.14,.5,.37,.28,.37);r(.5,.3,.5,.46,.1,.46);if(s.item)for(let [u,v,w,b,h,d,col] of flowerParts073(s.item[0]))r(u,v*.8+.34,w,b,h*.8,d,col)}
 if(kind==='box')return radio93(s);if(kind==='art'&&s.art93!=null)return rotate89([[.5,.5,.08,.96,.96,.09,wood]],s.dir)
 if(s.item&&kind!=='pot'&&kind!=='frame'){let col=intColor(blocks[s.item[0]][2]);r(.5,.58,kind==='frame'?.28:.5,.48,.46,.2,col)}
 return rotate89(a,s.dir)
}
function placed89(p,id,h){
 if(id===50){(world.cane93??={})[key(...p)]=world.clock+40;return}if(!isShape89(id)&&id!==30&&id!==37)return;
 let s=(world.props89??={})[key(...p)]={dir:placementFacing()};
 if(['steps','slab','trap'].includes(extras89.get(id)))s.top=h.a[1]>p[1]||h.a[1]===p[1]&&h.hitY>.5;
 if(extras89.get(id)==='vertical'&&p[1]===h.a[1])s.dir=p[0]>h.a[0]?1:p[0]<h.a[0]?3:p[2]>h.a[2]?0:2;
 if(extras89.get(id)==='art')hang93(s,p,h)
 if(extras89.get(id)==='tree')s.end=world.clock+100;
 if(extras89.get(id)==='sign')s.text=(prompt('اكتب نص اللافتة')||'').slice(0,100)
}
function play89(i){player89?.pause();player89=new Audio(''+i+'.mp3');player89.play().catch(()=>hint('تعذّر تشغيل الصوت'))}
function use89(h,id){
 let [x,y,z]=h.a,k=key(x,y,z),target=get(x,y,z),kind=extras89.get(target);
 if(world.onlineId||!mayEdit(x,z))return false;
 if(id===target&&baseSlab92.has(id)&&!collides(cam.position,k)){
 let state=(world.props89??={})[k]||{},d=mechanicsDirs[state.dir||0],face=h.prev;
 if(face&&(kind==='slab'?face[1]-y===(state.top?-1:1):(face[0]-x)*d[0]+(face[2]-z)*d[2]===1)&&take(id)){change(x,y,z,baseSlab92.get(id));delete world.props89[k];hotbar();save();return true}}
 if(id===meal89&&(world.crops[k]||kind==='tree')){
 let t=world.crops[k]||world.props89?.[k];if(!t||t.end<=world.clock)return false;
 if(take(id)){t.end=Math.max(world.clock,t.end-(kind==='tree'?34:cropDuration(t.id)/3+.01));hotbar();save()}return true}
 if(use93(h,id,target,kind,k))return true;if(!['gate','trap','bell','sign','pot','frame','stand'].includes(kind))return false;
 let s=(world.props89??={})[k]??={};
 if(kind==='gate'||kind==='trap')s.open=!s.open;
 else if(kind==='bell'){ring91(x,y,z);play89(0)}
 else if(kind==='sign'){if(id!=null)return false;s.text=(prompt('نص اللافتة',s.text||'')??s.text??'').slice(0,100)}
 else if(s.item){if(id!=null){hint('اضغط بيد فارغة لاسترجاع العنصر');return true}if(add(...s.item))delete s.item}
 else if(id!=null&&(kind==='frame'||kind==='pot'&&isFlower073(id)||kind==='stand'&&armorTypes[id])){
 let stack=world.slots[world.slot];s.item=stack.slice();s.item[1]=1;if(!creative()&&--stack[1]===0)world.slots[world.slot]=null
 }else return false;
 dirty.add(region(x,z));hotbar();save();return true
}
function grow89(){
 if(world.onlineId||world.realm||world.nextTree89>world.clock)return;world.nextTree89=world.clock+2;
 for(let [k,s] of Object.entries(world.props89||{})){if(s.end==null||s.end>world.clock)continue;let [x,y,z]=unpack(k),id=get(x,y,z);if(extras89.get(id)!=='tree'||y>55||![0,1].includes(get(x,y-1,z)))continue;
 if([1,2,3,4].some(j=>get(x,y+j,z)!==-1))continue;
 for(let j=0;j<4;j++)change(x,y+j,z,newBlockMeta.get(id).log);
 for(let j=2;j<=4;j++)for(let u=-1;u<=1;u++)for(let w=-1;w<=1;w++)if(get(x+u,y+j,z+w)===-1)change(x+u,y+j,z+w,14);
 delete world.props89[k];save();break}
}
function warpPanel89(){if(world.onlineId||world.realm)return hint('للعالم الرئيسي الفردي');wayTargets=Object.keys(world.waypoints||{}).filter(k=>get(...world.waypoints[k].pos)===mechanicsIds.waystone);panel('waystone','بلورة الانتقال',wayTargets.map((k,i)=>btn(esc(world.waypoints[k].name),'travelWaystone('+i+')')).join('')||'<p>فعّل حجر انتقال أولاً</p>')}
function markers89(){
 if(!cam?.isCamera||!document.body.appendChild||!world||!world.markers?.length&&!$('pins89'))return;
 let e=$('pins89');if(!e){e=document.createElement('div');e.id='pins89';hud.appendChild(e)}
 if(!e.replaceChildren)return;e.replaceChildren();cam.updateMatrixWorld();
 for(let m of (world.markers||[]).slice(0,64)){if(!m?.pos||m.realm!==(world.realm||'main'))continue;let v=new V(...m.pos).project(cam);if(Math.abs(v.x)>1||Math.abs(v.y)>1||Math.abs(v.z)>1)continue;
 let b=document.createElement('span');b.style.cssText='position:fixed;pointer-events:none;transform:translate(-50%,-100%);text-align:center;color:white;text-shadow:1px 1px 2px #000;left:'+50*(1+v.x)+'%;top:'+50*(1-v.y)+'%';b.textContent='⚑ '+m.name;b.style.color=m.color||'#ffe096';e.appendChild(b)}
}
function leaf89(id){
 let tint=(color,shift)=>'#'+[16,8,0].map(k=>Math.max(0,Math.min(255,((parseInt(color.slice(1),16)>>k)&255)+shift)).toString(16).padStart(2,'0')).join('');

 if(![14,specialBlocks.violet,...biomeMaterials.map(m=>m.leaves)].includes(id))return;
 let c=document.createElement('canvas');c.width=c.height=32;let g=c.getContext('2d'),base=blocks[id][2];g.fillStyle=base;g.fillRect(0,0,32,32);
 for(let i=0;i<440;i++){let x=i*17%32,y=(i*37+Math.floor(i/32)*9)%32;g.fillStyle=tint(base,(i*71%89)-49);g.fillRect(x,y,3,2);g.fillStyle=tint(base,(i*13%53)+6);g.fillRect(x+1,y,1,1)}return c
}
function decorate89(group,id,x,y,z,X,Z){
 const t=extras89.get(id),s=world.props89?.[key(x,y,z)]||{},angle=(s.dir||0)*Math.PI/2;
 function plane(tex,w,h,v,d,opacity=1){
 let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,transparent:true,opacity,depthWrite:false}));m.userData.private89=true;m.rotation.y=angle;m.position.set(x-X+.5+d*Math.sin(angle),y+v,z-Z+.5+d*Math.cos(angle));group.add(m);return m}
 if(t==='art'&&s.art93!=null){let [w,h]=s.size93||[1,1],tex=painting93(s.art93,w,h);let m=plane(tex,w-.025,h-.025,h/2,-.36);m.position.x+=(w-1)/2*Math.cos(angle);m.position.z-=(w-1)/2*Math.sin(angle)}
 if(t==='pane')return;
 if(t==='sign'&&s.text){
 let c=document.createElement('canvas');c.width=512;c.height=240;let g=c.getContext('2d');g.fillStyle='#341c11';g.textAlign='center';g.font='bold 46px sans-serif';g.direction='rtl';(s.text.match(/.{1,25}/gu)||[]).forEach((line,i)=>g.fillText(line,256,50+i*56,494));plane(new T.CanvasTexture(c),.86,.45,.73,.082)}
 if(t==='frame'&&s.item){let src=itemPicture(s.item[0])||blockPreview(s.item[0]);if(src){let tex=new T.TextureLoader().load(src);tex.colorSpace=T.SRGBColorSpace;plane(tex,.66,.66,.5,-.29)}}
}
function dispose89(m){m.geometry.dispose();if(m.userData.private89){m.material.map?.dispose();m.material.dispose()}}

// Saved open states use the original item names everywhere.
for(let [opened,closed] of doorReverse)blocks[opened]=blocks[closed].slice();
blocks[35]=blocks[31].slice();

// A floating hull has a local coordinate system. Only docking converts it back to terrain.
var sailModel91=null,driver91=null,deck91=null
function hull91(){return world&&!world.realm&&!world.onlineId?world.vessel91:null}
function steering91(){return !!driver91&&driver91===hull91()}
function rotatePoint91(x,z,a){let c=Math.cos(a),s=Math.sin(a);return [x*c-z*s,x*s+z*c]}
function deckPoint91(b,x,z){return rotatePoint91(x-b.x,z-b.z,-b.a)}
function deckHit91(x,y,z){
 let b=hull91();if(!b)return null
 if(deck91?.b!==b)deck91={b,map:new Map(b.rows.map(r=>[r.x+','+r.y+','+r.z,r]))}
 let [u,v]=deckPoint91(b,x,z);return deck91.map.get(Math.floor(u+.5)+','+Math.floor(y)+','+Math.floor(v+.5))
}
function aboard91(b){let p=cam.position;return !!deckHit91(p.x,p.y-1.75,p.z)&&!fly&&!world.ride}
function drawHull91(){
 let b=hull91()
 if(sailModel91&&(sailModel91.b!==b||sailModel91.parent!==scene)){
  sailModel91.removeFromParent();for(let m of sailModel91.children)m.geometry.dispose();sailModel91=null
 }
 if(!b||!scene||!materials)return
 if(!sailModel91){
  let g=new T.Group(),parts=[]
  for(let r of b.rows){
   if(r.id===helm079&&r.parts){
 let w=detailMesh(r.parts.slice(2).map(([x,y,z,...rest])=>[x-.5,y-.64,z-.5,...rest]))
 w.position.set(r.x,r.y+.64,r.z);g.add(w);g.wheel=w;g.wheelAxis=Math.abs(r.parts[2][3]-0.26)<.001?'x':'z'
 for(let [x,y,z,...rest] of r.parts.slice(0,2))parts.push([x+r.x-.5,y+r.y,z+r.z-.5,...rest]);continue}
 if(r.parts){for(let [x,y,z,...rest] of r.parts)parts.push([x+r.x-.5,y+r.y,z+r.z-.5,...rest]);continue}
   let geo=new T.BoxGeometry();geo.setAttribute('color',new T.BufferAttribute(new Float32Array(72).fill(1),3))
   let m=new T.Mesh(geo,Array.from({length:6},(_,i)=>materials[faceMaterial(r.id,i,r.x,r.y,r.z)]||materials[r.id]))
   m.position.set(r.x,r.y+.5,r.z);g.add(m)
  }
  if(parts.length)g.add(detailMesh(parts));g.b=b;scene.add(g);sailModel91=g
 }
 if(sailModel91.wheel){let w=sailModel91.wheel,k=sailModel91.wheelAxis;w.rotation[k]+=( (steering91()?rudder93:0)-w.rotation[k])*.17} sailModel91.position.set(b.x,0,b.z);sailModel91.rotation.y=-b.a
}
function commitHull91(cells,next){
 let prev=world.vessel91,edits=cells.map(({p})=>{let k=key(...p);return {p,id:get(...p),k,e:world.edits[k],fields:Object.fromEntries(shipFields079.map(f=>[f,world[f]?.[k]]))}})
 function apply(rs){for(let r of rs){let k=key(...r.p);change(...r.p,r.id);for(let f of shipFields079){if(r.fields?.[f]!=null)(world[f]??={})[k]=r.fields[f];else if(world[f])delete world[f][k]}}}
 try{apply(cells);world.vessel91=next;world.pos=cam.position.toArray();world.yaw=cam.rotation.y;localStorage.setItem('siraj1-login-test86',serializeGame86())}
 catch(e){world.vessel91=prev;apply(edits);for(let r of edits)if(r.e===undefined)delete world.edits[r.k];throw e}
}
function start91(){
 try{
 let b=hull91()
 if(!b){
 let p=shipPanel079,rows=shipCollect079(p);if(!shipStanding079(rows)||fly||world.ride)shipFail079('قف فوق سطح السفينة أولاً')
 b={x:p[0]+.5,z:p[2]+.5,a:0,heading:-cam.rotation.y,rows:rows.map(({p:q,k,id})=>({origin:k,x:q[0]-p[0],y:q[1],z:q[2]-p[2],id,parts:furnitureKinds(id)?furnitureParts(id,...q):null,fields:Object.fromEntries(shipFields079.filter(f=>world[f]?.[k]!=null).map(f=>[f,world[f][k]]))}))}
 commitHull91(rows.map(r=>({p:r.p,id:world.shipUnder079?.[r.k]===27?27:-1})),b)
 }else if(!aboard91(b))shipFail079('قف على سطح السفينة')
 driver91=b;cam.rotation.y=-(b.heading+b.a);resume();drawHull91();shipHud079()
 }catch(e){resume();hint(e.message,3200)}
}
function dock91(){
 let b=hull91();if(!b)return
 let turn=Math.round(b.a/(Math.PI/2)),baseX=Math.floor(b.x),baseZ=Math.floor(b.z),cells=[]
 try{
 if(!aboard91(b))shipFail079('قف على سطح السفينة أولاً')
 for(let r of b.rows){
 let [dx,dz]=rotatePoint91(r.x,r.z,turn*Math.PI/2),p=[baseX+Math.round(dx),r.y,baseZ+Math.round(dz)],old=get(...p),k=key(...p)
 if(!inside(...p)||![-1,27].includes(old)||shipFields079.some(f=>world[f]?.[k]!=null))shipFail079('لا توجد مساحة للإرساء هنا')
 let fields=JSON.parse(JSON.stringify(r.fields));delete fields.shipUnder079;if(old===27)fields.shipUnder079=27
 if(fields.doorFacing!=null)fields.doorFacing=((fields.doorFacing-turn)%4+4)%4
 if(fields.mechanics)fields.mechanics.dir=((fields.mechanics.dir-turn)%4+4)%4; if(fields.props89)fields.props89.dir=((fields.props89.dir-turn)%4+4)%4
 if(r.id===helm079)fields.shipHeading079=((Math.round(b.heading/(Math.PI/2))+turn)%4+4)%4
 let id=r.id;if(turn%2&&logAxis.get(id)>0)id=logVariants.get(logBase.get(id))[3-logAxis.get(id)]
 cells.push({p,id,fields})
 }
 let dest=new Map(b.rows.map((r,i)=>[String(r.origin),key(...cells[i].p)]))
 for(let row of cells)if(row.fields.beds!=null)row.fields.beds=dest.get(String(row.fields.beds))??row.fields.beds
 let p=cam.position,prev=p.clone(),[u,v]=rotatePoint91(p.x-b.x,p.z-b.z,turn*Math.PI/2-b.a)
 p.x=baseX+.5+u;p.z=baseZ+.5+v
 try{if([-1.55,-.6,.1].some(d=>!pass(get(Math.floor(p.x),Math.floor(p.y+d),Math.floor(p.z)))))shipFail079('عائق عند موضع اللاعب');commitHull91(cells,null)}catch(e){p.copy(prev);throw e}
 driver91=null;drawHull91();resume();hint('تم إرساء السفينة، يمكنك تعديل البناء')
 }catch(e){hint(e.message)}
}
function vesselMenu91(){
 if(steering91())return exit91()
 panel('sail91','مقود السفينة','<p>حرّك العصا للأمام والخلف ولف يمينًا ويسارًا. القفز يترك المقود ويحفظ الزاوية.</p>'+btn('قيادة','start91()','gold')+btn('إرساء للبناء وإعادة المحاذاة','dock91()')+btn('رجوع','resume()'))
}
function exit91(){driver91=null;press=null;joy=[0,0];keys={};shipHud079();save();hint('تركت المقود')}
function sail91(dt,stick,thrust){
 let b=driver91,p=cam.position
 if(!steering91()||!aboard91(b)){exit91();return}
 rudder93=-clamp(stick,-1,1)*1.32;let da=clamp(stick,-1,1)*dt*1.25,a=b.a+da,h=a+b.heading,dist=clamp(thrust,-1,1)*dt*4
 if(!da&&!dist)return
 let x=b.x+Math.sin(h)*dist,z=b.z-Math.cos(h)*dist,wet=false
 let [u,v]=rotatePoint91(p.x-b.x,p.z-b.z,da),q=p.clone();q.x=x+u;q.z=z+v
 for(let r of b.rows){
 let [dx,dz]=rotatePoint91(r.x,r.z,a),i=Math.floor(x+dx),j=Math.floor(z+dz)
 if(!inside(i,r.y,j)||![-1,27].includes(get(i,r.y,j)))return
 if(get(i,r.y-1,j)===27||get(i,r.y,j)===27)wet=true
 for(let sx of [-.46,.46])for(let sz of [-.46,.46]){let [cx,cz]=rotatePoint91(sx,sz,a);if(![-1,27].includes(get(Math.floor(x+dx+cx),r.y,Math.floor(z+dz+cz))))return}
 }
 if(!wet)return
 for(let dy of [-1.5,-.6,.1])if(!pass(get(Math.floor(q.x),Math.floor(q.y+dy),Math.floor(q.z))))return
 p.copy(q);cam.rotation.y-=da;b.a=a%(2*Math.PI);b.x=x;b.z=z;vy=0
 let label=$('heading91');if(label)label.textContent='⚓ '+((Math.round(h*180/Math.PI)%360+360)%360)+'°'
}

function doorPair91(x,y,z){
 let k=key(x,y,z),f=world.doorFacing?.[k]??doorAxis(x,y,z),dx=f&1?0:1,dz=1-dx
 for(let n of [-1,1]){
 let a=x+n*dx,c=z+n*dz,id=get(a,y,c),j=key(a,y,c)
 if(!(doorClosed(id)||doorOpen(id))||doorHalf(a,y,c,id)||!mayEdit(a,c))continue
 if(((world.doorFacing?.[j]??doorAxis(a,y,c))&1)!==(f&1))continue
 return {a,c,n,f}
 }}
function link91(x,y,z){
 let pair=doorPair91(x,y,z);if(!pair)return
 let {a,c,n,f}=pair;world.doorHinge??={};world.doorFacing??={}
 for(let [i,j,h] of [[x,z,-n],[a,c,n]])for(let l=0;l<2;l++){let k=key(i,y+l,j);world.doorFacing[k]=f;world.doorHinge[k]=h;dirty.add(region(i,j))}
 return pair
}
function toggle91(x,y,z,id){
 let base=y-doorHalf(x,y,z,id),pair=link91(x,base,z),open=!doorOpen(id);world.doors??={}
 for(let [a,c] of pair?[[x,z],[pair.a,pair.c]]:[[x,z]]){
 let cur=get(a,base,c);if(doorOpen(cur)===open)continue
 let original=doorReverse.get(cur)??(cur===35?world.doors[key(a,base,c)]??31:cur)
 for(let l of [0,1])if(get(a,base+l,c)===cur){world.doors[key(a,base+l,c)]=original;change(a,base+l,c,open?(doorPairs.get(original)??35):original)}
 }
 sound(170);save()
}
function step91(x,y,z,s,r){
 let f=s.dir||0,tiles=[0,1]
 for(let back of [false,true]){
 let [dx,,dz]=mechanicsDirs[(f+(back?0:2))%4],id=get(x+dx,y,z+dz),o=world.props89?.[key(x+dx,y,z+dz)]
 if(extras89.get(id)!=='steps'||!o||!!o.top!==!!s.top||!((o.dir-f)&1))continue
 let side=(o.dir-f+4)%4===1?0:1
 if(back)tiles.push(side+2);else tiles=[side];break
 }
 for(let i of tiles)r(.25+.5*(i%2),s.top?.25:.75,i>=2?.75:.25,.5,.5,.5)
}
function paneAxes91(x,y,z,s){
 let d=mechanicsDirs.map(([i,,k])=>{let id=get(x+i,y,z+k);return id>=0&&!pass(id)})
 if(!d.some(Boolean))d[s?.dir&1]=d[(s?.dir&1)+2]=true
 return d
}
function pane91(x,y,z,s,c){
 let out=[],d=paneAxes91(x,y,z,s)
 for(let i=0;i<4;i++)if(d[i]){
 let [u,,v]=mechanicsDirs[i],a=.5+u*.25,b=.5+v*.25
 for(let l of [-1,1])if(extras89.get(get(x,y+l,z))!=='pane')out.push([a,.5+l*.48,b,u?.5:.064,.04,v?.5:.064,c])
 if(extras89.get(get(x+u,y,z+v))!=='pane')out.push([.5+.48*u,.5,.5+.48*v,.064,1,.064,c])
 }
 return out
}
function glassMesh91(group,id,x,y,z,X,Z,details){
 let pane=extras89.get(id)==='pane',col=id===11?0xa2e7ee:intColor(blocks[id][2])
 let mat=new T.MeshBasicMaterial({color:col,opacity:id===11?.16:pane?.28:.42,transparent:true,depthWrite:false,side:T.DoubleSide})
 function plane(w,h,u,v,d,ry,rx=0){let m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.userData.private89=true;m.rotation.set(rx,ry,0);m.position.set(x-X+u,y+v,z-Z+d);group.add(m)}
 if(pane){
 let s=world.props89?.[key(x,y,z)],dirs=paneAxes91(x,y,z,s)
 for(let i=0;i<4;i++)if(dirs[i]){let [u,,v]=mechanicsDirs[i];plane(.5,1,.5+u*.25,.5,.5+v*.25,v?Math.PI/2:0)}
 for(let p of pane91(x,y,z,s,col)){p[0]+=x-X;p[1]+=y;p[2]+=z-Z;details.push(p)}
 return
 }
 const near=(u,v,w)=>{let n=get(x+u,y+v,z+w);return glass89(n)&&extras89.get(n)!=='pane'}
 for(let [u,v,w] of sixDirs){
 if(near(u,v,w))continue
 plane(1,1,.5+u*.5,.5+v*.5,.5+w*.5,u?Math.PI/2:0,v?Math.PI/2:0)
 for(let [a,b,c] of sixDirs){
 if(a*u+b*v+c*w||near(a,b,c))continue
 details.push([x-X+.5+(u+a)*.486,y+.5+(v+b)*.486,z-Z+.5+(w+c)*.486,a||u?.028:1,b||v?.028:1,c||w?.028:1,col])
 }
 }
}
var bellMotion91=null
function ring91(x,y,z){bellMotion91={x,y,z,t:performance.now(),world}}
function bellTick91(){let b=bellMotion91;if(!b)return;if(world!==b.world){bellMotion91=null;return}let now=performance.now();if(now-b.last<85)return;b.last=now;dirty.add(region(b.x,b.z));if(now-b.t>1300)bellMotion91=null}
function bell91(x,y,z){
 let p=[],r=(...q)=>p.push(q),b=bellMotion91,t=b&&b.x===x&&b.y===y&&b.z===z?(performance.now()-b.t)/1000:2,dx=.125*Math.sin(16*t)*Math.max(0,1-t/1.2)
 for(let i of [.09,.91]){r(i,.5,.5,.13,.9,.16,0x734128);r(i,.12,.5,.18,.24,.26,0x516277);r(i,.82,.5,.16,.07,.19,0xc29657)}
 r(.5,.94,.5,1,.12,.22,0x492d27);r(.5,.83,.5,.09,.15,.09,0xe6a532)
 for(let [h,w,c] of [[.75,.26,0xf2aa22],[.67,.37,0xffdc70],[.55,.42,0xffc333],[.43,.48,0xf5a721],[.34,.56,0x963d15],[.27,.61,0xffcf46],[.17,.13,0xaa631a]])r(.5+dx*(.83-h)*1.5,h,.5,w,.124,w,c)
 return p
}
function jewel91(id){if(id!=null&&[50,lapis89,bone89,meal89,...discs89].includes(id))return treasure93(id);
 if(id==null||!extras89||![totem89,warp89,mechanicsIds.waystone].includes(id))return null
 let a=[],r=(...q)=>a.push(q),gold=0xf9b840,teal=0x24e5bc
 if(id===totem89){
 r(.5,.41,.5,.32,.52,.2,0xce7821);r(.5,.74,.5,.52,.39,.27,gold);r(.5,.43,.62,.18,.17,.06,teal);r(.5,.94,.5,.16,.1,.2,0xffda63)
 for(let d of [-1,1]){r(.5+d*.13,.76,.646,.1,.09,.05,0x004c42);r(.5+d*.13,.77,.68,.05,.065,.03,teal);r(.5+d*.1,.1,.5,.13,.15,.15,gold)
 for(let i=0;i<3;i++)r(.5+d*(.21+i*.1),.42+i*.072,.5,.105,.31-i*.047,.13,[0xffc73b,0xffe798,0xf59a27][i])}
 }else{
 if(id===mechanicsIds.waystone){
 for(let [y,w,h,col] of [[.08,.94,.16,0x354052],[.2,.78,.08,0x68738c],[.26,.66,.04,gold],[.87,.71,.075,gold],[.95,.85,.1,0x425069]])r(.5,y,.5,w,h,w,col)
 for(let i of [.22,.78])for(let j of [.22,.78]){r(i,.55,j,.105,.59,.105,0x434362);r(i,.55,j,.112,.11,.112,0xca85ff)}
 }
 let scale=id===warp89?1:.53
 for(let i=-3;i<=3;i++){let w=(4-Math.abs(i))*.154*scale,h=.12*scale;r(.5,.54+i*h,.5,w,h,w,0x6c2ac5);r(.5-w*.15,.54+i*h,.505+w*.5,w*.42,h,.02,i>0?0xecafff:0xb05eff)}
 if(id===warp89){r(.5,.13,.5,.33,.09,.33,gold);r(.5,.055,.5,.2,.08,.2,0x473950)}
 }
 return a
}
function center91(a){return a.map(([x,y,z,...v])=>[x-.5,y-.5,z-.5,...v])}
function flash91(){if(!document.body.animate)return;document.body.animate([{boxShadow:'inset 0 0 120px #ffd352'},{boxShadow:'inset 0 0 60px #34f8be'},{boxShadow:'none'}],1200)}
var pictures91=new Map()
function preview91(id){
 if(!world||!pictures91||!blocks[id])return null
 if(pictures91.has(id))return pictures91.get(id)
 let a=tool92(id)||jewel91(id)
 if(!a&&carpetColors.has(id))a=[[.5,.47,.5,1,.12,1,carpetColors.get(id)]];if(!a&&extras89.get(id)==='pane')a=[[.5,.5,.5,.9,.86,.06,intColor(blocks[id][2])],[.5,.08,.5,1,.06,.09,0x61919e],[.5,.94,.5,1,.06,.09,0xd5faff],[.06,.5,.5,.06,.91,.09,0x8db9c6],[.94,.5,.5,.06,.91,.09,0x8db9c6]]
 if(!a&&furnitureKinds(id)&&!doorClosed(id)&&!doorOpen(id)&&!isBed(id)&&!isFlower073(id)){
 try{a=furnitureParts(id,0,0,0)}catch{return null}
 }
 if(!a?.length){if(isPlaceable(id)&&!furnitureKinds(id)&&!gear[id]&&!isBed(id)&&!isFlower073(id)&&!portions[id]&&!isNewGear(id)&&![38,39,41,42,43,45,46,47,48,49,50,51].includes(id))return blockPreview(id);return null}
 return draw93(a,id)}
function draw93(a,id){
 let canvas=document.createElement('canvas');canvas.width=canvas.height=88;let g=canvas.getContext('2d')
 function poly(q,c){g.fillStyle=cssColor(c);g.beginPath();for(let [x,y,z] of q)g.lineTo(44+39*(x-.5)-21*(z-.5),44-42*(y-.5)+11*(x-.5)+16*(z-.5));g.closePath();g.fill()}
 for(let [x,y,z,w,h,d,c] of [...a].sort((p,q)=>(p[0]+p[1]+2*p[2])-(q[0]+q[1]+2*q[2]))){
 let l=x-w/2,r=x+w/2,t=y+h/2,b=y-h/2,f=z+d/2,k=z-d/2
 poly([[l,b,f],[r,b,f],[r,t,f],[l,t,f]],c)
 poly([[r,t,k],[r,t,f],[r,b,f],[r,b,k]],shadeRGB(c,-34))
 poly([[l,t,k],[r,t,k],[r,t,f],[l,t,f]],shadeRGB(c,26))
 }
 let result=canvas.toDataURL();pictures91.set(id,result);return result
}

// 8.1. Allocate only after the complete saved 8.0 catalog.
const baseSlab92=new Map(), wing92=new Map([[adventureItems.wings,0x56bac7]])
for(let [id,kind] of [...extras89])if(kind==='slab'){
 let base=recipes.find(r=>r[0]===id)[2]
 baseSlab92.set(id,base)
 let vertical=extra89('vertical','نصف عمودي · '+blocks[base][0],blocks[id][2],[base,3],6)
 recipes.at(-1).pattern89=[[base],[base],[base]];baseSlab92.set(vertical,base)
}
for(let [ar,c] of [['جناح التنين','#ca483b'],['جناح الفراشة','#bb70f7'],['الجناح الذهبي','#eca435']]){
 let id=extra89('wing',ar,c,[adventureItems.wings,1,ar==='جناح التنين'?23:ar==='جناح الفراشة'?22:55,1],1,false)
 wing92.set(id,intColor(c))
}
function wings92(){
 let g=new T.Group(),c=wing92.get(world?.wing92)||0x56bac7
 for(let i of [-1,1])for(let j=0;j<7;j++){
  let span=.68+.13*Math.sin(j*.65)-j*.045
  cube(g,i*(.21+j*.16),1.08+j*.043,-.25-j*.06,.205,.10,span,c).rotation.z=i*.21
  cube(g,i*(.21+j*.16),1.13+j*.043,-.25-j*.06+span/2,.21,.08,.11,j===6?0xffcf75:shadeRGB(c,46))
 }
 return g
}
function support92(x,y,z){
 if(world.onlineId)return
 let id=get(x,y,z),k=key(x,y,z)
 if(!(isFlower073(id)||extras89.get(id)==='tree'||world.crops?.[k]||id===50))return
 if(!dropBrokenBlock(id,k,[x,y,z],world.crops?.[k]))return
 delete world.crops[k];if(world.props89)delete world.props89[k];change(x,y,z,-1)
 if(id===50)support92(x,y+1,z)
}
function trim92(a,c){
 for(let [x,y,z,w,h,d] of a.slice()){
  let hi=shadeRGB(c,21),lo=shadeRGB(c,-32)
  for(let f of [-1,1]){
   a.push([x,y+h*.39,z+f*d/2,w,.038,.004,hi],[x+f*w/2,y+h*.39,z,.004,.038,d,hi])
   a.push([x,y-h*.36,z+f*d/2,w,.025,.004,lo],[x+f*w/2,y-h*.36,z,.004,.025,d,lo])
  }
  if(w===1)for(let i of [-.25,0,.25])a.push([x,y+h/2,z+i*d,w,.004,.013,lo])
 }
}
function chest92(x,y,z){
 let [u,,v]=unpack(chestPair(key(x,y,z)).find(q=>q!==String(key(x,y,z))))
 let d=u===x?1:0,j=d?z-v:u-x,a=[]
 function add(x,y,z,w,h,t,c){a.push([.5+j*(x-.5),y,z,w,h,t,c])}
 add(.53,.32,.5,.94,.55,.86,0xae6834);add(.52,.64,.5,.96,.17,.91,0xda944a)
 add(.52,.55,.5,.96,.045,.92,0x492e29);add(.52,.09,.5,.96,.076,.91,0x633b24)
 for(let f of [-1,1]){
 add(.093,.34,.5+f*.435,.055,.5,.045,0x75401e)
 add(.941,.54,.5+f*.47,.118,.208,.056,0xf3c462)
 add(.979,.53,.5+f*.503,.042,.088,.018,0x573822)
 }
 for(let i=1;i<5;i++)add(.52,.728,.1+.16*i,.96,.01,.012,0x9b582c)
 return rotate89(a,d)
}
function machine92(m,x,y,z){
 let k=m.kind,s=world.mechanics?.[key(x,y,z)]||{},on=s.power||s.on,a=[],R=(...v)=>a.push(v),red=on?0xff6543:0x9e2534,gold=0xefbd62,dark=0x26343e,steel=0x8497a0
 let link=(i)=>{let [u,,v]=mechanicsDirs[i];return mechanicById.get(get(x+u,y,z+v))?.kind}
 if(k==='wire'){
  R(.5,.025,.5,.19,.05,.19,red)
  for(let i=0;i<4;i++)if(link(i)){let [u,,v]=mechanicsDirs[i];R(.5+u*.25,.02,.5+v*.25,u?.5:.112,.034,v?.5:.112,red);R(.5+u*.25,.041,.5+v*.25,u?.5:.03,.01,v?.5:.03,on?0xffd161:0xcd4240)}
  R(.5,.056,.5,.083,.014,.083,gold);return a
 }
 if(k==='rail'){
  let dirs=[0,1,2,3].filter(i=>link(i)==='rail')
  if(!dirs.length)dirs=[s.dir||0]
  if(dirs.length===1)dirs.push((dirs[0]+2)%4)
  for(let i of dirs){
   let p=[[.5,.027,.79,.93,.054,.135,0x774025],[.5,.068,.75,.057,.04,.50,red]]
   for(let b of [.22,.78])p.push([b,.083,.75,.088,.075,.5,gold],[b,.125,.75,.032,.012,.5,0xffdf97],[b,.136,.79,.061,.02,.059,steel])
   a.push(...rotate89(p,i))
  }
  if(dirs.length===2&&dirs[0]%2!==dirs[1]%2){
   let i=dirs.includes(3)&&dirs.includes(0)?3:dirs[0]
   a.push(...rotate89([[.36,.083,.5,.37,.075,.09,gold],[.5,.083,.36,.09,.075,.37,gold],[.64,.083,.5,.37,.075,.09,gold],[.5,.083,.64,.09,.075,.37,gold]],i))
  }
  return a
 }
 if(k==='lever'){
  R(.5,.071,.5,.54,.14,.46,steel);R(.5,.15,.5,.39,.08,.25,dark)
  let f=s.on?1:-1
  for(let i=0;i<6;i++)R(.5+f*i*.041,.20+i*.051,.5,.112,.089,.103,0xb37439)
  R(.5+f*.24,.513,.5,.16,.136,.16,red);R(.5,.15,.68,.18,.029,.06,on?gold:dark)
  return rotate89(a,s.dir)
 }
 if(k==='hopper'){
  for(let f of [-1,1]){R(.5+f*.426,.86,.5,.124,.26,.98,steel);R(.5,.86,.5+f*.426,.74,.26,.124,steel)}
  for(let i=0;i<4;i++)R(.5,.69-.13*i,.5,.87-i*.16,.135,.87-i*.16,i%2?0x4a6170:dark)
  R(.5,.135,.5,.26,.27,.26,steel);return a
 }
 if(['dispenser','dropper','observer','crafter','note'].includes(k)){
  let wood=k==='crafter'||k==='note',c=wood?0x9e572e:k==='dispenser'?0x78868d:k==='observer'?0x374956:0x55777f
  R(.5,.5,.5,.96,.94,.96,c)
  for(let h of [.068,.932])R(.5,h,.5,1,.111,1,wood?0x623622:dark)
  for(let f of [-1,1]){
   for(let j of [.09,.91]){R(j,.5,.5+f*.48,.075,.79,.04,wood?gold:steel);R(.5+f*.48,.5,j,.04,.79,.075,wood?gold:steel)}
   let panel=(u,v,w,h,t,l=.49)=>R(u,v,.5+f*l,w,h,.021,t)
   if(k==='note'){panel(.5,.5,.6,.61,dark);for(let j=0;j<5;j++)panel(.5,.27+j*.115,.56,.04,0xd3874f,.506)}
   else if(k==='crafter'){for(let i of [.31,.5,.69])for(let j of [.31,.5,.69])panel(i,j,.154,.154,(i===.5&&j===.5)?gold:0x54341e)}
   else if(k==='observer'){panel(.5,.55,.69,.29,dark);for(let i of [.33,.67])panel(i,.55,.12,.105,red,.51)}
   else{let w=k==='dropper'?.59:.39;panel(.5,.47,w+.13,.5,steel);panel(.5,.47,w,.34,dark,.51);panel(.5,.367,w-.09,.041,red,.53);for(let i of [.28,.72])panel(i,.77,.107,.067,k==='dropper'?gold:red)}
  }
  for(let j of [.29,.5,.71])R(.5,.985,j,.59,.018,.084,wood?0xd3974d:steel)
  return rotate89(a,s.dir)
 }
}
function rank92(id){let q=gear[id];return q?q.kind*20+q.tier:200+id}
function info92(id){
 let q=gear[id],m=mechanicById.get(id)
 if(q)return ' · '+['التعدين','قطع الخشب','الحفر','القتال','الصد'][q.kind]+' · المستوى '+q.tier+' · المتانة '+q.max
 return m?' · '+({wire:'ينقل الطاقة',lever:'تشغيل وإيقاف',rail:'يسرّع العربة عند تشغيله',hopper:'ينقل الموارد',dispenser:'يوزّع الموارد',dropper:'يقذف الموارد',crafter:'يصنع تلقائيًا',observer:'يرصد التغيير',note:'يعزف نغمة',lamp:'يضيء بالطاقة',plate:'يستشعر الوقوف',button:'يرسل نبضة',repeater:'يكرر الإشارة',comparator:'يقارن الإشارات',torch:'مصدر إشارة',piston:'يدفع البلوكات',sticky:'يسحب ويدفع',daylight:'يستشعر الشمس',waystone:'انتقال'}[m.kind]||m.ar):''
}
function tool92(id){
 let q=gear[id],a=[],r=(x,y,w,h,c)=>a.push([x,y,.5,w,h,.13,c])
 if(wing92.has(id)){for(let i of [-1,1])for(let j=0;j<5;j++)r(.5+i*(.086+j*.083),.5+j*.048,.085,.67-j*.085,shadeRGB(wing92.get(id),j*9));return a}
 if(!q)return null
 let c=intColor(blocks[id][2])
 if(q.kind===4){r(.5,.56,.64,.64,c);r(.5,.20,.42,.14,c);r(.5,.5,.18,.18,0xeec365);return a}
 for(let i=0;i<8;i++)r(.17+i*.09,.15+i*.09,.116,.116,i>=3&&q.kind===3?c:0x965a2d)
 if(q.kind===0)for(let i=-2;i<=2;i++)r(.67+.119*i-.034*Math.abs(i),.7-.119*i-.034*Math.abs(i),.15,.15,c)
 if(q.kind===1){r(.59,.79,.33,.22,c);r(.46,.67,.2,.14,c)}
 if(q.kind===2)r(.74,.74,.29,.29,c)
 if(q.kind===3)for(let i=-1;i<=1;i++)r(.385+i*.104,.375-i*.104,.122,.126,0xf0bb54)
 return a
}
function boat92(w,dt,x,z,yaw){
 if(!Number.isFinite(w.boatYaw89))w.boatYaw89=yaw+Math.PI
 let turn=clamp(x,-1,1)*dt*1.5
 w.boatYaw89-=turn
 cam.rotation.y-=turn
 return w.boatYaw89-Math.PI
}
function car92(dir){
 let a=[[.5,.33,.5,.84,.34,.98,0xc93837],[.5,.61,.44,.73,.27,.56,0x91cde0],[.5,.77,.44,.79,.07,.60,0x8f252c]]
 for(let u of [.17,.83]){
  for(let z of [.2,.8])a.push([u,.144,z,.31,.287,.243,0x242834],[u,.144,z,.319,.137,.128,0xa8b7bb])
  a.push([u,.394,.99,.174,.092,.02,0xffdf84],[u,.394,.01,.174,.092,.02,0x832a23])
 }
 return rotate89(a,dir)
}
function park92(){
 let p=cam.position,x=Math.floor(p.x),z=Math.floor(p.z),y=Math.floor(p.y-1.55)
 for(let [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[-1,1],[1,-1]]){
  let a=x+u,b=z+v
  if(!inside(a,y,b)||!mayEdit(a,b)||get(a,y,b)!==-1||pass(get(a,y-1,b))||collides(p,key(a,y,b)))continue
  change(a,y,b,CAR);(world.props89??={})[key(a,y,b)]={dir:(placementFacing()+2)%4};return true
 }
 hint('قف على أرض مستوية بجانب مساحة فارغة للنزول');return false
}
let burst92=[]
function chips92(x,y,z,id){
 if(!scene||!blocks[id]||burst92.length>=42)return
 let c=intColor(blocks[id][2])
 for(let i=0;i<7;i++){
  let a=i*2.4,m=detailMesh([[0,0,0,.078,.082,.074,shadeRGB(c,i*6-18)]])
  m.position.set(x+.5,y+.48,z+.5);scene.add(m);burst92.push({m,a,t:0})
 }
}
function tick92(dt){
 for(let i=burst92.length-1;i>=0;i--){
  let b=burst92[i],m=b.m;b.t+=dt
  if(b.t>.38||m.parent!==scene){m.parent?.remove(m);m.geometry?.dispose();burst92.splice(i,1);continue}
  m.position.x+=Math.cos(b.a)*dt*1.48;m.position.z+=Math.sin(b.a)*dt*1.48;m.position.y+=dt*(2-12*b.t);m.rotation.z+=dt*5;m.scale.setScalar(1-b.t/.4)
 }
}

let rudder93=0,lit93,record93=null,events93=[],pulse93=0
function lightsDirty93(x,z){
 lit93=null
 for(let a of [-10,0,10])for(let b of [-10,0,10])dirty.add(region(x+a,z+b))
}
function lamps93(X,Z){
 if(lit93?.edits!==world.edits){
  lit93={edits:world.edits,map:new Map()}
  for(let [k,id] of Object.entries(world.edits||{}))if(id===17||id===blueLantern){
   let [x,y,z]=unpack(k),r=region(x,z)
   if(!lit93.map.has(r))lit93.map.set(r,[])
   lit93.map.get(r).push([x+.5,y+.5,z+.5,id])
  }
 }
 let a=[]
 for(let u of [-16,0,16])for(let v of [-16,0,16])for(let l of lit93.map.get(region(X+u,Z+v))||[])a.push(l)
 return a
}
function glow93(list,x,y,z){
 let r=0,g=0,b=0
 for(let [i,j,k,id] of list){
  let d=(x-i)**2+(y-j)**2+(z-k)**2
  if(d>=100)continue
  let n=4*(1-Math.sqrt(d)*.1)**1.65
  r=Math.max(r,n*(id===17?1:.3));g=Math.max(g,n*.69);b=Math.max(b,n*(id===17?.23:1))
 }
 return [r,g,b]
}
const themes93=[
 ['حصون الياقوت','برج بأسوار وشرفات',0x6c8199],['عش التنين','بيضة نارية فوق صخور',0xc74637],['محطة السباق','منصة شحن زرقاء',0x2791c6],['مهبط سحابي','إشارات هبوط مضيئة',0x448773],['الأثاث الملكي','كرسي مخملي مذهّب',0x983354],['كنز القراصنة','ذهب ولآلئ للزينة',0x915333],['مرصد النجوم','كوكب وحلقات ذهبية',0x6954bb],['متحف الديناصورات','هيكل عظمي للعرض',0xe4d3aa],['كهوف البلور','عنقود بلوري فيروزي',0x26bfb7],['مصنع البخار','غلاية نحاسية بأنابيب',0xba6c3e]
].map(([name,desc,c],i)=>({name,desc,c,key:'gallery93_'+i,id:extra89('mod93',name+' · '+desc,cssColor(c),[6,i+1,13,1],1)}))
const canon93=extra89('canon93','مدفع السفينة','#424d65',[53,5,13,3]),blast93=extra89('blast93','ديناميت','#d73b32',[18,3,9,2])
function active93(id){let t=themes93.find(v=>v.id===id);return !!t&&!world?.onlineId&&(modsMap()[t.key]??data.activeMods?.[t.key]??false)}
function toggle93(i){if(world?.onlineId)return;let t=themes93[i];modsMap()[t.key]=!active93(t.id);save();modStore()}
function store93(){return '<div class="mods93">'+themes93.map((t,i)=>'<article><img alt="'+t.name+'" src="'+(pictures91.get(t.id)||draw93(model93(t.id),t.id))+'"><strong>'+t.name+'</strong><small>'+t.desc+'</small>'+btn(active93(t.id)?'إيقاف':'تشغيل','toggle93('+i+')',active93(t.id)?'gold':'')+'</article>').join('')+'</div>'}
function oldCard93(k,i){
 let p=['🛠️','🐾','🚙','🌌','🏞️','⚔️','🪑','✨','🌱','🧭'][i]
 let pic={industry:'🏭',lumina:'💡',railpack:'🛤️',torchpack:'🔥',glasscraft:'🪟',fencepack:'🪵',stairpack:'🪜',bagcraft:'🎒',rabbits:'🐇',foxes:'🦊',goats:'🐐',deer:'🦌',ducks:'🦆',bears:'🐻',owls:'🦉',turtles:'🐢',boars:'🐗',alpacas:'🦙',dinos:'🦕',dragons:'🐉',cars:'🚗',trains:'🚂',planes:'✈️',horsespeed:'🐎',boatspeed:'⛵',swimmer:'🏊',realm_lunar:'🌕',realm_frost:'❄️',wheatfarm:'🌾',carrotfarm:'🥕',melonfarm:'🍉',potatofarm:'🥔',berryfarm:'🍓',chef:'🍳',shieldguard:'🛡️',archerpower:'🏹',woolfarmer:'🐑',eggfarmer:'🥚'}[k]||p
 return '<span class="old93">'+pic+' '+esc(baseMods[modIndex073.get(k)][1])+'</span>'
}
function model93(id){
 let i=themes93.findIndex(t=>t.id===id),c=themes93[i]?.c||0xbe3734,a=[],r=(...v)=>a.push(v),g=0xffbf4b,m=0x303e52,w=0xdacfb3
 r(.5,.085,.5,.94,.17,.94,m)
 if(id===canon93){r(.5,.25,.5,.55,.22,.75,0x834b32);r(.5,.48,.5,.36,.36,.96,m);r(.5,.48,.91,.41,.41,.14,g);r(.5,.48,.99,.26,.26,.02,0x181929);for(let u of [.15,.85])r(u,.27,.45,.15,.47,.47,0x985824)}
 if(id===blast93){for(let j=0;j<4;j++)r(.17+j*.22,.51,.5,.207,.74,.89,j%2?c:0xe44c38);r(.5,.49,.5,.95,.23,.95,w);r(.5,.91,.5,.14,.18,.14,m)}
 if(i===0){r(.5,.49,.5,.82,.66,.82,c);r(.5,.68,.5,.94,.09,.94,w);r(.5,.38,.92,.23,.37,.04,m);for(let x of [.16,.5,.84])for(let z of [.16,.84])r(x,.88,z,.2,.18,.2,c)}
 if(i===1){for(let j=0;j<5;j++){let d=.69-.13*Math.abs(j-2);r(.5,.26+j*.145,.5,d,.154,d,j===2?g:c)}}
 if(i===2){r(.36,.54,.45,.45,.76,.48,c);r(.36,.75,.704,.34,.19,.04,0x9ffafa);r(.79,.47,.44,.1,.57,.11,m);r(.69,.78,.44,.28,.13,.17,g)}
 if(i===3){r(.5,.19,.5,1,.12,1,c);for(let x of [.1,.9])for(let z of [.1,.9])r(x,.3,z,.15,.13,.15,g);for(let x of [.32,.68])r(x,.26,.5,.1,.02,.61,w);r(.5,.26,.5,.38,.02,.09,w)}
 if(i===4){r(.5,.37,.5,.71,.32,.68,c);r(.5,.68,.24,.74,.6,.16,c);for(let x of [.12,.88])r(x,.5,.5,.1,.35,.7,g);r(.5,.84,.34,.15,.13,.06,g)}
 if(i===5){r(.5,.32,.5,.81,.32,.64,c);r(.5,.74,.2,.8,.52,.14,c);for(let j=0;j<9;j++)r(.29+j%3*.2,.49+(j%2)*.09,.4+Math.floor(j/3)*.16,.18,.17,.15,j%3?g:0x25ccbd)}
 if(i===6){r(.5,.34,.5,.1,.55,.1,g);r(.5,.63,.5,.52,.52,.52,c);for(let j=0;j<18;j++)r(.5+.43*Math.cos(j*.35),.62+.14*Math.sin(j*.35),.5+.42*Math.sin(j*.35),.14,.06,.14,g)}
 if(i===7){r(.5,.59,.5,.84,.12,.13,c);r(.81,.74,.5,.31,.26,.35,c);r(.85,.75,.68,.065,.065,.02,m);for(let j=0;j<4;j++)r(.23+j*.13,.42,.5,.067,.5,.27,c)}
 if(i===8)for(let j=0;j<5;j++){let h=.78-.17*Math.abs(2-j);r(.15+j*.17,.16+h/2,.46+(j%2)*.16,.15,h,.18,j%2?0x85ffeb:c);r(.15+j*.17,.18+h,.46+(j%2)*.16,.08,.08,.1,w)}
 if(i===9){r(.4,.47,.5,.55,.58,.64,c);for(let y of [.28,.68])r(.4,y,.5,.61,.08,.7,g);r(.8,.55,.47,.15,.83,.17,m);r(.64,.88,.47,.37,.13,.16,c)}
 return a
}
const hues93=[0xe64344,0x3471e2,0x24b986,0xeab937,0xa44ce3,0xeb69a8,0x4dd0e4,0xef812f,0x8993b5,0x82c449,0x285493,0x783f96,0x1c887d,0xb52660,0xe7e8ee,0x673a27,0xe2b17d,0x393d54,0x9bdaff,0xbac844]
function treasure93(id){
 let a=[],r=(...v)=>a.push(v),n=discs89.indexOf(id)
 if(n>=0){
 for(let j=0;j<32;j++){
 let f=j*Math.PI/16
 for(let k=1;k<=4;k++){let d=k*.1;r(.5+Math.cos(f)*d,.5+Math.sin(f)*d,.5,.105,.105,.036,k===1?0xdfe6ef:shadeRGB(hues93[n],Math.round(39*Math.cos(3*f)+k*5)))}
 }return a}
 if(id===50)for(let j=0;j<3;j++){
 let x=.31+.185*j,z=j%2?.58:.4;r(x,.5,z,.113,.994,.117,[0x89bf48,0xb8d55c,0x73ad36][j]);for(let h of [.17,.5,.84])r(x,h,z,.128,.045,.13,0x57862c)
 for(let u of [-1,1])r(x+.09*u,.75+j*.06,z,.16,.055,.067,0x8cc83f)
 }
 if(id===bone89){r(.5,.5,.5,.996,.996,.996,0xeadbb8);for(let j of [.18,.49,.82]){r(j,.5,.998,.09,.87,.006,0xf8f1d8);r(.999,.5,j,.005,.89,.06,0xcdbf9f)}}
 if(id===meal89||id===lapis89)for(let j=0;j<13;j++){
 let x=.23+(j*7%11)*.053,y=.3+(j%4)*.118,z=.34+(j*3%7)*.05
 r(x,y,z,.19,.16,.19,id===meal89?(j%2?0xfff9e6:0xdbd4bf):(j%2?0x2343a7:0x3966ce));if(id===lapis89&&j%3===0)r(x,y,z+.101,.067,.037,.02,0xffc54a)
 }
 return a
}
function radio93(s){
 let a=[],r=(...v)=>a.push(v),n=discs89.indexOf(s.item?.[0])
 r(.5,.48,.5,.96,.94,.95,0x783e2c);for(let y of [.08,.88])r(.5,y,.5,1,.066,1,0xe1a253)
 for(let x of [.25,.75]){r(x,.42,.978,.39,.42,.04,0x272b3a);for(let j=0;j<4;j++)r(x,.28+j*.09,.999,.33,.025,.016,0x586176)}
 r(.5,.75,.98,.65,.069,.04,0x171b21);r(.5,.95,.5,.58,.035,.1,n===-1?0x262936:hues93[n]);r(.5,.41,.982,.058,.26,.046,n===-1?0xfbbf54:hues93[n])
 return rotate89(a,s.dir)
}
function stopDisc93(k){if(record93&&(k==null||record93.k==k)){record93.audio.pause();record93=null}}
function playDisc93(k,n){
 stopDisc93();let audio=new Audio(''+(n+1)+'.mp3');record93={audio,k,w:world};audio.loop=true;audio.play().catch(()=>hint('تعذّر تشغيل الصوت'))
}
function discTap93(k,id){
 let s=(world.props89??={})[k]??={},n=discs89.indexOf(id)
 if(s.item){
 if((world.drops?.length||0)>=512)return hint('التقط بعض العناصر أولًا')
 let [x,y,z]=unpack(k);(world.drops??=[]).push({uid:'disc-'+Date.now()+'-'+k,stack:s.item,pos:[x+.5,y+1.24,z+.5],realm:world.realm||'main',born:world.clock});delete s.item;stopDisc93(k)
 }else if(n>=0){
 let stack=world.slots[world.slot];if(!stack||stack[0]!==id)return
 s.item=[id,1,0];if(--stack[1]===0)world.slots[world.slot]=null;playDisc93(k,n)
 }else hint('أمسك قرصًا ثم اضغط على المشغل')
}
function hang93(s,p,h){
 let [x,y,z]=p,d=mechanicsDirs.findIndex(([a,,b])=>x-h.a[0]===a&&z-h.a[2]===b)
 if(d>=0)s.dir=d
 let [a,,b]=mechanicsDirs[s.dir],max=0;s.size93=[1,1];s.art93=Math.floor(Math.random()*100)
 for(let w=1;w<=4;w++)for(let l=1;l<=4;l++){
 let ok=true
 for(let u=0;u<w;u++)for(let v=0;v<l;v++){
 let i=x+u*b,j=z-u*a
 if(pass(get(i-a,y+v,j-b))||((u||v)&&get(i,y+v,j)!==-1))ok=false
 }
 if(ok&&w*l>max){max=w*l;s.size93=[w,l]}
 }
}
function painting93(n,w,h){
 let c=document.createElement('canvas'),W=c.width=48*w,H=c.height=48*h,g=c.getContext('2d')
 let rect=(x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))}
 let seed=721+n*391,rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 let hue=[210,265,24,170,334,195,14,235,43,151][n%10]
 let color=(a,b)=>'hsl('+((hue+a+360)%360)+',62%,'+b+'%)'
 for(let y=0;y<H;y++)rect(0,y,W,1,color(y*35/H,29+54*y/H))
 for(let j=0;j<45;j++)rect(rnd()*W,rnd()*H*.4,1,1,'#ffe4af')
 let sx=W*(.2+.6*rnd()),sy=H*(.15+.18*rnd()),r=Math.min(W,H)*.096
 for(let j=-Math.floor(r);j<=r;j++){let f=Math.sqrt(r*r-j*j);rect(sx-f,sy+j,2*f,1,'#fff2ac')}
 for(let l=0;l<3;l++)for(let x=0;x<W;x+=2){
 let y=H*(.45+l*.11+.105*Math.sin(x/W*(6+n%5)+n+l)+rnd()*.04)
 rect(x,y,2,H,color(l*14,47-l*13));if(l===0)rect(x,y,2,2,'#d1dce2')
 }
 let mode=Math.floor(n/10)
 if(mode%2===0){rect(0,H*.72,W,H*.3,color(20,38));for(let i=0;i<W;i++)rect(rnd()*W,H*(.74+rnd()*.26),rnd()*7,1,color(30,67))}
 for(let i=0;i<mode+1;i++){
 let x=rnd()*W,y=H*(.56+rnd()*.12),u=Math.min(W,H)/15
 if(mode%3===0){rect(x,y,u,4*u,'#202343');rect(x-u,y+u,3*u,u,'#124842');rect(x-u/2,y-u,2*u,2*u,'#23734e')}
 else if(mode%3===1){rect(x,y,u*2,u*3,'#2c2035');rect(x-.5*u,y-u,u*3,u,'#8b3931');rect(x+.5*u,y+u,u,u,'#ffcb58')}
 else{rect(x,y,u*2,1,'#181832');rect(x+u*2,y+1,2,1,'#181832');rect(x+u*2+2,y,u*2,1,'#181832')}
 }
 for(let j=0;j<3;j++){g.strokeStyle=['#452718','#ffc772','#864825'][j];g.strokeRect(j+.5,j+.5,W-1-2*j,H-1-2*j)}
 let t=new T.CanvasTexture(c);t.magFilter=T.NearestFilter;t.colorSpace=T.SRGBColorSpace;return t
}
function use93(h,id,target,kind,k){
 let [x,y,z]=h.a
 if(kind==='box')discTap93(k,id)
 else if(kind==='art'){
 let s=(world.props89??={})[k]??={};s.art93=((s.art93??-1)+1)%100
 }else if(kind==='blast93')fuse93(k)
 else if(kind==='canon93'){
 if(!creative()&&!take(blast93)){hint('تحتاج إلى ديناميت');return true}
 let d=world.props89?.[k]?.dir||0,[u,,v]=mechanicsDirs[d]
 fire93(x+.5,y+.55,z+.5,u,v);sound(94)
 }else return false
 dirty.add(region(x,z));hotbar();save();return true
}
function fuse93(k){if(!events93.some(e=>e.w===world&&e.k==k))events93.push({w:world,realm:world.realm,k,t:world.clock+2});sound(720)}
function fire93(x,y,z,u,v){
 let m=new T.Mesh(new T.BoxGeometry(.23,.23,.23),new T.MeshBasicMaterial({color:0xff9b36}))
 m.position.set(x+u,y,z+v);scene.add(m);events93.push({m,u,v,w:world,realm:world.realm,t:world.clock+1.6})
}
function burstBlock93(x,y,z){
 sound(72);chips92(x,y,z,blast93)
 for(let a=x-2;a<=x+2;a++)for(let b=y-2;b<=y+2;b++)for(let c=z-2;c<=z+2;c++){
 if((a-x)**2+(b-y)**2+(c-z)**2>4||b<=worldBottom()||!inside(a,b,c)||!mayEdit(a,c))continue
 let id=get(a,b,c),k=key(a,b,c)
 if(id<0||[27,28,33,30,helm079,CAR,specialBlocks.bedrock,specialBlocks.portal].includes(id)||world.boxes?.[k]||world.mechanics?.[k]||world.props89?.[k]?.item||world.furnaces?.[k]||world.ovens?.[k]||isBed(id)||doorClosed(id)||doorOpen(id))continue
 if(world.props89)delete world.props89[k];if(world.crops)delete world.crops[k];change(a,b,c,-1);support92(a,b+1,c)
 }
 save()
}
function tick93(dt,p){
 if(record93&&record93.w!==world)stopDisc93()
 if(world.onlineId)return
 for(let i=events93.length-1;i>=0;i--){
 let e=events93[i],m=e.m,valid=e.w===world&&e.realm===world.realm
 if(m&&valid){m.position.x+=dt*11*e.u;m.position.z+=dt*11*e.v}
 let q=m?m.position.toArray().map(Math.floor):unpack(e.k)
 if(valid&&e.t>world.clock&&(!m||get(...q)===-1))continue
 if(m){m.removeFromParent();m.material.dispose();m.geometry.dispose()}
 events93.splice(i,1);if(valid&&(m||get(...q)===blast93))burstBlock93(...q)
 }
 pulse93+=dt;if(pulse93<.5)return;pulse93=0
 for(let [k,o] of Object.entries(world.mechanics||{}))if(o.power){
 let [x,y,z]=unpack(k);for(let [a,b,c] of sixDirs)if(get(x+a,y+b,z+c)===blast93)fuse93(key(x+a,y+b,z+c))
 }
 for(let [k,t] of Object.entries(world.cane93||{})){
 if(world.clock<t)continue
 let [x,y,z]=unpack(k);delete world.cane93[k]
 if(get(x,y,z)!==50||get(x,y+1,z)!==-1||get(x,y-2,z)===50)continue
 let b=get(x,y-1,z)===50?y-2:y-1
 if(!mechanicsDirs.some(([i,,j])=>get(x+i,b,z+j)===27))continue
 change(x,y+1,z,50);world.cane93[key(x,y+1,z)]=world.clock+40
 }
}
function naval93(r){
 let b=hull91(),[dx,dz]=rotatePoint91(r.x,r.z,b.a),[u,,v]=mechanicsDirs[r.fields?.props89?.dir||0],[i,j]=rotatePoint91(u,v,b.a)
 if(!creative()&&!take(blast93))return hint('تحتاج إلى ديناميت')
 fire93(b.x+dx,r.y+.55,b.z+dz,i,j);hotbar();sound(94);save()
}
