// Keep the original 256-square region and all its save keys unchanged.
const EDGE=1000000,WORLD_EDGE=1000000000,STRIDE=62500,OFFSET=4194304,LEGACY_EDGE=10000,LARGE_KEY=10000000000,remoteBlocks=new Map(),editBins=new Map()
function pack(x,y,z){
 if(y<LOW||x<0||z<0||x>=EDGE||z>=EDGE)return "@"+[x,y,z].join(":");
 if(x>=LEGACY_EDGE||z>=LEGACY_EDGE)return LARGE_KEY+layer(y)*1e12+z*EDGE+x;
 if(y<0)return ABYSS+(-y-1)*1e8+z*LEGACY_EDGE+x;
 return x<256&&z<256?x+256*z+65536*y:OFFSET+y*1e8+z*LEGACY_EDGE+x
}
function unpack(k){
 if(typeof k==="string"&&k[0]==="@")return k.slice(1).split(":").map(Number);
 k=Number(k);if(k>=LARGE_KEY){k-=LARGE_KEY;let l=Math.floor(k/1e12);return [k%EDGE,l<H?l:H-l-1,Math.floor(k/EDGE)%EDGE]}
 if(k>=ABYSS){k-=ABYSS;return [k%LEGACY_EDGE,-1-Math.floor(k/1e8),Math.floor(k/LEGACY_EDGE)%LEGACY_EDGE]}
 if(k<OFFSET)return [k%256,Math.floor(k/65536),(k>>8)%256]
 k-=OFFSET;return [k%LEGACY_EDGE,Math.floor(k/1e8),Math.floor(k/LEGACY_EDGE)%LEGACY_EDGE]
}
const region=(x,z)=>x<0||z<0||x>=EDGE||z>=EDGE?Math.floor(x/16)+":"+Math.floor(z/16):(x>>4)+STRIDE*(z>>4),slotOf=(x,y,z)=>(x&15)+16*(z&15)+256*layer(y)
function chunkCoords(q){return typeof q==="string"&&q.includes(":")?q.split(":").map(Number):[Number(q)%STRIDE,Math.floor(Number(q)/STRIDE)]}
function worldMin(axis){return world.v3&&!world.realm?Math.floor((world.origin||[127.5,15.62,198.5])[axis=== "x"?0:2])-WORLD_EDGE/2:0}
function worldMax(axis){return worldMin(axis)+size}
function indexEdit(x,y,z,id){
 if(y<LOW)return
 let q=region(x,z),bin=editBins.get(q)
 if(!bin){bin=new Map();editBins.set(q,bin)}
 bin.set(slotOf(x,y,z),id)
}
function randomAt(x,z,s=0){
 let h=Math.imul(x,0x1f123bb5)^Math.imul(z,0x6c8e9cf5)^world.seed^Math.imul(s,9719)
 h=Math.imul(h^(h>>>16),0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b)
 return ((h^(h>>>16))>>>0)/4294967296
}
function land(x,z){
 if(world.v5&&!world.realm)return richTerrain(x,z);
 if(world.v4&&!world.realm&&(x<0||z<0||x>=256||z>=256))return legacyBlend073(x,z);
 let shift=world.seed%1013
 let coast=410+100*Math.sin(x*.005)+44*Math.sin(x*.014)
 let far=1680+150*Math.cos(x*.006)
 let n=Math.sin(x*.032)+Math.cos(z*.037)+.6*Math.sin((x+z)*.067)
 let v=Math.sin((x+shift)*.009)+Math.cos((z-shift)*.011)+.6*Math.sin((x-z)*.019)
 let b=v>1.1?2:v<-.65?1:0
 let h=16+Math.floor(1.35*n+2*v)
 if(z<far&&z>coast||x>=0&&x<256&&z>=256&&z<far||x>=256&&z>=192&&z<=coast){
 let dx=(x%176)-86,dz=(z%192)-105
 h=Math.max(3,Math.floor(5+n*.9),Math.floor(16-Math.hypot(dx,dz)*.26+n*.6))
 if(z>far-42)h=Math.max(h,Math.floor(16-(far-z)*.28+n))
 if(z<coast+36&&x>=256&&z<192)h=Math.max(h,Math.floor(16-(z-coast)*.3+n))
 b=h<13?3:0
 }else{
 if(b===1&&v<-1.65){h+=Math.floor((-v-1.65)*22);if(h>25)b=4}
 if(z>far)h=Math.min(h,Math.floor(16+(z-far)*.26+n))
 if(z>=0&&z<192&&x>=256&&x<2000)h=Math.min(h,Math.floor(12+(192-z)*.32))
 }
 return [Math.max(3,h),b]
}
function chunkData(x,z){
 let q=region(x,z),a=remoteBlocks.get(q)
 if(a)return a
 if(remoteBlocks.size>=120)remoteBlocks.delete(remoteBlocks.keys().next().value)
 a=new Int16Array(256*(64-LOW)).fill(-1);a.fill(6,16384);remoteBlocks.set(q,a)
 let X=x&~15,Z=z&~15
 for(let i=0;i<16;i++)for(let j=0;j<16;j++){
 let u=X+i,v=Z+j,[h,b]=land(u,v),p=i+j*16;if(world.v5&&!world.realm){paintRichColumn(a,p,u,v,h,b);continue}
 if(h<12)h=world.v4?Math.max(-24,h):oceanBed(u,v,h)
 if(h<0)a[p+256*layer(h)]=2
 for(let y=0;y<=h;y++){
 let id=y===h?(world.v4?biomeMaterials[b]?.top??0:h<=13||b===2?2:b===4?4:0):y>h-3?(world.v4?biomeMaterials[b]?.soil??1:b===2?8:1):6
 if(y&&y<h-3){
 let n=randomAt(u,v,y)
 if(world.v4){if(n<.009)id=n<.0001?23:n<.0003?22:n<.0008?21:n<.0015?24:n<.002?25:n<.004?20:n<.006?19:18}else if(n<.035)id=n<.0006?23:n<.0014?22:n<.003?21:n<.006?24:n<.009?25:n<.015?20:n<.023?19:18
 if(!world.onlineId)id=scarceOre074(id,u,y,v,6);
 if(h>12&&y>2&&y<8&&Math.abs(Math.sin(u*.12)+Math.cos(v*.13))<.3)continue
 }
 a[p+256*y]=id
 }
 if(h<0)for(let y=h+1;y<0;y++)a[p+256*layer(y)]=27;
 for(let y=Math.max(0,h+1);y<=12;y++)a[p+256*layer(y)]=27
 if(h>13&&i>1&&i<14&&j>1&&j<14&&randomAt(u,v)<(world.v4?biomeMaterials[b]?.trees??.008:b===1?.05:.015)){
 for(let y=1;y<=4;y++)a[p+256*(y+h)]=b===2?26:world.v4?biomeMaterials[b]?.wood??12:woodFor(u,v)
 if(b!==2)for(let r=-2;r<=2;r++)for(let s=-2;s<=2;s++)for(let l=4;l<=6;l++)if(Math.abs(r)+Math.abs(s)+l<9)a[p+r+s*16+256*(h+l)]=world.v4?biomeMaterials[b]?.leaves??14:14
 }
 }
 if(world.v5&&!world.realm)paintRichTrees(X,Z,a);if(world.v4)paintRemoteVillage(X,Z,a);
 let edits=editBins.get(q);if(edits)for(let [index,id] of edits)a[index]=id
 return a
}
function readKey(k){return get(...unpack(k))}
function coastScene(){
 // A waterfront promenade and an arch bridge
 for(let x=103;x<=151;x++)for(let z=177;z<=210;z++){
 let shore=193+Math.round(1.9*Math.sin((x-124)*.23))
 let h=z<=shore?13:z===shore+1?12:Math.max(6,12-Math.floor((z-shore)*.8))
 for(let y=6;y<=27;y++)put(x,y,z,y<h?8:y===h?(z<shore-2?15:2):y<=12?27:-1)
 if(z<=shore&&((x%6===0&&z%6===0)||z===188&&x%4===0))put(x,13,z,16)
 }
 for(let z=191;z<=204;z++)for(let x=126;x<=129;x++){
 put(x,13,z,13)
 if((x===126||x===129)&&z%4===0){put(x,14,z,12);put(x,15,z,17)}
 }
 for(let x=106;x<=115;x++)for(let z=192;z<=214;z++){
 let w=(z-192)%8
 if(x<110||x>112)continue
 put(x,16,z,8)
 if(w<2||w>6)for(let y=10;y<16;y++)put(x,y,z,8)
 if(w===2||w===6)put(x,15,z,8)
 if(x===110&&w===1)put(x,17,z,17)
 }
 for(let [x,z] of [[112,183],[142,184],[114,192],[139,191]])palm(x,14,z)
 house(119,14,189);house(139,14,186)
 for(let x=122;x<=136;x++)if(x!==127&&x!==128)put(x,14,191,x%5?8:16)
 for(let x of [123,132]){put(x,15,191,17)}
 put(126,14,199,33);world.boxes[key(126,14,199)]??=[[72,1],[17,1]]
 // Island palace with blue domes
 for(let x=133;x<153;x++)for(let z=198;z<217;z++){
 let d=Math.hypot(x-143,z-207)
 for(let y=7;y<20-d;y++)put(x,y,z,y>=18-d?0:8)
 }
 for(let [x,z,r] of [[143,207,3],[138,204,1],[148,205,1]]){
 for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
 for(let y=14;y<25;y++)put(x+i,y,z+j,y===24?16:y===21?15:y>=19&&y<=23&&(Math.abs(i)===r&&j%2===0||Math.abs(j)===r&&i%2===0)?(y===22?17:10):8)
 for(let y=0;y<=r;y++)if(i*i+j*j+y*y<=(r+.4)**2)put(x+i,25+y,z+j,10)
 }
 put(x,26+r,z,17)
 }
 for(let x=137;x<=144;x++)for(let z=198;z<=204;z++)for(let y=10;y<=16;y++){
 let outside= z===198||z===204||x===137
 if(y<15)put(x,y,z,8)
 else if(outside)put(x,y,z,y===16&&z%3===0?17:16)
 }
 for(let x=135;x<=139;x++)for(let z=201;z<=202;z++)for(let y=12;y<=19;y++)put(x,y,z,x===135||y===19?27:8)
 for(let x of [139,144])palm(x,15,199)
 for(let z=202;z<224;z++)for(let x=115;x<125;x++){
 let d=Math.hypot(x-120,z-213)
 if(d<5){for(let y=9;y<=14-d*.4;y++)put(x,y,z,y===14?0:2)}
 }
 palm(120,15,213);palm(118,14,211)
 for(let x=126;x<=129;x++){for(let z=192;z<=204;z++){if(get(x,15,z)===17)put(x,14,z,12)}}
 
 // Forest treehouse and a lantern bridge across the stream
 for(let x=35;x<=71;x++)for(let z=95;z<=131;z++){
 let bank=Math.abs(x-52),h=bank<5?10:13
 for(let y=9;y<=35;y++)put(x,y,z,y>h?(y<=12?27:-1):y===h?0:1)
 if(bank>4&&randomAt(x,z)<.115)put(x,14,z,38)
 }
 for(let x of [37,42,64,69])for(let z of [98,106,115,126]){
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let l=14;l<=28;l++)put(x+i,l,z+j,12)
 for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)for(let l=26;l<=31;l++)if(Math.hypot(i,j)+(l-26)*.6<6)put(x+i,l,z+j,14)
 }
 for(let x=41;x<=64;x++)for(let z=113;z<=115;z++){
 put(x,19,z,13)
 if(z!==114&&x%4===0)put(x,20,z,17)
 }
 for(let i=0;i<6;i++)for(let z=113;z<=115;z++)put(41+i,14+i,z,8)
 house(62,20,115)
 for(let x=47;x<=57;x++)for(let y=10;y<=21;y++)put(x,y,98,7)
 for(let x=49;x<=54;x++)for(let y=12;y<=21;y++)put(x,y,99,27)
 // Floating sanctuary
 for(let x=33;x<=60;x++)for(let z=67;z<=69;z++){put(x,37,z,x%5===0?16:8);if(z!==68&&x%4===0)put(x,38,z,17)}
 for(let z=63;z<=73;z++)for(let x=59;x<=69;x++)put(x,37,z,8)
 for(let z=-4;z<=4;z++)for(let y=0;y<=10;y++){
 let edge=4-Math.max(0,y-6)
 if(Math.abs(z)<=edge)put(63,38+y,68+z,Math.abs(z)===edge?16:44)
 }
 for(let z of [63,73])for(let y=38;y<=49;y++)put(63,y,z,y===49?17:y>46?10:8)
 for(let i=0;i<14;i++)put(61,37-i,62,27)
}
function palm(x,y,z){
 for(let i=0;i<7;i++)put(x,y+i,z,12)
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)if(i===0||j===0||Math.abs(i)===Math.abs(j)&&Math.abs(i)<4)put(x+i,y+7-Math.floor(Math.hypot(i,j)/2),z+j,14)
}
function house(x,y,z){
 for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++){
 put(x+i,y-1,z+j,13)
 for(let k=0;k<5;k++)put(x+i,y+k,z+j,Math.abs(i)===4||Math.abs(j)===3?Math.abs(i)===4&&Math.abs(j)===3?12:Math.abs(i)===2&&k===2?17:8:-1)
 }
 for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++)put(x+i,y+8-Math.floor(Math.abs(i)*.7),z+j,10)
 for(let side of [-3,3]){put(x,y,z+side,31);put(x,y+1,z+side,31);put(x,y+4,z+side,16)
 for(let i=-4;i<=4;i++)for(let k=5;k<8-Math.floor(Math.abs(i)*.7);k++)put(x+i,y+k,z+side,8)}
}
const LOW=-30,ABYSS=6500000000
const layer=y=>y<0?H-y-1:y
function oceanBed(x,z,shelf){
 if(shelf>=12)return shelf
 let depth=(12-shelf)*4.7
 let relief=2*Math.sin(x*.17)+1.7*Math.cos(z*.21)+Math.sin(.08*(x+z))
 return Math.max(-28,Math.round(12-depth+relief))
}
function deepenBay(){
 for(let x=0;x<256;x++)for(let z=185;z<256;z++){
  if(get(x,12,z)!==27)continue
  let h=11
  while(h>=0&&get(x,h,z)===27)h--
  if(h<0)continue
  let floor=oceanBed(x,z,h)
  floor=Math.max(floor,Math.round(11-Math.max(0,z-194)*1.25))
  if(x>=156&&x<=173&&z>=205&&z<=220)floor=h
  if(floor>=h)continue
  for(let y=h;y>floor;y--)put(x,y,z,27)
  put(x,floor,z,randomAt(x,z)<.19?3:2)
 }
}
