const T=THREE,V=T.Vector3,round=Math.floor,clamp=T.MathUtils.clamp
let renderer,cam,scene,outline,materials,world,terrain,solid,foe,eye,torch,playing=false,fly=false,ground=false,vy=0,joy=[0,0],keys={},last=0,cool=0,step=0,atlas
function original(){
 
 let a=world.area,seed=world.seed
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(let x=0;x<48;x++)for(let z=0;z<48;z++){
 let d=Math.hypot(x-24,z-26),h=d<9?5:5+Math.round(1.3*Math.sin(x*.3)+Math.cos(z*.44))
 if(a===2&&d>9&&Math.hypot(x-11,z-12)>7&&Math.hypot(x-38,z-15)>8&&Math.hypot(x-13,z-39)>6)continue
 for(let y=0;y<=h;y++)put(x,y,z,y===h?(a===1?2:0):y===h-1?(a===1?8:1):rand()<.13?18+round(rand()*6):6)
 if(d>8&&x>1&&z>1&&x<46&&z<46&&rand()<(a===1?.013:.042)){
 for(let j=1;j<=4;j++)put(x,h+j,z,12)
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let y=4;y<=5;y++)put(x+i,h+y,z+j,14)
 put(x,h+6,z,14)
 }
 }
 // A courtyard with a blue tiled roof, pillars and lanterns
 for(let x=26;x<=32;x++)for(let z=20;z<=25;z++){
 for(let y=6;y<15;y++)put(x,y,z,-1)
 put(x,5,z,15)
 if((x===27||x===31)&&(z===21||z===24))for(let y=6;y<10;y++)put(x,y,z,y===8?16:8)
 if(z===21&&x>27&&x<31)for(let y=6;y<9;y++)put(x,y,z,y===7?11:8)
 put(x,10,z,10)
 if(x>26&&x<32&&z>20&&z<25)put(x,11,z,10)
 }
 put(29,12,22,17);put(27,9,24,17);put(31,9,24,17)
 put(24,6,24,13);put(23,6,24,17);put(22,6,24,8)
 
}
const N=256,K=65536,H=64,key=(x,y,z)=>pack(x,y,z),inside=(x,y,z)=>x>=worldMin("x")&&x<worldMax("x")&&z>=worldMin("z")&&z<worldMax("z")&&y>=worldBottom()&&y<H
let size=256,seed,ambient,skyLight,press,actors=[],locs=[],chunks=new Map(),dirty=new Set(),cx=-1,cz=-1
function get(x,y,z){if(inside(x,y,z))return y<LOW?deepBlock(x,y,z):world.v5&&!world.realm?chunkData(x,z)[slotOf(x,y,z)]:x>=0&&z>=0&&x<256&&z<256?terrain[x+256*z+K*layer(y)]:chunkData(x,z)[slotOf(x,y,z)]}
function put(x,y,z,id){snowRev88++;if(inside(x,y,z)){if(y<LOW)return;if(world.v5&&!world.realm){indexEdit(x,y,z,id);chunkData(x,z)[slotOf(x,y,z)]=id;return}if(x>=0&&z>=0&&x<256&&z<256)terrain[x+256*z+K*layer(y)]=id;else{indexEdit(x,y,z,id);chunkData(x,z)[slotOf(x,y,z)]=id}}}
function change(x,y,z,id){
 if(!inside(x,y,z)||!mayEdit(x,z))return
 let old=get(x,y,z);id=editFluid93(x,y,z,id,old)??id; if([17,blueLantern].includes(id)||[17,blueLantern].includes(old))lightsDirty93(x,z);put(x,y,z,id);world.edits[key(x,y,z)]=id;queueOnlineEdit(x,y,z,id)
 for(let [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(inside(x+a,y,z+b))dirty.add(region(x+a,z+b))
}
const pass=id=>isFlower073(id)||id==null||id<0||carpetColors.has(id)||id===17||id===blueLantern||mechanicPass.has(id)||doorOpen(id)||id===specialBlocks.portal||id===specialBlocks.flame||[27,28,35,38,39,41,42,43,45,46,47,48,49,50,51].includes(id)
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function surfaceY(x,z){let y=H-1;while(y>(world.v2?LOW:0)&&pass(get(x,y,z)))y--;return y}
function biome(x,z){
 if(world.v5&&!world.realm)return richTerrain(x,z)[1];if(x<0||z<0||x>=256||z>=256)return land(x,z)[1];if(z>192+5*Math.sin(x*.1))return 3
 if(x>177+5*Math.sin(z*.1))return 2
 if(z<53)return x<86?5:4
 return x<92?1:0
}
function groundLevel(x,z){
 let b=biome(x,z),r=Math.sin((x+world.seed%73)*.16)+Math.cos(z*.16)+.6*Math.sin(x*.39+z*.24)
 if(b===3)return 8+round(r)
 if(b===4||b===5)return 13+round((54-z)*(.28+.12*r))
 if(Math.abs(x-128)<19&&Math.abs(z-128)<19)return 13
 if(b===2)return 13+Math.round(r*1.9)
 if(Math.abs(x-101-6*Math.sin(z*.09))<4)return 10
 return 13+Math.round(r*.82)
}
function generate(){
 if(world.v5&&!world.realm)return generateRichWorld();
 if(world.realm)return generateRealm();
 remoteBlocks.clear();editBins.clear();deepCache.clear();size=world.v3?WORLD_EDGE:world.v2?EDGE:48;terrain=new Int16Array(K*(H-LOW)).fill(-1);terrain.fill(6,K*H);seed=world.seed;locs=[]
 if(!world.v2)original()
 else{
 for(let x=0;x<N;x++)for(let z=0;z<N;z++){
 let b=biome(x,z),h=groundLevel(x,z),desert=b===2,wet=h<12
 for(let y=0;y<=h;y++){
 let id=y===h?(wet||desert?2:b===4?4:b===5?7:0):y>=h-2?(desert?8:1):6
 if(y>0&&y<h-2){
 let r=rnd()
 if(world.v4){if(r<.009)id=r<.0001?23:r<.0003?22:r<.0008?21:r<.0015?24:r<.002?25:r<.004?20:r<.006?19:18}else if(r<.038)id=r<.001&&y<6?23:r<.002&&(b===4||b===5)?22:r<.004?21:r<.006?24:r<.011?25:r<.018?20:r<.027?19:18
 if(!world.onlineId)id=scarceOre074(id,x,y,z,6);
 if(y<9&&y>2&&Math.abs(y-5-1.5*Math.sin(x*.2))<2&&Math.abs(Math.sin(x*.15)+Math.cos(z*.14))<.34)continue
 }
 put(x,y,z,id)
 }
 for(let y=h+1;y<=12;y++)put(x,y,z,27)
 if(b===5&&Math.hypot(x-38,z-21)<6)put(x,h+1,z,28)
 }
 for(let x=3;x<253;x++)for(let z=3;z<253;z++){
 let b=biome(x,z),h=groundLevel(x,z)+1
 if(h<14||Math.hypot(x-128,z-128)<13)continue
 if(b===2){if(rnd()<.025)for(let j=0;j<3;j++)put(x,h+j,z,26);continue}
 if(b>1)continue
 if(rnd()<(b===1?.039:.004))tree(x,h,z)
 else if(rnd()<.03)put(x,h,z,38)
 }
 tree(125,14,124);tree(122,14,128)
 village(137,116,false);if(!world.v4){village(204,127,true);village(60,161,false)}
 // Stepped entrance to an underground hall
 for(let i=0;i<21;i++)for(let j=0;j<4;j++){
 let y=Math.max(3,13-i),x=113+j,z=120-i
 for(let l=y+1;l<=(i<11?22:y+4);l++)put(x,l,z,-1)
 put(x,y,z,6);if(!j&&i%4===0)put(x,y+1,z,17)
 }
 for(let x=109;x<121;x++)for(let z=91;z<103;z++){
 put(x,3,z,7);for(let y=4;y<9;y++)put(x,y,z,-1)
 }
 if(!world.v4){put(110,4,94,23);put(110,4,95,24)}treasure(119,4,93)
 for(let i=0;i<4;i++)locs.push([['shade','archer','burst','walker'][i],112+i*2,4,96])
 for(let [x,z] of world.v4?[[222,81]]:[[222,81],[207,164]]){
 for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){
 let top=9-Math.max(Math.abs(a),Math.abs(b))
 for(let j=8;j<26;j++)put(x+a,j,z+b,j<=14+top?8:-1)
 if(Math.abs(a)<3&&Math.abs(b)<3||a===0&&b>0)for(let j=15;j<=17;j++)put(x+a,j,z+b,-1)
 }
 treasure(x,15,z);treasure(x-13,groundLevel(x-13,z)-2,z)
 }
 for(let x of world.v4?[211]:[72,133,211])ship(x,219)
 for(let i=0;i<(world.v4?2:7);i++){
 let x=30+i*30,z=68+i%3*24
 for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){
 let r=Math.hypot(a,b)
 if(r<6)for(let j=0;j<=6-r;j++)put(x+a,37-j,z+b,j?6:0)
 }
 tree(x,38,z);treasure(x+2,38,z)
 }
 for(let i=0;i<90;i++){
 let x=12+round(rnd()*216),z=61+round(rnd()*122)
 let floor=findAnimalGround(x,z,groundLevel(x,z)+1);if(floor!=null&&floor>=13)locs.push([x>184?'camel':['sheep','cow','hen','horse','cat','dog'][i%6],x,floor,z])
 }
 locs.push(['sheep',132,14,126],['horse',121,14,122],['merchant',130,14,122],['boss',114,4,94])
 if(!world.v4)buildLandmarks();if(world.modern&&!world.v3)city()
 }
 if(world.coast&&!world.v4)coastScene();if(world.v4)prepareSpawn();if(world.v2)deepenBay();if(!world.onlineId&&!world.v4)placeMainExpansion();for(let k in world.edits){if(k[0]!=="@"&&+k<OFFSET)terrain[k]=world.edits[k];else {let [x,y,z]=unpack(k);if(x>=0&&z>=0&&x<256&&z<256)put(x,y,z,world.edits[k]);else indexEdit(x,y,z,world.edits[k])}}
}
function tree(x,y,z){
 for(let j=0;j<4;j++)put(x,y+j,z,woodFor(x,z))
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=3;k<=5;k++)if(Math.abs(i)+Math.abs(j)+k<8&&biome(x+i,z+j)!==2)put(x+i,y+k,z+j,14)
}
function treasure(x,y,z){
 put(x,y,z,33);world.boxes[key(x,y,z)]??=chestLoot074(x,y,z)
}
function village(x,z,sand){
 for(let i=-5;i<16;i++)for(let j=-6;j<15;j++){
 for(let y=7;y<23;y++)put(x+i,y,z+j,y>13?-1:y===13?(sand?2:i===4||j===5?3:0):6)
 }
 for(let a of [x,x+10])for(let b of [z,z+9]){
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
 if(Math.max(Math.abs(i),Math.abs(j))===2)for(let h=14;h<18;h++)put(a+i,h,b+j,h===15&&i*j===0?11:sand?8:13)
 put(a+i,18,b+j,sand?8:10)
 if(Math.abs(i)<3&&Math.abs(j)<3)put(a+i,19,b+j,sand?8:10)
 }
 put(a,14,b+2,31);put(a,15,b+2,31);put(a+1,16,b+2,17);put(a-1,14,b-1,32);put(a-1,14,b,32)
 locs.push(['merchant',a+1,14,b+4])
 }
 put(x-2,14,z+4,29);put(x-1,14,z+4,30);put(x,14,z+4,33);if(world.v4)put(x+4,14,z+5,mechanicsIds.waystone)
}
function ship(x,z){
 for(let a=-4;a<=4;a++)for(let b=-9;b<=9;b++)if(Math.abs(a)+Math.max(0,Math.abs(b)-5)<=4){
 put(x+a,13,z+b,13);put(x+a,12,z+b,12)
 if(Math.abs(a)===4&&Math.abs(b)>1)put(x+a,14,z+b,13)
 }
 for(let i=0;i<8;i++)put(x,14+i,z,12)
 for(let a=-3;a<=3;a++)for(let j=17;j<=20;j++)put(x+a,j,z,a===0||j===19?9:15)
 treasure(x,14,z+6);for(let i=-1;i<=1;i++)locs.push(['pirate',x+i*2,14,z-2])
}

