/* Campus music video. All playback paths share the same upload. */
(()=>{
'use strict';
const sizes=[1048576, 4194304, 4194304, 4194304, 4194304, 4194304, 4194304, 4194304, 4194304, 4194304, 4194304, 4194304, 4194304, 4194304, 3761914],mime='video/mp4; codecs="avc1.640020, mp4a.40.2"';
const local=p=>window.__campusReader?.asset(p)||p;
const source='/tour-3d/bit-eul-ttara-geonneun-gil-music-video.mp4';
let current=null;
async function attach(video,signal,status,auto){
 const bind=obj=>{
  const url=URL.createObjectURL(obj);
  signal.addEventListener('abort',()=>URL.revokeObjectURL(url),{once:true});
  video.src=url;
 };
 const play=()=>{if(auto)video.play().catch(()=>{})};
 if(!sizes.length||window.__campusReader){video.src=local(source);play();return}
 const blocks=[];
 async function fetchBlock(i){
  if(blocks[i])return blocks[i];
  const url='/tour-3d/music-video/part-'+String(i).padStart(2,'0')+'.bin';
  for(let n=0;n<2;n++){
   try{
    const res=await fetch(url,{signal,cache:n?'reload':'default'});
    if(res.ok){
     const bytes=await res.arrayBuffer();
     if(bytes.byteLength===sizes[i])return blocks[i]=bytes;
    }
   }catch(e){if(signal.aborted)throw e}
  }
  throw Error('Video segment unavailable');
 }
 function once(el,name,fail){
  return new Promise((resolve,reject)=>{
   const clear=()=>{el.removeEventListener(name,done);el.removeEventListener(fail,bad);signal.removeEventListener('abort',bad);clearTimeout(timer)};
   const done=()=>{clear();resolve()},bad=()=>{clear();reject(Error('Media was interrupted'))};
   const timer=setTimeout(bad,12000);
   el.addEventListener(name,done,{once:true});el.addEventListener(fail,bad,{once:true});
   signal.addEventListener('abort',bad,{once:true});if(signal.aborted)bad();
  });
 }
 const Media=window.MediaSource;
 if(Media?.isTypeSupported(mime)){
  try{
   const stream=new Media(),ready=once(stream,'sourceopen','sourceclose');
   bind(stream);play();await ready;
   const buf=stream.addSourceBuffer(mime);stream.duration=217.52;
   for(let i=0;i<sizes.length;i++){
    const data=await fetchBlock(i);if(signal.aborted)return;
    buf.appendBuffer(data);await once(buf,'updateend','error');
   }
   if(stream.readyState==='open')stream.endOfStream();
   blocks.length=0;return;
  }catch(e){if(signal.aborted)return}
 }
 const resume=video.currentTime||0;
 const shouldPlay=auto&&(!video.paused||!resume);
 for(let i=0;i<sizes.length;i++){
  await fetchBlock(i);if(signal.aborted)return;
  status.hidden=false;status.textContent='영상을 준비하고 있습니다  '+Math.round(100*(i+1)/sizes.length)+'%';
 }
 if(resume)video.addEventListener('loadedmetadata',()=>{video.currentTime=resume},{once:true});
 bind(new Blob(blocks,{type:'video/mp4'}));blocks.length=0;
 if(shouldPlay)play();
}
function open({muted=false,auto=true,at=0}={}){
 if(current)return;
 const api=window.McKayVisit,bg=api?.audio,previous=document.activeElement;
 const resume=bg&&!bg.paused;
 bg?.pause();
 const dialog=current=document.createElement('dialog');
 dialog.id='mkFeature';dialog.setAttribute('aria-labelledby','mv-title');
 dialog.innerHTML='<header><div><small>McKAY UNIVERSITY</small><strong id="mv-title">빛을 따라 걷는 길</strong></div><button type="button" class="exit" aria-label="투어 영상 닫기">닫기 <span aria-hidden="true">×</span></button></header>'+
 '<main><video controls playsinline preload="metadata" aria-label="빛을 따라 걷는 길 캠퍼스 투어 영상"></video><output role="status">영상을 준비하고 있습니다</output><button type="button" class="start" aria-label="영상 재생" hidden>▶ 재생</button></main>';
 const q=s=>dialog.querySelector(s),v=q('video'),status=q('output'),start=q('.start');
 const ctrl=new AbortController();let failed=false,retry=false,started=false;
 function error(){
  if(ctrl.signal.aborted||failed)return;
  failed=true;status.hidden=false;start.hidden=true;status.textContent='영상을 불러오지 못했습니다. ';
  const b=document.createElement('button');b.textContent='다시 시도';b.onclick=()=>{retry=true;dialog.close()};status.append(b);
 }
 function update(){
  if(failed)return;
  status.hidden=true;start.hidden=started||!v.paused;
 }
 v.onloadedmetadata=()=>{if(at>0&&at<v.duration)v.currentTime=at;update()};
 v.oncanplay=update;
 v.onplaying=()=>{started=true;update()};
 v.onwaiting=()=>{if(!failed&&!v.paused){status.textContent='영상을 불러오고 있습니다';status.hidden=false}};
 v.onpause=update;
 v.onended=()=>{started=false;start.textContent='처음부터 다시 보기';update()};
 start.onclick=()=>{if(v.ended)v.currentTime=0;v.play().catch(update)};
 v.onerror=()=>{if(v.hasAttribute('src'))error()};
 dialog.addEventListener('keydown',e=>{e.stopPropagation()});
 q('.exit').onclick=()=>dialog.close();
 dialog.onclose=()=>{
  ctrl.abort();v.pause();v.removeAttribute('src');v.load();
  document.body.classList.remove('feature-open');dialog.remove();current=null;
  if(retry){open({muted,auto:true,at});return}
  if(resume)api.music(true);
  if(previous?.isConnected)previous.focus({preventScroll:true});
 };
 v.muted=muted;v.poster=local('/tour-3d/music-video-cover.jpg');
 document.body.append(dialog);document.body.classList.add('feature-open');dialog.showModal();
 attach(v,ctrl.signal,status,auto).catch(error);
}
window.McKayFeature={open,get visible(){return !!current}};
})();
