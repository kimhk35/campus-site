/* The interactive walk does not download or play earlier reels. */
(function(){
'use strict';
const assets={},clips={};
function clockFor(){return null}
function create(){
 return {sync(){},frame(shot,still){return still},video(){return null},stop(){}};
}
window.McKayFilmMedia={create,clockFor,clips,assets};
})();
