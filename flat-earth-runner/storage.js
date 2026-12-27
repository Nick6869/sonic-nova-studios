'use strict';
// Keep the most recent values available for export even if storage goes offline.
const progressKeys=['ferBureau','ferBest','ferAwards','ferEvidence','ferSuit','ferChain'];
const vaultKeys=[...progressKeys,'ferCamera','ferInput','ferMusic','ferSound','ferMusicLevel','ferFxLevel'];
const rollbackKey='ferPendingRestore';
const emptyVault=()=>Object.fromEntries(vaultKeys.map(k=>[k,null]));
const readVault=()=>Object.fromEntries(vaultKeys.map(k=>[k,localStorage.getItem(k)]));
const isRecord=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
let committed=emptyVault(),saveCache=emptyVault(),saveIssue='',initialRead=false,restoring=false;
const waiting=new Set();
function putVerified(key,value){
 if(value==null)localStorage.removeItem(key);
 else localStorage.setItem(key,value);
 if(localStorage.getItem(key)!==value)throw Error('Save verification failed')
}
function writeVault(data){
 for(const k of vaultKeys)if(localStorage.getItem(k)!==data[k])putVerified(k,data[k])
}
function recoverVault(){
 const raw=localStorage.getItem(rollbackKey);
 if(raw===null)return;
 const snapshot=JSON.parse(raw);
 if(!isRecord(snapshot)||vaultKeys.some(k=>!(k in snapshot)||snapshot[k]!==null&&typeof snapshot[k]!=='string'))throw Error('Incomplete rollback');
 // Release space before restoring larger values. Keep the journal until verified.
 for(const k of vaultKeys)if((localStorage.getItem(k)||'').length>(snapshot[k]||'').length)putVerified(k,null);
 writeVault(snapshot);
 putVerified(rollbackKey,null)
}
function replaceVault(data){
 recoverVault();
 const previous=readVault();
 const next={...previous,...data};
 putVerified(rollbackKey,JSON.stringify(previous));
 try{
  writeVault(next);
  putVerified(rollbackKey,null);
  restoring=true;waiting.clear()
 }catch(err){
  try{recoverVault()}catch{saveIssue='recovery'}
  throw err
 }
}
function loadVault(){
 try{
  recoverVault();
  const disk=readVault();
  initialRead=true;
  if(disk.ferBureau!==null){
   const l=JSON.parse(disk.ferBureau);
   if(!isRecord(l)||!Array.isArray(l.own)||!isRecord(l.stats)||!isRecord(l.jobs)||Object.prototype.hasOwnProperty.call(l,'__proto__'))throw Error();
   for(const [key,max] of Object.entries({cast:9,hat:9,chapter:4,quality:3,openLevel:29,pet:4})){
    if(key in l&&(!Number.isInteger(l[key])||l[key]<0||l[key]>max))throw Error()
   }
   if(!Number.isSafeInteger(l.cash)||l.cash<0||!l.own.includes(0)||!l.own.includes(10))throw Error();
   for(const k of ['album','runs','mix','ridesSeen','milestones','seenTips'])if(k in l&&!Array.isArray(l[k]))throw Error();
   for(const k of ['records','highs','infinite'])if(k in l&&!isRecord(l[k]))throw Error()
  }
  if(disk.ferAwards!==null&&!isRecord(JSON.parse(disk.ferAwards)))throw Error();
  if(disk.ferEvidence!==null&&!Array.isArray(JSON.parse(disk.ferEvidence)))throw Error();
  committed=disk;saveCache={...disk}
 }catch{saveIssue=initialRead?'damaged':'unavailable'}
}
loadVault();
function queueSave(values){
 if(restoring)return false;
 for(const [key,value] of Object.entries(values)){
  saveCache[key]=value==null?null:String(value);
  waiting.add(key)
 }
 return !saveIssue&&flushSave()
}
function flushSave(){
 if(restoring||saveIssue==='damaged')return false;
 try{
  if(saveIssue==='changed'||saveIssue==='recovery'||!initialRead){
   recoverVault();
   const disk=readVault();
   if(vaultKeys.some(k=>disk[k]!==committed[k])){saveIssue='changed';return false}
   initialRead=true
  }
  if(localStorage.getItem(rollbackKey)!==null)throw Error();
  for(const key of waiting){
   const current=localStorage.getItem(key);
   if(current!==committed[key]&&current!==saveCache[key]){saveIssue='changed';return false}
   if(current!==saveCache[key])putVerified(key,saveCache[key]);
   committed[key]=saveCache[key];
   waiting.delete(key)
  }
  saveIssue='';return true
 }catch{if(saveIssue!=='recovery')saveIssue='unavailable';return false}
}
