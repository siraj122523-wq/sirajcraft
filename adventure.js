let guarding=false,crouch=false,running=false,lastJump=0,air=24,damageWait=0,beat=0,sky,weather,avatar,arm,view3=false,walkPos=new V(),facing=0,angle=0
const night=()=>modEnabled('endlessnight')?true:modEnabled('endlessday')?false:skyClock()%360>215
const colors={merchant:0x15898d,pirate:0x853c32,shade:0x4d277a,walker:0x4f8c46,archer:0xe3dbb2,burst:0xb92c46,boss:0x251b45,sheep:0xfff8e4,cow:0x795143,horse:0x995435,camel:0xd6aa60,dog:0xf3ba72,cat:0xbfa7a7,hen:0xfff5c2, fish:0x3595c6,hero:0x0a8381,dragon:0x27ad96}
let mats={}
function cube(root,x,y,z,w,h,d,color){
 let mat=mats[color]??=new T.MeshLambertMaterial({color})
 let m=new T.Mesh(atlas,mat);m.position.set(x,y,z);m.scale.set(w,h,d);root.add(m);return m
}
// Original SirajCraft village and farm designs. Meshes are batched by body part
// and shared across instances; the visible silhouettes remain voxel-based.
const farmTemplates=new Map(), farmKinds=new Set(['merchant','cow','sheep','hen']);
let farmMaterial;
function farmGeometry(parts){
 let positions=[],normals=[],colors=[],indices=[],offset=0;
 const source=new T.BoxGeometry(1,1,1),p=source.attributes.position,n=source.attributes.normal,ix=source.index.array;
 for(let [x,y,z,w,h,d,c] of parts){
  let col=new T.Color(c);
  for(let i=0;i<p.count;i++){
   positions.push(x+p.getX(i)*w,y+p.getY(i)*h,z+p.getZ(i)*d);
   normals.push(n.getX(i),n.getY(i),n.getZ(i));
   colors.push(col.r,col.g,col.b);
  }
  for(const i of ix)indices.push(i+offset);offset+=p.count;
 }
 source.dispose();
 let geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 geo.setIndex(indices);geo.computeBoundingBox();geo.computeBoundingSphere();return geo;
}
function farmTemplate(type){
 if(farmTemplates.has(type))return farmTemplates.get(type);
 const nodes=[];
 function add(kind,pivot,boxes,phase=0){if(kind==='leg'&&boxes.length>=3){let knee=(boxes[0][1]+boxes[1][1])*.5,upper=boxes.slice(0,1),lower=boxes.slice(1).map(a=>{let b=a.slice();b[1]-=knee;return b});nodes.push({kind,pivot,geometry:farmGeometry(upper),lower:farmGeometry(lower),knee,phase});}else nodes.push({kind,pivot,geometry:farmGeometry(boxes),phase})}
 const c=(x,y,z,w,h,d,color)=>[x,y,z,w,h,d,color];
 const eye=0x202c2b, ivory=0xfff3d9;
 if(type==='merchant'){
  // A local artisan with an indigo cap, teal tunic, leather vest and gold sash.
  let skin=0xb98258,light=0xd8a477,teal=0x346d62,teal2=0x598d78,leather=0xc4a271,brown=0x684b38,indigo=0x45495a,gold=0xc8ab68;
  add('body',[0,0,0],[
   c(0,.92,0,.60,.82,.39,teal),
   c(0,.61,0,.66,.29,.45,teal),c(0,.49,0,.64,.06,.43,0x195955),
   c(0,1.19,.01,.7,.14,.42,teal2),
   c(-.20,.95,.213,.16,.55,.045,leather),c(.20,.95,.213,.16,.55,.045,leather),
   c(-.20,.77,.24,.14,.17,.018,0xa78350),c(.20,.77,.24,.14,.17,.018,0xa78350),
   c(0,.67,.018,.65,.11,.44,brown),c(0,.67,.254,.12,.105,.04,gold),c(0,.67,.277,.054,.051,.016,indigo),
   c(0,1.29,.005,.29,.16,.255,light),c(0,1.23,.20,.32,.115,.18,gold),
   c(.105,1.07,.23,.045,.045,.023,gold),c(-.105,1.07,.23,.045,.045,.023,gold),
   c(0,.95,-.211,.42,.49,.032,0x3b8c81)
  ]);
  let face=[
   c(0,.29,0,.45,.49,.42,skin),c(0,.48,-.012,.47,.085,.425,light),c(0,.30,-.192,.47,.39,.06,0x523d36),
   c(0,.55,-.015,.58,.14,.49,indigo),c(0,.62,-.015,.43,.075,.39,0x405e75),c(0,.515,.234,.58,.052,.045,gold),
   c(0,.12,.218,.36,.15,.06,0x655047),c(0,.075,.23,.24,.08,.07,0x51433d),c(0,.205,.251,.18,.042,.032,0x78554a),
   c(0,.265,.239,.094,.1,.07,0xd3986b),c(0,.168,.261,.115,.025,.02,0x342d2a)
  ];
  for(let i of [-1,1]){
   face.push(c(i*.265,.275,.008,.075,.145,.12,light),c(i*.12,.34,.218,.13,.076,.025,ivory),
    c(i*.115,.34,.235,.058,.068,.025,eye),c(i*.125,.35,.251,.019,.02,.008,0xffffff),
    c(i*.12,.402,.228,.14,.035,.02,0x684739),c(i*.17,.25,.218,.071,.055,.018,0xc17b59));
  }
  add('head',[0,1.31,0],face);
  for(let i of [-1,1]){
   add('leg',[i*.165,.52,0],[c(0,-.17,0,.235,.36,.28,0x524938),c(0,-.40,.035,.25,.17,.34,0x44332b),c(0,-.49,.045,.26,.055,.35,0x292925)],i);
   add('arm',[i*.395,1.20,0],[c(0,-.15,0,.19,.32,.23,teal2),c(0,-.31,0,.195,.072,.235,gold),c(0,-.397,.008,.165,.13,.19,skin)],-i);
  }
 }else if(type==='cow'){
  // Rust-and-cream farm cow, ivory outward horns and a broad pinkish muzzle.
  let chestnut=0x9a543b,russet=0xb46949,dark=0x753e33,cream=0xeccba3,ho=0x473b30,nose=0xca9690;
  let body=[c(0,.92,-.10,.88,.71,1.26,chestnut),c(0,1.25,-.1,.82,.13,1.19,russet),c(0,.64,-.10,.77,.17,1.11,cream),c(0,.92,-.765,.56,.52,.11,dark)];
  // Pixel patches wrap around body top and flanks in a distinct asymmetric pattern.
  for(let [x,y,z,w,h,d] of [[-.448,1.04,-.35,.025,.28,.46],[-.448,.85,-.13,.025,.22,.33],[-.448,.78,.03,.025,.10,.17],[.448,.95,.26,.025,.34,.34],[.448,.80,.04,.025,.16,.30],[.448,1.17,.37,.025,.12,.17],[.13,1.33,-.36,.41,.026,.29],[-.06,1.33,-.18,.40,.026,.27],[-.24,1.33,.02,.22,.026,.19]])body.push(c(x,y,z,w,h,d,cream));
  add('body',[0,0,0],body);
  let head=[c(0,0,0,.56,.5,.48,russet),c(0,.21,-.01,.50,.105,.45,chestnut),c(0,-.16,.245,.47,.22,.20,nose),
   c(0,-.257,.273,.43,.051,.16,0x986965),c(0,-.055,.248,.42,.10,.09,cream),c(-.055,.135,.247,.18,.19,.025,cream),c(.03,.065,.247,.10,.11,.025,cream)];
  for(let i of [-1,1]){
   head.push(c(i*.18,.055,.254,.115,.087,.025,ivory),c(i*.166,.053,.271,.063,.071,.02,eye),c(i*.166,.069,.284,.02,.02,.007,0xffffff),
    c(i*.135,-.145,.352,.075,.044,.024,0x77514c),c(i*.35,.105,.005,.21,.115,.19,dark),
    c(i*.355,.103,.105,.14,.07,.027,nose),c(i*.235,.284,-.055,.135,.13,.13,0xc6ad83),
    c(i*.34,.34,-.065,.16,.10,.115,ivory),c(i*.405,.405,-.065,.083,.15,.085,0xf5dfb2));
  }
  add('head',[0,1.14,.62],head);
  for(let i of [-1,1])for(let j of [-1,1]){
   add('leg',[i*.29,.67,j*.44-.09],[c(0,-.18,0,.23,.39,.27,j===1?chestnut:dark),c(0,-.43,.013,.205,.21,.23,i===j?cream:russet),c(0,-.60,.022,.245,.14,.27,ho)],i*j);
  }
  add('tail',[0,1.05,-.76],[c(0,-.16,-.02,.095,.34,.095,dark),c(0,-.36,-.03,.15,.17,.17,0x51352d)]);
 }else if(type==='sheep'){
  // Layered cream fleece and a slate-brown face with flared ears.
  let wool=0xf0dfbb,shade=0xd8c4a0,bright=0xffefd0,face=0x777071,dark=0x4b4547,hoof=0x494444;
  const body=[c(0,.86,-.10,.83,.68,1.17,wool),c(0,1.23,-.10,.67,.14,1.02,bright),c(0,.55,-.10,.70,.18,1.04,shade),c(0,.98,-.70,.57,.45,.12,bright)];
  for(let i of [-1,1])for(let j=0;j<3;j++){
   body.push(c(i*.41,.86+(j%2?-.08:.05),-.45+j*.36,.16,.38,.32,j%2?wool:bright));
   body.push(c(i*.26,1.195,-.43+j*.34,.29,.15,.29,j%2?shade:bright));
  }
  add('body',[0,0,0],body);
  const head=[c(0,0,0,.48,.43,.44,face),c(0,.18,-.045,.58,.20,.48,wool),c(0,.28,-.04,.42,.11,.38,bright),
    c(0,-.11,.211,.37,.20,.14,0x9a8b86),c(0,-.18,.287,.145,.052,.025,0x68585c),
    c(0,-.088,.291,.11,.048,.022,0xb6878a)];
  for(let i of [-1,1]){
   head.push(c(i*.33,.035,-.005,.21,.14,.18,dark),c(i*.35,.026,.096,.135,.083,.028,0xbc9290),c(i*.35,-.06,-.015,.14,.14,.14,face),
    c(i*.135,.065,.229,.116,.085,.023,ivory),c(i*.132,.065,.244,.065,.068,.022,eye),c(i*.135,.082,.258,.019,.018,.007,0xffffff));
  }
  add('head',[0,1.05,.59],head);
  for(let i of [-1,1])for(let j of [-1,1]){
   add('leg',[i*.245,.59,j*.38-.10],[c(0,-.095,0,.24,.22,.25,wool),c(0,-.32,0,.145,.28,.17,face),c(0,-.51,.018,.184,.16,.205,hoof)],i*j);
  }
  add('tail',[0,.91,-.76],[c(0,-.055,-.02,.24,.27,.25,shade),c(0,-.055,-.145,.18,.20,.08,bright)]);
 }else if(type==='hen'){
  // A compact ivory hen with a red crest, folded wings and layered tail feathers.
  let white=0xf4e8ce,feather=0xdcccb0,bright=0xfff4db,comb=0xbb463b,beak=0xe5ae42,leg=0xce8d38;
  add('body',[0,0,0],[
   c(0,.41,-.04,.43,.37,.55,white),c(0,.56,-.075,.38,.17,.45,bright),c(0,.42,.22,.35,.33,.13,bright),
   c(0,.27,-.06,.37,.13,.46,feather),c(0,.62,-.285,.23,.14,.19,feather),
   c(0,.71,-.34,.16,.17,.19,bright),c(0,.785,-.39,.10,.11,.15,white)
  ]);
  let head=[c(0,.12,0,.28,.33,.27,bright),c(0,-.09,.025,.23,.15,.24,white),
   c(0,.105,.18,.205,.095,.16,beak),c(0,.092,.272,.135,.067,.067,0xc88b37),
   c(0,.024,.153,.10,.09,.08,comb),c(0,.303,-.016,.098,.105,.20,comb),
   c(0,.374,.023,.095,.086,.073,0xc65342),c(0,.346,-.078,.075,.073,.065,0xa93a34)];
  for(let i of [-1,1]){
   head.push(c(i*.113,.174,.139,.067,.08,.016,0x6d5744),c(i*.115,.182,.15,.051,.059,.012,eye),
     c(i*.115,.196,.16,.018,.018,.007,0xffffff),c(i*.143,.174,.065,.012,.076,.065,eye));
   add('leg',[i*.115,.27,-.005],[c(0,-.12,0,.064,.23,.067,leg),c(0,-.245,.04,.10,.042,.145,beak),c(-.035,-.25,.095,.036,.035,.10,beak),c(.035,-.25,.095,.036,.035,.10,beak)],i);
   add('wing',[i*.217,.48,-.025],[c(i*.026,-.04,-.04,.07,.24,.34,feather),c(i*.064,.015,-.05,.035,.15,.275,white),c(i*.06,-.095,-.13,.035,.08,.16,bright)],i);
  }
  add('head',[0,.58,.22],head);
 }
 let info={
   merchant:{hit:[.54,-.27,.31,2.0]},
   cow:{hit:[.53,-.90,1.0,1.67]},
   sheep:{hit:[.52,-.96,.98,1.40]},
   hen:{hit:[.29,-.48,.53,1.02]}
 }[type];
 let template={nodes,...info};farmTemplates.set(type,template);return template;
}
function createVillageCreature(type){
 const template=farmTemplate(type),o=new T.Group();
 farmMaterial??=new T.MeshLambertMaterial({vertexColors:true});
 o.userData.farm=true;o.userData.hit=template.hit;o.userData.rig=[];o.userData.gait=0;
 for(let n of template.nodes){
  let joint=new T.Group();joint.position.set(...n.pivot);
  joint.add(new T.Mesh(n.geometry,farmMaterial));o.add(joint);let knee=null;if(n.lower){knee=new T.Group();knee.position.y=n.knee;knee.add(new T.Mesh(n.lower,farmMaterial));joint.add(knee)}
  if(n.kind!=='body')o.userData.rig.push({joint,kind:n.kind,phase:n.phase,knee});
 }
 return o;
}
function animateVillageCreature(o,dt,moving,time){
 if(!o.userData.farm)return;
 let state=o.userData;state.gait+=(Number(moving)-state.gait)*Math.min(1,dt*9);
 for(let {joint,kind,phase} of state.rig){
  if(kind==='leg')joint.rotation.x=Math.sin(time*8)*phase*.33*state.gait;
  if(kind==='arm')joint.rotation.x=Math.sin(time*8)*phase*.19*state.gait;
  if(kind==='wing')joint.rotation.z=phase*(.06+.14*Math.sin(time*9)*state.gait);
  if(kind==='head'){joint.rotation.x=Math.sin(time*2.1)*.025+Math.sin(time*8)*.04*state.gait;joint.rotation.y=Math.sin(time*.7)*.055;}
  if(kind==='tail')joint.rotation.x=Math.sin(time*3)*.10;
 }
}
function villageActorHit(o,p){
 if(o.name==='horizonDragon'||o.userData.horizonDragon)return Math.abs(p.x-o.position.x)<3.1&&Math.abs(p.z-o.position.z)<4.4&&p.y>o.position.y&&p.y<o.position.y+5;
 if(!o.userData.farm)return Math.abs(p.x-o.position.x)<.53&&Math.abs(p.z-o.position.z)<.6&&p.y>o.position.y&&p.y<o.position.y+1.9*o.scale.y;
 let [hw,minz,maxz,h]=o.userData.hit,dx=(p.x-o.position.x)/o.scale.x,dz=(p.z-o.position.z)/o.scale.z,dy=(p.y-o.position.y)/o.scale.y;
 let c=Math.cos(o.rotation.y),s=Math.sin(o.rotation.y),x=dx*c-dz*s,z=dx*s+dz*c;
 return Math.abs(x)<hw&&z>minz&&z<maxz&&dy>0&&dy<h;
}