function city(){
 const X0=112,X1=170,Z0=134,Z1=174,GY=13,P=22
 for(let x=X0;x<=X1;x++)for(let z=Z0;z<=Z1;z++){
  for(let y=GY+1;y<=56;y++)put(x,y,z,-1)
  for(let y=9;y<GY;y++)put(x,y,z,1)
 }
 locs=locs.filter(l=>!(l[1]>=X0-2&&l[1]<=X1+2&&l[3]>=Z0-2&&l[3]<=Z1+2))
 const ASPH=130,LX=131,LZ=132,PAVE=133,TG=134,STEEL=135,TW=136,LED=140,TURF=143
 const kind=(o)=>o<2?'sw':o<7?'road':o<9?'sw':'plot'
 for(let x=X0;x<=X1;x++)for(let z=Z0;z<=Z1;z++){
  let ox=(x-X0)%P,oz=(z-Z0)%P,kx=kind(ox),kz=kind(oz),id
  if(kx==='road'||kz==='road'){
   id=ASPH
   if(kx==='road'&&kz!=='road'&&ox===4&&(z%4<2))id=LZ
   if(kz==='road'&&kx!=='road'&&oz===4&&(x%4<2))id=LX
  }else if(kx==='sw'||kz==='sw')id=PAVE
  else id=TURF
  put(x,GY,z,id)
 }
 // street lamps on the curb side of every sidewalk
 for(let x=X0;x<=X1;x++)for(let z=Z0;z<=Z1;z++){
  let ox=(x-X0)%P,oz=(z-Z0)%P
  if((ox===1||ox===7)&&oz!==undefined&&kind(oz)!=='road'&&z%8===0&&kind(oz)!=='sw'){
   for(let y=GY+1;y<=GY+5;y++)put(x,y,z,STEEL)
   put(x,GY+6,z,LED);put(x+(ox===1?1:-1),GY+6,z,LED)
  }
  if((oz===1||oz===7)&&kind(ox)==='plot'&&x%8===0){
   for(let y=GY+1;y<=GY+5;y++)put(x,y,z,STEEL)
   put(x,GY+6,z,LED);put(x,GY+6,z+(oz===1?1:-1),LED)
  }
 }
 function hash(a,b){let h=Math.imul(a*73856093^b*19349663,0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b);return((h^(h>>>16))>>>0)/4294967296}
 function building(xa,za,w,d,h,wall,glass,roof,sign){
  for(let x=xa;x<xa+w;x++)for(let z=za;z<za+d;z++){
   let ex=x===xa||x===xa+w-1,ez=z===za||z===za+d-1,edge=ex||ez
   put(x,GY,z,TW)
   for(let y=GY+1;y<=GY+h;y++){
    let k=y-GY,id
    if(edge){
     let pillar=(ex&&ez)||(ez&&(x-xa)%4===0)||(ex&&(z-za)%4===0)
     id=pillar||k%4===0?wall:glass
    }else id=k%4===0?128:-1
    if(x===xa+1&&z===za+1)id=41
    put(x,y,z,id)
   }
   put(x,GY+h+1,z,x===xa+1&&z===za+1?41:roof)
   if(edge)put(x,GY+h+2,z,wall)
  }
  let xc=xa+(w>>1)
  for(let y=GY+1;y<=GY+3;y++){put(xc,y,za,-1);put(xc+1,y,za,-1)}
  for(let k=4;k<h;k+=4)put(xa+(w>>1),GY+k,za+(d>>1),LED)
  put(xa+(w>>1),GY+3,za+(d>>1),LED)
  for(let x=xc-2;x<=xc+3;x++)put(x,GY+4,za-1,sign)
  if(h>16){for(let y=GY+h+3;y<=GY+h+8;y++)put(xa+(w>>1),y,za+(d>>1),STEEL);put(xa+(w>>1),GY+h+9,za+(d>>1),138)}
 }
 let plots=[]
 for(let px=0;px<3;px++)for(let pz=0;pz<2;pz++){
  let xa=X0+px*P+9,za=Z0+pz*P+9,xb=Math.min(X1,xa+12),zb=Math.min(Z1,za+12)
  plots.push([xa,za,xb,zb,hash(px+3,pz+7)])
 }
 plots.forEach(([xa,za,xb,zb,r],n)=>{
  let w=xb-xa+1,d=zb-za+1
  if(w<8||d<8||r<.2){
   for(let x=xa;x<=xb;x++)for(let z=za;z<=zb;z++)if(x===(xa+xb>>1)||z===(za+zb>>1))put(x,GY,z,TW)
   for(let j=0;j<5;j++)tree(xa+1+Math.floor(hash(n,j)*(w-2)),GY+1,za+1+Math.floor(hash(j,n+9)*(d-2)))
   locs.push(['merchant',(xa+xb>>1)+1,GY+1,(za+zb>>1)+1])
   return
  }
  if(r<.45){let h=24+Math.floor(hash(n,3)*14);building(xa+2,za+2,9,9,h,n%2?129:127,134,129,138)}
  else if(r<.7){building(xa+1,za+1,11,10,16,128,134,129,139)}
  else if(r<.88){building(xa+1,za+2,11,9,8,127,133>0?134:134,129,139)}
  else{building(xa+2,za+2,9,9,8,127,134,129,138)}
 })
}
