const dialog = document.getElementById('campusMapDialog');
const frame = dialog.querySelector('iframe');
const close = dialog.querySelector('button');
const trigger = document.getElementById('openCampusMap');
let opener;
function openMap(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (typeof dialog.showModal !== 'function') return;
  event.preventDefault();
  opener = event.currentTarget;
  const id = window.McKayJourney?.current;
  const params = new URLSearchParams({embed:'1'});
  if (id) params.set('place',id);
  const route = new URL(location.href).searchParams.get('route');
  if (Object.hasOwn(window.McKayJourney.routes,route)) params.set('route',route);
  frame.src = '/campus-map/index.html?' + params;
  dialog.showModal();
  close.focus();
}
trigger.addEventListener('click',openMap);
const drawerMap = document.getElementById('drawerMap');
drawerMap.addEventListener('click',openMap);
close.onclick = () => dialog.close();
dialog.addEventListener('close',() => {
  frame.removeAttribute('src');
  if (opener?.isConnected && opener.getClientRects().length) opener.focus();
  else trigger.focus();
});
dialog.addEventListener('cancel', event => event.stopPropagation());
window.addEventListener('message',event => {
  if (!dialog.open || event.source !== frame.contentWindow || event.origin !== location.origin) return;
  if (event.data?.type === 'campus-map-close') dialog.close();
  if (event.data?.type !== 'campus-map-visit') return;
  const id = event.data.place;
  if (!Object.hasOwn(window.McKayJourney.byId,id)) return;
  const url = new URL(location.href);
  const route = Object.hasOwn(window.McKayJourney.routes,event.data.route) ? event.data.route : '';
  url.searchParams.delete('view');
  url.searchParams.delete('shot');
  url.searchParams.delete('person');
  url.searchParams.set('visit',id);
  if (route) {
    url.searchParams.set('route',route);
    url.searchParams.delete('trail');
  } else {
    url.searchParams.delete('route');
  }
  dialog.close();
  if (!window.McKayNavigation) {
    location.assign(url);
    return;
  }
  history.replaceState(null,'',url);
  window.dispatchEvent(new Event('campus-route-choice'));
  window.McKayNavigation.visit(id);
});

// Retrying WebGL should reopen the place reached in the illustrated tour.
window.addEventListener('campus-arrive', event => {
  const retry = document.querySelector('#renderMode a');
  if (!retry || !Object.hasOwn(window.McKayJourney.byId,event.detail.id)) return;
  const url = new URL(location.href);
  url.searchParams.delete('view');
  url.searchParams.delete('shot');
  url.searchParams.set('visit',event.detail.id);
  url.searchParams.set('render','compat');
  retry.href = url.href;
});