function model(type){
 if(type==='hero')return avatar075(0);if(type==='ironGuardian')return guardianModel075();if(type==='horizonDragon')return dragonModel075();type=legacyMonster075[type]||type;let detail=creature073(type);if(detail)return detail;
 let newMonster=typeof monsterModel==="function"?monsterModel(type):null;if(newMonster)return attachMotionRig(newMonster,type);if(type==="wings")return wingsModel();
 let pack=typeof animalPackModel==='function'?animalPackModel(type):null;if(pack)return attachMotionRig(pack,type);
 if(['horizonDragon','glider','dino'].includes(type))return expansionModel(type);
 if(farmKinds.has(type))return createVillageCreature(type);
 let o=new T.Group(),c=colors[type],human=['hero','merchant','pirate','walker','archer','burst','boss','shade'].includes(type)
 let skin=['merchant','pirate','hero'].includes(type)?0xc47b4c:c
 if(human){
 cube(o,0,.88,0,.68,.86,.44,c);cube(o,0,1.53,0,.58,.56,.52,skin)
 cube(o,0,1.85,0,.68,.17,.62,type==='merchant'?0xffb640:0x302334)
 cube(o,0,1.18,.05,.79,.16,.49,type==='pirate'?0xe24332:0xffbf3d)
 for(let i of [-1,1]){cube(o,i*.17,.25,0,.24,.5,.27,0x463229);cube(o,i*.42,.96,0,.16,.5,.23,c)}
 }else{
 cube(o,0,.63,0,.78,.66,1.17,c);cube(o,0,1,.56,.57,.58,.49,type==='sheep'?0xab7355:c)
 for(let i of [-1,1])for(let j of [-1,1])cube(o,.24*i,.21,.38*j,.18,.42,.2,0x4d3522)
 if(type==='camel')cube(o,0,1,-.17,.54,.46,.46,c)
 if(type==='hen')cube(o,0,.92,.87,.3,.12,.24,0xffbb22)
 if(['cat','dog','horse','camel'].includes(type)){for(let i of [-1,1]){cube(o,i*.20,1.29,.55,.13,.27,.15,type==='cat'?0x9b8078:c);cube(o,i*.19,.98,.79,.08,.08,.03,0xe8cda3)}cube(o,0,.92,-.76,.14,.15,.45,c).rotation.x=.32;cube(o,0,.91,.84,.29,.18,.16,type==='horse'?0x624a3d:0x9a7766);for(let i of [-1,1])cube(o,i*.25,.39,.39,.19,.24,.21,0x513f38)}
 }
 if(human){
  let beard=type==='pirate'?0x4e372b:0x784c35;
  cube(o,0,1.43,.272,.18,.045,.045,0x5c392e);cube(o,0,1.51,.3,.085,.08,.08,skin);
  for(let i of [-1,1]){cube(o,.14*i,1.56,.277,.135,.09,.026,0xf3edcc);cube(o,.14*i,1.64,.282,.15,.035,.02,beard);cube(o,i*.42,.75,0,.17,.13,.23,0xd4a164);cube(o,i*.17,.045,.04,.26,.12,.34,0x382f2f)}
  cube(o,0,.58,.23,.69,.1,.045,0x4f392e);cube(o,0,.58,.265,.12,.12,.045,0xe6b55b)
 }else if(!['hen','cow','sheep'].includes(type)){
  for(let i of [-1,1]){cube(o,.16*i,1.13,.80,.14,.08,.023,0xf0dfbb);cube(o,.29*i,.57,-.16,.22,.21,.56,type==='cat'?0x8e7170:type==='dog'?0xeac292:0xb07c51)}
  if(type==='fish'){for(let i of [-1,1])cube(o,i*.49,.67,-.05,.25,.08,.37,0x43b9c9);cube(o,0,.64,-.83,.13,.55,.49,0x4391a8)}
 }
 for(let i of [-1,1])cube(o,.14*i,human?1.56:1.08,human?.3:.82,.075,.075,.04,0x141727)
 o.scale.setScalar(type==='boss'?1.65:['cat','dog','hen'].includes(type)?.55:1)
 return typeof attachMotionRig==='function'?attachMotionRig(o,type):o
}
function loadActors(){
 remoteVillageKey='';
 for(let a of actors)scene.remove(a.obj)
 actors=[]
 for(let [i,[kind,x,y,z]] of locs.entries()){
 let evil=!!monsterKinds[kind]||['pirate','walker','archer','shade','burst','boss','horizonDragon'].includes(kind)
 if((evil&&!world.hard&&!world.realm)||world.dead[i])continue
 if(!evil&&!world.realm&&kind!=='fish'){let h=findAnimalGround(x,z,y);if(h==null)continue;y=h}let obj=model(kind);obj.position.set(x+.5,y,z+.5);scene.add(obj)
 actors.push({kind,evil,obj,i,hp:monsterKinds[kind]?.hp||(kind==='horizonDragon'?65:kind==='boss'?25:6),cool:0,start:obj.position.clone()})
 }
 if(world.hard&&!world.realm)spawnNewMonsters();
 if(world.hard&&!world.realm)for(let i=0;i<0;i++){
 let obj=model(['walker','shade','archer'][i]);scene.add(obj);obj.visible=false
 actors.push({kind:['walker','shade','archer'][i],evil:true,obj,hp:6,cool:0,noct:true,i:1000+i})
 }
 syncModCreatures();syncVariantCreatures();loadSpawned();if(!world.realm&&world.structures!==false){let m=locs.find(a=>a[0]==='merchant');if(m)spawnGuardian075(m[1]+3,m[3]+3,'guardian:home');}decorateVillageActors();restoreCompanions073();placeGuard();if(Array.isArray(world.young))world.young.slice(0,20).forEach((_,i)=>baby(i));if(!avatar){
 avatar=model('hero');scene.add(avatar);setNameTag(avatar,playerName());arm=new T.Group();cam.add(arm);scene.add(cam)
 cube(arm,0,0,0,.18,.19,.45,0x067273);cube(arm,0,0,-.25,.17,.17,.17,0xd68a58)
 let points=[]
 for(let i=0;i<520;i++)points.push(Math.random()*20-10,Math.random()*15,Math.random()*20-10)
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 weather=new T.Points(g,new T.PointsMaterial({color:0xe9f8ff,size:.095}));scene.add(weather)
 }
}
function interact(a){
 let w=world,type=a.kind,id=held()
 if(creatureInteract073(a,id))return;
 if(type==='merchant'&&id!=null&&gear[id]?.kind!==3&&gear[id]?.kind!==1)return tradeProfession(a);if(type==='sheep'&&sheepAction(a,id))return;
 if(!a.evil&&id===46&&count(46)>0){
 take(46);w.pets[a.i]=true;breed(a)
 if(['horse','camel'].includes(type))w.ride=type
 else if(type==='sheep')hint('استخدم المقص لجمع الصوف')
 else if(type==='cow')add(61,1+modValue('rancher',0))
 else if(type==='hen')add(62,1+modValue('eggfarmer',0))
 hotbar();return hint('♥')
 }
 if(id===74)return shootBow078(.4);return damageActor078(a,attackDamage078(id),id);
}
function damageActor078(a,damage,id){if(!a||a.gone||!world)return;let w=world,type=a.kind;normalizeAnimal078(a);
 if(type==='ironGuardian')a.provoked=true;
 a.hp-=damage
 if(id===held())wear();sound(85);if(!a.evil){a.fleeUntil=w.clock+5;a.wanderTimer=0}
 if(a.hp<=0){
 a.obj.visible=false;a.gone=true;w.dead[a.i]=true;w.xp+=Math.round(8*modValue('fightexp')*(1+statBoost('xp')));if(a.evil)recordQuest('combat',1)
 if(type==='horizonDragon'&&w.realm==='horizon'){w.finished=true;change(128,25,128,E.return);w.xp+=100;if(creative()){let j=w.slots.findIndex(s=>!s);w.slots[j<0?w.slot:j]=[E.dragonEgg,1,0]}else if(!add(E.dragonEgg)){let x=round(a.obj.position.x),y=round(a.obj.position.y),z=round(a.obj.position.z);change(x,y,z,33);w.boxes[key(x,y,z)]=[[E.dragonEgg,1,0]]}save();panel('victory','🏆 ختمت SirajCraft','<p>هزمت تنين الأفق! يمكنك مواصلة عالمك.</p>'+btn('استمرار','resume()','gold'));return}
 else if(type==='ironGuardian'){guardianLoot075(a)}
 else if(type==='boss'){add(68);add(64)}
 else if(a.evil)add(22)
 else if(type==='fish')add(65);else{add(59);add(63);if(type==='sheep')add(woolIds[sheepColor(a)]||40,3)}
 }
 hotbar();save()
}
function hurt(n,cause="ضرر"){
 if(world.mode===3||creative()||damageWait>0)return
 if(!world.onlineId){let diff=world.difficulty079??(world.hard?3:0);if(cause==='وحش'&&diff===0)return;n*=cause==='وحش'?[0,.65,.85,1][diff]:1;world.deathCause079=cause}
 world.hp-=n*(1-statBoost('guard'))*(world.potionEffects?.ward>world.clock?.5:1)*(1-armorProtection())*modValue('shieldguard');damageWait=.9;sound(58,.17)
}
function ai(dt,p){for(let a of actors)if(!a.gone){normalizeAnimal078(a);smoothActorMove(a,dt,p)}}
function aim(x,y){
 let ray=new T.Raycaster()
 cam.updateMatrixWorld();ray.setFromCamera({x:x*2/innerWidth-1,y:1-y*2/innerHeight},cam);if(view3)ray.ray.origin.copy(eye||cam.position)
 let prev,p=new V(),reach=held()===74?16+modValue('bowrange',0):6+modValue('longreach',0)
 for(let s=0;s<reach+(view3?4:0);s+=.045){
 ray.ray.at(s,p)
 let hit93=deckHit91(p.x,p.y,p.z);if(hit93)return {hull91:true,part93:hit93};
 if(world.realm==='horizon'&&!world.finished&&s<6)for(let [x,y,z] of crystalSites075)if(get(x,y,z)===E.aether&&Math.abs(p.x-x-.5)<.65&&Math.abs(p.z-z-.5)<.65&&Math.abs(p.y-y-1.45)<.85)return {a:[x,y,z],prev};
 for(let a of actors)if(a.obj.visible&&villageActorHit(a.obj,p))return {actor:a}
 let a=[round(p.x),round(p.y),round(p.z)],id=get(...a)
 if(id>=0&&(!(doorOpen(id)||doorClosed(id)||isBed(id)||isFlower073(id)||['slab','vertical','steps'].includes(extras89.get(id)))||furniturePoint(id,...a,p))&&(![27,28].includes(id)||held()===69))return p.distanceTo(cam.position)<6+modValue('longreach',0)?{a,prev,hitY:p.y-a[1]}:null
 if(id<0||!['vertical','slab','steps'].includes(extras89.get(id)))prev=a
 }
}
function collides(p,only){
 for(let x of [p.x-.29,p.x+.29])for(let z of [p.z-.29,p.z+.29])for(let y of [p.y-1.6,p.y-.7,p.y+.15]){
 let a=[round(x),round(y),round(z)]
 if(only==null&&deckHit91(x,y,z))return true;let id=get(...a);if(only!=null?key(...a)===only:(doorClosed(id)||doorOpen(id)||isBed(id)||isShape89(id)?furniturePoint(id,...a,{x,y,z}):!pass(id)))return true
 }
 return false
}
function dismount(){if(!world?.ride)return false;let ride=world.ride;if(ride==='car'&&world.carOwned92&&!world.onlineId&&!park92())return true;delete world.carOwned92;releaseMount073();world.ride=null;fly=false;world.flying=false;vy=0;lastJump=-10000;keys.up=false;if(mount&&scene){scene.remove(mount);mount=null}if($('down'))$('down').hidden=false;if(playing)hint('تم النزول من المركبة');save();return true}
function jump(){if(steering91())return exit91();
 if(dismount())return;let n=performance.now(),delta=n-lastJump;lastJump=n;
 if(creative()&&delta>80&&delta<310){fly=!fly;vy=0;lastJump=-10000;hint(fly?'⇅':'↓');return}
 if(fly||get(round(cam.position.x),round(cam.position.y-1.4),round(cam.position.z))===27)return;
 if(ground&&!crouch){vy=jumpVelocity();ground=false;sound(380);if(world.hard&&!creative())world.food-=.04}
}
function frame(now){
 if(screenName==='runtimeError'){requestAnimationFrame(frame);return}
 try{frameCore074(now)}catch(e){console.error('SirajCraft frame error',e);if(world){stop();panel('runtimeError','تعذر متابعة العالم','<p>توقفت المحاكاة لحماية بيانات العالم. يمكنك العودة إلى آخر حفظ.</p><small dir="ltr">'+esc(String(e)).slice(0,200)+'</small><p>'+btn('الرجوع إلى القائمة','home()','gold')+'</p>')}else console.error(e)}
}
function frameCore074(now){
 requestAnimationFrame(frame)
 let dt=Math.max(0,Math.min(.04,last>0?(now-last)/1000:0));last=now
 if(!playing){
 furnaceWhileOpen(dt);
 if(screenName==='station'&&work==='oven'&&world?.ovens[boxKey]&&$('wait')){
 world.clock+=dt
 let secs=Math.ceil(world.ovens[boxKey].end-world.clock)
 if(secs<=0)station('oven',boxKey);else $('wait').textContent='⌛ '+secs
 }
 return
}
 let p=cam.position,w=world,yaw=cam.rotation.y
 w.clock+=dt;grow89();furnaceTick(dt);mechanicsTick(dt,p);damageWait-=dt;tickRift(dt,p);if(!playing)return
 let x=joy[0]+(keys.KeyD?1:0)-(keys.KeyA?1:0),z=joy[1]+(keys.KeyS?1:0)-(keys.KeyW?1:0)
 if(steering91()){sail91(dt,x,-z);x=z=0;yaw=cam.rotation.y}drawHull91();bellTick91();let under=(offset)=>get(round(p.x),round(p.y-offset),round(p.z)),water=under(1.4)===27
 if(w.ride==='boat'&&water){yaw=boat92(w,dt,x,z,yaw);x=0}
 tick92(dt)
 let riding=['horse','camel','alpaca','dino'].includes(w.ride)||(w.ride==='boat'&&water)||(w.ride==='cart'&&(under(1.4)===42||under(1.4)===mechanicsIds.rail))||(w.ride==='car'&&!water)
 if(keys.KeyW)running=!!(keys.ControlLeft||keys.ControlRight);let speed=dt*(fly?8:riding?(w.ride==='car'?(modEnabled('cars')?19:13):w.ride==='cart'&&modEnabled('trains')?12:8):crouch?1.9:water?2.5:running&&w.food>3?6:4)/Math.max(1,Math.hypot(x,z));speed=modMoveSpeed(speed,water,riding,fly,running&&w.food>3&&!crouch)
 if(w.ride==='cart'&&under(1.4)===mechanicsIds.rail&&world.mechanics?.[key(round(p.x),round(p.y-1.4),round(p.z))]?.power)speed*=1.75;if(w.potionEffects?.swift>w.clock)speed*=1.35;if(riding||fly&&w.ride)speed*=transportBoost();else speed*=1+statBoost(water?'swim':'run');if(w.rocketUntil>w.clock&&w.ride==='wings')speed*=2.6;let oldX=p.x,oldZ=p.z
 function move(axis,n){let old=p[axis];p[axis]=clamp(old+n,worldMin(axis)+.33,worldMax(axis)-.33);if(world.mode!==3&&(collides(p)||crouch&&ground&&pass(under(1.8)))){if(ground&&!crouch&&!fly){p.y+=.505;if(!collides(p))return;p.y-=.505}p[axis]=old}}
 move('x',(x*Math.cos(yaw)+z*Math.sin(yaw))*speed);move('z',(z*Math.cos(yaw)-x*Math.sin(yaw))*speed)
 if(steering91())vy=0;else if(fly)vy=keys.up?6:keys.down?-6:0
 else if(water)vy=riding?clamp((14.35-p.y)*5,-4,5):keys.up?6:keys.down?-5:under(0)===27?0:-.65
 else if(under(1)===41)vy=keys.up?5:-1.2
 else vy=Math.max(-18,vy-20*dt)
 $('down').hidden=false;if($('ascend'))$('ascend').hidden=!(fly&&w.ride)
 if(ground&&!fly&&!water&&!crouch&&(x||z)&&data.autojump!==false){
 let mx=x*Math.cos(yaw)+z*Math.sin(yaw),mz=z*Math.cos(yaw)-x*Math.sin(yaw),ml=Math.hypot(mx,mz)||1
 if(Math.hypot(p.x-oldX,p.z-oldZ)<speed*.3){
 let tp=p.clone();tp.x+=mx/ml*.5;tp.z+=mz/ml*.5
 if(collides(tp)){tp.y+=1.05;if(!collides(tp)){vy=jumpVelocity();ground=false;sound(380)}}
 }
 }
 ground=false
 for(let i=0;i<5;i++){
 let old=p.y;p.y=clamp(p.y+vy*dt/5,worldBottom()+(world.v4&&!world.realm?1.62:.01),H+4)
 if(world.mode!==3&&collides(p)){if(vy<0){ground=true;if(vy<-13&&!modEnabled('featherfall')&&(world.onlineId||rule079('fall_damage')))hurt(2,'السقوط')}p.y=old;vy=0;break}
 }
 const travel=Math.hypot(p.x-oldX,p.z-oldZ);if(travel)recordQuest('travel',travel,false)
 if(ground&&!fly&&!water&&!riding&&travel>.0001){
  step-=travel
  if(step<=0){footstep(under(1.71),crouch?.48:running&&w.food>3?1.1:1);step+=crouch?1.06:running&&w.food>3?1.69:1.54}
 }else step=.16
 if(under(0)===27){air-=dt;if(air<=0&&(world.onlineId||rule079('drowning_damage')))hurt(1,'الغرق')}else air=modValue('deepbreath',24)*(1+statBoost('air'))
 if(under(1.4)===specialBlocks.flame||under(0)===specialBlocks.flame)hurt(1,'النار');if(under(1.4)===28)hurt(3*modValue('fireguard'),'الحمم')
 if(under(1.7)===26)hurt(modValue('thornboots'),'الصبار')
 if(w.hard&&!creative()&&w.mode!==3){
 w.food=Math.max(0,w.food-dt*(x||z?running?.07:.042:.016)*(w.onlineId?1:[0,.65,.85,1][w.difficulty079??3])*modValue('rationing')*(1-statBoost('hunger')))
 if(!w.food)hurt(.4,'الجوع');if(w.hp>0&&w.food>8)w.hp=Math.min(10,w.hp+.08*dt*modValue('healboost')*(1+statBoost('regen')))
 }
 if(p.y<worldBottom()-1||w.hp<=0){die();return}
 ai(dt,p);tickArrows078(dt);tickFire078(w.clock);tickDrops(dt,p);fluidTick073(dt,p);companionsTick073(dt,p);if(w.hp<=0){die();return}
 if(!steering91()&&press&&held()!==74&&(!press.drag||press.mining89)&&now-press.start>290){
 let h=press.center89||data.crosshair?aim(innerWidth/2,innerHeight/2):aim(press.x,press.y);press.mining89=true;
 if(!h?.a||!press.h?.a||key(...h.a)!==key(...press.h.a)){press.start=now;press.h=h;clearMine();h=null}
 if(h?.a){
 if(cam.position.distanceTo(new V(...h.a))>7+modValue('longreach',0)){press.h=null;clearMine();return}
 let ms=mineTime(get(...h.a)),progress=(now-press.start-290)/(ms*1000)
 if(ms<0){hint('⛏ '+names[-ms-1]+' ↑');press.h=null}
 else{
 outline.visible=true;outline.position.set(...h.a).addScalar(.5)
 $('progress').style.width=Math.min(100,progress*100)+'%'
 if(progress>=1){smash(h);if(press){press.mining89=true;press.start=now-110;press.h=press.center89||data.crosshair?aim(innerWidth/2,innerHeight/2):aim(press.x,press.y)}clearMine()}
 }
 }
 }
 let dayClock=skyClock(),skyWeather=world.onlineId?onlineSky?.weather:w.weather,dark=night(),b=biome(p.x,p.z),wet=skyWeather==='clear'||modEnabled('clearweather')?false:skyWeather==='rain'||modEnabled('rainyweather')||dayClock%112>90
 let cave=p.y<11&&!water
 ambient.intensity+=((cave?.22:dark?.34:1.95)-ambient.intensity)*(1-Math.exp(-dt));skyLight.intensity+=((cave?.11:dark?.18:2)-skyLight.intensity)*(1-Math.exp(-dt))
 skyLight.color.setHex(0xffda9b);skyLight.position.set(8*Math.cos(dayClock*.014),10,4)
 if(!sky){sky=new T.Mesh(new T.SphereGeometry(.58,24,16),new T.MeshBasicMaterial({color:0xffeeae}));scene.add(sky)}
 let phase=modEnabled('endlessday')||modEnabled('endlessnight')?Math.PI*.45:Math.PI*(dark?(dayClock%360-215)/145:dayClock%360/215)
 sky.position.set(p.x+22*Math.cos(phase),p.y+18*Math.sin(phase),p.z-15)
 dome.position.copy(p);dome.material.uniforms.dark.value+=((dark?1:wet?.36:0)-dome.material.uniforms.dark.value)*(1-Math.exp(-dt*.55));sky.material.color.setHex(dark?0xf7fdff:0xffdc76);sky.scale.setScalar(dark?2:3)
 scene.background.lerp(new T.Color(dark?0x162042:wet?0x9eb0be:0x66b9fd),1-Math.exp(-dt*.55));scene.fog.color.copy(scene.background).lerp(new T.Color(0xfff0d2),dark?.025:.32);scene.fog.far=(data.range||2)*16+4;scene.fog.near=scene.fog.far*.44
 let submerged=under(0)===27
 dome.visible=sky.visible=!submerged
 if(submerged){let deep=clamp((12-p.y)/40,0,1);scene.background.setHex(0x087993).lerp(new T.Color(0x021c3f),deep);scene.fog.color.copy(scene.background);scene.fog.near=1;scene.fog.far=20-10*deep;ambient.intensity=1.15-.55*deep;skyLight.intensity=.5}
 if(w.realm){dome.visible=false;sky.visible=false;scene.background.setHex(travelRealms[w.realm]?.sky||(w.realm==='ember'?0x3f1427:0x151b40));scene.fog.color.copy(scene.background);ambient.intensity=1.35;skyLight.intensity=1.7;}
 weather.visible=(!modEnabled('clearweather')&&(modEnabled('rainyweather')||skyWeather==='rain'||wet&&skyWeather!=='clear'))&&!w.realm&&!cave&&!submerged;if(weather.visible)fallingSnow88(weather,w,p)

 modLifeLight(dark,wet,cave,submerged);tick93(dt,p);torch.position.copy(p);torch.intensity=w.light&&(creative()||count(17)||count(39)||[17,39].includes(w.offhand?.[0]))?28:0
 materials[27].map.offset.x=w.clock*.04;materials[27].map.wrapS=T.RepeatWrapping
 if(!arm.item){arm.item=cube(arm,0,.1,-.33,.2,.2,.2,0xffffff)}
 arm.item.visible=held()!=null
 if(arm.item.visible){let id=held();if(arm.item.userData.held074!==id){arm.item.userData.held074=id;arm.item.material=Array.from({length:6},(_,i)=>handMaterial074(faceMaterial(id,i,0,0,0),id));}arm.item.scale.set(.19,gear[id]?.45:.19,.18)}
 arm.rotation.x=press&&!press.drag?.35*Math.sin(now*.022):travel>.002?.045*Math.sin(now*.011):0;arm.rotation.z=travel>.002?.035*Math.cos(now*.011):0
 vehicle(p,now)
 updateEquipmentModel();updateHeldModel();targetInfo074(now);realmEffects075(dt,p,now);if(avatar.scarf)avatar.scarf.rotation.x=.33+Math.sin(now*.006)*.13;avatar.visible=view3;arm.visible=!view3;arm.position.set(.39,-.36+.018*Math.sin(now*.012),-.75)
 if((beat-=dt)<=0){
 if(w.v4){updateWorldCreatures(p);updateBiomeAnimals(p)}
 beat=.25;schedule()
 let X=round(p.x),Y=round(p.y-1.6),Z=round(p.z)
 let dest=w.bed||homePoint()
 let bearing=Math.atan2(dest[0]-p.x,p.z-dest[2])+cam.rotation.y
 let pointer='↑↗→↘↓↙←↖'[(Math.round(bearing*4/Math.PI)%8+8)%8]
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)w.seen[region(X+a*16,Z+b*16)]=1;drawMiniMap(p);drawWaypointHUD(p);onlineTick(p,yaw)
 $('status').textContent=(dark?'☾ ':'☀ ')+(data.coords!==false?'X '+Math.floor(p.x-homePoint()[0]+.5)+'   Y '+Math.floor(p.y-homePoint()[1]+.5)+'   Z '+Math.floor(p.z-homePoint()[2]+.5):'')+'  ⌂'+pointer+'   ★ '+Math.floor(w.xp/10)+(air<24?'  🫧'+Math.max(0,Math.ceil(air)):'')
 drawVitalHUD()
 for(let k in w.crops)if(w.crops[k].end<=w.clock&&readKey(k)===45)change(...unpack(k),w.crops[k].id)
 }
 updateChunks();updateWorldBorder(p);updateRemotePlayers(dt);setNameTag(avatar,playerName())
 if(view3){
 walkPos.copy(p);avatar.position.copy(p);avatar.position.y-=1.6;avatar.rotation.y=yaw+Math.PI;gaitMotion(avatar,dt,travel/Math.max(dt,.001));if(avatar.equip)gaitMotion(avatar.equip,dt,travel/Math.max(dt,.001))
 let v=cam.getWorldDirection(new V());for(let i=0;i<20;i++){p.addScaledVector(v,-.2);p.y+=.046;if(!pass(under(0))){p.addScaledVector(v,.2);p.y-=.046;break}}
 }
 if(view3&&p.distanceTo(walkPos)<1.5)avatar.visible=false;eye=p.clone();renderer.render(scene,cam)
 if(view3)p.copy(walkPos)
}
function buildLandmarks(){
 // Sunken sanctuary, crumbling fort, disused timber mine
 for(let x=157;x<172;x++)for(let z=207;z<219;z++){
 put(x,9,z,15)
 for(let y=10;y<13;y++)put(x,y,z,x%4===1&&z%5===2?16:27)
 }
 treasure(163,10,212)
 for(let x=65;x<80;x++)for(let z=66;z<79;z++){
 let h=surfaceY(x,z)
 if(x===65||x===79||z===66||z===78)for(let i=1;i<2+rnd()*6;i++)put(x,h+i,z,7)
 }
 treasure(70,15,72)
 for(let z=82;z<94;z++)for(let x=113;x<116;x++){
 put(x,3,z,6)
 for(let y=4;y<8;y++)put(x,y,z,z%4===0&&(x!==114||y===7)?12:-1)
 if(x===114)put(x,4,z,42)
 }
 // Beacon gates to floating sanctuary, with a return gate
 put(120,14,130,44);put(34,38,68,44)
 for(let i=0;i<6;i++)locs.push(['fish',117+i*4,12,204])
 for(let j=0;j<6;j++)for(let y=12;y<27;y++)put(101+j,y,53,27)
}
function schedule(){
 let w=world
 if(!w.v2)return
 for(let a of actors)if(!w.v4&&a.obj.visible&&!a.evil&&a.kind!=='merchant'&&!w.pets[a.i]){
 let p=a.obj.position,k=a.i+w.clock*.36
 let x=a.start.x+Math.sin(k)*.85,z=a.start.z+Math.cos(k)*.85
 if(pass(get(round(x),round(p.y),round(z)))&&!pass(get(round(x),round(p.y)-1,round(z))))p.set(x,p.y,z)
 if(a.kind==='fish')p.set(x,12+.15*Math.cos(k),z)
 }
 if(w.clock%112>105&&w.clock%112<105.5){scene.background.setHex(0xffffff);sound(38,.45)}
 if(w.guard)for(let a of actors)if(a.evil&&!a.gone&&a.obj.position.distanceTo(new V(...w.guard))<7){
 a.hp-=.65;if(a.hp<0){a.gone=true;w.dead[a.i]=true;a.obj.visible=false}
 }
}
function settle(){
 if(!take(22,5))return
 world.guard=cam.position.toArray()
 placeGuard();resume();hint('تم تعيين حارس هنا')
}
function placeGuard(){
 if(!world.guard)return
 let obj=model('hero');obj.position.fromArray(world.guard);obj.position.y-=1.6;obj.position.x++
 actors.push({kind:'merchant',evil:false,obj,i:1900,start:obj.position.clone()});scene.add(obj)
}
function breed(a){
 let w=world
 let mate=actors.find(o=>o!==a&&!o.gone&&o.kind===a.kind&&w.pets[o.i]&&o.obj.position.distanceTo(a.obj.position)<7)
 if(!mate||w.clock<(w.nextBaby||0)||(w.young||[]).length>=20)return
 w.nextBaby=w.clock+40
 let pos=a.obj.position.clone();pos.x+=.8
 ;(w.young??=[]).push([a.kind,...pos.toArray()]);baby(w.young.length-1)
}
function baby(i){
 let [kind,x,y,z]=world.young[i]
 if(!['cow','sheep','horse','dog','cat','hen','camel'].includes(kind)||!Number.isFinite(x+y+z)||world.dead[2000+i])return
 let obj=model(kind);obj.scale.multiplyScalar(.56);obj.position.set(x,y,z);scene.add(obj)
 actors.push({kind,evil:false,obj,i:2000+i,hp:4,start:obj.position.clone()})
}
let mount,compass
function vehicle(p,now){
 let ride=world.ride
 if(mount&&mount.name!==ride){scene.remove(mount);mount=null}
 if(!ride)return
 if(!mount){
 if(ride==='car'){
 mount=new T.Group()
 cube(mount,0,.46,0,1.5,.46,2.9,0xd93b3b);cube(mount,0,.86,-.2,1.32,.42,1.5,0xcfe9f5);cube(mount,0,1.1,-.2,1.36,.06,1.54,0xb52d2d)
 cube(mount,0,.62,1.0,1.46,.08,.9,0xb52d2d)
 for(let i of [-1,1]){cube(mount,i*.5,.52,1.46,.3,.18,.05,0xffe27a);cube(mount,i*.5,.52,-1.46,.3,.18,.05,0xff3030)
 for(let j of [-1,1])cube(mount,i*.78,.24,j*.92,.2,.48,.52,0x16161a)}
 }else if(ride==='boat'||ride==='cart'){
 mount=new T.Group();let c=ride==='boat'?0x945c32:0x758991
 cube(mount,0,.02,0,1.55,.17,2.2,c)
 for(let i of [-1,1]){cube(mount,i*.73,.26,0,.12,.46,2.2,c);cube(mount,0,.26,i*1.04,1.55,.46,.14,c)}
 if(ride==='boat'){mount.paddles=[];for(let i of [-1,1]){let o=new T.Group();o.position.set(i*.62,.38,.04);cube(o,i*.43,0,0,.87,.065,.065,0xb68a53);cube(o,i*.93,-.025,0,.34,.095,.24,0x956839);mount.add(o);mount.paddles.push(o)}}
 }else{
 mount=model(ride)
 if(ride==='dragon')for(let i of [-1,1])cube(mount,i*1.14,.76,0,1.55,.08,1.15,0x17aa99)
 }
 mount.name=ride;scene.add(mount)
 }
 if(ride==='boat'&&mount.paddles){let last=mount.userData.prev079,dist=last?Math.hypot(p.x-last.x,p.z-last.z):0;mount.userData.prev079=p.clone();mount.userData.stroke079=(mount.userData.stroke079||0)+dist*3.2;let f=mount.userData.stroke079,active=dist>.001;
 mount.paddles.forEach((o,i)=>{let side=i?1:-1;o.rotation.y=side*(active?.36*Math.sin(f+i*Math.PI*.45):.10);o.rotation.z=side*(active?.14+.25*Math.cos(f+i*Math.PI*.45):.12)})}
 mount.position.copy(p);mount.position.y-=1.66;mount.rotation.y=ride==='boat'?(world.boatYaw89??cam.rotation.y+Math.PI):cam.rotation.y+Math.PI
 if(ride==='dragon')for(let wing of mount.children.slice(-2))wing.rotation.z=Math.sign(wing.position.x)*Math.sin(now*.009)*.42
}

