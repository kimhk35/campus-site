(function(){
  'use strict';
  function fit(){
    const title=document.getElementById('l3k');
    const holder=document.getElementById('l3');
    if(!title||!holder)return;
    title.style.fontSize='';
    const base=parseFloat(getComputedStyle(title).fontSize);
    const available=holder.getBoundingClientRect().width;
    if(available<=0)return;
    const natural=title.scrollWidth;
    if(natural>available)title.style.fontSize=Math.max(12,Math.floor(base*available/natural)-1)+'px';
  }
  window.McKayCaptions={fit};
  addEventListener('resize',fit);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();
