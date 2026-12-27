import {places} from './places.js?v=halls6';
import {routes} from './routes.js';

const byId = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const embedded = params.get('embed') === '1' && window.parent !== window;
const campusOrigin = 'https://campus.mathmckay.kr';
const drawing = document.querySelector('.drawing');
const viewport = document.querySelector('.viewport');
const spots = new Map([...drawing.querySelectorAll('.spot')].map(el => [el.dataset.place, el]));
const links = [...document.querySelectorAll('[data-enter]')];
const course = byId('course');
const levels = [1, 1.5, 2, 2.75];
let zoom = 1;
let routeId = Object.hasOwn(routes, params.get('route')) ? params.get('route') : '';
let selected = 'main';
let copyAttempt = 0;

if (embedded) document.body.classList.add('embedded');
for (const [key, route] of Object.entries(routes)) course.add(new Option(route.name, key));

function mapUrl(place, keepEmbed = true) {
  const url = new URL(location.href);
  if (!keepEmbed) url.searchParams.delete('embed');
  url.searchParams.set('place', place);
  if (routeId) url.searchParams.set('route', routeId);
  else url.searchParams.delete('route');
  return url;
}

function destination(path, key) {
  const url = new URL(path, campusOrigin);
  url.searchParams.set(key, selected);
  if (routeId) url.searchParams.set('route', routeId);
  return url;
}

function prepareRoute() {
  const stops = routes[routeId]?.stops || [];
  course.value = routeId;
  byId('itinerary').hidden = byId('pager').hidden = stops.length === 0;
  byId('mapLegend').textContent = routeId ? '점선은 코스의 방문 순서를 표시합니다' : '건물 위치를 기준으로 그린 안내도';
  byId('stops').replaceChildren(...stops.map((id, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.stop = id;
    const rank = document.createElement('b');
    rank.textContent = index + 1;
    button.append(rank, document.createTextNode(places[id].name.replace(/^MATHESIS /, '')));
    return button;
  }));
  const points = stops.map(id => {
    const spot = spots.get(id);
    return [parseFloat(spot.style.left) * 9, parseFloat(spot.style.top) * 6.6].join(',');
  }).join(' ');
  for (const id of ['routeUnderlay','routeTrace']) byId(id).setAttribute('points',points);
  for (const [id, spot] of spots) {
    spot.classList.toggle('on-route',stops.includes(id));
    spot.href = mapUrl(id);
  }
}

function selectPlace(id, updateUrl = true) {
  selected = Object.hasOwn(places, id) ? id : 'main';
  const place = places[selected];
  byId('choice').value = selected;
  byId('number').textContent = place.number + ' / ' + spots.size;
  byId('name').textContent = byId('mobilePlace').textContent = place.name;
  byId('english').textContent = place.en;
  byId('desc').textContent = place.description;
  byId('enter').textContent = place.name + ' 둘러보기';
  for (const link of links) {
    link.href = destination('/tour.html','visit');
    link.setAttribute('aria-label', place.name + ' 둘러보기');
  }
  byId('atlas').href = destination('/explore.html','place');
  for (const [placeId, spot] of spots) {
    if (placeId === selected) spot.setAttribute('aria-current','true');
    else spot.removeAttribute('aria-current');
  }
  if (routeId) {
    const stops = routes[routeId].stops;
    const index = stops.indexOf(selected);
    byId('previous').disabled = index < 1;
    byId('next').disabled = index === stops.length - 1;
    byId('next').textContent = index < 0 ? '첫 정거장' : '다음';
    byId('progress').textContent = index < 0 ? '코스 밖의 공간' : (index + 1) + ' / ' + stops.length + ' 정거장';
    for (const button of byId('stops').children) {
      button.setAttribute('aria-pressed',String(button.dataset.stop === selected));
    }
  }
  copyAttempt++;
  byId('shareStatus').textContent = '';
  byId('shareUrl').hidden = true;
  if (updateUrl) history.replaceState(null,'',mapUrl(selected));
  if (zoom > 1) centerSelected();
}

course.onchange = () => {
  routeId = course.value;
  prepareRoute();
  selectPlace(routes[routeId]?.stops[0] || selected);
};
byId('stops').onclick = event => {
  const button = event.target.closest('button[data-stop]');
  if (button) selectPlace(button.dataset.stop);
};
for (const [buttonId, delta] of [['previous',-1],['next',1]]) {
  byId(buttonId).onclick = () => {
    const stops = routes[routeId]?.stops;
    const next = stops?.[stops.indexOf(selected) + delta];
    if (next) selectPlace(next);
  };
}
for (const [id, spot] of spots) {
  spot.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectPlace(id);
  });
}
byId('choice').onchange = event => selectPlace(event.target.value);

function centerSelected() {
  const marker = spots.get(selected);
  viewport.scrollTo(marker.offsetLeft - viewport.clientWidth / 2, marker.offsetTop - viewport.clientHeight / 2);
}
function setZoom(value) {
  zoom = value;
  drawing.style.width = zoom * 100 + '%';
  byId('smaller').disabled = zoom === levels[0];
  byId('larger').disabled = zoom === levels.at(-1);
  if (zoom === 1) viewport.scrollTo(0,0);
  else centerSelected();
}
byId('larger').onclick = () => setZoom(levels[levels.indexOf(zoom) + 1]);
byId('smaller').onclick = () => setZoom(levels[levels.indexOf(zoom) - 1]);
byId('fit').onclick = () => setZoom(1);

byId('share').onclick = async () => {
  const url = mapUrl(selected,false).href;
  const attempt = ++copyAttempt;
  const status = byId('shareStatus');
  try {
    await navigator.clipboard.writeText(url);
    if (attempt === copyAttempt) status.textContent = '지도 링크를 복사했습니다.';
  } catch {
    if (attempt !== copyAttempt) return;
    const field = byId('shareUrl');
    field.value = url;
    field.hidden = false;
    field.focus();
    field.select();
    status.textContent = '선택된 주소를 복사하세요.';
  }
};
if (embedded) {
  byId('atlas').target = '_top';
  for (const link of links) link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    parent.postMessage({type:'campus-map-visit',place:selected,route:routeId},location.origin);
  });
  document.addEventListener('keydown',event => {
    if (event.key === 'Escape') parent.postMessage({type:'campus-map-close'},location.origin);
  });
}
prepareRoute();
selectPlace(params.get('place') || routes[routeId]?.stops[0],false);
setZoom(1);
