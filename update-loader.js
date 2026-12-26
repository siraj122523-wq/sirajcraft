/* SirajCraft trusted release loader. No unsigned code is executed. */
(function(){
'use strict';
const BASE=93, BASE_VERSION='8.2', CACHE='siraj_test87_signed_release_v1', START='siraj_test87_update_start_v1', REJECT='siraj_test87_update_rejected_v1';
const HOST='sirajcraft-login-test.siraj122523.workers.dev', FILES=['catalog.js','sea.js','game.js','render.js','items.js','adventure.js','ambience.js','online.js','ui.js','expansion.js'];
const PUB='MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEA3An/UJG6aJW+w5tNFrGeewaW8rvv+LpmgL60MmNNYnMHMGQyTxcpE8dpA+uPmnyBzaYJFY+WYgewTow/c0OvFARhHQGDD9ds4zx9VrI8is1igcm6UfAR6GU/8hJJz0pztNjRYexp//9eKvyoXmhGcaU1TgbgeuI4P6g0exvHi/6OPGRBT+J7FBnp4X1OCSTq7N/6931wSzelQK3+xDLVEY8cvQ2MyDe8njprN+QmVZT+5Z2v0oZpL/fuOHWZ8YNTS5JA+gt32V+IlrtRJjsvQ5IyUxGg35wLXYoVvckB+lfDkuJbYRKNsad9+VnNLIBPy/bqsVnss5th+MpjgLvyjnw3JshdgOwg74hVZ8U8Jhd3ryo4yIyVkh0z9LrA8PtmcthBjzPhsdRxqeGthCfzlu0RZxRS+i+D6Zgeny7idQpWAPgICdJAE+NOb1zttuEgKbcYlHpZIEoQAdJENTX9Mnsf920U9AfSOB+UGi4uUAIusU87YuM3fpG4u7PBjhaNAgMBAAE=';
const MAX=800000;
let keyPromise,started=false;
function get(k){try{return localStorage.getItem(k)}catch{return null}}
function set(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}
function del(k){try{localStorage.removeItem(k)}catch{}}
function bytes(s){return Uint8Array.from(atob(s),x=>x.charCodeAt(0))}
async function validate(envelope){
 if(!envelope||typeof envelope.payload!=='string'||envelope.payload.length>MAX||typeof envelope.signature!=='string'||envelope.signature.length>3000||!globalThis.crypto?.subtle)return null;
 try{
  if(!keyPromise)keyPromise=crypto.subtle.importKey('spki',bytes(PUB),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  if(!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',await keyPromise,bytes(envelope.signature),new TextEncoder().encode(envelope.payload)))return null;
  const r=JSON.parse(envelope.payload);
  if(r.schema!==1||!Number.isSafeInteger(r.revision)||r.revision<=BASE||!/^\d+\.\d+\.\d+$/.test(r.version)||!Array.isArray(r.scripts)||r.scripts.length!==FILES.length||r.scripts.some((s,i)=>s.name!==FILES[i]||typeof s.code!=='string')||typeof r.css!=='string'||r.revision===Number(get(REJECT)))return null;
  return {r,envelope};
 }catch{return null}
}
function cache(){try{return JSON.parse(get(CACHE)||'null')}catch{return null}}
function requestHttp(current){
 return new Promise((resolve,reject)=>{
  const controller=new AbortController(),timer=setTimeout(()=>{controller.abort();reject(Error('timeout'))},3500);
  fetch('https://'+HOST+'/game-update?current='+current,{cache:'no-store',credentials:'omit',signal:controller.signal}).then(async res=>{if(res.status===204)return null;if(!res.ok)throw Error('http');const s=await res.text();if(s.length>MAX+10000)throw Error('size');return JSON.parse(s)}).then(v=>{clearTimeout(timer);resolve(v)},e=>{clearTimeout(timer);reject(e)});
 });
}
function requestSocket(current){
 return new Promise((resolve,reject)=>{
  let ws,finished=false;
  const finish=(err,value)=>{if(finished)return;finished=true;clearTimeout(timer);try{ws?.close()}catch{};err?reject(err):resolve(value)};
  const timer=setTimeout(()=>finish(Error('timeout')),3500);
  try{ws=new WebSocket('wss://'+HOST+'/game-update-ws?current='+current);ws.onmessage=e=>{try{if(typeof e.data!=='string'||e.data.length>MAX+10000)throw Error('size');finish(null,JSON.parse(e.data))}catch(err){finish(err)}};ws.onerror=()=>finish(Error('network'));ws.onclose=()=>finish(Error('closed'))}catch(e){finish(e)}
 });
}
async function request(current){
 try{return await Promise.any([requestHttp(current),requestSocket(current)])}catch{return null}
}
function external(name){return new Promise((resolve,reject)=>{let s=document.createElement('script');s.src=name;s.onload=resolve;s.onerror=()=>reject(Error(name));document.body.appendChild(s)})}
function inline(code,name){let el=document.createElement('script');el.textContent=code+'\n//# sourceURL=siraj-update/'+name;document.body.appendChild(el)}
async function launch(candidate){
 if(started)return;started=true;
 const remote=!!candidate,r=candidate?.r;
 globalThis.SIRAJ_RELEASE={version:r?.version||BASE_VERSION,revision:r?.revision||BASE,status:remote?'آخر تحديث سحابي':'النسخة المحفوظة على الجهاز'};
 let boot=document.getElementById('updateBoot');
 if(!remote){try{let el=document.getElementById('local91');if(location.protocol==='file:'&&el&&typeof TextDecoder==='function'){let bundle=JSON.parse(el.textContent);for(let name of FILES)inline(new TextDecoder().decode(bytes(bundle[name])),name)}else{for(const name of FILES)await external(name+'?v=93')}el?.remove();if(boot)boot.remove()}catch(e){if(boot)boot.textContent='تعذر تشغيل اللعبة.'}return}
 // Set a durable crash guard before any new code runs, in case the update crashes halfway.
 if(!set(START,String(r.revision))){started=false;return launch(null)}
 let error=false;const onError=()=>{error=true};window.addEventListener('error',onError)
 try{
  for(const id of ['base-touch','base-expansion']){let el=document.getElementById(id);if(el)el.disabled=true}
  let style=document.createElement('style');style.textContent=r.css;document.head.appendChild(style)
  for(const file of r.scripts){inline(file.code,file.name);if(error)throw Error('script')}
  if(!document.getElementById('menu')?.innerHTML)throw Error('game did not start')
  del(START);if(boot)boot.remove()
 }catch{
  set(REJECT,String(r.revision));del(CACHE);del(START);location.reload()
 }finally{window.removeEventListener('error',onError)}
}
async function start(){
 const interrupted=Number(get(START));if(interrupted>BASE){set(REJECT,String(interrupted));del(CACHE);del(START)}
 let old=await validate(cache()),current=old?.r.revision||BASE;
 let next=await validate(await request(current));
 if(next&&next.r.revision>current){
  // If disk is full, keep the previously verified release rather than risk repeatedly downloading an update.
  if(set(CACHE,JSON.stringify(next.envelope)))old=next
 }
 await launch(old)
}
start().catch(()=>{if(!started)launch(null)})
})();

