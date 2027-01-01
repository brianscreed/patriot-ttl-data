/* PTR 360 View button - Tulsa (dealer 141) - 12/18/2026
   DealerMade no longer loads with the page. Vehicles that have a DealerMade 360 get a
   "360° View" pill over the main photo; tapping it loads DealerMade and opens the full viewer.
   Does nothing while Motive's own DealerMade is still loading on the page. 12/18: Patriot Early blocks Motive's
   DealerMade loader (window.__ptrDMblocked); window.__ptr360load lets ours through.
   12/23: vehicles with a 360 preload DealerMade in the background after the page has loaded and the
   shopper first scrolls/touches, so the spin is ready on tap without hurting page-speed scores.
   12/29: button moved to the top right so the "recent views" badge (top left) never covers it. */
(function(){
if(window.__ptr360)return;window.__ptr360=1;
var DG='d4927121-293b-47f2-bcc1-cbe89a402080';
var LOADER='https://api.dealermade-next.com/v4/system-services/dm-next-hd-viewer-loader';
/* 1/1/2027: the site changes pages without reloading, so the script now follows the vehicle in the address bar
   (it used to lock onto the first vehicle opened and do nothing on the next ones). */
function curVin(){var m=location.pathname.match(/^\/inventory\/.*?([A-HJ-NPR-Z0-9]{17})\/?$/i);return m?m[1].toUpperCase():'';}
var VIN='',has=false,busy=false,btn=null,CHK=0;
var CSS='.ptr360{position:absolute;top:12px;right:12px;z-index:10;display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border:0;border-radius:999px;background:rgba(10,49,97,.92);color:#fff;font:700 14px/1 inherit;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3)}'+
'.ptr360 svg{width:18px;height:18px;flex:none}.ptr360[aria-busy=true]{opacity:.85;cursor:progress}'+
'html.ptr-vmodal .ptr360{display:none}'+
'.ptr360c{position:absolute;top:10px;right:10px;z-index:9;display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 10px;border:0;border-radius:999px;background:rgba(10,49,97,.92);color:#fff;font:700 13px/1 inherit;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.3)}.ptr360c svg{width:16px;height:16px;flex:none}';
/* added only when we load DealerMade ourselves: its small inline preview never shows, only the full viewer */
var MINI='#dealermade-next-hd-viewer-mini-viewer{display:none!important}';
var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="10" ry="4"/><path d="M15 6.5l2 2.2-2.6 1.1"/></svg>';
function motiveDM(){return !!document.querySelector('[class*="DealerMade-module"]');}
/* 1/1/2027: inventory-list cards use the same carousel and can still be on the page after opening a vehicle,
   so skip card carousels and take the biggest (main photo) one. A vehicle opened from the list shows in
   Motive's vehicleDetailModal over the list, so that modal counts as the vehicle page. */
function host(){var c=[].slice.call(document.querySelectorAll('[class*="VehicleCarousel-module"][class*="__vehicleCarousel"]')).filter(function(x){return x.offsetHeight>0&&(!x.closest('[class*="modal-module"]')||x.closest('.vehicleDetailModal'))&&!x.closest('[aria-label="Vehicle Card"]');});c.sort(function(a,b){return b.offsetHeight-a.offsetHeight;});return c[0]||null;}
/* 12/29: Motive now leaves its DealerMade placement empty and never requests the loader, so the button
   also shows whenever DealerMade isn't actually running on the page (no viewer object, no mini viewer). */
function motiveRunning(){return !!(window.DealermadeNextHdViewer||document.getElementById('dealermade-next-hd-viewer-mini-viewer'));}
function mine(){return window.__ptrDMblocked||!motiveDM()||window.__ptr360load||!motiveRunning();}
function place(){if(!has||!mine()||(window.DealermadeNextHdViewer&&!window.__ptr360load))return;var h=host();if(!h)return;if(btn&&btn.parentNode===h)return;
  if(!btn){btn=document.createElement('button');btn.type='button';btn.className='ptr360';btn.setAttribute('aria-label','Open the 360 degree view of this vehicle');btn.innerHTML=ICON+'<span>360° View</span>';btn.addEventListener('click',open,true);}
  if(getComputedStyle(h).position==='static')h.style.position='relative';h.appendChild(btn);}
function label(t,b){if(!btn)return;btn.querySelector('span').textContent=t;btn.setAttribute('aria-busy',b?'true':'false');}
function ga(n){try{if(window.gtag)gtag('event',n,{vehicle_vin:VIN});}catch(e){}}
/* 1/1/2027: DealerMade says it is loaded before the vehicle's spin data is in, and opening then shows a stuck
   "Loading..." screen. Wait until its (hidden) mini preview has its first image, then open. */
function miniReady(){var m=document.getElementById('dealermade-next-hd-viewer-mini-viewer');var i=m&&m.querySelector('img');return !!(i&&i.complete&&i.naturalWidth);}
function ready(cb){var n=0;(function w(){var A=window.DealermadeNextHdViewer,ok=false;try{ok=!!(A&&A.isLoaded&&A.isLoaded());}catch(e){}if(ok&&(miniReady()||n>80))return setTimeout(function(){cb(A);},150);if(++n>150)return cb(ok?A:null);setTimeout(w,100);})();}
function load(){var st2=document.getElementById('ptr360-css');if(st2&&st2.textContent.indexOf(MINI)<0)st2.textContent+=MINI;
  window.__ptr360load=1;
  if(!document.querySelector('script[src="'+LOADER+'"]')){var s=document.createElement('script');s.src=LOADER;s.async=true;document.body.appendChild(s);}}
function open(e){if(e){e.preventDefault();e.stopPropagation();}if(busy)return;busy=true;ga('ptr_360_open');
  var go=function(A){busy=false;label('360° View',false);if(!A){ga('ptr_360_fail');return;}try{A.manualOpenHdExperienceModal();}catch(x){ga('ptr_360_fail');}};
  var ok=false;try{ok=!!(window.DealermadeNextHdViewer&&window.DealermadeNextHdViewer.isLoaded&&window.DealermadeNextHdViewer.isLoaded());}catch(x){}
  if(ok)return ready(go);
  label('Loading 360°…',true);load();ready(go);}
/* preload waits for the shopper's first scroll, touch or mouse move after the page has loaded, then the
   next idle moment. Google's speed test never interacts, so it never loads DealerMade; real shoppers get it
   in the background well before they reach the 360 button. */
function preload(){if(!has||!mine())return;var done=false,EV=['scroll','touchstart','pointermove','keydown'];
  var go=function(){if(done)return;done=true;EV.forEach(function(n){window.removeEventListener(n,go,true);});
    var ric=window.requestIdleCallback||function(f){return setTimeout(f,200);};ric(load,{timeout:4000});};
  var arm=function(){EV.forEach(function(n){window.addEventListener(n,go,{capture:true,passive:true,once:true});});};
  if(document.readyState==='complete')arm();else window.addEventListener('load',arm);}
function check(){var v=VIN,id=++CHK;fetch('https://api.dealermade-next.com/v4/rest/'+DG+'/'+v+'/does-vehicle-have-hd-viewer',{method:'GET'}).then(function(r){if(id!==CHK||v!==VIN)return;if(r.ok){has=true;place();preload();auto();}}).catch(function(){});}
/* 1/1/2027: tapping the 360 badge on an inventory-list card opens that vehicle, then the spin opens by itself. */
function auto(){var f='';try{f=sessionStorage.getItem('ptr360auto')||'';}catch(x){}if(!f||f!==VIN)return;try{sessionStorage.removeItem('ptr360auto');}catch(x){}
  var n=0,v=VIN;(function w(){if(v!==VIN)return;if(btn&&btn.isConnected){ga('ptr_360_from_list');open();return;}if(++n<50)setTimeout(w,100);})();}
/* list cards: small 360 badge, top right of the card photo. It goes in the same box as the photo arrows, after
   them, at the arrows' z-index 9: it sits on top of the right arrow strip but stays under Motive's pop-ups (z-index 10). */
var HAS={},Q=[],RUN=0;
function cvin(card){var a=card.querySelector('a[href*="/inventory/"]');var m=a&&a.getAttribute('href').match(/([A-HJ-NPR-Z0-9]{17})\/?(?:[?#].*)?$/i);return m?m[1].toUpperCase():'';}
function pump(){while(RUN<4&&Q.length){(function(v){RUN++;fetch('https://api.dealermade-next.com/v4/rest/'+DG+'/'+v+'/does-vehicle-have-hd-viewer',{method:'GET'}).then(function(r){HAS[v]=r.ok?1:0;}).catch(function(){HAS[v]=0;}).then(function(){RUN--;badges();pump();});})(Q.shift());}}
function badges(){var cards=document.querySelectorAll('[aria-label="Vehicle Card"]');for(var i=0;i<cards.length;i++){var c=cards[i];var v=cvin(c);if(!v)continue;
  if(HAS[v]===undefined){HAS[v]=-1;Q.push(v);continue;}
  var h=c.querySelector('[class*="VehicleCarousel-module"][class*="__vehicleCarousel"]');if(!h)continue;var ar=c.querySelector('[class*="CarouselChrome"] [class*="__arrow"]');var par=(ar&&ar.parentElement)||h;var old=c.querySelector('.ptr360c');
  if(HAS[v]!==1){if(old)old.remove();continue;}if(old&&old.dataset.vin===v)continue;if(old)old.remove();
  var b=document.createElement('button');b.type='button';b.className='ptr360c';b.dataset.vin=v;b.setAttribute('aria-label','Open this vehicle and its 360 degree view');b.innerHTML=ICON+'<span>360°</span>';
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();var card=this.closest('[aria-label="Vehicle Card"]');var vv=this.dataset.vin;try{sessionStorage.setItem('ptr360auto',vv);}catch(x){}ga('ptr_360_list_tap');var a=card&&card.querySelector('a[href*="/inventory/"]');if(a)a.click();},true);
  ['pointerdown','mousedown','touchstart'].forEach(function(n){b.addEventListener(n,function(e){e.stopPropagation();},{passive:true});});
  if(par===h&&getComputedStyle(h).position==='static')h.style.position='relative';par.appendChild(b);}
  pump();}
function sync(){badges();var v=curVin();if(v!==VIN){VIN=v;has=false;if(btn&&btn.parentNode)btn.parentNode.removeChild(btn);if(VIN)check();}if(VIN)place();}
function start(){var st=document.createElement('style');st.id='ptr360-css';st.textContent=CSS;document.head.appendChild(st);
  sync();var lp=location.pathname;setInterval(function(){if(location.pathname!==lp){lp=location.pathname;sync();}},400);setInterval(function(){if(!document.hidden)badges();},1500);
  (window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(sync);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
