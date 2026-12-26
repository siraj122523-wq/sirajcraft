const woodCaps={};
function texture(id){
 let special=leaf89(id)||artTexture074(id)||customTexture(id)||pixelMaterialCanvas(id);if(special){let tex=new T.CanvasTexture(special);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestMipmapLinearFilter;let b=megaBlock(id)||newBlockMeta.get(id);return new T.MeshLambertMaterial({map:tex,transparent:(id===27||b?.kind==='glass'||id===specialBlocks.portal||id===specialBlocks.flame),opacity:id===27?.79:(b?.kind==='glass'||id===specialBlocks.portal||id===specialBlocks.flame)?.72:1,emissive:b?.kind==='light'?0x756020:0})}
 let c=document.createElement('canvas');c.width=c.height=64
 let g=c.getContext('2d'),col=blocks[id][2],seedv=id*7919+13
 const rnd2=()=>{seedv=(Math.imul(seedv,1664525)+1013904223)>>>0;return seedv/4294967296}
 g.fillStyle=id>=18&&id<=25?'#73717a':col;g.fillRect(0,0,64,64)
 let amp=[14,26].includes(id)?.3:id===14?.3:[2,4,15,11,27,28,134].includes(id)?.07:[135,136,138,139,140,145].includes(id)?.05:id>=127&&id<=129?.07:id===143?.22:id===130||id===131||id===132?.16:.15
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=(rnd2()-.5)*2*amp;g.fillStyle=v>0?'rgba(255,255,255,'+v+')':'rgba(0,0,0,'+(-v)+')';g.fillRect(x*4,y*4,4,4)}
 for(let y=0;y<32;y++)for(let x=0;x<32;x++){let v=(rnd2()-.5)*amp*.9;g.fillStyle=v>0?'rgba(255,255,255,'+v+')':'rgba(0,0,0,'+(-v)+')';g.fillRect(x*2,y*2,2,2)}
 for(let j=0;j<70;j++){g.fillStyle=rnd2()<.5?'rgba(255,255,255,.1)':'rgba(0,0,0,.12)';g.fillRect(Math.floor(rnd2()*64),Math.floor(rnd2()*64),1,1)}
 if(id===6||id===7||id===3){g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;for(let j=0;j<4;j++){let x=rnd2()*56+4,y=rnd2()*56+4;g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd2()*10-5,y+rnd2()*10);g.lineTo(x+rnd2()*14-7,y+8+rnd2()*8);g.stroke()}}
 g.scale(2,2)
 g.strokeStyle='#31281738';g.lineWidth=1;g.strokeRect(.5,.5,31,31)
 if([8,9,10,13].includes(id))for(let y=0;y<32;y+=8){g.strokeRect(y%16?-8:0,y,16,8);g.strokeRect(y%16?8:16,y,16,8)}
 if(id>=18&&id<=25){g.fillStyle=col;for(let j=0;j<9;j++){let x=3+rnd2()*22,y=3+rnd2()*22;g.fillRect(x,y,4,4);g.fillRect(x+3,y+2,3,3)}g.fillStyle='#ffffff55';for(let j=0;j<9;j++)g.fillRect(3+rnd2()*24,3+rnd2()*24,1,1)}
 if(id===16||id===17){g.translate(16,16);g.strokeStyle='#ffeb87';g.lineWidth=2;for(let j=0;j<2;j++){g.rotate(Math.PI/4);g.strokeRect(-10,-10,20,20)}}
 decorate(g,id);modernTex(g,id,rnd2);realisticTexture(g,id,rnd2);expansionTexture(g,id,rnd2)
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestMipmapLinearFilter
 return new T.MeshLambertMaterial({map:tex,transparent:[11,27,134].includes(id),opacity:id===11?.48:id===27?.79:id===134?.6:1,emissive:id===E.crystal||id===E.gate||id===E.lamp?0x9b491d:id===E.gate2||id===E.aether||id===E.return?0x206856:id===17||id===28?0x713000:id===44?0x00becc:id===27?0x003537:id===138?0x0b6a88:id===139?0x8a2150:id===140?0x7a7358:id===145?0x0a2a3d:0})
}
function modernTex(g,i,r){
 const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},L=(x,y,w,h)=>g.strokeRect(x+.5,y+.5,w,h)
 g.lineWidth=1
 if(i>=127&&i<=129){g.strokeStyle='#0004';L(0,0,31,31);for(let p of [[2,2],[28,2],[2,28],[28,28]])R(p[0],p[1],2,2,'#0003');R(0,15,32,1,'#0002')}
 if(i===130||i===131||i===132){for(let j=0;j<70;j++)R(r()*32,r()*32,1,1,r()<.5?'#6e7178':'#1c1d20')}
 if(i===131)R(0,13,32,5,'#e7c53a')
 if(i===132)R(13,0,5,32,'#e7c53a')
 if(i===133){g.strokeStyle='#0004';L(0,0,15,15);L(16,0,15,15);L(0,16,15,15);L(16,16,15,15)}
 if(i===134){R(0,0,32,2,'#2b3b47');R(0,30,32,2,'#2b3b47');R(0,0,2,32,'#2b3b47');R(30,0,2,32,'#2b3b47');R(15,0,2,32,'#2b3b47');R(0,15,32,2,'#2b3b47');g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.moveTo(4,14);g.lineTo(13,4);g.lineTo(14,4);g.lineTo(5,14);g.fill();g.beginPath();g.moveTo(19,28);g.lineTo(28,18);g.lineTo(29,18);g.lineTo(20,28);g.fill()}
 if(i===135){for(let y=0;y<32;y+=4){R(0,y,32,1,'#ffffff40');R(0,y+2,32,1,'#00000025')}for(let p of [[2,2],[28,2],[2,28],[28,28]])R(p[0],p[1],2,2,'#56626e')}
 if(i===136||i===137){g.strokeStyle=i===136?'#a6afb4':'#3c4045';for(let a=0;a<4;a++)for(let b=0;b<4;b++)L(a*8,b*8,7,7)}
 if(i===138||i===139){R(0,0,32,32,i===138?'#1a8fb8':'#c22f7c');R(2,2,28,28,i===138?'#35c8ff':'#ff4fa8');R(7,7,18,18,i===138?'#c4f2ff':'#ffd0ea');g.strokeStyle='#0a2230';L(0,0,31,31)}
 if(i===140){R(0,0,32,32,'#d7d2b8');R(2,2,28,28,'#fffdf0');g.strokeStyle='#d9d2b5';for(let k=8;k<32;k+=8){R(k,2,1,28,'#e1dbc0');R(2,k,28,1,'#e1dbc0')}}
 if(i===141){for(let a=0;a<4;a++){let y=a*8;R(0,y,32,1,'#00000055');for(let x=(a%2)*8;x<32;x+=16)R(x,y,1,8,'#00000055')}for(let j=0;j<24;j++)R(r()*30,r()*30,1,6,'#00000018')}
 if(i===142){R(0,0,32,2,'#7d1f27');R(0,30,32,2,'#7d1f27');R(0,0,2,32,'#7d1f27');R(30,0,2,32,'#7d1f27');for(let y=3;y<29;y+=2)for(let x=3+(y%4);x<29;x+=4)R(x,y,1,1,'#ffffff22')}
 if(i===143){for(let j=0;j<110;j++)R(r()*32,r()*30,1,2+r()*2,r()<.5?'#2f8a3a':'#6fd07b')}
 if(i===144){for(let a=0;a<4;a++){let y=a*8;R(0,y,32,1,'#9b958b');for(let x=(a%2)*8+8;x<32;x+=16)R(x-8+8*0,y,1,8,'#9b958b');if(a%2===0){R(0,y,1,8,'#9b958b');R(16,y,1,8,'#9b958b')}}}
 if(i===145){R(0,0,32,32,'#0b1218');R(2,2,28,28,'#12344a');for(let y=3;y<30;y+=2)R(2,y,28,1,'#00000044');R(5,6,12,2,'#7fd8ff');R(5,11,18,2,'#4aa8d8');R(5,16,9,2,'#7fd8ff');R(5,21,15,2,'#4aa8d8')}
 if(i===CAR){R(0,0,32,32,'#46b6e8');R(0,24,32,8,'#3b3d42');R(0,27,32,1,'#e7c53a');R(3,15,26,9,'#d93b3b');R(8,8,16,8,'#d93b3b');R(10,10,5,5,'#bfe8f7');R(17,10,5,5,'#bfe8f7');R(27,17,2,3,'#ffe27a');for(let x of [9,23]){g.fillStyle='#111';g.beginPath();g.arc(x,25,4,0,7);g.fill();R(x-1,24,2,2,'#bbb')}}
}
const pixelRatio=()=>Math.min(window.devicePixelRatio||1,[1,1.5,2][data.quality??1])
let dome;function init(){
 renderer=new T.WebGLRenderer({antialias:(data.quality??1)>0,powerPreference:'high-performance'});renderer.setPixelRatio(pixelRatio());document.body.prepend(renderer.domElement)
 scene=new T.Scene();cam=new T.PerspectiveCamera(68,1,.045,100);cam.rotation.order='YXZ'
 scene.background=new T.Color(0x96dfff);scene.fog=new T.Fog(0xb9eaff,15,43)
 dome=new T.Mesh(new T.SphereGeometry(78,36,20),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{dark:{value:0}},
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d; uniform float dark;
 void main(){vec3 n=normalize(d);float h=smoothstep(-0.12,0.68,n.y);
 vec3 day=mix(vec3(.87,.94,1.),vec3(.12,.55,.96),h);
 vec3 dusk=mix(vec3(.14,.22,.40),vec3(.006,.025,.12),h);
 vec2 grid=n.xz/max(.04,n.y)*160.;
 float t=step(.993,fract(sin(dot(floor(grid),vec2(17.13,91.27)))*12715.19))*(1.-smoothstep(.02,.22,length(fract(grid)-.5)));
 gl_FragColor=vec4(mix(day,dusk+vec3(t)*h,dark),1.);}`}))
 dome.renderOrder=-50;scene.add(dome)
 scene.add(new T.HemisphereLight(0xfffcdf,0xa3badd,1.85))
 let sun=new T.DirectionalLight(0xffedd3,2.2);sun.position.set(5,10,4);scene.add(sun)
 torch=new T.PointLight(0xffc76c,8,11);scene.add(torch)
 solid=new T.Group();scene.add(solid);atlas=new T.BoxGeometry();materials=lazyMaterials()
 let side=texture(1),ctx=side.map.image.getContext('2d')
 ctx.drawImage(materials[0].map.image,0,0,64,16,0,0,64,16)
 for(let i=0;i<64;i+=2){ctx.fillStyle=i%6?'#739d32':'#89bb42';ctx.fillRect(i,14,2,3+Math.random()*9)}
 materials.push(side)
 for(let id of logVariants.keys()){woodCaps[id]=materials.length;materials.push(woodEndTexture(id))}
 outline=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.014,1.014,1.014)),new T.LineBasicMaterial({color:0xffff88}));scene.add(outline)
 foe=new T.Group()
 function part(x,y,z,w,h,d,color){let m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}));m.position.set(x,y,z);foe.add(m)}
 part(0,.57,0,1,1,.9,0x62289e)
 for(let i of [-1,1]){part(.26*i,.7,.47,.2,.15,.1,0xffda00);part(.4*i,1.15,0,.14,.32,.2,0x37224c)}
 foe.visible=false;scene.add(foe);skyLight=sun;ambient=scene.children.find(m=>m.isHemisphereLight)
 let cloudMat=new T.MeshBasicMaterial({color:0xfffaf2})
 for(let i=0;i<17;i++){
 let cloud=new T.Mesh(atlas,cloudMat)
 cloud.position.set(127+Math.cos(i*2.4)*36,28+i%4,127+Math.sin(i*2.4)*36)
 cloud.scale.set(7+i%6,1,4);cloud.userData.cloud075=true;scene.add(cloud)
 }
 function resize(){renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 resize();addEventListener('resize',resize);requestAnimationFrame(frame)
}
function decorate(g,i){
 if(i===12||i===26){for(let x=1;x<32;x+=6){g.fillStyle='#0003';g.fillRect(x,0,2,32);g.fillStyle='#fff6';g.fillRect(x+3,6+x%9,2,4)}}
 if([29,30,31,33,34,35,36,37].includes(i)||doorPairs.has(i)||doorReverse.has(i)){
 g.strokeStyle='#331e16';g.lineWidth=2;g.strokeRect(2,2,28,28)
 if(i===29)for(let j=10;j<30;j+=10){g.fillRect(j,0,1,32);g.fillRect(0,j,32,1)}
 else{g.fillStyle=i===30?'#211921':'#43291c';g.fillRect(4,12,24,i===30?14:5);g.fillStyle='#ffce47';g.fillRect(13,13,6,7)}
 }
 if(i===32){g.fillStyle='white';g.fillRect(1,1,30,9)}
 if(i===17){
 g.setTransform(2,0,0,2,0,0);g.fillStyle='#ffc354';g.fillRect(0,0,32,32)
 g.fillStyle='#624217';g.fillRect(2,2,28,28)
 g.fillStyle='#10605e';g.fillRect(4,3,24,5)
 g.translate(16,17);g.fillStyle='#fff4ae';g.shadowColor='#ffb126';g.shadowBlur=5
 g.beginPath();for(let j=0;j<16;j++){let r=j%2?8:13;g.lineTo(r*Math.cos(j*Math.PI/8),r*Math.sin(j*Math.PI/8))}g.closePath();g.fill()
 }
 if(i===27||i===28){g.fillStyle='#ffffff55';for(let j=0;j<8;j++)g.fillRect(Math.random()*30,j*4,12,1)}
 if(i===38||i>=45&&i<=51){g.fillStyle=i===38?'#ffdc39':'#db781b';g.fillRect(9,8,14,13)}
}
function mesh(q){
 let old=chunks.get(q)
 // Keep the previous mesh live until the replacement is fully constructed.
 let group=new T.Group(),bins={},details=[],[u,v]=chunkCoords(q),X=u*16,Z=v*16,A=atlas.attributes;group.position.set(X,0,Z)
 let lights=lamps93(X,Z);let [minY,maxY]=meshHeightRange();
 for(let z=Z;z<Z+16;z++)for(let x=X;x<X+16;x++)for(let y=minY;y<maxY;y++){
 let id=get(x,y,z);if(id!=null&&id>=0&&!blocks[id])id=6;if(y<0&&id===6&&get(x,y+1,z)===6&&get(x-1,y,z)===6&&get(x+1,y,z)===6&&get(x,y,z-1)===6&&get(x,y,z+1)===6&&get(x,y-1,z)===6)continue;if(id==null||id<0)continue
 if(glass89(id)){glassMesh91(group,id,x,y,z,X,Z,details);continue}if(id===specialBlocks.flame){addFirePlanes078(group,x-X+.5,y,z-Z+.5);continue}
 if(furnitureKinds(id)){try{if(extras89.has(id))decorate89(group,id,x,y,z,X,Z);let pp=furnitureParts(id,x,y,z);if(world.props89?.[key(x,y,z)]?.wet)wetMesh93(group,id,x,y,z,X,Z,pp);if(!pp.every(a=>a.every(Number.isFinite)))throw Error("geometry");for(let a of pp){a[0]+=x-X;a[1]+=y;a[2]+=z-Z;details.push(a)}continue}catch(err){console.warn(id,err);id=6}}
 for(let i=0;i<6;i++){
 let nx=x+(i===0)-(i===1),ny=y+(i===2)-(i===3),nz=z+(i===4)-(i===5)
 let adj=get(nx,ny,nz)
 if((adj===id&&!pass(id))||(!pass(adj)&&!furnitureKinds(adj)&&!glass89(adj))||adj===id&&id===27||y===worldBottom()&&i===3)continue
 let mat=faceMaterial(id,i,x,y,z)
 let {p,n,u,idx,c}=bins[mat]??={p:[],n:[],u:[],idx:[],c:[]}
 let start=p.length/3,h=id===32?.55:id===38?.35:(id===27||id===28)&&get(x,y+1,z)!==id?.96-.10*Math.floor(world.level93?.[world.realm||"main"]?.[key(x,y,z)]||0):1,d=(doorClosed(id)||[36,37].includes(id))?.18:1
 for(let j=i*4;j<i*4+4;j++){
 let lantern=id===17&&y===15&&z>=192&&z<=204&&(x===126||x===129)
 let scale=lantern?.56:1
 p.push(x-X+(doorOpen(id)?.09:.5)+A.position.getX(j)*(doorOpen(id)?.18:scale),y+(.5+A.position.getY(j))*h*scale,z-Z+.5+A.position.getZ(j)*d*scale)
 let intensity=1
 if(i===2&&id!==27){
 let sx=A.position.getX(j)>0?1:-1,sz=A.position.getZ(j)>0?1:-1
 intensity-=.14*(!pass(get(x+sx,ny,z))+!pass(get(x,ny,z+sz))+!pass(get(x+sx,ny,z+sz)))
 for(let d=1;d<8;d++)if(!pass(get(x+Math.round(d*.7),y+d,z+Math.round(d*.4)))){intensity*=.74;break}
 }
 if(lights.length){let [r,g,b]=glow93(lights,x+.5,y+.5,z+.5);c.push(intensity+r,intensity+g,intensity+b)}else c.push(intensity,intensity,intensity)
 n.push(A.normal.getX(j),A.normal.getY(j),A.normal.getZ(j));u.push(A.uv.getX(j),A.uv.getY(j))
 }
 idx.push(start,start+2,start+1,start+2,start+3,start+1)
 }
 }
 for(let i in bins){
 let {p,n,u,idx,c}=bins[i],g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(idx);g.setAttribute('color',new T.Float32BufferAttribute(c,3));materials[i].vertexColors=true
 group.add(new T.Mesh(g,materials[i]))
 }
 if(details.length)group.add(detailMesh(details));if(old){for(let m of old.children)dispose89(m);solid.remove(old)}solid.add(group);chunks.set(q,group)
}
function clearChunks(){
 for(let [q,g] of chunks){g.children.forEach(m=>dispose89(m));solid.remove(g)}
 chunks.clear();dirty.clear();chunkFailures.clear();retryChunks.clear();cx=cz=-1
}
const chunkFailures=new Map(),retryChunks=new Set();
function updateChunks(full=false){
 for(let q of retryChunks)dirty.add(q);retryChunks.clear();
 let a=Math.floor(cam.position.x/16),b=Math.floor(cam.position.z/16),r=data.range||2,band=meshHeightRange().join(":");if(updateChunks.band!==band){clearChunks();updateChunks.band=band;full=true}
 if(a!==cx||b!==cz||full||updateChunks.oldRange!==r){
 cx=a;cz=b;updateChunks.oldRange=r
 for(let [q,g] of chunks)if(Math.abs(chunkCoords(q)[0]-a)>r||Math.abs(chunkCoords(q)[1]-b)>r){g.children.forEach(m=>dispose89(m));solid.remove(g);chunks.delete(q)}
 for(let j=0;j<=r;j++)for(let x=a-j;x<=a+j;x++)for(let z=b-j;z<=b+j;z++){
 if(x*16+15<worldMin("x")||x*16>=worldMax("x")||z*16+15<worldMin("z")||z*16>=worldMax("z"))continue
 let q=region(x*16,z*16);if(!chunks.has(q))dirty.add(q)
 }
 }
 for(let q of dirty){
 dirty.delete(q)
 if(Math.abs(chunkCoords(q)[0]-a)<=r&&Math.abs(chunkCoords(q)[1]-b)<=r){try{mesh(q);chunkFailures.delete(q)}catch(e){let n=(chunkFailures.get(q)||0)+1;chunkFailures.set(q,n);console.error('chunk',q,e);if(n<3)retryChunks.add(q);else if(n===3){let owner=world;setTimeout(()=>{if(owner===world){chunkFailures.delete(q);retryChunks.add(q)}},3000)}}if(!full)break}
 }
}

