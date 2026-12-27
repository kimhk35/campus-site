(function(){
'use strict';const T=window.McKayTrail,J=window.McKayJourney,card=document.querySelector('#savedTrailCard');if(!card)return;
function render(){const data=T.read();if(data.stops.length<2){card.href='/trails.html';card.querySelector('strong').textContent='나만의 탐방 코스 만들기 ↗';card.querySelector('span').textContent='좋아하는 공간을 골라 순서와 시간대를 정해 보세요.';return;}card.href=T.planLink(data);card.querySelector('strong').textContent='저장한 나만의 코스 / '+data.stops.length+'개의 공간 ↗';card.querySelector('span').textContent=data.stops.map(id=>J.byId[id].name).join(' → ');}
addEventListener('storage',render);addEventListener('campus-trail-change',render);addEventListener('pageshow',render);render();
})();
