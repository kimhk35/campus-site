/* Campus motion only. Founder scenes use a high-resolution still illustration. */
(function(){
'use strict';
const base='assets/film-stable-20261102/';
const assets={community:base+'community.mp4'};
const clips={
 campusGate:{start:23,length:10,asset:'community',offset:0},
 campusPlaza:{start:45.5,length:11,asset:'community',offset:1},
 campusCommons:{start:176.4,length:4.7,asset:'community',offset:0,rate:.75},
 campusLearning:{start:181.1,length:8.9,asset:'community',offset:3.525,rate:.75}
};
function clockFor(key,time,duration){
 const c=clips[key];if(!c||!Number.isFinite(duration)||duration<=0)return null;
 const rate=c.rate||1,end=Math.min(duration-.045,c.offset+c.length*rate);
 return {time:Math.max(c.offset,Math.min(end,c.offset+(time-c.start)*rate)),rate,active:time>=c.start&&time<c.start+c.length};
}
function create(reduced,includeCampus=false){
 const entries=new Map(),keys=Object.keys(clips).filter(k=>includeCampus||clips[k].asset!=='community');let lastTime=0;
 const host=document.createElement('div');host.className='film-media';host.hidden=true;host.setAttribute('aria-hidden','true');document.body.append(host);
 function entry(asset){
  if(entries.has(asset))return entries.get(asset);
  const video=document.createElement('video');video.muted=true;video.defaultMuted=true;video.playsInline=true;video.setAttribute('playsinline','');video.preload='auto';video.loop=false;video.dataset.filmClip=asset;video.src=assets[asset];
  const e={video,failed:false,pending:false};video.addEventListener('error',()=>{e.failed=true;});host.append(video);entries.set(asset,e);return e;
 }
 function stop(){for(const {video}of entries.values())video.pause();}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 function sync(time,playing){
  lastTime=time;if(reduced){stop();return;}
  for(const key of keys){const c=clips[key];if(time>=c.start-14&&time<c.start+c.length+1.1)entry(c.asset);}
  for(const [asset,e]of entries){
   const v=e.video;if(e.failed||!Number.isFinite(v.duration))continue;
   const candidates=keys.filter(k=>clips[k].asset===asset);
   const key=candidates.find(k=>time>=clips[k].start&&time<clips[k].start+clips[k].length)||candidates.find(k=>time>=clips[k].start+clips[k].length&&time<clips[k].start+clips[k].length+1.1);
   const target=key?clockFor(key,time,v.duration):null;
   const run=!!target?.active&&playing&&!document.hidden;
   if(target&&Math.abs(v.currentTime-target.time)>(run?.22:.045)&&!v.seeking){try{v.currentTime=target.time;}catch(_){}}
   if(target&&Math.abs(v.playbackRate-target.rate)>.001)v.playbackRate=target.rate;
   if(run&&v.paused&&!e.pending){e.pending=true;v.play().catch(()=>{}).finally(()=>{e.pending=false;});}
   else if(!run&&!v.paused)v.pause();
  }
 }
 function video(key){return entries.get(clips[key]?.asset||key)?.video||null;}
 function frame(shot,poster){
  const key=shot.media||shot.founder,c=clips[key],e=c&&entries.get(c.asset);
  if(reduced||!e||e.failed||e.video.readyState<2)return poster;
  const target=clockFor(key,lastTime,e.video.duration);
  if(e.video.seeking||target&&Math.abs(e.video.currentTime-target.time)>.55)return poster;
  return e.video;
 }
 return {sync,frame,video,stop};
}
window.McKayFilmMedia={create,clockFor,clips,assets};
})();
