(function(){
'use strict';
const J=window.McKayJourney,key='mckay-campus-trail-v1',max=6;
function clean(input){const raw=Array.isArray(input?.stops)?input.stops:[];return {stops:[...new Set(raw.filter(id=>typeof id==='string'&&Object.hasOwn(J.byId,id)))].slice(0,max),time:['0','1','2'].includes(String(input?.time))?String(input.time):'1'};}
function read(){try{return clean(JSON.parse(localStorage.getItem(key)||'{}'));}catch(_){return clean({});}}
function save(input){const data=clean(input);if(data.stops.length<2)return false;try{localStorage.setItem(key,JSON.stringify(data));dispatchEvent(new CustomEvent('campus-trail-change'));return true;}catch(_){return false;}}
function decode(params){return params.has('trail')?clean({stops:(params.get('trail')||'').slice(0,300).split('.'),time:params.get('time')}):null;}
function query(input){const data=clean(input);return new URLSearchParams({trail:data.stops.join('.'),time:data.time});}
function planLink(input){return '/trails.html?'+query(input);}
function tourLink(input,id){const data=clean(input),q=query(data);q.set('visit',data.stops.includes(id)?id:data.stops[0]||'main');return '/tour.html?'+q;}
window.McKayTrail={max,key,clean,read,save,decode,planLink,tourLink};
})();
