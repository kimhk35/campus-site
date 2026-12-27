import {ids,prepare,render} from './geometry.js?v=rooms4';
let terrain,version=-1;
self.onmessage=({data:r})=>{
 if(!ids.includes(r.focus))return;
 if(version!==r.season){terrain=prepare(null,r.season);version=r.season}
 const {rgba,width,height,hit}=render(terrain,r);
 self.postMessage({rgba,width,height,hit,frame:r.frame,key:r.focus},[rgba.buffer,hit.buffer]);
};