var snowRev88=0;
function snowZone88(w,x,z){if(w.realm||w.worldType==='flat')return false;let b=biome(x,z);return b===4||b===13||w.worldType==='mountain'}
function fallingSnow88(obj,w,p){
 if(!snowZone88(w,Math.floor(p.x),Math.floor(p.z))){obj.visible=false;return}
 const g=obj.geometry,attr=g.attributes.position,arr=attr.array;
 const base=obj.userData.base88??=arr.slice(),stamp=Math.floor(performance.now()/350);
 if(obj.userData.tick88!==stamp||obj.userData.rev88!==snowRev88||obj.userData.w88!==w){
  Object.assign(obj.userData,{tick88:stamp,rev88:snowRev88,w88:w,cols88:new Map()})
 }
 const cols=obj.userData.cols88;
 obj.frustumCulled=false;obj.position.copy(p);obj.material.color.setHex(0xeefaff);
 for(let i=0;i<arr.length;i+=3){
  const x=Math.floor(p.x+base[i]),z=Math.floor(p.z+base[i+2]),k=x+","+z;
  let roof=cols.get(k);
  if(roof===undefined){
   roof=H;
   if(inside(x,0,z)&&snowZone88(w,x,z)){
    let y=H-1,lo=Math.max(worldBottom(),Math.floor(p.y)-5);
    while(y>=lo&&get(x,y,z)===-1)y--;
    roof=y+1
   }
   cols.set(k,roof)
  }
  let h=(base[i+1]+15-(w.clock*3%15))%15-4;
  arr[i+1]=p.y+h>roof+.08?h:-10000
 }
 attr.needsUpdate=true
}

