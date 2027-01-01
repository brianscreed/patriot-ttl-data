(function(){
/* PATRIOT CORE - built 12/14/2026 from live Tulsa tags; each module keeps its original tag id */
if(window.__ptrBuilt_CORE)return;window.__ptrBuilt_CORE=1;
/* [ptr-burst] 1/1/2027: one shared short-lived timer instead of ~20 timers running forever. Runs registered checks only for 4s after the shopper taps, types, scrolls the URL or the page navigates, then sleeps. */
try{(function(){if(window.ptrBurst)return;var B=[],act=0,tm=0;
function tickB(){var n=Date.now();if(n-act>4000){clearInterval(tm);tm=0;return;}for(var i=0;i<B.length;i++){var b=B[i];if(n-b.l>=b.ms){b.l=n;try{b.f();}catch(e){}}}}
function bump(){act=Date.now();if(!tm)tm=setInterval(tickB,250);}
window.ptrBurst=function(f,ms){B.push({f:f,ms:ms||250,l:0});try{f();}catch(e){}bump();};
['pointerdown','keydown','input','click','focusin'].forEach(function(t){document.addEventListener(t,bump,{capture:true,passive:true});});
window.addEventListener('popstate',bump);window.addEventListener('load',bump);window.addEventListener('pageshow',bump);
['pushState','replaceState'].forEach(function(k){var o=history[k];if(!o||o.__ptrB)return;var w=function(){var r=o.apply(this,arguments);try{bump();}catch(e){}return r;};w.__ptrB=1;history[k]=w;});
bump();})();}catch(e){try{console.warn('PTR burst',e)}catch(_){}}
/* [ptr-sxh] 12/21/2026: specials pages (CMS) on desktop - the top of the page above the vehicles is the SAME as the regular SRP: quick tags, title + breadcrumb + Read Description, search + Sort, Shop By Payment, trust cards. Copied from the live collection SRP's own markup and stylesheets (cached 12h), so it follows Motive's SRP. Phones unchanged. */
try{(function(){
if(window.__ptrSXH)return;window.__ptrSXH=1;
var CITY='tulsa',MAP={"car-specials":"new-and-used-vehicle-specials","jeep-specials":"jeep-specials","ram-truck-specials":"ram-specials","used-car-specials":"used-manager-special","new-car-specials":"new-vehicle-specials"},QT={"Pre-Owned Under $25K":"under-20k","Pre-Owned Under $35K":"pre-owned-under-35k","New Vehicles Under $35K":"new-vehicles-under-35k","Trucks":"new-trucks","Auto Gallery":"patriot-luxury-gallery-","Ram 1500":"new-ram-1500","Grand Cherokee":"jeep-grand-cherokee","Wranglers/Gladiators":"wrnglersgladiators","RAM 2500/3500":"ram25003500","Used Trucks":"used-trucks","Used SUVs":"used-suvs"};
var SORT=[['Newest Arrivals','Age','age','asc'],['Longest in Stock','Age','age','desc'],['Highest Price','Price','price','desc'],['Lowest Price','Price','price','asc'],['Newest Year','Year','make_year','desc'],['Oldest Year','Year','make_year','asc'],['Highest Mileage','Miles','odometer','desc'],['Lowest Mileage','Miles','odometer','asc'],['Highest Savings','Savings','savings','desc'],['Lowest Savings','Savings','savings','asc'],['Most Images','Image Count','image_count','desc'],['Least Images','Image Count','image_count','asc'],['Make A-Z','Make','make','desc'],['Make Z-A','Make','make','asc'],['Most Popular','Most Popular','view_count','desc']];
var de=document.documentElement,TTL=432e5,busy=0,snap=null,snapFor='';
function slugFor(p){var m=String(p||'').replace(/\/+$/,'').match(new RegExp('^/([a-z-]+)-'+CITY+'-ok$'));return m&&MAP[m[1]]||'';}
function dk(){return window.matchMedia('(min-width: 1024px)').matches;}
window.__ptrSXok=function(p){return de.classList.contains('ptr-sx')&&!!slugFor(p);};
var css='@media(min-width:1024px){html.ptr-sx-w .ptr-sxh-hide,html.ptr-sx .ptr-sxh-hide{display:none!important}'+
'html.ptr-sx #inventory-results>[class*="Inventory-module"][class*="__header"]{display:none!important}'+
'html.ptr-sx-w #inventory-results>[class*="Inventory-module"][class*="__header"],html.ptr-sx-w .ptr5.ptrB{visibility:hidden}'+
'html.ptr-sx .ptr-sxq{width:100%;box-sizing:border-box;flex:none}'+
'html.ptr-sx .ptr-sxh{display:contents}'+
'html.ptr-sx .ptr-sxh [class*="__mainSRPContainer"]{grid-column:2/4;grid-row:1;margin:32px 0 0}'+
'html.ptr-sx .ptr-sxh [class*="searchAndSortAndCallo"]{grid-column:2;grid-row:2}'+
'html.ptr-sx .ptr-sxh [class*="__dropdownMenu--open"]{z-index:50}}';
var s0=document.createElement('style');s0.id='ptr-sxh-css';s0.textContent=css;(document.head||de).appendChild(s0);
function qs(k){try{return new URLSearchParams(location.search).get(k)||'';}catch(e){return '';}}
function filt(){try{return JSON.parse(qs('filters')||'{}')||{};}catch(e){return {};}}
function nav(search,F){var u=location.pathname+'?'+(search?'search='+encodeURIComponent(search).replace(/%20/g,'+')+'&':'')+'filters='+encodeURIComponent(JSON.stringify(F));try{if(window.next&&window.next.router){window.next.router.replace(u);return;}}catch(e){}location.replace(u);}
function cacheGet(sl){try{var o=JSON.parse(localStorage.getItem('ptrSXH:'+sl)||'null');if(o&&Date.now()-o.t<TTL&&o.h&&o.s)return o;}catch(e){}return null;}
function grab(sl,cb){var c=cacheGet(sl);if(c){cb(c);return;}
  fetch('/cars/'+sl,{credentials:'same-origin'}).then(function(r){
    if(!r.body||!r.body.getReader)return r.text();
    var rd=r.body.getReader(),dc=new TextDecoder(),t='';
    return (function pump(){return rd.read().then(function(x){if(x.done)return t;t+=dc.decode(x.value,{stream:true});if(t.indexOf('aria-label="Inventory List"')>-1){try{rd.cancel();}catch(e){}return t;}return pump();});})();
  }).then(function(t){
    var d=new DOMParser().parseFromString(t,'text/html');
    var H=d.querySelector('[class*="__mainSRPContainer"]'),S=d.querySelector('[class*="Collection-module"][class*="searchAndSortAndCallo"]'),Q=d.querySelector('[class*="Collection-module"][class*="__quickT"]');
    if(!H||!S)throw 0;
    var css=[];var ls=d.querySelectorAll('link[rel="stylesheet"][href]');for(var i=0;i<ls.length;i++)css.push(ls[i].getAttribute('href'));
    var o={t:Date.now(),h:H.outerHTML,s:S.outerHTML,q:Q?Q.outerHTML:'',css:css};
    try{localStorage.setItem('ptrSXH:'+sl,JSON.stringify(o));}catch(e){}
    cb(o);
  }).catch(function(){de.classList.remove('ptr-sx-w');});
}
function sheets(list){var have={},ls=document.querySelectorAll('link[rel="stylesheet"][href]');for(var i=0;i<ls.length;i++)have[ls[i].getAttribute('href')]=1;
  for(var j=0;j<list.length;j++){if(have[list[j]])continue;var l=document.createElement('link');l.rel='stylesheet';l.href=list[j];l.setAttribute('data-ptr-sxh','1');document.head.appendChild(l);}}
function frag(h){var t=document.createElement('template');t.innerHTML=h;return t.content.firstElementChild;}
function hashOf(el,mod){var m=String(el&&el.className||'').match(new RegExp(mod+'-module-scss-module__[\\w-]+?__'));return m?m[0]:'';}
function pageInfo(){var h=document.querySelector('.ptr-spx-head h1')||document.querySelector('main h1');var name=h?h.textContent.trim():'';var ps=document.querySelectorAll('.ptr-spx-head p'),tx=[];for(var i=0;i<ps.length;i++){var v=ps[i].textContent.replace(/\s+/g,' ').trim();if(v&&!ps[i].querySelector('a[href*="pre-qual"],a[href*="trade"]'))tx.push(v);}return {name:name,desc:tx.join(' ')};}
function hideCmsHead(){var h=document.querySelector('.ptr-spx-head');if(!h)return;var s=h.closest('[class*="Section-module"][class*="__section"]')||h.parentElement;if(s&&!s.contains(document.getElementById('inventory-results')))s.classList.add('ptr-sxh-hide');}
function wireHeader(H,info){
  var h1=H.querySelector('h1');if(h1){var dv=document.createElement('div');dv.className=h1.className;dv.setAttribute('role','heading');dv.setAttribute('aria-level','2');dv.innerHTML=h1.innerHTML;h1.parentNode.replaceChild(dv,h1);var sp=dv.querySelector('span')||dv;if(info.name)sp.textContent=info.name;}
  var lc=H.querySelector('[class*="__mainSRPLinkContainer"]');if(lc&&info.name){var last=lc.lastChild;if(last&&last.nodeType===3)last.nodeValue=info.name;}
  var rb=H.querySelector(':scope>button'),dl=H.querySelector('dialog');
  if(rb){rb.addEventListener('click',function(){
    if(!dl){dl=document.createElement('dialog');H.appendChild(dl);}
    var M=hashOf(dl,'Modal')||'Modal-module-scss-module__VifMAW__',T=hashOf(H.querySelector('[class*="Text-module"]'),'Text')||'Text-module-scss-module__Iw40ma__',B=hashOf(rb,'Button')||'Button-module-scss-module__u3qYVW__';
    var ic=rb.querySelector('i');var icx=ic?ic.outerHTML.replace(/data-icon="[^"]*"/,'data-icon="close"'):'';
    dl.className=M+'modal '+M+'square '+M+'square--shrinkHeightToContent';dl.setAttribute('aria-modal','true');
    dl.innerHTML='<div class="'+M+'header"><div class="'+M+'headerTitleContainer"><h4 class="'+T+'text ccc-txt '+T+'text--h4 '+T+'text--textPrimary '+T+'text--left '+T+'text--medium"><span class="'+T+'textContent"></span></h4><button aria-label="Close dialog" class="'+B+'button ccc-btn '+B+'iconOnly '+B+'iconLeft '+B+'button--small '+B+'button--fit '+B+'button--transparent" type="button">'+icx+'</button></div></div><p class="'+T+'text ccc-txt '+T+'text--bodyRegular '+T+'text--textSecondary '+T+'text--left '+T+'text--regular"><span class="'+T+'textContent"></span></p>';
    var sps=dl.querySelectorAll('span[class*="textContent"]');sps[0].textContent=info.name;sps[1].textContent=info.desc;
    dl.querySelector('button').onclick=function(){dl.close();};
    dl.onclick=function(e){if(e.target===dl)dl.close();};
    try{dl.showModal();}catch(e){dl.setAttribute('open','');}
  });}
}
function wireSearch(S){
  var inp=S.querySelector('input');
  if(inp){inp.value=qs('search');inp.removeAttribute('disabled');inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var F=filt();delete F.page;nav(inp.value.trim(),F);}});}
  var ds=S.querySelector('[class*="desktopSort"]')||S;var btn=ds.querySelector('button');var menu=ds.querySelector('[class*="__dropdownMenu"]');
  if(!btn||!menu)return;
  var base=(String(menu.className).match(/\S*__dropdownMenu\b/)||[''])[0];
  var T=hashOf(S.querySelector('[class*="Text-module"]'),'Text')||'Text-module-scss-module__Iw40ma__',SO='SortOption-module-scss-module__-ddmtq__';
  var ic=S.querySelector('i[data-icon]');
  function cur(){var sb=filt().sortBy;if(!sb||!sb.option)return 3;for(var i=0;i<SORT.length;i++)if(SORT[i][2]===sb.option.value&&SORT[i][3]===sb.direction)return i;return -1;}
  function close(){menu.className=base;menu.innerHTML='';document.removeEventListener('click',out,true);}
  function out(e){if(!ds.contains(e.target))close();}
  btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
    if(menu.className.indexOf('--open')>-1){close();return;}
    var c=cur(),h='';for(var i=0;i<SORT.length;i++){h+='<button role="option" aria-selected="'+(i===c)+'" data-i="'+i+'" class="'+SO+'sortOption '+SO+'sortOption--open"><div class="'+SO+'sortLabel"><p class="'+T+'text ccc-txt '+T+'text--bodyRegular '+T+'text--textPrimary '+T+'text--left '+T+'text--regular"><span class="'+T+'textContent">'+SORT[i][0]+'</span></p>'+(i===c&&ic?ic.outerHTML.replace(/data-icon="[^"]*"/,'data-icon="check"').replace(/class="[^"]*"/,'class="'+(hashOf(ic,'Icon')||'Icon-module-scss-module__row4fW__')+'dynamicIcon ccc-ico"'):'')+'</div></button>';}
    menu.innerHTML=h;menu.className=base+' '+base+'--open';
    var os=menu.querySelectorAll('[role=option]');for(var j=0;j<os.length;j++)os[j].onclick=function(ev){ev.preventDefault();var o=SORT[+this.getAttribute('data-i')];var F=filt();F.sortBy={option:{label:o[1],value:o[2],type:'value'},direction:o[3]};delete F.page;if(!F.appliedFilters)F.appliedFilters={};close();nav(qs('search'),F);};
    document.addEventListener('click',out,true);
  });
}
function wireTags(Q){
  var bs=Q.querySelectorAll('button');
  for(var i=0;i<bs.length;i++){(function(b){
    if(/chevron/i.test(b.className)){b.addEventListener('click',function(){var v=Q.querySelector('[class*="__viewport"]')||Q.querySelector('[class*="__ctn"]');if(v)v.scrollBy({left:(/Left/.test(b.className)?-1:1)*Math.round(v.clientWidth*.7),behavior:'smooth'});});return;}
    var k=b.textContent.replace(/\s+/g,' ').trim(),sl=QT[k];if(!sl)return;
    b.addEventListener('click',function(){var u='/cars/'+sl;try{if(window.next&&window.next.router){window.next.router.push(u);return;}}catch(e){}location.href=u;});
  })(bs[i]);}
}
function count(){var inp=document.querySelector('.ptr-sxh input');if(!inp)return;
  var plain=!qs('search')&&!Object.keys((filt().appliedFilters)||{}).length;
  var L=document.querySelector('#inventory-results section[aria-label="Vehicles List"]');var n=L?L.children.length:((plain&&snap&&snap.n0)?snap.n0:0);var v='Search '+n+' results on this page';if(inp.getAttribute('aria-label')!==v)inp.setAttribute('aria-label',v);}
function mount(){
  var sl=slugFor(location.pathname);
  if(!sl||!dk()){de.classList.remove('ptr-sx','ptr-sx-w');var x=document.querySelectorAll('.ptr-sxh,.ptr-sxq');for(var i=0;i<x.length;i++)x[i].remove();return;}
  var R=document.getElementById('inventory-results');if(!R)return;
  if(R.querySelector(':scope>.ptr-sxh')&&(!snap||!snap.q||R.parentNode.querySelector(':scope>.ptr-sxq'))){count();return;}
  if(!snap||snapFor!==sl){if(busy)return;busy=1;de.classList.add('ptr-sx-w');grab(sl,function(o){busy=0;snap=o;snapFor=sl;var m=String(o.s).match(/Search (\d[\d,]*) results/);snap.n0=m?m[1].replace(/,/g,''):'';sheets(o.css||[]);mount();});setTimeout(function(){de.classList.remove('ptr-sx-w');},4000);return;}
  var info=pageInfo();
  var oh=R.querySelector(':scope>.ptr-sxh');if(oh)oh.remove();var oq=R.parentNode.querySelector(':scope>.ptr-sxq');if(oq)oq.remove();
  var H=frag(snap.h),S=frag(snap.s);if(!H||!S)return;
  var C=hashOf(S,'Collection')||'Collection-module-scss-module__XObj-q__';
  var w=document.createElement('div');w.className='ptr-sxh '+C+'vehiclesList';w.style.cssText='display:contents!important';
  var hd=document.createElement('div');hd.className=C+'header';hd.style.cssText='display:contents!important';w.appendChild(hd);
  wireHeader(H,info);wireSearch(S);hd.appendChild(H);hd.appendChild(S);
  R.insertBefore(w,R.firstChild);
  if(snap.q){var Q=frag(snap.q);if(Q){Q.classList.add('ptr-sxq');wireTags(Q);R.parentNode.insertBefore(Q,R);}}
  hideCmsHead();
  de.classList.add('ptr-sx');de.classList.remove('ptr-sx-w');count();
  try{window.dispatchEvent(new Event('resize'));}catch(e){}
}
var t=0;function q(){if(t)return;t=setTimeout(function(){t=0;try{mount();}catch(e){de.classList.remove('ptr-sx-w');}},120);}
if(slugFor(location.pathname)&&dk())de.classList.add('ptr-sx-w');
try{new MutationObserver(q).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
window.addEventListener('resize',q);q();
})();}catch(e){try{console.warn('PTR module sxh',e)}catch(_){}}
/* [ptr-own] 12/18/2026: a vehicle owned by a sister Patriot store says where it really is (the links card carries data-own=[[dealer_id]], the owning store) */
try{(function(){var ME=141,S={141:['Patriot CDJR of Tulsa','4627 S Memorial Dr','Tulsa'],144:['Patriot CDJR of Pryor','5425 S Mill St','Pryor'],89:['Patriot CDJR of McAlester','916 S George Nigh Expy','McAlester']};
function run(){if(location.pathname.indexOf('/inventory/')!==0)return;var cs=document.querySelectorAll('.ptr-vlinks[data-own]');for(var i=0;i<cs.length;i++){var c=cs[i],o=+c.getAttribute('data-own');if(!S[o]||o===ME||c.__ptrOwn===o)continue;c.__ptrOwn=o;var s=S[o],me=S[ME];var h=c.firstElementChild;if(h)h.textContent=h.textContent.replace(/ in [A-Za-z .]+, OK\s*$/,' at '+s[0]);var p=c.querySelector('p');if(p)p.textContent='This vehicle is at our sister store, '+s[0]+', '+s[1]+' in '+s[2]+', OK. We can bring it to '+me[2]+' for you to see it, or deliver it to your door.';c.classList.add('ptr-own-x');}}
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(run);})();}catch(e){}
/* [ptr-modal] 12/17/2026: when a second vehicle opens in Motive's vehicle modal, hide the vehicle page underneath so only the viewed vehicle's price bar, price box and buttons show. 12/18/2026: uses an html class set by a light observer instead of body:has() (body:has re-checked the whole page on every change and slowed taps) */
try{(function(){var de=document.documentElement,q=0;function go(){if(document.getElementById('ptr-modal-css'))return;var s=document.createElement('style');s.id='ptr-modal-css';s.textContent='html.ptr-vmodal [class*="MobileStickyCTA-module"][class*="__mobileCTA"]:not([class*="modal-module"] *),html.ptr-vmodal [class*="VehicleDetails-module"][class*="__page"]:not([class*="modal-module"] *){display:none!important}@media (max-width:767px){html.ptr-vmodal #ptr-mbar{display:none!important}}';(document.head||de).appendChild(s);}
function chk(){q=0;var on=!!document.querySelector('[class*="modal-module"] [class*="VehicleDetails-module"][class*="__page"]');if(de.classList.contains('ptr-vmodal')!==on)de.classList.toggle('ptr-vmodal',on);}
function sch(){if(!q){q=1;(window.requestAnimationFrame||setTimeout)(chk);}}
function obs(){if(location.pathname.indexOf('/inventory/')!==0)return;try{new MutationObserver(sch).observe(document.body,{childList:true,subtree:true});}catch(e){}sch();}
go();if(document.body)obs();else document.addEventListener('DOMContentLoaded',function(){go();obs();});})();}catch(e){}
/* [10890] */
try{
(function(){
var TXT='<b>A real person answers every request.</b><br><b><i>Not a bot, not AI.</i></b><br>Someone on our team will get back to you personally.';
var st=document.createElement('style');
st.textContent='.ptr-trust{font-size:16px;line-height:1.45;color:#333;text-align:center;margin:12px 0 4px;padding:0 8px;width:100%}.ptr-trust b{color:#111;font-size:18px}@media (max-width:1023px){.ptr-trust{font-size:18px;line-height:1.45;color:#333;margin:16px 0 6px;padding:0 4px}.ptr-trust b{color:#111;font-size:21px}}';
document.head.appendChild(st);
function vis(e){return e&&e.offsetHeight>0;}
function run(){
 if(location.pathname.indexOf('/inventory/')!==0)return;
 var b=[].slice.call(document.querySelectorAll('.ptr-ship-btn')).filter(function(x){return vis(x)&&!x.closest('[aria-label="Vehicle Card"]');})[0];
 /* 12/18/2026: phones have no shipping button in this section; sit under Call Us instead */
 if(!b)b=[].slice.call(document.querySelectorAll('[class*="MultipleCTASection-module"] > [aria-label="Call Us"]')).filter(function(x){return vis(x)&&!x.closest('[aria-label="Vehicle Card"]')&&!x.closest('[class*="MobileStickyCTA"]');})[0];
 if(!b)return;
 /* 12/18/2026: sit after the Get Pre-Approved button when it follows the shipping button (11362 keeps that button right after shipping; both claiming the same spot made them swap ~3x a second forever) */
 var a=(b.nextElementSibling&&b.nextElementSibling.classList.contains('ptr-pq-cta'))?b.nextElementSibling:b;
 var ex=document.querySelector('.ptr-trust');
 if(ex&&ex.previousElementSibling===a&&vis(ex))return;
 if(ex)ex.remove();
 var d=document.createElement('div');d.className='ptr-trust';d.innerHTML=TXT;
 a.parentNode.insertBefore(d,a.nextSibling);
}
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(run);
})();

}catch(e){try{console.warn('PTR module 10890',e)}catch(_){}}
/* [10898] */
try{
(function(){
var G='<svg viewBox="0 0 48 48" class="ptr5-g" aria-hidden="true"><path fill="#4285F4" d="M45 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.7-2.1 5-4.4 6.6v5.5h7.1c4.2-3.9 6.5-9.6 6.5-16.1z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7C8.1 41.1 15.5 46 24 46z"/><path fill="#FBBC05" d="M11.8 28.3c-.4-1.3-.7-2.7-.7-4.3s.3-3 .7-4.3V14H4.5C3 17 2 20.4 2 24s1 7 2.5 10l7.3-5.7z"/><path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.2 29.9 2 24 2 15.5 2 8.1 6.9 4.5 14l7.3 5.7c1.7-5.2 6.5-9 12.2-9z"/></svg>';
var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FBBC04" d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/></svg>';
var STARS='<span class="ptr5-s">'+STAR+STAR+STAR+STAR+STAR+'</span>';
var css='.ptr5{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;box-sizing:border-box;width:100%;padding:10px 14px;margin:0 0 10px;background:#fff;border:2px solid #FBBC04;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,.08);text-decoration:none!important;color:#111!important;font-family:inherit;line-height:1.15;text-align:center}'+
'.ptr5:hover{box-shadow:0 3px 14px rgba(0,0,0,.14)}'+
'.ptr5-g{width:24px;height:24px;flex:none}.ptr5-s{display:inline-flex;gap:1px}.ptr5-s svg{width:22px;height:22px}'+
'.ptr5-t{font-size:18px;font-weight:800;letter-spacing:-.2px}.ptr5-t b{color:#B31111}'+
'.ptr5.sm{padding:8px 10px;gap:8px;margin:4px 0 12px}.ptr5.sm .ptr5-t{font-size:15.5px}.ptr5.sm .ptr5-s svg{width:18px;height:18px}.ptr5.sm .ptr5-g{width:20px;height:20px}'+
'.ptr5.bn{max-width:1180px;margin:8px auto 16px;padding:14px 18px;background:#fffdf5}.ptr5.bn .ptr5-t{font-size:22px}.ptr5.bn .ptr5-s svg{width:26px;height:26px}.ptr5.bn .ptr5-g{width:28px;height:28px}'+
'@media(max-width:600px){.ptr5.bn .ptr5-t{font-size:18px}.ptr5.bn .ptr5-s svg{width:20px;height:20px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var css2;var APP='elfsight-app-799973fd-faae-4d82-afe8-2ae415ffb8b0';
css2='.ptr5-ov{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:14px}.ptr5-md{position:relative;background:#fff;border-radius:14px;width:100%;max-width:1000px;max-height:90vh;overflow:auto;padding:44px 16px 16px;box-sizing:border-box}.ptr5-x{position:absolute;top:8px;right:10px;border:0;background:#f2f2f2;border-radius:50%;width:34px;height:34px;font-size:22px;line-height:34px;cursor:pointer;color:#333}.ptr5-ld{text-align:center;color:#777;padding:30px 0;font-size:14px}.ptr5-md [class*="HeaderWriteReviewButton"],.ptr5-md [class*="WriteReview"]{display:none!important}';
var st2=document.createElement('style');st2.textContent=css2;document.head.appendChild(st2);
function loadPlat(){if(window.eapps||document.querySelector('script[src*="elfsightcdn.com/platform.js"],script[src*="apps.elfsight.com/p/platform.js"]'))return;var s=document.createElement('script');s.src='https://elfsightcdn.com/platform.js';s.async=true;document.head.appendChild(s);}
function openRv(e){if(e){e.preventDefault();e.stopPropagation();}
  var o=document.createElement('div');o.className='ptr5-ov';
  o.innerHTML='<div class="ptr5-md" role="dialog" aria-label="Google reviews"><button class="ptr5-x" aria-label="Close">\u00d7</button><div class="'+APP+'" data-elfsight-app-lazy></div><div class="ptr5-ld">Loading reviews\u2026</div></div>';
  function close(){o.remove();document.removeEventListener('keydown',k);}
  function k(ev){if(ev.key==='Escape')close();}
  o.addEventListener('click',function(ev){if(ev.target===o||ev.target.className==='ptr5-x')close();});
  document.addEventListener('keydown',k);
  document.body.appendChild(o);loadPlat();
  var t=setInterval(function(){var w=o.querySelector('.'+APP);if(!document.body.contains(o)){clearInterval(t);return;}if(w&&w.children.length){var l=o.querySelector('.ptr5-ld');if(l)l.remove();var as=w.querySelectorAll('a');for(var i=0;i<as.length;i++){if(/review us/i.test(as[i].textContent))as[i].style.display='none';else{as[i].removeAttribute('href');as[i].style.pointerEvents='none';}}}},300);
}
window.ptr5El=function(c){return el(c);};function el(cls){var st=/\bsm\b/.test(cls||'');var a=document.createElement(st?'div':'a');if(!st){a.href='#reviews';a.setAttribute('role','button');}else{a.style.cursor='default';a.style.boxShadow='none';}a.className='ptr5 '+(cls||'');a.setAttribute('aria-label','3,200+ 5-Star Google Reviews');a.innerHTML=G+STARS+'<span class="ptr5-t"><b>3,200+</b> 5-Star Google Reviews</span>';if(!st)a.addEventListener('click',openRv);return a;}
function vis(e){return e&&e.offsetHeight>0;}
function vdp(){
  if(location.pathname.indexOf('/inventory/')!==0)return;
  var host=[].slice.call(document.querySelectorAll('[class*="MultipleCTASection-module"][class*="multipleCTASe"]')).filter(vis)[0];
  if(!host){var b=[].slice.call(document.querySelectorAll('.ptr-ship-btn')).filter(function(x){return vis(x)&&!x.closest('[aria-label="Vehicle Card"]');})[0];host=b&&b.parentNode;}
  if(!host)return;
  var f=host.firstElementChild;if(f&&f.classList.contains('ptr5'))return;
  var old=document.querySelector('.ptr5.vdp');if(old)old.remove();
  host.insertBefore(el('vdp'),host.firstChild);
}
function srp(){
  var c=document.querySelector('[aria-label="Vehicle Card"]');if(!c)return;
  var ctn=c;while(ctn.parentElement&&ctn.parentElement.children.length<3)ctn=ctn.parentElement;
  var grid=ctn.parentElement;if(!grid)return;
  var p=grid.previousElementSibling;if(p&&p.classList.contains('ptr5'))return;
  var old=document.querySelector('.ptr5.bn.srp');if(old)old.remove();
  grid.parentNode.insertBefore(el('bn srp'),grid);
}
var PAGES={'/pre-qualify':1,'/financing':1,'/trade-valuation':1,'/shipping-estimate':1};
function page(){
  var p=location.pathname.replace(/\/$/,'');if(!PAGES[p]||document.querySelector('.ptr5.pg'))return;
  if(p==='/shipping-estimate'&&/embed=1/.test(location.search))return;
  var h=document.querySelector('h1')||document.querySelector('main h2');if(!h)return;
  var blk=h;while(blk.parentElement&&blk.parentElement.tagName!=='MAIN'&&blk.parentElement.getBoundingClientRect().width<window.innerWidth*0.9)blk=blk.parentElement;
  while(blk.parentElement&&blk.parentElement.tagName!=='MAIN'&&/flex|grid/.test(getComputedStyle(blk.parentElement).display)&&getComputedStyle(blk.parentElement).flexDirection!=='column')blk=blk.parentElement;
  var b=el('bn pg');if(/^\/(pre-qualify|financing)$/.test(p))blk.parentNode.insertBefore(b,blk);else blk.parentNode.insertBefore(b,blk.nextSibling);
}

var RV={"fin": [["Tyrek Wilson", "Nov 2026", "Please go see Jeff Richardson if you are looking for a vehicle very easy going made the car buying experience very fun while working hard to get me approved he is a 10 out 10!!!! My new carman for sure!!!"], ["Jennifer Riley", "Nov 2026", "Payton is very professional and nice. Got me approved and into a much nicer car than I thought I could get."], ["Jade Fuller", "Dec 2026", "Ken was so helpful and so patient with us! We found a truck and he helped us within our budget! Such a sweet experience, I thought vehicle shopping would be more stressful! Would come back for all my needs"], ["Dustin Lutherbeck", "Dec 2026", "Felix showed me the car and walked me feel at home, then Dustin came in and stole the show and sealed the deal with finance. I will be recommending them and coming back."]], "trade": [["Rosa Perez", "Nov 2026", "She was so helpful after we had a bad experience at another dealership. She made the process easier, listened to what we needed, and helped us get a great deal on our trade-in. We really appreciate her and would definitely recommend working with her! SHE WAS SUPERHERO!"], ["H Ma", "Nov 2026", "Rob mitchell, Ryan kallen, and Ken hayes did awesome with helping us make a trade in."], ["Bobby Beyard", "Sep 2026", "from the trade in of my older vehicle, to the buy of my new vehicle, kory hodges and cam molden, in my opinion went above and beyond my expectations when it comes to customer satisfaction. they've done all within their power to ensure that i as the customer am happy throughout the entire process!"], ["Dace Surprenant", "May 2026", "Went to Patriot to trade a Chevy Trax in for a different suv for my wife. We are bout to leave with a Chevy Equinox thanks to Brandon Kessler here at Patriot of Tulsa. Couldn't be happier with the sincerity and helpfulness of Brandon and the staff at Patriot!"]], "ship": [["Chris Johnson", "Nov 2026", "Yaru did great! She answered every question and sent me pics of every detail I asked about. She made buying a vehicle from a distance, worry free! Ramses did great working with me on the financing. I didn\u2019t want to use my money because of the great rate it was earning, so he got me a rate low enough that I was able to borrow for less. Tyler even picked me up at the airport, very polite young man. My daughter was so surprised and loves her 1st vehicle! Anyone looking to buy remotely, they have a great selection and will definitely do all they can to earn your business. GREAT JOB!!!"]], "new": [["Michael Chandler", "Oct 2026", "Peanut was extremely patient and professional he worked with me off and on for approximately 2 months before I made the decision to pull the trigger on the 2026 Dodge Durango that I absolutely love. Everyone was so professional and patient i would recommend to anybody looking for a new vehicle to use this dealership. If I could I would rate it 10 stars"], ["Kevin S", "Oct 2026", "Had the pleasure of working with Brandon Kessler and Lee Mcmillen. Had them bring in a 2026 Ram 3500 from Mccallister for me. they both went above and beyond to get that vehicle here and take care of all my needs. Would highly recommend to anyone. Also the sales manger Dustin got me hooked up with an amazing deal. Thanks to all the guys at Patriot."], ["Heath Diemert", "Oct 2026", "Me and my wife went looking for a used car and left in a brand new Jeep. Thanks to MJ. So if anyone's needing a car go talk to. MJ."], ["Steph Sloan", "Nov 2026", "My experience was amazing! Kevin was excellent and everyone was so friendly. Highly recommend for sure.! Thank you patriot for giving me a chance and getting me away from the buy here pay here vicious cycle that I was in! Love my new jeep\u2665\ufe0f"]], "used": [["Leslie Marie", "Nov 2026", "Lee has been extremely helpful with this car buying process!!! Thank you Lee for selling me an excellent used car!!!! Steven is my finance guy and a vet, if you see Steven, thank him for his service!!! Patriot CDJR of Tulsa is phenomenal across the board! Very hospitable, friendly, encouraging, and all-around caring!"], ["Holly Carrion", "Oct 2026", "I purchased a 2018 Chevy Equinox and had a great experience with our salesman, Pickle! He was very personable and worked with me the best he could in finding something affordable for me to build on my credit. We appreciated his calm demeanor and professionalism and are thankful for him searching around for the best car and deal he could give us within our budget. Definitely recommend seeing Pickle for your car needs! \ud83d\ude01"], ["cody phillips", "Oct 2026", "Diana was better than I could have hoped for in a salesperson. I was anxious about buying my first car in many years and she walked me through everything and answered every question with patience. Highly recommend her if you are looking for a vehicle."]]};
var rcss='.ptr5-rv{box-sizing:border-box;width:100%;margin:12px 0 2px;padding:12px 14px;background:#fafafa;border:1px solid #e6e6e6;border-radius:10px;font-family:inherit;text-align:left}.ptr5-rv .h{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#777}.ptr5-rv .h b{font-size:14px;color:#222;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ptr5-rv .gs{display:inline-flex;align-items:center;gap:4px}.ptr5-rv .gs svg{width:14px;height:14px}.ptr5-rv .dr{display:inline-block;font-weight:800;font-size:10.5px;color:#fff;background:#f26522;border-radius:4px;padding:1px 5px;margin-right:6px}.ptr5-rv .st{display:inline-flex;gap:1px;margin:5px 0 3px}.ptr5-rv .st svg{width:15px;height:15px}.ptr5-rv p{margin:0;font-size:13.5px;line-height:1.45;color:#333}';
var rst=document.createElement('style');rst.textContent=rcss;document.head.appendChild(rst);
function rvCat(f){
  var p=location.pathname;
  if(/^\/shipping-estimate/.test(p))return 'ship';
  var dlg=f.closest('dialog,[role=dialog],[aria-modal=true]')||f;
  var hd=dlg.querySelector('h1,h2,h3,h4');var ht=((hd&&hd.textContent)||'')+' '+(f.getAttribute('aria-label')||'')+' '+((dlg.firstElementChild&&dlg.firstElementChild.className)||'');
  if(/^\/(pre-qualify|financing)/.test(p)||/pre-?qual|financ|credit|approv/i.test(ht))return 'fin';
  if(/^\/trade-valuation/.test(p)||/trade|worth|apprais/i.test(ht))return 'trade';
  if(/ship|deliver/i.test(ht))return 'ship';
  if(/^\/inventory\/new/i.test(p)||/^\/cars\/new/.test(p))return 'new';
  return 'used';
}
function rvIdx(c){var k='ptrRv_'+c,n=RV[c].length,i;try{i=localStorage.getItem(k);}catch(e){}if(i===null||i===undefined||isNaN(+i)){i=Math.floor(Math.random()*n);try{localStorage.setItem(k,i);}catch(e){}}return (+i)%n;}
function rvNext(c){try{var k='ptrRv_'+c;localStorage.setItem(k,(rvIdx(c)+1)%RV[c].length);}catch(e){}}
function rvCard(f,anchor){
  if(f.querySelector('.ptr5-rv'))return;
  var c=rvCat(f),r=RV[c][rvIdx(c)];
  var d=document.createElement('div');d.className='ptr5-rv';
  d.innerHTML='<div class="h"><b>'+r[0]+'</b><span class="gs">'+G+' Google \u00b7 '+r[1]+'</span></div><div class="st">'+STAR+STAR+STAR+STAR+STAR+'</div><p>'+r[2]+'</p>';
  anchor.parentNode.insertBefore(d,anchor.nextSibling);
  if(!f.__ptrRv){f.__ptrRv=1;f.addEventListener('submit',function(){rvNext(c);},true);}
}
function forms(){
  var fs=document.querySelectorAll('form');
  for(var i=0;i<fs.length;i++){
    var f=fs[i];if(f.querySelector('.ptr5'))continue;
    if(f.closest('header')||f.getAttribute('role')==='search'||f.querySelector('input[type=search]'))continue;
if(/search anything/i.test(f.textContent||'')||f.querySelector('[placeholder*="earch"]'))continue;
if(!f.querySelector('input[type=email],input[type=tel],input[name*=phone i],input[name*=email i]')&&!f.closest('dialog,[role=dialog],[aria-modal=true]'))continue;
    var sb=f.querySelector('button[type=submit],input[type=submit]');if(!sb||!vis(sb))continue;
    /* 12/21/2026: never in a form whose button bar is pinned (absolute/fixed/sticky, e.g. the pre-qualify app) - extra height there covers the fields */
    var pin=false;for(var pp=sb.parentElement;pp&&pp!==f;pp=pp.parentElement){var ps=getComputedStyle(pp).position;if(ps==='absolute'||ps==='fixed'||ps==='sticky'){pin=true;break;}}if(pin||f.closest('[class*="QuickQualifyApp"]')||/QuickQualifyApp/.test(String(f.className)))continue;
    var anchor=sb;while(anchor.parentElement&&anchor.parentElement!==f&&anchor.parentElement.children.length===1)anchor=anchor.parentElement;
    anchor.parentNode.insertBefore(el('sm'),anchor);rvCard(f,anchor);
  }
}
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(function(){vdp();srp();page();forms();});
})();

}catch(e){try{console.warn('PTR module 10898',e)}catch(_){}}
/* [10906] */
try{
(function(){
var C='#B31111';
var css='.ptr-sec.ptr-sec{background:#fff!important;border:2px solid '+C+'!important;box-shadow:none!important;color:'+C+'!important}'+
'.ptr-sec.ptr-sec *{color:'+C+'!important}.ptr-sec.ptr-sec:hover{background:#fff4f1!important}'+
'[aria-label="Vehicle Card CTAs"] .ptr-ship-btn.ptr-ship-btn{background:transparent!important;border:0!important;box-shadow:none!important;min-height:0!important;height:auto!important;padding:4px 0 0!important;gap:6px!important;justify-content:center!important;color:'+C+'!important}'+
'[aria-label="Vehicle Card CTAs"] .ptr-ship-btn.ptr-ship-btn *{color:'+C+'!important;font-size:14px!important;font-weight:600!important;text-decoration:underline}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function cta(){
  if(location.pathname.indexOf('/inventory/')!==0)return;
  var ss=document.querySelectorAll('[class*="MultipleCTASection-module"][class*="multipleCTASe"]');
  for(var i=0;i<ss.length;i++){var s=ss[i];if(s.closest('[aria-label="Vehicle Card"]'))continue;
    var bs=s.querySelectorAll(':scope > a, :scope > button');
    for(var j=0;j<bs.length;j++){var b=bs[j];if(b.classList.contains('ptr5')||b.classList.contains('ptr-sec')||b.classList.contains('ptr-pri'))continue;
      if(/availability/i.test(b.textContent))b.classList.add('ptr-pri');else b.classList.add('ptr-sec');}}
  var m=document.querySelector('main');if(!m)return;
  var pa=m.querySelectorAll('a,button');
  for(var k=0;k<pa.length;k++){var x=pa[k];if(!x.classList.contains('ptr-sec')&&/^\s*Get Pre-Approved\s*$/i.test(x.textContent)&&!x.closest('[aria-label="Vehicle Card"]'))x.classList.add('ptr-sec');}
}
var KBB=/\s*Priced (?:below|under) (?:KBB|Kelley Blue Book)[^!.]*[!.]/gi;
function desc(){
  if(location.pathname.indexOf('/inventory/')!==0)return;
  var hs=document.querySelectorAll('main h2,main h3,main h4'),root=null;
  for(var q=0;q<hs.length;q++){if(/^\s*Description\s*$/.test(hs[q].textContent)){root=hs[q].closest('[class*="VDPCardBase-module"][class*="__card"]')||hs[q].parentElement.parentElement;break;}}
  if(!root)return;
  var L=root.textContent.length;if(root.__ptrL===L)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,list=[];
  while((n=w.nextNode())){var v=n.nodeValue;if(v.indexOf('663-6343')>-1||/Priced (?:below|under) (?:KBB|Kelley)/i.test(v))list.push(n);}
  for(var i=0;i<list.length;i++){var t=list[i];t.nodeValue=t.nodeValue.replace(/\(?918\)?[\s.-]?663[\s.-]?6343/g,'(918) 372-3921').replace(KBB,'');}
  root.__ptrL=root.textContent.length;
}

var OFFER_SVG='<svg viewBox="0 0 24 24" width="1.2em" height="1.2em" aria-hidden="true" style="display:block"><path fill="currentColor" d="M21.41 11.58l-9-9A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM5.5 7A1.5 1.5 0 1 1 7 5.5 1.5 1.5 0 0 1 5.5 7z"/></svg>';
var css3='.ptr-offer-d svg path,.ptr-ship-btn svg path{fill:currentColor!important}@media(min-width:1024px){.ptr-call.ptr-call{display:none!important}}@media(max-width:1023px){.ptr-offer-d.ptr-offer-d{display:none!important}}'+
'.ptr-pq{max-width:1180px;margin:28px auto 40px;padding:0 16px;font-family:inherit;color:#222}.ptr-pq h2{font-size:28px;font-weight:800;text-align:center;margin:0 0 18px}'+
'.ptr-pq .st{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.ptr-pq .s{background:#fff;border:1px solid #e6e6e6;border-radius:12px;padding:18px 16px;box-shadow:0 2px 10px rgba(0,0,0,.05)}'+
'.ptr-pq .n{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;background:#B31111;color:#fff;font-weight:800;margin-bottom:8px}'+
'.ptr-pq .s b{display:block;font-size:17px;margin-bottom:4px}.ptr-pq .s span{font-size:14.5px;color:#555;line-height:1.45}'+
'.ptr-pq .go{display:block;width:max-content;margin:22px auto 8px;padding:14px 26px;border:0;border-radius:8px;background:#B31111;color:#fff;font-weight:800;font-size:17px;cursor:pointer}'+
'.ptr-pq .ph{text-align:center;font-size:14.5px;color:#555}.ptr-pq .ph a{color:#222;font-weight:700;text-decoration:none}'+
'@media(max-width:700px){.ptr-pq .st{grid-template-columns:1fr}.ptr-pq h2{font-size:23px}}';
var st3=document.createElement('style');st3.textContent=css3;document.head.appendChild(st3);
function offer(){
  if(location.pathname.indexOf('/inventory/')!==0)return;
  var ss=document.querySelectorAll('[class*="MultipleCTASection-module"][class*="multipleCTASe"]');
  for(var i=0;i<ss.length;i++){var s=ss[i];if(s.closest('[aria-label="Vehicle Card"]'))continue;
    var bs=s.querySelectorAll(':scope > a, :scope > button'),call=null;
    for(var j=0;j<bs.length;j++){var b=bs[j];
      if(b.classList.contains('ptr-ship-btn')||b.classList.contains('ptr-offer-d')){b.classList.remove('ptr-call');continue;}
      if(/^\s*Call Us\s*$/i.test(b.textContent)){b.classList.add('ptr-call');call=b;}}
    if(!call||s.querySelector('.ptr-offer-d'))continue;
    var c=call.cloneNode(true);
    for(var a=c.attributes.length-1;a>=0;a--){var nm=c.attributes[a].name;if(nm!=='class')c.removeAttribute(nm);}
    c.classList.remove('ptr-call');c.classList.remove('ptr-sec');c.classList.add('ptr-offer-d');
    c.setAttribute('role','button');c.setAttribute('aria-label','Make an Offer');c.setAttribute('tabindex','0');
    var ic=c.querySelector('i[data-icon]');if(ic){ic.removeAttribute('data-icon');ic.textContent='';ic.innerHTML=OFFER_SVG;ic.style.display='inline-flex';ic.style.alignItems='center';}
    var lb=c.querySelector('span')||c.querySelector('p');if(lb)lb.textContent='Make an Offer';
    c.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();location.href=location.pathname+'?open=offer';});
    call.parentNode.insertBefore(c,call.nextSibling);
  }
}
function pq(){
  if(location.pathname.replace(/\/$/,'')!=='/pre-qualify'||document.querySelector('.ptr-pq'))return;
  var pg=document.querySelector('[class*="PrequalifyPage-module"][class*="__page"]');if(!pg)return;
  var d=document.createElement('section');d.className='ptr-pq';
  d.innerHTML='<h2>How it works</h2><div class="st">'+
   '<div class="s"><div class="n">1</div><b>Answer a few quick questions</b><span>It takes about 90 seconds.</span></div>'+
   '<div class="s"><div class="n">2</div><b>Find out if you pre-qualify</b><span>No effect on your credit score.</span></div>'+
   '<div class="s"><div class="n">3</div><b>Talk to a real person</b><span>Our finance team follows up with your options. No pressure, no obligation.</span></div>'+
   '</div><button type="button" class="go">Get Pre-Qualified</button><div class="ph">Rather talk first? Call <a href="tel:9183723921">(918) 372-3921</a> Mon\u2013Sat, 9 AM\u20139 PM.</div>';
  d.querySelector('.go').addEventListener('click',function(){
    var t=[].slice.call(pg.querySelectorAll('button,a,[role=button],div')).filter(function(x){return /^\s*Get started/i.test(x.textContent)&&x.offsetHeight>0;});
    t.sort(function(a,b){return a.textContent.length-b.textContent.length;});
    if(t[0]){t[0].click();}else{window.scrollTo({top:0,behavior:'smooth'});}
  });
  pg.appendChild(d);
}
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(function(){offer();cta();desc();pq();});
})();

}catch(e){try{console.warn('PTR module 10906',e)}catch(_){}}
/* [10976] */
try{
(function(){
var SH='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#25345D" d="M12 1.5 21 4.2 20.3 12.8C19.8 17.6 16.3 20.6 12 22.5 7.7 20.6 4.2 17.6 3.7 12.8L3 4.2Z"/><path fill="#FBBC04" d="m12 6.2 1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4Z"/></svg>';
var TR='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#B31111" d="M1 6h13v9h1V9h4.2L23 12.6V17h-2a2.5 2.5 0 0 1-5 0H9a2.5 2.5 0 0 1-5 0H1Zm15.5 4.5V13h5l-2.5-2.5ZM6.5 15.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Zm12 0a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/></svg>';
var css='.ptr5.ptrB{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px!important;padding:0!important;border:0!important;box-shadow:none!important;background:transparent!important;max-width:1180px;margin:8px auto 16px!important;cursor:default}'+
'.ptrB>*{margin:0!important;max-width:none!important;min-height:56px;box-sizing:border-box}'+
'.ptrB .ptr5.bn{padding:10px 12px!important}.ptrB .ptr5.bn .ptr5-t{font-size:17px!important}'+
'.ptrB-c{display:flex;align-items:center;justify-content:center;gap:9px;padding:10px 12px;background:#fff;border:2px solid #25345D;border-radius:10px;color:#111!important;text-decoration:none!important;font:inherit;font-size:15px;font-weight:700;line-height:1.2;text-align:left;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.08)}'+
'.ptrB-c.d{border-color:#B31111}.ptrB-c svg{width:26px;height:26px;flex:none}.ptrB-c small{display:block;font-weight:500;font-size:12.5px;color:#444;margin-top:2px}.ptrB-c .i{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;border-radius:50%;background:#25345D;color:#fff;font-size:11px;font-weight:800;margin-left:4px;vertical-align:1px}'+
'@media(max-width:820px){.ptr5.ptrB{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding:0 2px 4px!important;margin:6px 0 12px!important}.ptrB>*{flex:0 0 84%;scroll-snap-align:start}.ptrB .ptr5.bn .ptr5-t{font-size:15px!important}}'+
'.ptrB-ov{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:14px}'+
'.ptrB-md{position:relative;background:#fff;border-radius:14px;max-width:460px;width:100%;max-height:90vh;overflow:auto;padding:22px 20px 18px;box-sizing:border-box;font-family:inherit;color:#111;border-top:6px solid #25345D}'+
'.ptrB-md h3{margin:0 0 4px;font-size:22px;color:#25345D}.ptrB-md .q{margin:0 0 12px;font-weight:700;color:#B31111}.ptrB-md ul{margin:0 0 12px;padding-left:20px}.ptrB-md li{margin:0 0 7px;line-height:1.4}'+
'.ptrB-md .f{font-size:12.5px;color:#555;margin:0 0 14px;line-height:1.4}.ptrB-md .b{display:block;text-align:center;padding:12px;border-radius:8px;font-weight:700;text-decoration:none!important;margin-top:8px}.ptrB-md .b1{background:#B31111;color:#fff!important}.ptrB-md .b2{background:#f1f3f7;color:#25345D!important}'+
'.ptrB-x{position:absolute;top:8px;right:10px;border:0;background:#f2f2f2;border-radius:50%;width:34px;height:34px;font-size:22px;line-height:34px;cursor:pointer;color:#333}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function cond(){var u='';try{u=decodeURIComponent(location.href);}catch(e){u=location.href;}var p=location.pathname.toLowerCase();
  var n=/"New":true/.test(u),us=/"(Used|Certified|CPO)":true/i.test(u);
  if(n&&!us)return 'new';if(us&&!n)return 'used';
  if(/(^|\/|-)new(-|\/|$)/.test(p)&&!/used|pre-owned/.test(p))return 'new';
  if(/used|pre-owned|certified/.test(p))return 'used';return 'mix';}
var Q={'new':'Included on every new vehicle.','used':'Included on every used vehicle under 75,000 miles.','mix':'Included on every new vehicle and every used vehicle under 75,000 miles.'};
var L={'new':'Patriot Pledge included','used':'Patriot Pledge included','mix':'Patriot Pledge included'};
var S={'new':'With every new vehicle','used':'With every used vehicle under 75K miles','mix':'New, and used under 75K miles'};
function pop(e){if(e){e.preventDefault();e.stopPropagation();}var c=cond();
  var o=document.createElement('div');o.className='ptrB-ov';
  o.innerHTML='<div class="ptrB-md" role="dialog" aria-modal="true" aria-label="The Patriot Pledge"><button class="ptrB-x" aria-label="Close">&times;</button><h3>The Patriot Pledge</h3><p class="q">'+Q[c]+' Nothing to sign up for.</p><ul><li><b>Lifetime powertrain protection plan*</b></li><li><b>10 years</b> of 24/7/365 roadside assistance</li><li><b>1-year maintenance:</b> oil changes, tire rotations and inspections</li><li><b>12-month</b> interior/exterior protection</li><li><b>Delivery included</b> within 100 miles of our dealership</li></ul><p class="f">*Lifetime coverage stays in force when the BG Lifetime Protection Plan service schedule is followed. See the full Pledge for details.</p><a class="b b1" href="/the-patriot-pledge">See the Full Patriot Pledge</a><a class="b b2" href="/ship-your-vehicle-to-your-door">Patriot Delivers: We Deliver Nationwide</a></div>';
  function close(){o.remove();document.removeEventListener('keydown',k);}function k(ev){if(ev.key==='Escape')close();}
  o.addEventListener('click',function(ev){if(ev.target===o||ev.target.className==='ptrB-x')close();});document.addEventListener('keydown',k);document.body.appendChild(o);
  var x=o.querySelector('.ptrB-x');if(x)x.focus();}
function strip(){
  var r=document.querySelector('.ptr5.bn.srp');if(!r)return;var c=cond();
  var w=r.parentNode;
  if(w&&w.classList&&w.classList.contains('ptrB')){if(w.getAttribute('data-c')!==c){var s=w.querySelector('.ptrB-p small');if(s)s.innerHTML=S[c];w.setAttribute('data-c',c);}return;}
  w=document.createElement('div');w.className='ptr5 ptrB';w.setAttribute('data-c',c);
  r.parentNode.insertBefore(w,r);w.appendChild(r);
  var p=document.createElement('button');p.type='button';p.className='ptrB-c ptrB-p';p.setAttribute('aria-haspopup','dialog');
  p.innerHTML=SH+'<span>'+L[c]+'<span class="i" aria-hidden="true">i</span><small>'+S[c]+'</small></span>';p.addEventListener('click',pop);w.appendChild(p);
  var d=document.createElement('a');d.className='ptrB-c d';d.href='/ship-your-vehicle-to-your-door';
  d.innerHTML=TR+'<span>We Deliver Nationwide<small>Delivery Included Within 100 Miles</small></span>';w.appendChild(d);
  if(!document.getElementById('ptr-real')){var a=document.createElement('a');a.id='ptr-real';a.href='/prices-are-real';a.style.cssText='display:block!important;grid-column:1/-1!important;flex:none!important;order:99!important;width:100%!important;min-height:0!important;text-align:center;font-size:13px;font-weight:700;color:#25345D!important;text-decoration:none!important;padding:2px 0!important;line-height:1.3';a.innerHTML='<span style="color:#B31111">#PricesAreReal</span> \u2014 the price you see is the real price. See How It Works \u203a';w.appendChild(a);}
}
function ph(){var is=document.querySelectorAll('input[placeholder]');for(var i=0;i<is.length;i++){if(/^search\s+[\d,]+\s+results?/i.test(is[i].placeholder))is[i].placeholder='Search anything. Really.';}}
function run(){try{strip();}catch(e){}try{ph();}catch(e){}}
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(run);
if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
})();

}catch(e){try{console.warn('PTR module 10976',e)}catch(_){}}
/* [10979] */
try{
(function(){
var CSS=''+
'html.ptr-uonly [class*="VehicleCard-module"][class*="__infoCtn"]>[class*="SideScroller-module"][class*="__slidesContainer"]{display:none!important}'+
'html.ptr-uonly [class*="VehicleCard-module"][class*="__infoCtn"]{min-height:0!important;height:auto!important;padding-bottom:4px!important}'+
'';
var st=document.createElement('style');st.id='ptr-srp-compact';st.textContent=CSS;document.head.appendChild(st);
var nav=null,raf=0;
function navEl(){if(nav&&document.body.contains(nav))return nav;var c=document.querySelectorAll('[class*="NavBar-module"]');for(var i=0;i<c.length;i++){if(c[i].offsetHeight>30){nav=c[i];return nav;}}return null;}
function uonly(){var u='';try{u=decodeURIComponent(location.href);}catch(e){u=location.href;}var used=/"Used":true/.test(u)||/\/used/i.test(location.pathname);var nw=/"New":true/.test(u);document.documentElement.classList.toggle('ptr-uonly',used&&!nw);}
function upd(){raf=0;uonly();if(window.innerWidth<1024)return;var h=document.querySelector('[class*="Inventory-module"][class*="__vehiclesList"]>[class*="Inventory-module"][class*="__header"]');if(!h)return;var n=navEl();var nb=n?Math.max(0,Math.round(n.getBoundingClientRect().bottom)):56;var r=document.documentElement.style;r.setProperty('--ptr-nav',nb+'px');r.setProperty('--ptr-strip',(nb+h.offsetHeight)+'px');}
function q(){if(!raf)raf=requestAnimationFrame(upd);}
window.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(q);
q();
})();
(function(){
var G='<svg viewBox="0 0 48 48" width="16" height="16" aria-hidden="true"><path fill="#4285F4" d="M45 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.7-2.1 5-4.4 6.6v5.5h7.1c4.2-3.9 6.5-9.6 6.5-16.1z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7C8.1 41.1 15.5 46 24 46z"/><path fill="#FBBC05" d="M11.8 28.3c-.4-1.3-.7-2.7-.7-4.3s.3-3 .7-4.3V14H4.5C3 17 2 20.4 2 24s1 7 2.5 10l7.3-5.7z"/><path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.2 29.9 2 24 2 15.5 2 8.1 6.9 4.5 14l7.3 5.7c1.7-5.2 6.5-9 12.2-9z"/></svg>';
var ST='<span style="color:#FBBC04;letter-spacing:1px;font-size:14px">&#9733;&#9733;&#9733;&#9733;&#9733;</span>';
var SH='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="#25345D" d="M12 1.5 21 4.2 20.3 12.8C19.8 17.6 16.3 20.6 12 22.5 7.7 20.6 4.2 17.6 3.7 12.8L3 4.2Z"/><path fill="#FBBC04" d="m12 6.2 1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4Z"/></svg>';
var TR='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#B31111" d="M1 6h13v9h1V9h4.2L23 12.6V17h-2a2.5 2.5 0 0 1-5 0H9a2.5 2.5 0 0 1-5 0H1Zm15.5 4.5V13h5l-2.5-2.5ZM6.5 15.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Zm12 0a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/></svg>';
var CSS='#ptr-mini{position:fixed;left:0;right:0;top:56px;z-index:40;background:#fff;border-bottom:1px solid #e3e6ec;box-shadow:0 4px 10px -6px rgba(0,0,0,.25);transform:translateY(-120%);opacity:0;transition:transform .18s ease,opacity .18s ease;pointer-events:none}'+
'#ptr-mini.on{transform:none;opacity:1;pointer-events:auto}'+
'#ptr-mini .in{max-width:1180px;margin:0 auto;padding:6px 14px;display:flex;align-items:center;gap:10px;height:48px;box-sizing:border-box}'+
'#ptr-mini form{flex:1 1 auto;display:flex;align-items:center;min-width:0;border:1px solid #cfd5df;border-radius:999px;padding:0 4px 0 12px;height:32px;background:#f7f8fa}'+
'#ptr-mini input{flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:14px;outline:0;color:#111}'+
'#ptr-mini form button{border:0;background:#25345D;color:#fff;border-radius:999px;height:24px;padding:0 12px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}'+
'#ptr-mini .c{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:32px;height:auto;padding:2px 10px;border:1.5px solid #25345D;border-radius:999px;background:#fff;color:#111!important;text-decoration:none!important;font:inherit;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap}'+
'#ptr-mini .c.g{border-color:#FBBC04;background:#fffdf5}#ptr-mini .c.d{border-color:#B31111}#ptr-mini .c b{color:#B31111}#ptr-mini .t2{line-height:1.1;text-align:left}#ptr-mini .t2 small{display:block;font-size:10.5px;font-weight:600;color:#B31111}'+
'#ptr-mini .c.sp{border-color:#B31111;background:#fdf3f3;color:#B31111!important}#ptr-mini .c.sp i{font-style:normal;font-weight:900;font-size:15px}#ptr-mini .c.sp.act{background:#B31111;color:#fff!important}'+'@media(min-width:1024px){html.ptr-mini-on [class*="Collection-module"][class*="__contentLeft"]{top:var(--ptr-mb,60px)!important;height:calc(100vh - var(--ptr-mb,60px))!important;max-height:calc(100vh - var(--ptr-mb,60px))!important;transition:top .18s ease}}'+'@media(max-width:1023px){#ptr-mini{display:none!important}}';
function css(){if(!document.getElementById('ptr-mini-css')){var s=document.createElement('style');s.id='ptr-mini-css';s.textContent=CSS;document.head.appendChild(s);}}
var bar=null,nav=null,raf=0;
function navEl(){if(nav&&document.body.contains(nav))return nav;var c=document.querySelectorAll('[class*="NavBar-module"]');for(var i=0;i<c.length;i++){if(c[i].offsetHeight>30){nav=c[i];return nav;}}return null;}
function big(){return document.querySelector('[class*="BigSearchBox-module"] textarea, [class*="BigSearchBox-module"] input');}
function runSearch(v){var t=big();if(!t)return;window.scrollTo({top:0,behavior:'smooth'});var proto=t.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(t,v);t.dispatchEvent(new Event('input',{bubbles:true}));t.focus();setTimeout(function(){var f=t.closest('form');var b=f&&(f.querySelector('button[type=submit]')||f.querySelector('button[aria-label*="earch"]'));if(b){b.click();}else{t.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true}));}},60);}
function build(){
  if(bar&&document.body.contains(bar))return bar;css();
  bar=document.createElement('div');bar.id='ptr-mini';bar.setAttribute('aria-hidden','true');
  bar.innerHTML='<div class="in"><form role="search"><input type="search" placeholder="Search anything. Really." aria-label="Search inventory"><button type="submit">Search</button></form>'+
  '<button type="button" class="c sp" aria-label="Shop by monthly payment"><i>$</i><span class="spl">Shop by Payment</span></button>'+'<button type="button" class="c p">'+SH+'<span>Patriot Pledge</span></button>'+
  '<button type="button" class="c g">'+G+'<span><b>3,200+</b> 5<span style="color:#FBBC04;font-size:15px">&#9733;</span> Reviews</span></button>'+
  '<a class="c d" href="/ship-your-vehicle-to-your-door">'+TR+'<span class="t2">We Deliver Nationwide<small>Delivery Included Within 100 Miles</small></span></a></div>';
  bar.querySelector('form').addEventListener('submit',function(e){e.preventDefault();var v=bar.querySelector('input').value.trim();runSearch(v);});
  bar.querySelector('.c.sp').addEventListener('click',function(){if(window.ptrShopPay)window.ptrShopPay();});
  bar.querySelector('.c.p').addEventListener('click',function(){var b=document.querySelector('.ptrB .ptrB-p');if(b)b.click();});
  bar.querySelector('.c.g').addEventListener('click',function(){var b=document.querySelector('.ptr5.bn.srp');if(b)b.click();});
  document.body.appendChild(bar);return bar;
}
function upd(){raf=0;var strip=document.querySelector('.ptr5.ptrB');
  if(window.innerWidth<1024||!strip||/^\/inventory\/[^\/]+-[A-HJ-NPR-Z0-9]{17}\/?$/i.test(location.pathname)){if(bar)bar.classList.remove('on');document.documentElement.classList.remove('ptr-mini-on');return;}
  var b=build();var n=navEl();var nb=n?Math.max(0,Math.round(n.getBoundingClientRect().bottom)):56;b.style.top=nb+'px';
  var show=strip.getBoundingClientRect().bottom<nb;
  if(show!==b.classList.contains('on')){b.classList.toggle('on',show);b.setAttribute('aria-hidden',show?'false':'true');}
  var de=document.documentElement;de.classList.toggle('ptr-mini-on',show);if(show)de.style.setProperty('--ptr-mb',(nb+b.offsetHeight)+'px');
  var pm=window.ptrPayOn&&window.ptrPayOn(),sp=b.querySelector('.c.sp');if(sp){var tx=pm?'\u2264$'+pm.m.toLocaleString('en-US')+'/mo':'Shop by Payment';var l=sp.querySelector('.spl');if(l&&l.textContent!==tx)l.textContent=tx;sp.classList.toggle('act',!!pm);var cz=window.ptrIsCash&&window.ptrIsCash()?'none':'';if(sp.style.display!==cz)sp.style.display=cz;}
}
function q(){if(!raf)raf=requestAnimationFrame(upd);}
window.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(q);
q();
})();
(function(){
var FI='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#fff" d="M3 5h18v2l-7 7v5l-4 2v-7L3 7z"/></svg>';
var CSS='@media(min-width:1024px){'+
'[class*="AllFiltersDrawer-module"][class*="__mobileDrawer"] dialog{left:0!important;right:auto!important;margin-left:0!important;margin-right:auto!important}'+
'#ptr-ftab{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:39;display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;background:#25345D;color:#fff;border:0;border-radius:0 10px 10px 0;box-shadow:2px 2px 10px rgba(0,0,0,.25);cursor:pointer;font:inherit;font-weight:800;font-size:13px;letter-spacing:2px}'+
'#ptr-ftab span{writing-mode:vertical-rl;transform:rotate(180deg)}'+
'#ptr-ftab:hover{background:#B31111}'+
'#ptr-mini .c.f{border-color:#25345D;background:#25345D;color:#fff!important}'+
'}@media(max-width:1023px){#ptr-ftab{display:none!important}}';
function css(){if(!document.getElementById('ptr-ftab-css')){var s=document.createElement('style');s.id='ptr-ftab-css';s.textContent=CSS;document.head.appendChild(s);}}
function fbtn(){var b=document.querySelectorAll('[class*="BigSearchBox-module"] button');for(var i=0;i<b.length;i++){if(/^\s*Filters/.test(b[i].textContent||''))return b[i];}var a=document.querySelectorAll('button');for(var j=0;j<a.length;j++){if((a[j].textContent||'').trim()==='Filters'&&a[j].offsetParent!==null)return a[j];}return null;}
function dlg(){return document.querySelector('[class*="AllFiltersDrawer-module"] dialog');}
function openF(){var d=dlg();if(d&&d.open)return;var b=fbtn();if(b)b.click();setTimeout(watch,300);}
var lt=null;
function closeF(){var d=dlg();if(!d||!d.open)return;var sel=document.activeElement;if(sel&&d.contains(sel)&&/^(INPUT|SELECT|TEXTAREA)$/.test(sel.tagName)&&sel.type!=='checkbox'&&sel.type!=='radio'&&sel.type!=='range')return;var c=new Event('cancel',{cancelable:true});d.dispatchEvent(c);if(d.open){try{d.close();}catch(e){}}}
function watch(){var d=dlg();if(!d||d.__ptrW)return;d.__ptrW=1;
  d.addEventListener('mousemove',function(e){if(!d.open)return;var r=d.getBoundingClientRect();if(e.clientX>r.right+30){if(!lt)lt=setTimeout(function(){lt=null;closeF();},600);}else{clearTimeout(lt);lt=null;}});}
function strip(){return document.querySelector('.ptr5.ptrB');}
var tab=null,ht=null;
function ensure(){
  if(window.innerWidth<1024||!strip())return;
  css();
  var m=document.getElementById('ptr-mini');
  if(m&&!m.querySelector('.c.f')){var b=document.createElement('button');b.type='button';b.className='c f';b.innerHTML=FI+'<span>Filters</span>';b.addEventListener('click',openF);var form=m.querySelector('form');if(form&&form.nextSibling)form.parentNode.insertBefore(b,form.nextSibling);else m.querySelector('.in').appendChild(b);}
}
var raf=0;function q(){if(!raf)raf=requestAnimationFrame(function(){raf=0;ensure();});}
window.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(q);
q();setTimeout(q,1500);
})();

}catch(e){try{console.warn('PTR module 10979',e)}catch(_){}}
/* [10980] */
try{
(function(){
var G='<svg viewBox="0 0 48 48" width="16" height="16" aria-hidden="true"><path fill="#4285F4" d="M45 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.7-2.1 5-4.4 6.6v5.5h7.1c4.2-3.9 6.5-9.6 6.5-16.1z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7C8.1 41.1 15.5 46 24 46z"/><path fill="#FBBC05" d="M11.8 28.3c-.4-1.3-.7-2.7-.7-4.3s.3-3 .7-4.3V14H4.5C3 17 2 20.4 2 24s1 7 2.5 10l7.3-5.7z"/><path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.2 29.9 2 24 2 15.5 2 8.1 6.9 4.5 14l7.3 5.7c1.7-5.2 6.5-9 12.2-9z"/></svg>';
var SH='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="#25345D" d="M12 1.5 21 4.2 20.3 12.8C19.8 17.6 16.3 20.6 12 22.5 7.7 20.6 4.2 17.6 3.7 12.8L3 4.2Z"/><path fill="#FBBC04" d="m12 6.2 1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4Z"/></svg>';
var TR='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#B31111" d="M1 6h13v9h1V9h4.2L23 12.6V17h-2a2.5 2.5 0 0 1-5 0H9a2.5 2.5 0 0 1-5 0H1Zm15.5 4.5V13h5l-2.5-2.5ZM6.5 15.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Zm12 0a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/></svg>';
var MAXMI=74999;
var CSS='#ptr-vmini{position:fixed;left:0;right:0;top:56px;z-index:40;background:#fff;border-bottom:1px solid #e3e6ec;box-shadow:0 4px 10px -6px rgba(0,0,0,.25);transform:translateY(-120%);opacity:0;transition:opacity .18s ease;pointer-events:none}'+
'#ptr-vmini.on{transform:none;opacity:1;pointer-events:auto}'+
'#ptr-vmini .in{max-width:1180px;margin:0 auto;padding:6px 14px;display:flex;align-items:center;justify-content:center;gap:14px;height:50px;box-sizing:border-box}'+
'#ptr-vmini form{flex:1 1 auto;display:flex;align-items:center;min-width:0;border:1px solid #cfd5df;border-radius:999px;padding:0 4px 0 12px;height:32px;background:#f7f8fa}'+
'#ptr-vmini input{flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:14px;outline:0;color:#111}'+
'#ptr-vmini form button{border:0;background:#25345D;color:#fff;border-radius:999px;height:24px;padding:0 12px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}'+
'#ptr-vmini .c{flex:none;display:inline-flex;align-items:center;gap:7px;min-height:34px;height:auto;padding:3px 16px;border:1.5px solid #25345D;border-radius:999px;background:#fff;color:#111!important;text-decoration:none!important;font:inherit;font-size:14px;font-weight:700;cursor:pointer;white-space:nowrap}'+
'#ptr-vmini .c.g{border-color:#FBBC04;background:#fffdf5}#ptr-vmini .c.d{border-color:#B31111}#ptr-vmini .c b{color:#B31111}#ptr-vmini .t2{line-height:1.15;text-align:left}#ptr-vmini .t2 small{display:block;font-size:11px;font-weight:600;color:#B31111}'+
'@media(min-width:1024px){html.ptr-vbar [class*="VDPHeader-module"][class*="__header"]{margin-bottom:52px!important}html.ptr-vbar [class*="SingleCTA-module"][class*="__stickyButtons"]{top:calc(var(--ptrvb,110px) + 12px)!important}}'+
'@media(max-width:1023px){#ptr-vmini{display:none!important}}'+
'.ptrV-ov{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:14px}'+
'.ptrV-md{position:relative;background:#fff;border-radius:14px;max-width:460px;width:100%;max-height:90vh;overflow:auto;padding:22px 20px 18px;box-sizing:border-box;font-family:inherit;color:#111;border-top:6px solid #25345D}'+
'.ptrV-md h3{margin:0 0 4px;font-size:22px;color:#25345D}.ptrV-md .q{margin:0 0 12px;font-weight:700;color:#B31111}.ptrV-md ul{margin:0 0 12px;padding-left:20px}.ptrV-md li{margin:0 0 7px;line-height:1.4}'+
'.ptrV-md .f{font-size:12.5px;color:#555;margin:0 0 14px;line-height:1.4}.ptrV-md .b{display:block;text-align:center;padding:12px;border-radius:8px;font-weight:700;text-decoration:none!important;margin-top:8px}.ptrV-md .b1{background:#B31111;color:#fff!important}.ptrV-md .b2{background:#f1f3f7;color:#25345D!important}'+
'.ptrV-x{position:absolute;top:8px;right:10px;border:0;background:#f2f2f2;border-radius:50%;width:34px;height:34px;font-size:22px;line-height:34px;cursor:pointer;color:#333}';
function css(){if(!document.getElementById('ptr-vmini-css')){var s=document.createElement('style');s.id='ptr-vmini-css';s.textContent=CSS;document.head.appendChild(s);}}
function isVdp(){return /^\/inventory\/[^\/]+-[A-HJ-NPR-Z0-9]{17}\/?$/i.test(location.pathname);}
function veh(){var s=document.querySelectorAll('script[type="application/ld+json"]');for(var i=0;i<s.length;i++){try{var o=JSON.parse(s[i].textContent);if(o&&o['@type']==='Vehicle')return o;}catch(e){}}return null;}
function info(){var v=veh();var p=location.pathname;
  var isNew=v?/New/i.test(String(v.itemCondition||'')):/^\/inventory\/New-/i.test(p);
  var mi=null;if(v&&v.mileageFromOdometer){mi=parseInt(v.mileageFromOdometer.value,10);if(isNaN(mi))mi=null;}
  var ok=isNew||(mi!==null&&mi<=MAXMI);
  return {ok:ok,isNew:isNew,known:!!v};}
function pop(isNew){
  var o=document.createElement('div');o.className='ptrV-ov';
  var q=isNew?'Included on every new vehicle.':'Included on this vehicle. Covers every used vehicle under 75,000 miles.';
  o.innerHTML='<div class="ptrV-md" role="dialog" aria-modal="true" aria-label="The Patriot Pledge"><button class="ptrV-x" aria-label="Close">&times;</button><h3>The Patriot Pledge</h3><p class="q">'+q+' Nothing to sign up for.</p><ul><li><b>Lifetime powertrain protection plan*</b></li><li><b>10 years</b> of 24/7/365 roadside assistance</li><li><b>1-year maintenance:</b> oil changes, tire rotations and inspections</li><li><b>12-month</b> interior/exterior protection</li><li><b>Delivery included</b> within 100 miles of our dealership</li></ul><p class="f">*Lifetime coverage stays in force when the BG Lifetime Protection Plan service schedule is followed. See the full Pledge for details.</p><a class="b b1" href="/the-patriot-pledge">See the Full Patriot Pledge</a><a class="b b2" href="/ship-your-vehicle-to-your-door">Patriot Delivers: We Deliver Nationwide</a></div>';
  function close(){o.remove();document.removeEventListener('keydown',k);}function k(ev){if(ev.key==='Escape')close();}
  o.addEventListener('click',function(ev){if(ev.target===o||ev.target.className==='ptrV-x')close();});document.addEventListener('keydown',k);document.body.appendChild(o);
  var x=o.querySelector('.ptrV-x');if(x)x.focus();}
var bar=null,nav=null,raf=0,sig='';
function navEl(){if(nav&&document.body.contains(nav))return nav;var c=document.querySelectorAll('[class*="NavBar-module"]');for(var i=0;i<c.length;i++){if(c[i].offsetHeight>30){nav=c[i];return nav;}}return null;}
function build(f){
  css();var s=location.pathname+'|'+f.ok+'|'+f.isNew;
  if(bar&&document.body.contains(bar)&&sig===s)return bar;
  if(!bar||!document.body.contains(bar)){bar=document.createElement('div');bar.id='ptr-vmini';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);}
  sig=s;
  var h='<div class="in">';
  if(f.ok)h+='<button type="button" class="c p">'+SH+'<span>Patriot Pledge <i>Included</i></span></button>';
  h+='<button type="button" class="c g">'+G+'<span><b>3,200+</b> 5<span style="color:#FBBC04;font-size:15px">&#9733;</span> Google Reviews</span></button>';
  h+='<a class="c d" href="/ship-your-vehicle-to-your-door">'+TR+'<span class="t2">We Deliver Nationwide'+(f.ok?'<small>Delivery Included Within 100 Miles</small>':'')+'</span></a>';
  h+='</div>';bar.innerHTML=h;
  var p=bar.querySelector('.c.p');if(p)p.addEventListener('click',function(){pop(f.isNew);});
  bar.querySelector('.c.g').addEventListener('click',function(){var a=document.querySelector('a.ptr5.vdp');if(a)a.click();else location.href='/car-delivery-reviews';});
  return bar;}
function upd(){raf=0;
  if(window.innerWidth<1024||!isVdp()){if(bar)bar.classList.remove('on');document.documentElement.classList.remove('ptr-vbar');return;}
  var f=info();if(!f.known&&!/^\/inventory\/New-/i.test(location.pathname)){if(bar)bar.classList.remove('on');return;}
  var b=build(f);var n=navEl();var nb=n?Math.max(0,Math.round(n.getBoundingClientRect().bottom)):56;var hd=document.querySelector('[class*="VDPHeader-module"][class*="__header"]');var hb=hd?Math.round(hd.getBoundingClientRect().bottom):0;var tp=Math.max(nb,hb);b.style.top=tp+'px';document.documentElement.style.setProperty('--ptrvb',(tp+(b.offsetHeight||51))+'px');
  var show=true;document.documentElement.classList.add('ptr-vbar');
  if(show!==b.classList.contains('on')){b.classList.toggle('on',show);b.setAttribute('aria-hidden',show?'false':'true');}}
function q(){if(!raf)raf=requestAnimationFrame(upd);}
window.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(q);
q();setTimeout(q,1500);
})();

}catch(e){try{console.warn('PTR module 10980',e)}catch(_){}}
/* [10982] */
try{
(function(){
var G='<svg viewBox="0 0 48 48" width="14" height="14" aria-hidden="true"><path fill="#4285F4" d="M45 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.7-2.1 5-4.4 6.6v5.5h7.1c4.2-3.9 6.5-9.6 6.5-16.1z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7C8.1 41.1 15.5 46 24 46z"/><path fill="#FBBC05" d="M11.8 28.3c-.4-1.3-.7-2.7-.7-4.3s.3-3 .7-4.3V14H4.5C3 17 2 20.4 2 24s1 7 2.5 10l7.3-5.7z"/><path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.2 29.9 2 24 2 15.5 2 8.1 6.9 4.5 14l7.3 5.7c1.7-5.2 6.5-9 12.2-9z"/></svg>';
var SH='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="#25345D" d="M12 1.5 21 4.2 20.3 12.8C19.8 17.6 16.3 20.6 12 22.5 7.7 20.6 4.2 17.6 3.7 12.8L3 4.2Z"/><path fill="#FBBC04" d="m12 6.2 1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4Z"/></svg>';
var TR='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#B31111" d="M1 6h13v9h1V9h4.2L23 12.6V17h-2a2.5 2.5 0 0 1-5 0H9a2.5 2.5 0 0 1-5 0H1Zm15.5 4.5V13h5l-2.5-2.5ZM6.5 15.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Zm12 0a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/></svg>';
var MAXMI=74999;
var CSS='#ptr-mbar{position:fixed;left:0;right:0;top:0;z-index:40;background:#fff;border-bottom:1px solid #e3e6ec;box-shadow:0 3px 8px -5px rgba(0,0,0,.3);display:none;padding:0 8px;box-sizing:border-box}'+
'#ptr-mbar.on{display:flex}'+
'#ptr-mrow{display:flex;order:5;flex:none;width:auto;max-width:100%;margin:0;box-sizing:border-box;padding:0 4px 0 12px;border-top:1px solid #eef0f4;background:transparent}'+
'#ptr-mbar>*,#ptr-mrow>*{flex:1 1 auto;min-width:0;display:flex;align-items:center;justify-content:center;gap:4px;height:36px;padding:0 4px;border:0;border-right:1px solid #eef0f4;background:#fff;color:#111!important;text-decoration:none!important;font:inherit;font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
'#ptr-mbar>*:last-child,#ptr-mrow>*:last-child{border-right:0}#ptr-mbar svg,#ptr-mrow svg{flex:none}#ptr-mbar b,#ptr-mrow b{color:#B31111}#ptr-mbar .s,#ptr-mrow .s{color:#FBBC04}'+
'@media(min-width:1024px){#ptr-mbar,#ptr-mrow{display:none!important}}'+
'[class*="MobileStickyCTA-module"][class*="__mobileCTA"].ptr-hasrow{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch!important;height:auto!important;max-height:none!important;min-height:0!important;overflow:hidden!important}'+
'.ptr-hasrow>[class*="MobileStickyCTA-module"][class*="__prices"]{flex:none!important;width:auto!important;height:auto!important}'+
'.ptrM-ov{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:14px}'+
'.ptrM-md{position:relative;background:#fff;border-radius:14px;max-width:460px;width:100%;max-height:90vh;overflow:auto;padding:22px 20px 18px;box-sizing:border-box;font-family:inherit;color:#111;border-top:6px solid #25345D}'+
'.ptrM-md h3{margin:0 0 4px;font-size:21px;color:#25345D}.ptrM-md .q{margin:0 0 12px;font-weight:700;color:#B31111}.ptrM-md ul{margin:0 0 12px;padding-left:20px}.ptrM-md li{margin:0 0 7px;line-height:1.4}'+
'.ptrM-md .f{font-size:12.5px;color:#555;margin:0 0 14px;line-height:1.4}.ptrM-md .b{display:block;text-align:center;padding:12px;border-radius:8px;font-weight:700;text-decoration:none!important;margin-top:8px}.ptrM-md .b1{background:#B31111;color:#fff!important}.ptrM-md .b2{background:#f1f3f7;color:#25345D!important}'+
'.ptrM-x{position:absolute;top:8px;right:10px;border:0;background:#f2f2f2;border-radius:50%;width:34px;height:34px;font-size:22px;line-height:34px;cursor:pointer;color:#333}';
function css(){if(!document.getElementById('ptr-mbar-css')){var s=document.createElement('style');s.id='ptr-mbar-css';s.textContent=CSS;document.head.appendChild(s);}}
function isVdp(){return /^\/inventory\/[^\/]+-[A-HJ-NPR-Z0-9]{17}\/?$/i.test(location.pathname);}
function veh(){var s=document.querySelectorAll('script[type="application/ld+json"]');for(var i=0;i<s.length;i++){try{var o=JSON.parse(s[i].textContent);if(o&&o['@type']==='Vehicle')return o;}catch(e){}}return null;}
function vinfo(){var v=veh();var isNew=v?/New/i.test(String(v.itemCondition||'')):/^\/inventory\/New-/i.test(location.pathname);
  var mi=null;if(v&&v.mileageFromOdometer){mi=parseInt(v.mileageFromOdometer.value,10);if(isNaN(mi))mi=null;}
  return {ok:isNew||(mi!==null&&mi<=MAXMI),isNew:isNew,known:!!v||isNew};}
function pop(isNew){
  var o=document.createElement('div');o.className='ptrM-ov';
  var q=isNew?'Included on every new vehicle.':'Included on this vehicle. Covers every used vehicle under 75,000 miles.';
  o.innerHTML='<div class="ptrM-md" role="dialog" aria-modal="true" aria-label="The Patriot Pledge"><button class="ptrM-x" aria-label="Close">&times;</button><h3>The Patriot Pledge</h3><p class="q">'+q+' Nothing to sign up for.</p><ul><li><b>Lifetime powertrain protection plan*</b></li><li><b>10 years</b> of 24/7/365 roadside assistance</li><li><b>1-year maintenance:</b> oil changes, tire rotations and inspections</li><li><b>12-month</b> interior/exterior protection</li><li><b>Delivery included</b> within 100 miles of our dealership</li></ul><p class="f">*Lifetime coverage stays in force when the BG Lifetime Protection Plan service schedule is followed. See the full Pledge for details.</p><a class="b b1" href="/the-patriot-pledge">See the Full Patriot Pledge</a><a class="b b2" href="/ship-your-vehicle-to-your-door">Patriot Delivers: We Deliver Nationwide</a></div>';
  function close(){o.remove();document.removeEventListener('keydown',k);}function k(ev){if(ev.key==='Escape')close();}
  o.addEventListener('click',function(ev){if(ev.target===o||ev.target.className==='ptrM-x')close();});document.addEventListener('keydown',k);document.body.appendChild(o);}
var bar=null,nav=null,raf=0,sig='';
function navEl(){if(nav&&document.body.contains(nav)&&nav.offsetHeight>30)return nav;nav=null;var c=document.querySelectorAll('[class*="NavBar-module"]');for(var i=0;i<c.length;i++){if(c[i].offsetHeight>30){nav=c[i];return nav;}}return null;}
function fill(el,mode,f){
  var s=mode+'|'+location.pathname+'|'+(f?f.ok+'|'+f.isNew:'');
  if(el.getAttribute('data-sig')===s)return el;el.setAttribute('data-sig',s);var bar=el;
  var showP=mode==='srp'||(f&&f.ok);
  var h='';
  if(showP)h+='<button type="button" class="p">'+SH+'<span>Patriot Pledge</span></button>';
  h+='<button type="button" class="g">'+G+'<span><b>3,200+</b> 5<span class="s">&#9733;</span></span></button>';
  h+='<a class="d" href="/ship-your-vehicle-to-your-door">'+TR+'<span>Nationwide Delivery</span></a>';
  bar.innerHTML=h;
  var p=bar.querySelector('.p');
  if(p)p.addEventListener('click',function(){if(mode==='srp'){var b=document.querySelector('.ptrB .ptrB-p');if(b){b.click();return;}}pop(mode==='vdp'?f.isNew:true);});
  bar.querySelector('.g').addEventListener('click',function(){var a=document.querySelector(mode==='vdp'?'a.ptr5.vdp':'.ptr5.bn.srp');if(a)a.click();else location.href='/car-delivery-reviews';});
  return bar;}
function build(mode,f){css();if(!bar||!document.body.contains(bar)){bar=document.createElement('div');bar.id='ptr-mbar';document.body.appendChild(bar);}return fill(bar,mode,f);}
var row=null;
function rowIn(cta,f){css();if(!row){row=document.createElement('div');row.id='ptr-mrow';}if(row.parentNode!==cta||cta.lastChild!==row){cta.appendChild(row);}cta.classList.add('ptr-hasrow');row.style.display='';fill(row,'vdp',f);}
function hide(){if(bar)bar.classList.remove('on');if(row)row.style.display='none';}
function locked(){var m=document.querySelectorAll('[class*="MobileMenu-module"][class*="__dialog"]');for(var i=0;i<m.length;i++){if(m[i].offsetHeight>100)return true;}return false;}
function upd(){raf=0;
  if(window.innerWidth>=1024){hide();return;}
  if(locked()){if(bar)bar.classList.remove('on');return;}
  var n=navEl();var nb=n?Math.max(0,Math.round(n.getBoundingClientRect().bottom)):0;
  if(isVdp()){
    var f=vinfo();if(!f.known){hide();return;}
    var cta=(function(){var l=document.querySelectorAll('[class*="MobileStickyCTA-module"][class*="__mobileCTA"]');return l.length?l[l.length-1]:null;})();
    if(cta){if(bar)bar.classList.remove('on');rowIn(cta,f);if(n&&getComputedStyle(cta).position==='sticky'){var tv=nb+'px';if(cta.style.top!==tv)cta.style.setProperty('top',tv,'important');}return;}
    if(row)row.style.display='none';
    var b=build('vdp',f);b.style.top=nb+'px';b.classList.toggle('on',window.scrollY>200);
    return;}
  var strip=document.querySelector('.ptr5.ptrB');
  if(!strip){hide();return;}
  var b2=build('srp',null);b2.style.top=nb+'px';
  b2.classList.toggle('on',strip.getBoundingClientRect().bottom<nb+4);}
function q(){if(!raf)raf=requestAnimationFrame(upd);}
window.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(q);
q();setTimeout(q,1500);
try{new MutationObserver(q).observe(document.body,{attributes:true,attributeFilter:['style','class']});new MutationObserver(q).observe(document.documentElement,{attributes:true,attributeFilter:['style']});}catch(e){}
})();

}catch(e){try{console.warn('PTR module 10982',e)}catch(_){}}
/* [10989] */
try{
(function(){
var MINV=1e9;
var CSS=
/* #2 Ask AI: compact round icon */
'[class*="FloatingChatButton-module"][class*="__floatingChatButton"]{width:auto!important;min-width:0!important;max-width:none!important;padding:0!important;border-radius:50%!important;background:transparent!important;box-shadow:none!important;border:0!important}'+
'[class*="FloatingChatButton-module"][class*="__floatingChatButton"] [class*="__textCtn"]{display:none!important}'+
'[class*="FloatingChatButton-module"][class*="__floatingChatButton"] [class*="__iconCtn"]{width:54px!important;height:54px!important;border-radius:50%!important;box-shadow:0 3px 12px rgba(0,0,0,.28)!important;margin:0!important}'+
'[class*="FloatingChatButton-module"][class*="__floatingChatButton"] [class*="__iconCtn"] svg{width:28px!important;height:28px!important}'+
'@media(max-width:1023px){[class*="FloatingChatButton-module"][class*="__floatingChatButton"] [class*="__iconCtn"]{width:46px!important;height:46px!important}[class*="FloatingChatButton-module"][class*="__floatingChatButton"] [class*="__iconCtn"] svg{width:24px!important;height:24px!important}}'+
/* #3 mobile SRP: three trust boxes in one short row */
'@media(max-width:820px){'+
 'html body .ptr5.ptrB.ptrB{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important;overflow:visible!important;margin:2px 0 8px!important;padding:0!important}'+
 'html body .ptr5.ptrB>.ptr5.bn,html body .ptr5.ptrB>.ptrB-c{grid-column:auto!important;flex:none!important;width:auto!important;min-width:0!important;min-height:0!important;height:auto!important;padding:7px 3px!important;margin:0!important;border-width:1.5px!important;border-radius:8px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;text-align:center!important;box-shadow:none!important;line-height:1.15!important}'+
 'html body .ptr5.ptrB>.ptr5.bn .ptr5-s{display:none!important}html body .ptr5.ptrB>.ptr5.bn .ptr5-g{width:16px!important;height:16px!important}'+
 'html body .ptr5.ptrB>.ptr5.bn .ptr5-t{font-size:11.5px!important;font-weight:800!important;letter-spacing:0!important}'+
 'html body .ptr5.ptrB>.ptrB-c{font-size:11.5px!important;font-weight:800!important}html body .ptr5.ptrB>.ptrB-c svg{width:17px!important;height:17px!important}html body .ptr5.ptrB>.ptrB-c small{display:none!important}html body .ptr5.ptrB>.ptrB-c .i{display:none!important}'+
'}'+
/* #6 SRP cards: no stretched dead space */
'@media(min-width:821px){[class*="Inventory-module"][class*="__vehiclesListContent"]{align-items:start!important}}'+
/* #7 VDP view counter card hidden until script decides */
'[class*="ViewCountCard-module"][class*="__viewCount"]:not(.ptr-vc-ok){display:none!important}';
CSS+='.ptr-mi{font-size:14px;font-weight:600;color:#555;margin:2px 0 6px;line-height:1.2}@media(max-width:820px){.ptr-mi{font-size:13.5px}}';var st=document.createElement('style');st.id='ptr-ux-css';st.textContent=CSS;document.head.appendChild(st);
function vc(){
  var c=document.querySelectorAll('[class*="ViewCountCard-module"][class*="__viewCount"]');
  for(var i=0;i<c.length;i++){var n=parseInt((c[i].textContent.match(/(\d[\d,]*)/)||['','0'])[1].replace(/,/g,''),10);
    var card=c[i].closest('[class*="VDPCard-module"][class*="__vdpCard"]')||c[i];
    if(n>=MINV){c[i].classList.add('ptr-vc-ok');card.style.display='';}else{card.style.display='none';}}
}
var RX=/^\s*Make (?:us )?an Offer\s*$/i,NEW='Questions on Price?';RX=/(?!)/;
function relabel(){
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,l=[];
  var TX={'No trade-in required, but top dollar given each time':'No trade-in required, but we make a fair, competitive offer on every trade'};
  while((n=w.nextNode())){if(RX.test(n.nodeValue)){if(!(n.parentElement&&n.parentElement.closest('[aria-label="Vehicle Card"],.ptrL-md')))l.push(n);}else{var tk=n.nodeValue.trim();if(TX[tk])n.nodeValue=n.nodeValue.replace(tk,TX[tk]);}}
  for(var i=0;i<l.length;i++){l[i].nodeValue=NEW;var b=l[i].parentElement&&l[i].parentElement.closest('a,button');if(b&&RX.test(b.getAttribute('aria-label')||''))b.setAttribute('aria-label',NEW);}
}
var DM={'Make an offer for this vehicle':'Questions on price?','Your offer':'Have a price in mind? (optional)','Offer':'Your price','Submit offer':'Send','Your Offer ($) *':'Your Price ($) *','Send My Offer':'Send'};
function dlg(){
  var ds=document.querySelectorAll('dialog,[role=dialog]');
  for(var i=0;i<ds.length;i++){var d=ds[i];if(!d.offsetHeight)continue;var tx=d.textContent;if(!/offer for this vehicle|Questions on price\?/i.test(tx))continue;
    var w=document.createTreeWalker(d,NodeFilter.SHOW_TEXT),n,hit=0;
    while((n=w.nextNode())){var k=n.nodeValue.trim();if(DM[k]){n.nodeValue=n.nodeValue.replace(k,DM[k]);hit=1;}}
    var ins=d.querySelectorAll('input[placeholder="Offer"]');for(var j=0;j<ins.length;j++){ins[j].placeholder='Your price';hit=1;}
  }
}
function vehOf(c){var k=Object.keys(c).find(function(x){return x.indexOf('__reactFiber')===0;});var f=k&&c[k],n=0;
  while(f&&n<20){var p=f.memoizedProps;if(p&&p.vehicle&&typeof p.vehicle==='object'&&('odometer' in p.vehicle))return p.vehicle;f=f.return;n++;}return null;}
function miles(){
  var cs=document.querySelectorAll('[aria-label="Vehicle Card"]');
  for(var i=0;i<cs.length;i++){var c=cs[i];var a=c.querySelector('a[href*="/inventory/"]');var href=a?a.getAttribute('href'):'';
    var ex=c.querySelector('.ptr-mi');
    if(ex&&c.__ptrMi===href&&ex.parentNode)continue; /* 12/18/2026 speed: card already labeled for this vehicle */
    var v=vehOf(c);if(!v)continue;c.__ptrMi=href;var od=parseInt(v.odometer,10);var cond=String(v.car_condition||v.condition||'');
    var isNew=/\/inventory\/New-/i.test(href)||/^new/i.test(cond);
    var parts=[isNew?'New':'Used'];
    if(!isNew&&od>0)parts.push(od.toLocaleString('en-US')+' miles');
    if(v.stock_number)parts.push('Stock #'+v.stock_number);
    var txt=parts.join(' \u00b7 ');
    if(ex){if(ex.textContent!==txt)ex.textContent=txt;continue;}
    var h=c.querySelector('h4,h3,h2');if(!h||!h.parentNode)continue;
    var d=document.createElement('div');d.className='ptr-mi';d.textContent=txt;h.parentNode.insertBefore(d,h.nextSibling);}
}
function equal(){
  var cs=[].slice.call(document.querySelectorAll('[aria-label="Vehicle Card"]'));var pcs=[];
  if(window.innerWidth<821&&!equal.d)return; /* 12/18/2026 speed: phones never equalize, skip the card scan */
  for(var i=0;i<cs.length;i++){var pc=cs[i].querySelector('[class*="DetailedPricing-module"][class*="__card"]');pcs.push(pc);if(pc&&pc.__ptrEq){pc.style.minHeight='';pc.__ptrEq=0;}}
  equal.d=0;if(window.innerWidth<821)return;equal.d=1;
  var rows={};for(var j=0;j<cs.length;j++){if(!cs[j].offsetHeight)continue;var k=Math.round(cs[j].getBoundingClientRect().top+window.scrollY);(rows[k]=rows[k]||[]).push(j);}
  for(var r in rows){var ix=rows[r];if(ix.length<2)continue;var hs=ix.map(function(x){return cs[x].offsetHeight;});var mn=Math.min.apply(null,hs);
    var el=hs.filter(function(h){return h<=mn+130;});var tg=Math.max.apply(null,el);
    for(var m=0;m<ix.length;m++){var h=hs[m],pc=pcs[ix[m]];if(pc&&h<tg&&h<=mn+130){pc.style.minHeight=(pc.offsetHeight+(tg-h))+'px';pc.__ptrEq=1;}}}
}
var t=0;function go(){t=0;try{vc();relabel();dlg();}catch(e){}try{miles();}catch(e){}try{equal();}catch(e){}}
function q(){if(!t)t=setTimeout(go,300);}
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(q);
/* page changes come from the shared PTR scheduler (tag 10925) */
q();window.addEventListener('resize',q);setTimeout(q,1200);
})();

}catch(e){try{console.warn('PTR module 10989',e)}catch(_){}}
/* [10994] */
try{
(function(){
var MIN=50,W=['Popular!','Hot!','In High Demand!'],OFF=Math.floor(Math.random()*3);
/* 1/1/2027: moved from top left to bottom left (Brian) - 360 badge owns the top right. On list cards it sits level with the photo dots, sized so it ends before the first dot. */
var CSS='.ptrHot{position:absolute;top:auto;bottom:12px;left:8px;z-index:4;display:inline-flex;align-items:center;gap:5px;max-width:calc(100% - 20px);box-sizing:border-box;background:#B31111;color:#fff!important;border-radius:999px;padding:5px 11px 5px 8px;font-family:inherit;font-size:13px;font-weight:800;line-height:1.15;box-shadow:0 2px 8px rgba(0,0,0,.3);pointer-events:none;white-space:nowrap}'+
'.ptrHot.vp{z-index:1}@media(min-width:1024px){.ptrHot.vp{font-size:15px;padding:7px 15px 7px 11px;bottom:14px;left:14px}}.ptrHot.vp{bottom:12px}.ptrHot:not(.vp):not(.v):not(.vr){font-size:11px;padding:4px 8px 4px 6px;gap:4px}.ptrHot .w{display:inline-block}.ptrHot .n{font-weight:600;overflow:hidden;text-overflow:ellipsis}'+
'.ptrHot.v{position:relative;top:auto;bottom:auto;left:auto;margin:0 0 12px;font-size:15px;padding:8px 15px 8px 11px;pointer-events:none}'+
'.ptrHot.vr{position:static;inset:auto;margin-left:auto;flex:none;display:inline-flex;align-items:center;gap:6px;height:28px;max-width:none;padding:0 12px 0 9px;font-size:14px;font-weight:800;white-space:nowrap;z-index:auto;animation:ptrRing 2.2s ease-out infinite}'+
'.ptrHot.vr>span:first-child{display:inline-block;transform-origin:50% 90%;animation:ptrFl 1.1s ease-in-out infinite}'+
'@keyframes ptrFl{0%,100%{transform:scale(1) rotate(0)}30%{transform:scale(1.18) rotate(-6deg)}60%{transform:scale(.95) rotate(5deg)}}@keyframes ptrRing{0%{box-shadow:0 0 0 0 rgba(179,17,17,.45)}70%,100%{box-shadow:0 0 0 9px rgba(179,17,17,0)}}'+
'@media(prefers-reduced-motion:reduce){.ptrHot.vr,.ptrHot.vr>span{animation:none}}.ptrHot-rw{display:flex;justify-content:flex-end;margin:0 0 10px}.ptrHot-rw.m{justify-content:center}[data-ptr-fit] [class*="SideScroller-module"][class*="__chevron"],[class*="VdpBadgeRow-module"]:has(.ptrHot.vr) [class*="SideScroller-module"][class*="__chevron"]{display:none!important}[data-ptr-fit] [class*="SideScroller-module"][class*="__viewport"],[class*="VdpBadgeRow-module"]:has(.ptrHot.vr) [class*="SideScroller-module"][class*="__viewport"]{-webkit-mask-image:none!important;mask-image:none!important}.ptrHot-rw.m .ptrHot.vr{margin:0}'+
'@media(max-width:820px){.ptrHot{font-size:12px;padding:4px 9px 4px 7px;bottom:10px;left:8px}.ptrHot.vp{bottom:10px}.ptrHot.v{font-size:14px;padding:7px 13px 7px 10px;margin:4px 0 10px}}';
var st=document.createElement('style');st.id='ptr-hot-css';st.textContent=CSS;document.head.appendChild(st);
var C={};
function parse(s){var o={};String(s||'').split(',').forEach(function(p){var a=p.split(':');if(a.length===2){var n=parseInt(a[1],10);if(n>=MIN)o[a[0].toUpperCase()]=n;}});return o;}
function topN(o,n){var r={};Object.keys(o).sort(function(x,y){return o[y]-o[x];}).slice(0,n).forEach(function(k){r[k]=o[k];});return r;}
function get(k){var s=window[k]||'';if(!C[k]||C[k].s!==s)C[k]={s:s,m:topN(parse(s),k==='__ptrViewsNew'?40:35)};return C[k].m;}
function map(){return {u:get('__ptrViews'),n:get('__ptrViewsNew')};}
function isNewPath(u){return /\/inventory\/New-/i.test(String(u||''));}
function look(m,v,nw){return nw?(m.n[v]||0):(m.u[v]||0);}
function vinOf(u){var m=String(u||'').split('?')[0].match(/([A-HJ-NPR-Z0-9]{17})\/?$/i);return m?m[1].toUpperCase():null;}
function fmt(n){return n.toLocaleString('en-US');}
function badge(n,k,v,nw){var b=document.createElement('div');b.className='ptrHot'+(v?' v':'');b.setAttribute('data-k',k);
  b.innerHTML='<span aria-hidden="true">&#128293;</span><span class="n">'+fmt(Math.floor(n/10)*10)+'+ Recent Views</span>';return b;}
function srp(m){
  var cs=document.querySelectorAll('[aria-label="Vehicle Card"]');
  for(var i=0;i<cs.length;i++){var c=cs[i];var a=c.querySelector('a[href*="/inventory/"]');var v=a&&vinOf(a.getAttribute('href'));
    var host=c.firstElementChild;if(!host)continue;var ex=host.querySelector(':scope > .ptrHot');
    var nw=a&&isNewPath(a.getAttribute('href'));var n=v&&look(m,v,nw);
    if(!n){if(ex)ex.remove();continue;}
    if(ex&&ex.getAttribute('data-vin')===v)continue;if(ex)ex.remove();
    if(getComputedStyle(host).position==='static')host.style.position='relative';
    var b=badge(n,i,false,nw);b.setAttribute('data-vin',v);host.appendChild(b);}
}
function photoHost(){
  var m=document.querySelector('main')||document.body;var es=m.querySelectorAll('span,p,div');
  for(var i=0;i<es.length;i++){var e=es[i];if(e.children.length||!e.offsetHeight)continue;if(!/^\s*\d+\s*\/\s*\d+\s*$/.test(e.textContent))continue;
    var h=e.offsetParent;while(h&&h.getBoundingClientRect().width<200)h=h.offsetParent;if(h&&h!==document.body&&h.getBoundingClientRect().height>120)return h;}
  var im=m.querySelectorAll('img');for(var j=0;j<im.length;j++){var r=im[j].getBoundingClientRect();if(r.width>250&&r.height>150){var a=im[j].parentElement;while(a&&a!==m&&getComputedStyle(a).position==='static')a=a.parentElement;if(a&&a!==m)return a;}}
  return null;}
function fitR(b,row){b.style.cssText='';var fs=parseFloat(getComputedStyle(b).fontSize)||14;
  function avail(){var g=parseFloat(getComputedStyle(row).columnGap)||8,w=row.clientWidth;[].forEach.call(row.children,function(c){if(c!==b)w-=c.offsetWidth+g;});return Math.floor(w);}
  while(b.offsetWidth>avail()&&fs>12){fs-=.5;b.style.fontSize=fs+'px';if(fs<13){b.style.padding='0 9px 0 7px';b.style.height='26px';}}
  /* still too wide (small phones): same row, text on two lines */
  if(b.offsetWidth>avail()){b.style.whiteSpace='normal';b.style.height='auto';b.style.padding='4px 10px 4px 8px';b.style.lineHeight='1.15';b.style.maxWidth=avail()+'px';b.style.borderRadius='14px';}
  return true;}
var rzT=0;window.addEventListener('resize',function(){clearTimeout(rzT);rzT=setTimeout(function(){var b=document.querySelector('.ptrHot.vr');if(!b)return;var w=b.closest('.ptrHot-rw');if(w)w.remove();else b.remove();try{vdp(map());}catch(e){}},250);});
function vdp(m){
  var v=vinOf(location.pathname);var old=document.querySelectorAll('.ptrHot.v,.ptrHot.vp,.ptrHot.vr');
  var nw=isNewPath(location.pathname);var n=v&&look(m,v,nw);
  if(!n||!/^\/inventory\//.test(location.pathname)){for(var j=0;j<old.length;j++)(old[j].closest('.ptrHot-wrap')||old[j]).remove();return;}
  for(var k=0;k<old.length;k++){if(old[k].getAttribute('data-vin')!==v)(old[k].closest('.ptrHot-wrap')||old[k]).remove();}
  if(document.querySelector('.ptrHot.vr[data-vin="'+v+'"]'))return;for(var q=0;q<old.length;q++)if(old[q].isConnected&&!old[q].classList.contains('vr'))(old[q].closest('.ptrHot-wrap')||old[q]).remove();
  /* 1/1/2027 (Brian): off the photo. Used cars: right side of the Carfax row. New cars (no Carfax row): its own row, right-aligned, above the price box. */
  var rb=badge(n,1,false,nw);rb.classList.add('vr');var rn=rb.querySelector('.n');if(rn)rn.textContent='This Vehicle has '+rn.textContent;rb.setAttribute('data-vin',v);
  var row=document.querySelector('[class*="VdpBadgeRow-module"] [class*="SideScroller-module"][class*="__ctn"]');
  /* 1/1/2027: beside Carfax on every screen size; fitR shrinks the pill's text to fit the space left in the row.
     Only if it can't fit even at 11px does it drop to its own centered row above the price box. */
  var ph2=false;
  if(row){row.style.width='100%';row.appendChild(rb);var brow=row.closest('[class*="VdpBadgeRow-module"]');if(brow)brow.setAttribute('data-ptr-fit','1');if(!fitR(rb,row)){ph2=true;}else return;}
  var info=document.querySelector('[class*="SingleCTA-module"][class*="__vehicleInfo"]');
  var pc=info&&[].slice.call(info.children).find(function(c){return /MSRP|PATRIOT PRICE|Vehicle Price/i.test(c.innerText||'');});
  if(pc){var rw=document.createElement('div');rw.className='ptrHot-rw ptrHot-wrap'+(ph2?' m':'');rw.appendChild(rb);info.insertBefore(rw,pc);return;}
  return;
  if(true){var ph=photoHost();if(ph){if(getComputedStyle(ph).position==='static')ph.style.position='relative';ph.style.isolation='isolate';var pb=badge(n,1,false,nw);pb.classList.add('vp');pb.setAttribute('data-vin',v);ph.appendChild(pb);return;}}
  var anchor=null,vc=document.querySelector('[class*="ViewCountCard-module"]');
  if(vc)anchor=vc.closest('[class*="VDPCard-module"][class*="__vdpCard"]')||vc;
  if(!anchor){var ctn=document.querySelector('[class*="VehicleDetails-module"][class*="__vdpCardsCtn"]');if(ctn)anchor=ctn.firstElementChild;}
  if(!anchor||!anchor.parentNode)return;
  var wrap=document.createElement('div');wrap.className='ptrHot-wrap';wrap.style.cssText='display:block';
  var b=badge(n,1,true,nw);b.setAttribute('data-vin',v);wrap.appendChild(b);
  anchor.parentNode.insertBefore(wrap,anchor);
}
function clipV(){var bs=document.querySelectorAll('.ptrHot.vp');if(!bs.length)return;
  var cover=0,els=document.querySelectorAll('[class*="MobileStickyCTA-module"][class*="__mobileCTA"],[class*="NavBar-module"],#ptr-vmini.on');
  for(var i=0;i<els.length;i++){var e=els[i];if(!e.offsetHeight)continue;var cs=getComputedStyle(e);if(cs.position!=='fixed'&&cs.position!=='sticky')continue;var r=e.getBoundingClientRect();if(r.height>0&&r.height<260&&r.top>=-5&&r.top<200&&r.bottom>cover)cover=r.bottom;}
  for(var j=0;j<bs.length;j++){var b=bs[j],br=b.getBoundingClientRect();var o=cover-br.top;
    if(o<=0){b.style.clipPath='';b.style.webkitClipPath='';b.style.visibility='';}
    else if(o>=br.height){b.style.visibility='hidden';}
    else{var c='inset('+Math.ceil(o)+'px 0 0 0)';b.style.clipPath=c;b.style.webkitClipPath=c;b.style.visibility='';}}
}
var cr=0;function cq(){if(!cr)cr=requestAnimationFrame(function(){cr=0;clipV();});}
window.addEventListener('scroll',cq,{passive:true});window.addEventListener('resize',cq);
/* 1/1/2027 (Brian): vehicle pages only, no longer on inventory-list cards; label "shopper views". */
function go(){t=0;try{var m=map();if(!window.__ptrViews&&!window.__ptrViewsNew)return;[].forEach.call(document.querySelectorAll('[aria-label="Vehicle Card"] .ptrHot'),function(x){x.remove();});vdp(m);clipV();}catch(e){}}
var t=0;function q(){if(!t)t=setTimeout(go,250);}
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(q);
/* page changes come from the shared PTR scheduler (tag 10925) */
q();setTimeout(q,1500);
})();

}catch(e){try{console.warn('PTR module 10994',e)}catch(_){}}
/* [11012] */
try{
(function(){
if(window.__ptrHLon)return;window.__ptrHLon=1;
var M={
'/wheel-alignment-tulsa-ok':'/alineacion-y-balanceo-tulsa',
'/car-ac-repair-tulsa-ok':'/aire-acondicionado-de-carro-tulsa',
'/steering-suspension-repair-tulsa-ok':'/suspension-de-carro-tulsa',
'/used-chevy-silverado-1500-tulsa-ok':'/silverado-usada-tulsa',
'/used-ford-f-150-tulsa-ok':'/ford-f150-usada-tulsa',
'/used-gmc-sierra-1500-tulsa-ok':'/gmc-sierra-usada-tulsa',
'/used-ram-1500-tulsa-ok':'/ram-1500-usada-tulsa',
'/free-delivery-okc-metro':'/carros-con-entrega-en-oklahoma-city',
'/cdjr-dealer-broken-arrow-ok':'/carros-usados-cerca-de-broken-arrow',
'/cdjr-dealer-service-jenks-ok':'/carros-usados-cerca-de-jenks',
'/cdjr-dealer-service-bixby-ok':'/carros-usados-cerca-de-bixby',
'/cdjr-dealer-service-sand-springs-ok':'/carros-usados-cerca-de-sand-springs',
'/cdjr-dealer-service-sapulpa-ok':'/carros-usados-cerca-de-sapulpa',
'/cdjr-dealer-service-glenpool-ok':'/carros-usados-cerca-de-glenpool',
'/cdjr-dealer-service-catoosa-ok':'/carros-usados-cerca-de-catoosa',
'/cdjr-dealer-service-claremore-ok':'/carros-usados-cerca-de-claremore',
'/cdjr-dealer-service-collinsville-ok':'/carros-usados-cerca-de-collinsville',
'/cdjr-dealer-service-coweta-ok':'/carros-usados-cerca-de-coweta',
'/cdjr-dealer-service-skiatook-ok':'/carros-usados-cerca-de-skiatook',
'/dodge-hornet-research-hub':'/dodge-hornet-tulsa',
'/jeep-wrangler-research-hub':'/jeep-wrangler-nuevo-tulsa',
'/ram-1500-research-hub':'/ram-1500-nueva-tulsa',
'/ram-2500-research-hub':'/ram-2500-nueva-tulsa',
'/ram-3500-research-hub':'/ram-3500-nueva-tulsa',
'/jeep-compass-research-hub':'/jeep-compass-nuevo-tulsa',
'/jeep-grand-wagoneer-research-hub':'/jeep-grand-wagoneer-nueva-tulsa',
'/dodge-charger-research-hub':'/dodge-charger-nuevo-tulsa',
'/chrysler-pacifica-research-hub':'/chrysler-pacifica-nueva-tulsa',
'/patriot-customs-tulsa-ok':'/patriot-customs-tulsa',
'/jeep-accessories-tulsa-ok':'/accesorios-jeep-tulsa',
'/ram-truck-accessories-tulsa-ok':'/accesorios-ram-tulsa',
'/mopar-parts-tulsa-ok':'/refacciones-mopar-tulsa',
'/trailer-hitch-installation-tulsa-ok':'/instalacion-de-enganche-tulsa',
'/jeep-truck-lift-kits-tulsa-ok':'/kits-de-levantamiento-tulsa',
'/oil-change-tulsa-ok':'/cambio-de-aceite-tulsa',
'/brake-repair-tulsa-ok':'/frenos-tulsa',
'/tires-tulsa-ok':'/llantas-tulsa',
'/remote-start-installation-tulsa-ok':'/arranque-remoto-tulsa',
'/fleet-commercial-vehicle-service-tulsa-ok':'/servicio-de-flotillas-tulsa',
'/used-trucks-tulsa-ok':'/trocas-usadas-tulsa',
'/service-center-tulsa-ok':'/servicio-en-espanol-tulsa',
'/used-cars-owasso-ok':'/carros-usados-cerca-de-owasso',
'/car-battery-replacement-tulsa-ok':'/bateria-de-carro-tulsa',
'/check-engine-light-diagnosis-tulsa-ok':'/luz-check-engine-tulsa',
'/transmission-service-repair-tulsa-ok':'/servicio-de-transmision-tulsa',
'/used-jeeps-tulsa-ok':'/jeeps-usados-tulsa',
'/the-patriot-pledge':'/garantia-de-por-vida-compromiso-patriot',
'/jeep-wrangler-vs-gladiator-tulsa-ok':'/jeep-wrangler-vs-gladiator',
'/dodge-durango-tulsa-ok':'/dodge-durango-nueva-tulsa',
'/jeep-gladiator-tulsa-ok':'/jeep-gladiator-nuevo-tulsa',
'/jeep-grand-cherokee-tulsa-ok':'/jeep-grand-cherokee-nuevo-tulsa',
'/research-hub':'/centro-de-investigacion',
'/ship-your-vehicle-to-your-door':'/envios-de-carros-a-otros-estados'
};
var SAME=['/','/service','/parts','/pre-qualify','/directions','/service-specials','/trade-valuation','/cars/3rd-row-seating','/cars/all-inventory','/cars/customs','/cars/like-new','/cars/luxury','/cars/new-inventory','/cars/new-jeep-cherokee','/cars/new-ram-1500','/cars/new-sedans','/cars/new-specials','/cars/new-suvs','/cars/sport','/cars/under-10k','/cars/under-20k','/cars/used-cars','/cars/used-inventory','/cars/used-specials','/cars/used-suvs','/cars/used-trucks'];
var EN='https://gopatriottulsa.com',ES='https://vamospatriot.com';
function pair(p){
 var es=location.hostname.indexOf('vamospatriot')>-1;
 if(p.indexOf('/inventory/')===0||SAME.indexOf(p)>-1)return [p,p];
 if(es){for(var k in M){if(M[k]===p)return [k,p];}return null;}
 return M[p]?[p,M[p]]:null;
}
function add(l,h){var e=document.createElement('link');e.rel='alternate';e.hreflang=l;e.href=h;e.setAttribute('data-ptr-hl','1');document.head.appendChild(e);}

function sw(a){
 try{
  var es=location.hostname.indexOf('vamospatriot')>-1;
  var other=es?/^https?:\/\/(www\.)?gopatriottulsa\.com/i:/^https?:\/\/(www\.)?vamospatriot\.com/i;
  var base=es?EN:ES;
  var target=a?base+(es?a[0]:a[1]):base+'/';
  var as=document.querySelectorAll('a[href]');
  for(var i=0;i<as.length;i++){
   var el=as[i],h=el.getAttribute('href')||'';
   var root=el.getAttribute('data-ptr-sw');
   if(!root){var t=h.replace(/\/+$/,'');if(!other.test(h)||t.replace(other,'')!=='')continue;el.setAttribute('data-ptr-sw','1');}
   if(el.getAttribute('href')!==target)el.setAttribute('href',target);
   el.setAttribute('hreflang',es?'en-US':'es-US');el.setAttribute('lang',es?'en':'es');
  }
 }catch(e){}
}
function run(){
 try{
  var p=location.pathname.replace(/\/+$/,'')||'/';
  var a0=pair(p);sw(a0);
  if(p===window.__ptrHLp)return;window.__ptrHLp=p;
  var o=document.querySelectorAll('link[data-ptr-hl]');for(var i=0;i<o.length;i++)o[i].parentNode.removeChild(o[i]);
  var a=pair(p);if(!a)return;
  add('en-US',EN+a[0]);add('es-US',ES+a[1]);add('x-default',EN+a[0]);
 }catch(e){}
}
run();if(window.ptrReg)window.ptrReg(run);else (window.__ptrQ=window.__ptrQ||[]).push(run);
})();

}catch(e){try{console.warn('PTR module 11012',e)}catch(_){}}
/* [11355] */
try{
(function(){
if(window.__ptrSrch)return;window.__ptrSrch=1;
/* PTR Smart search routing (12/12/2026): "new X" -> New SRP, "used/pre-owned X" -> Used SRP,
   and a plain search started from the New or Used SRP stays in New or Used. Specials words are left to tag 11342. */
var prevPath=location.pathname,ctx='',lastQ='',since=0,done='';
function ctxOf(p){if(p.indexOf('/cars/new-')===0)return 'new';if(p.indexOf('/cars/used-')===0)return 'used';return '';}
ctx=ctxOf(prevPath);
function parse(q){
  var s=' '+String(q||'').toLowerCase().replace(/[^a-z0-9\-\s]+/g,' ').replace(/\s+/g,' ')+' ';
  if(/ (special|specials|deal|deals) /.test(s))return null;
  var cond='';
  if(/ (used|pre-owned|pre owned|preowned|second hand) /.test(s))cond='used';
  else if(/ (new|brand new) /.test(s))cond='new';
  var rest=s.replace(/ (brand new|pre-owned|pre owned|preowned|second hand|used|new) /g,' ').replace(/ (brand new|pre-owned|pre owned|preowned|second hand|used|new) /g,' ').replace(/\s+/g,' ').trim();
  return {cond:cond,rest:rest};
}
var SORTS={'new':['Savings','savings'],'used':['Price','price']};
function target(cond,rest){var so=SORTS[cond];var f=encodeURIComponent(JSON.stringify({sortBy:{option:{label:so[0],value:so[1],type:'value'},direction:'desc'},appliedFilters:{}}));return '/cars/'+cond+'-inventory?'+(rest?'search='+encodeURIComponent(rest).replace(/%20/g,'+')+'&':'')+'filters='+f;}
function go(u){try{var i=document.activeElement;if(i&&i.blur)i.blur();}catch(e){}
  try{if(window.next&&window.next.router){window.next.router.replace(u);return;}}catch(e){}location.replace(u);}
function tick(){
  var p=location.pathname,q='';try{q=new URLSearchParams(location.search).get('search')||'';}catch(e){}
  var arrived=false;
  if(p!==prevPath){arrived=true;if(p!=='/inventory'){ctx=ctxOf(p);}else{/* keep ctx of page the search came from */}
    if(prevPath!=='/inventory'&&p==='/inventory'){ctx=ctxOf(prevPath);}prevPath=p;}
  if(!q){lastQ='';return;}
  if(q!==lastQ){lastQ=q;since=Date.now();if(!arrived)return;}
  var key=p+'|'+q;if(done===key)return;
  var r=parse(q);if(!r)return;
  var cur=ctxOf(p),inv=(p==='/inventory');
  if(!inv&&!cur)return;
  var want=r.cond;
  if(inv&&!want)want=ctx;
  if(!want)return;
  if(!inv&&want===cur)return;
  /* typing live in an SRP box: wait until the shopper pauses */
  if(!arrived){var a=document.activeElement;var typing=a&&/^(INPUT|TEXTAREA)$/.test(a.tagName);if(Date.now()-since<(typing?1500:600))return;}
  done=key;go(target(want,r.rest));
}
ptrBurst(tick,250);
})();

}catch(e){try{console.warn('PTR module 11355',e)}catch(_){}}
/* [11358] */
try{
(function(){if(window.__ptrSP)return;window.__ptrSP=1;
var st=document.createElement('style');st.textContent='#ptrSP{display:flex;align-items:baseline;gap:6px;margin-top:2px;cursor:pointer;line-height:1.1}#ptrSP b{color:#B31111;font-weight:800;font-size:1.15rem}#ptrSP small{color:#B31111;font-size:.72rem;font-weight:600;text-decoration:underline;white-space:nowrap}';document.head.appendChild(st);
function pay(p){var sp=(p.textContent.match(/\$[\d,]+/)||[''])[0],L=[].slice.call(document.querySelectorAll('[class*="__pricingDisplay"]')).filter(function(x){return !x.closest('[class*="PrintableVehicleCard"]')&&x.closest('[class*="VehicleDetails"]')&&x.getBoundingClientRect().height>0;});for(var i=0;i<L.length;i++){var pd=L[i],pm=(pd.textContent.replace(/\s/g,'').match(/PATRIOTPRICE(\$[\d,]+)/i)||[])[1];if(sp&&pm&&pm!==sp)continue;if(pd.classList.contains('ptrBD-cash')){var t=pd.querySelector('.ptrBD-tot'),mm=t&&t.textContent.match(/\$[\d,]+/g);return mm?'C'+mm[mm.length-1]:'';}var e=pd.querySelector('.ptrBD-pay')||pd.querySelector('.ptrP-lab');if(!e)return '';var m=e.textContent.replace(/\s/g,'').match(/\$[\d,]+\/mo/);return m?m[0]:'';}return '';}
function run(){if(location.pathname.indexOf('/inventory/')!==0)return;var p=(function(){var l=document.querySelectorAll('[class*="MobileStickyCTA"][class$="__price"]');return l.length?l[l.length-1]:null;})();if(!p)return;var v=pay(p),x=document.getElementById('ptrSP');if(!v){if(x)x.remove();return;}
if(!x||x.parentNode!==p){if(x)x.remove();x=document.createElement('div');x.id='ptrSP';x.setAttribute('role','button');x.onclick=function(){var pr=[].slice.call(document.querySelectorAll('.ptrBD-cash .ptrBD-pmr')).filter(function(z){return z.getBoundingClientRect().height>0;})[0];if(pr){pr.scrollIntoView({block:'center',behavior:'smooth'});return;}var b=document.querySelector('[class*="__pricingDisplay"] .ptrP-btn')||document.querySelector('.ptrP-btn');if(b)b.click();try{gtag('event','ptr_sticky_pay_click');}catch(e){}};p.appendChild(x);}
var cs=v.charAt(0)==='C',h=cs?'<b>'+v.slice(1)+'</b><small>cash \u00b7 change</small>':'<b>'+v+'</b><small>est. \u00b7 change</small>';if(x.__h!==h){x.innerHTML=h;x.__h=h;}}
if(window.ptrReg)window.ptrReg(run);else (window.__ptrQ=window.__ptrQ||[]).push(run);run();})();

}catch(e){try{console.warn('PTR module 11358',e)}catch(_){}}
/* [11360] */
try{
(function(){if(window.__ptrS2)return;window.__ptrS2=1;
function __okP(p){return /^\/(inventory|cars\/[^/]+)$/.test(p)||!!(window.__ptrSXok&&window.__ptrSXok(p));}
/* PTR Search helpers (12/13/2026): 1) shopper words -> real filters (minivan, sedan, SUV, truck, cargo van, hybrid/4xe, diesel, under $25k)
   2) no-results page: close matches + "text me when one comes in" (asks contact once, uses saved contact if given)  3) "Shop by monthly payment" on SRPs */
function srp(){var p=location.pathname;return p==='/inventory'||/^\/cars\/(new|used)-inventory$/.test(p)||/^\/cars\/[a-z0-9-]+$/.test(p);}
function qs(k){try{return new URLSearchParams(location.search).get(k)||'';}catch(e){return '';}}
function filt(){try{return JSON.parse(qs('filters')||'{}')||{};}catch(e){return {};}}
function go(u){try{if(window.next&&window.next.router){window.next.router.replace(u);return;}}catch(e){}location.replace(u);}
function url(search,F,pp){var p=pp||location.pathname;if(!__okP(p))p='/inventory';return p+'?'+(search?'search='+encodeURIComponent(search).replace(/%20/g,'+')+'&':'')+'filters='+encodeURIComponent(JSON.stringify(F));}
var SYN=[[/\b(mini ?vans?)\b/,'body_subtype','4D Passenger Van'],[/\bcargo vans?\b/,'body_subtype','3D Cargo Van'],[/\b(passenger vans?|vans?)\b/,'category','Van'],[/\b(sedans?)\b/,'category','Sedan'],[/\b(coupes?)\b/,'category','Coupe'],[/\b(suvs?|sport utility)\b/,'category','SUV'],[/\b(trucks?|pickups?|pick ups?)\b/,'category','Truck'],[/\b(4xe|hybrids?|plug ?in|phev)\b/,'fuel_type','Hybrid'],[/\b(diesels?|cummins|ecodiesel)\b/,'fuel_type','Diesel'],[/\b(electric|ev)\b/,'fuel_type','Electric']];
var last='';
function words(){if(!srp())return;var s=qs('search');if(!s)return;var k=location.pathname+'|'+s;if(k===last)return;last=k;
  var t=' '+s.toLowerCase().replace(/\+/g,' ').replace(/[^a-z0-9$ ,.]/g,' ').replace(/\s+/g,' ')+' ',F=filt(),A=F.appliedFilters||{},hit=0;
  SYN.forEach(function(r){var m=t.match(r[0]);if(m){t=t.replace(r[0],' ');A[r[1]]=A[r[1]]||{value:{}};A[r[1]].value[r[2]]=true;hit=1;}});
  /* monthly payment searches: "payment under $500", "used truck under 400 a month", "$450/mo" -> filter on the actual card payment */
  if(/\b(payments?|monthly|a month|per month|month|mo|mnth)\b/.test(t)){var nm=t.match(/\$?\s*(\d{2,4})\s*(?:a|per)?\s*(?:mo|month|monthly|mnth)\b/)||t.match(/\b(?:payments?|monthly)\s*(?:of|under|below|less than|at|around|about|max|up to|is)?\s*\$?\s*(\d{2,4})(?![\d,])/)||t.match(/\b(?:under|below|less than|max|up to|around|about)\s*\$?\s*(\d{2,4})(?![\d,]|\s*k\b)/);if(nm){var mm=+nm[1];if(mm>=50&&mm<=3000){var cp=capFor(mm);A.price={value:[0,cp]};try{sessionStorage.setItem('ptrPayMax',JSON.stringify({m:mm,cap:cp,t:Date.now()}));}catch(e){}t=t.replace(nm[0],' ').replace(/\b(payments?|monthly|a month|per month|month|mo|mnth|under|below|less than|max|up to|around|about|at|of|with|or less)\b/g,' ');hit=1;}}}
  var pm=t.match(/\b(under|below|less than|max|up to)\s*\$?\s*(\d+(?:[.,]\d+)?)\s*(k|thousand)?\b/);if(pm){var n=parseFloat(pm[2].replace(/,/g,''));if(pm[3]||n<1000)n*=1000;if(n>=3000&&n<=500000){A.price={value:[0,Math.round(n)]};t=t.replace(pm[0],' ');hit=1;}}
  var pp='';if(hit){if(/\b(used|pre ?owned|preowned)\b/.test(t)){pp='/cars/used-inventory';t=t.replace(/\b(used|pre ?owned|preowned)\b/g,' ');}else if(/\bnew\b/.test(t)){pp='/cars/new-inventory';t=t.replace(/\bnew\b/g,' ');}}
  if(!hit)return;F.appliedFilters=A;var rest=t.replace(/\b(a|an|the|for|cars?|vehicles?|ones?)\b/g,' ').replace(/\s+/g,' ').trim();try{if(window.gtag)gtag('event','ptr_search_words',{q:s});}catch(e){}go(url(rest,F,pp));}
/* ===== No results ===== */
var ALT={sxt:'GT','300':'Charger',hornet:'Compass','power wagon':'2500','4xe':''};
function noRes(){if(!srp())return;var main=document.querySelector('main');if(!main)return;var box=document.getElementById('ptrNR');
  if(main.querySelector('[aria-label="Vehicle Card"]')){if(box)box.remove();return;}if(box)return; /* cheap check first: cards on the page = nothing to do */
  if(!/don.t have any vehicles that match|no results found|(^|[^\d,])0 vehicles/i.test(main.textContent||''))return;var s=qs('search'),F=filt(),A=F.appliedFilters||{};
  var sug=[],ql=s.toLowerCase();
  Object.keys(ALT).forEach(function(k){if(ql.indexOf(k)>-1){var r=ql.replace(k,ALT[k]).replace(/\s+/g,' ').trim();if(r)sug.push([r,'Try '+r.replace(/\b\w/g,function(c){return c.toUpperCase();})]);}});
  var w=ql.split(/\s+/).filter(Boolean);if(w.length>1)sug.push([w.slice(0,w.length-1).join(' '),'Try '+w.slice(0,w.length-1).join(' ')]);if(w.length>2)sug.push([w.slice(0,2).join(' '),'Try '+w.slice(0,2).join(' ')]);
  var seen={},chips=sug.filter(function(x){if(seen[x[0]])return false;seen[x[0]]=1;return true;}).slice(0,3).map(function(x){return '<a class="c" href="'+url(x[0],{appliedFilters:{}}).replace(/"/g,'&quot;')+'">'+esc(x[1])+'</a>';}).join('');
  if(Object.keys(A).length)chips+='<a class="c" href="'+url(s,{appliedFilters:{}}).replace(/"/g,'&quot;')+'">Clear filters</a>';
  chips+='<a class="c" href="/cars/new-inventory">All new</a><a class="c" href="/cars/used-inventory">All used</a>';
  box=document.createElement('div');box.id='ptrNR';box.innerHTML='<div class="h">No exact match right now. Close matches:</div><form class="sf"><input class="si" placeholder="Search again" value="'+esc(s)+'"><button>Search</button></form><div class="cs">'+chips+'</div><div class="al"><b>Want it when it comes in?</b><div class="t">We\u2019ll text you the day a '+esc(s||'match')+' hits our lot.</div><button type="button" class="ab">Text me when one comes in</button></div>';
  var anchor=main.querySelector('[class*="NoResults"],[class*="noResults"],[class*="emptyState"]')||main.firstElementChild;anchor.parentNode.insertBefore(box,anchor);
  box.querySelector('.sf').onsubmit=function(e){e.preventDefault();var v=box.querySelector('.si').value.trim();if(v)go(url(v,{appliedFilters:{}}));};
  box.querySelector('.ab').onclick=function(){alertForm(s,box.querySelector('.al'));};}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function saved(){try{var v=sessionStorage.getItem('ptrGateV');return (JSON.parse((v?sessionStorage.getItem('ptrBMDv'):localStorage.getItem('ptrBMD'))||'{}')||{}).c||null;}catch(e){return null;}}
function alertForm(q,el){var c=saved();var TC='<div class="tc">By tapping Text Me, I agree to the <a href="/privacy-policy" target="_blank">Privacy Policy</a> and that Patriot Auto Group, and Patriot Auto Group dealers and/or their vendors may use the number provided to make telemarketing calls or texts via automated technology. Carrier charges may apply.</div>';
  if(c){send(q,c);el.innerHTML='<b>\u2713 You\u2019re on the list.</b><div class="t">We\u2019ll text '+esc(c.f)+' when a '+esc(q)+' comes in.</div>';return;}
  el.innerHTML='<b>Text me when one comes in</b><div class="r"><input class="f" placeholder="First name" autocomplete="given-name"><input class="l" placeholder="Last name" autocomplete="family-name"></div><div class="r"><input class="p" type="tel" placeholder="Cell phone" autocomplete="tel"><input class="e" type="email" placeholder="Email" autocomplete="email"></div><div class="er"></div><button type="button" class="ab">Text Me</button>'+TC;
  el.querySelector('.ab').onclick=function(){var g=function(k){return el.querySelector(k).value.trim();},p=g('.p').replace(/\D/g,'').replace(/^1(?=\d{10}$)/,''),c={f:g('.f'),l:g('.l'),p:p,e:g('.e')},er=el.querySelector('.er');
    if(!c.f||!c.l){er.textContent='Enter your first and last name.';return;}if(p.length!==10){er.textContent='Enter a 10-digit cell phone number.';return;}if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c.e)){er.textContent='Enter your email.';return;}
    try{var v=sessionStorage.getItem('ptrGateV'),S=v?sessionStorage:localStorage,K=v?'ptrBMDv':'ptrBMD',d=JSON.parse(S.getItem(K)||'{}')||{};d.c=c;S.setItem(K,JSON.stringify(d));}catch(x){}
    send(q,c);el.innerHTML='<b>\u2713 You\u2019re on the list.</b><div class="t">We\u2019ll text you when a '+esc(q)+' comes in.</div>';};}
function send(q,c){try{if(sessionStorage.getItem('ptrGateV'))return;if(c.f==='Test Brian'&&c.l==='Test Creed'&&localStorage.getItem('ptrNoLead')==='1')return;if(window.gtag)gtag('event','ptr_inventory_alert',{q:q});}catch(x){}
  var fr=document.createElement('iframe');fr.style.cssText='position:fixed;left:-10000px;top:0;width:390px;height:900px;opacity:0;pointer-events:none;border:0';fr.src='/lf-wyd-deal-'+(window.matchMedia('(max-width: 767px)').matches?'m':'d')+'?embed=1';document.body.appendChild(fr);var n=0,clicked=0;
  var iv=setInterval(function(){n++;try{var d=fr.contentWindow.document,w=fr.contentWindow,f=d.querySelector('main form')||d.querySelector('form');if(clicked){if(n>clicked+12){clearInterval(iv);fr.remove();}return;}if(!f||!f.querySelector('input[type=tel]')){if(n>60){clearInterval(iv);fr.remove();}return;}
    var set=Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set,V={'Vehicle':('INVENTORY ALERT: text when one comes in | wants: '+q+' | from search page').slice(0,950),'First Name':c.f,'Last Name':c.l,'Cell Phone':c.p,'Email':c.e};
    [].slice.call(f.querySelectorAll('input')).forEach(function(i){if(i.type==='checkbox'||i.type==='hidden')return;var x=i;while(x.parentElement&&x.parentElement!==f&&x.parentElement.querySelectorAll('input,textarea,select').length===1)x=x.parentElement;var lb=(x.innerText||'').replace(/\*/g,'').replace(/\s+/g,' ').trim()||i.placeholder||'';var val=V[lb];if(val==null)return;set.call(i,val);i.dispatchEvent(new w.Event('input',{bubbles:true}));i.dispatchEvent(new w.Event('change',{bubbles:true}));});
    var b=f.querySelector('button[type=submit]');if(b){b.click();clicked=n;}}catch(e){if(n>60){clearInterval(iv);fr.remove();}}},500);}
/* ===== Shop by monthly payment: filters on the ACTUAL payment each card shows (pay tag 11354) =====
   1) Motive price filter = the most a payment could buy (best rate, longest term) so the list starts small
   2) every card whose shown $/mo is over the budget (or shows no payment) is hidden */
var TIERS=['Excellent','Very Good','Good','Fair','Rebuilding'],APRB=[5.99,6.99,10.24,11.74,18];
function payP(){var d={t:0,m:'%',v:20};try{var s=JSON.parse(localStorage.getItem('ptrPay')||'null');if(s&&s.t>=0&&s.t<5)d=s;}catch(e){}return d;}
function capFor(m){var P=payP(),apr=APRB[P.t],n=P.t===4?72:84,r=apr/1200,pv=m*(1-Math.pow(1+r,-n))/r,mx=P.m==='%'?pv/(1-P.v/100):pv+P.v;return Math.ceil(mx/500)*500;}
function pmS(){try{return JSON.parse(sessionStorage.getItem('ptrPayMax')||'null');}catch(e){return null;}}
function capNow(){var A=filt().appliedFilters||{};return A.price&&A.price.value?+A.price.value[1]:0;}
function pmOn(){var s=pmS();if(!s)return null;if(!__okP(location.pathname))return null;if(capNow()!==s.cap){if(Date.now()-(s.t||0)>8000){try{sessionStorage.removeItem('ptrPayMax');}catch(e){}}return null;}return s;}
/* phones: payment search lives in the trust bar (#ptr-mbar, tag 10982) as a "$ Payment" button that opens a sheet */
function isMob(){return false;} /* 12/13: Brian prefers the in-page bar on phones too */
function applyPay(m){var mx=capFor(m);var F=filt(),A=F.appliedFilters||{};A.price={value:[0,mx]};F.appliedFilters=A;try{sessionStorage.setItem('ptrPayMax',JSON.stringify({m:m,cap:mx,t:Date.now()}));if(window.gtag)gtag('event','ptr_shop_by_payment',{mo:m,max:mx});}catch(e){}go(url(qs('search'),F));}
function clearPay(){pmClear();}
function mpay(){var mb=document.getElementById('ptr-mbar');if(true){var ox=document.getElementById('ptrMP');if(ox)ox.remove();if(mb)mb.classList.remove('ptr-has-mp');return;}var on=__okP(location.pathname);var x=document.getElementById('ptrMP');
  if(!mb||!on){if(x)x.remove();if(mb)mb.classList.remove('ptr-has-mp');return;}if(!mb.classList.contains('ptr-has-mp'))mb.classList.add('ptr-has-mp');
  if(!x||x.parentNode!==mb){if(x)x.remove();x=document.createElement('button');x.type='button';x.id='ptrMP';x.setAttribute('aria-label','Shop by monthly payment');x.onclick=sheet;mb.appendChild(x);}
  var s=pmOn();var h=s?'<b>\u2264$'+s.m.toLocaleString('en-US')+'/mo</b>':'<span class="i">$</span>Payment';if(x.__h!==h){x.__h=h;x.innerHTML=h;}}
function sheet(){var s=pmOn(),P=payP();var o=document.createElement('div');o.id='ptrPS';
  o.innerHTML='<div class="md" role="dialog" aria-label="Shop by monthly payment"><button type="button" class="x" aria-label="Close">\u00d7</button><b class="h">Shop by monthly payment</b><div class="r"><span>$</span><input inputmode="numeric" class="pm" placeholder="450" value="'+(s?s.m:'')+'" aria-label="Monthly payment"><span>/mo</span></div><button type="button" class="go">Show Vehicles</button>'+(s?'<button type="button" class="cl">Clear payment filter</button>':'')+'<div class="n">Uses your '+TIERS[P.t]+' credit and '+(P.m==='%'?P.v+'%':'$'+(+P.v).toLocaleString('en-US'))+' down. Change it with \u201cChange My Payment\u201d on any vehicle.</div></div>';
  document.body.appendChild(o);var close=function(){o.remove();};o.onclick=function(e){if(e.target===o)close();};o.querySelector('.x').onclick=close;
  var inp=o.querySelector('.pm');setTimeout(function(){try{inp.focus();}catch(e){}},50);
  o.querySelector('.go').onclick=function(){var m=+inp.value.replace(/\D/g,'');if(!m)return;close();applyPay(m);};inp.onkeydown=function(e){if(e.key==='Enter')o.querySelector('.go').click();};
  var cl=o.querySelector('.cl');if(cl)cl.onclick=function(){close();clearPay();};}
window.ptrShopPay=sheet;window.ptrPayOn=function(){return pmOn();};
window.ptrShopPay=sheet;window.ptrPayOn=function(){return pmOn();};
function isCash(){try{var v=sessionStorage.getItem('ptrGateV'),d=JSON.parse((v?sessionStorage.getItem('ptrBMDv'):localStorage.getItem('ptrBMD'))||'{}')||{};return !!d.cash;}catch(e){return false;}}
window.ptrIsCash=isCash;
/* 12/14/2026: "I'm Paying Cash" (Build My Deal) turns off shop by payment and clears a payment search */
function cashBar(){var c=document.getElementById('ptrCash'),de=document.documentElement,okp=__okP(location.pathname);if(!okp||!isCash()){if(c)c.remove();de.classList.remove('ptr-cash-on');return false;}
  var s=pmS();if(s){try{sessionStorage.removeItem('ptrPayMax');}catch(e){}if(capNow()===s.cap){clearPay();return true;}}
  var ob=document.getElementById('ptrPB');if(ob)ob.remove();var oa=document.getElementById('ptrPBa');if(oa)oa.remove();de.classList.remove('ptr-pb-on');de.classList.remove('ptr-pb-dk');
  var main=document.querySelector('main');if(!main)return true;var sx3=window.matchMedia('(min-width: 1024px)').matches?main.querySelector('.ptr5.ptrB'):null;if(c&&c.isConnected){var okc=sx3?(LAY==='d'&&!!document.querySelector('[class*="Collection-module"][class*="searchAndSortAndCallo"]')?c.nextElementSibling===sx3:c.parentNode===sx3):(!c.classList.contains('afS')&&!c.classList.contains('afD'));if(okc)return true;c.remove();c=null;}var host=main.querySelector('[class*="QuickTags-module"]');if(host&&!host.offsetHeight)host=null;var lst=host?null:main.querySelector('#inventory-results');if(!host&&!lst)return true;
  c=document.createElement('div');c.id='ptrCash';c.innerHTML='<span>Paying Cash</span><button type="button">Switch To Finance</button>';
  c.querySelector('button').onclick=function(){if(window.ptrSetCash)window.ptrSetCash(false);else{try{var v=sessionStorage.getItem('ptrGateV'),S=v?sessionStorage:localStorage,k=v?'ptrBMDv':'ptrBMD',d=JSON.parse(S.getItem(k)||'{}')||{};delete d.cash;S.setItem(k,JSON.stringify(d));}catch(e){}}c.remove();de.classList.remove('ptr-cash-on');try{if(window.gtag)gtag('event','ptr_deal_set',{step:'pay_method',method:'finance',src:'srp_cash_bar'});}catch(e){}tick();};
  var sx2=window.matchMedia('(min-width: 1024px)').matches?main.querySelector('.ptr5.ptrB'):null;de.classList.toggle('ptr-pb-strip',!!sx2);if(sx2&&LAY==='d'&&!!document.querySelector('[class*="Collection-module"][class*="searchAndSortAndCallo"]')){c.classList.add('afD');sx2.parentNode.insertBefore(c,sx2);}else if(sx2){c.classList.add('afS');sx2.appendChild(c);}else if(host)host.parentNode.insertBefore(c,host.nextSibling);else lst.insertBefore(c,lst.firstChild);de.classList.add('ptr-cash-on');return true;}
/* 12/14/2026: desktop SRP layout D (search + payment left, trust cards right) on Collection pages */
var LAY='d';
function lay(){var de=document.documentElement,dk=window.matchMedia('(min-width: 1024px)').matches,on=!!(dk&&LAY&&!!document.querySelector('[class*="Collection-module"][class*="searchAndSortAndCallo"]')&&document.querySelector('.ptr5.ptrB>#ptrPB,.ptr5.ptrB>#ptrCash,#ptrPB.afD,#ptrCash.afD'));de.classList.toggle('ptr-lay-d',on);}
function bar(){if(cashBar())return;var okp=__okP(location.pathname);document.documentElement.classList.toggle('ptr-pb-on',okp&&!!document.getElementById('ptrPB'));if(!okp){var ob0=document.getElementById('ptrPB');if(ob0)ob0.remove();var oa0=document.getElementById('ptrPBa');if(oa0)oa0.remove();document.documentElement.classList.remove('ptr-pb-dk');return;}if(!okp||qs('search')&&document.getElementById('ptrNR'))return;if(isMob()){var ob=document.getElementById('ptrPB');if(ob)ob.remove();return;}var b=document.getElementById('ptrPB');var main=document.querySelector('main');if(!main)return;
  var host=main.querySelector('[class*="QuickTags-module"]');if(host&&!host.offsetHeight)host=null;var lst=host?null:main.querySelector('#inventory-results');if(!host&&!lst)return;var dk=window.matchMedia('(min-width: 1024px)').matches,sx=dk?main.querySelector('.ptr5.ptrB'):null,LD=!!sx&&LAY==='d'&&!!document.querySelector('[class*="Collection-module"][class*="searchAndSortAndCallo"]');if(b&&b.isConnected&&((sx&&(LD?b.nextElementSibling!==sx:b.parentNode!==sx))||(!sx&&b.classList.contains('afS')))){b.remove();var oa1=document.getElementById('ptrPBa');if(oa1)oa1.remove();b=null;}
  if(b&&b.isConnected&&(b.offsetHeight||bar.n>4)){paint(b);return;}if(b){bar.n=(bar.n||0)+1;b.remove();var oa=document.getElementById('ptrPBa');if(oa)oa.remove();}
  b=document.createElement('div');b.id='ptrPB';b.innerHTML='<span class="t">Shop By Payment</span><i class="br"></i><span class="d">$</span><input inputmode="numeric" class="pm" placeholder="450" aria-label="Monthly payment"><span class="d">/mo</span><button type="button" class="go">Show Vehicles</button><button type="button" class="ptrP-ed pp">Personalize \u25b8</button><button type="button" class="csh"><span class="l">I\u2019m Paying Cash</span><span class="s">Pay Cash</span></button><button type="button" class="clr" aria-label="Clear payment filter">\u2715</button>';
  var a=document.createElement('div');a.id='ptrPBa';
  document.documentElement.classList.toggle('ptr-pb-strip',!!sx);if(LD){b.classList.add('afD');sx.parentNode.insertBefore(a,sx);sx.parentNode.insertBefore(b,sx);}else if(sx){b.classList.add('afS');sx.appendChild(a);sx.appendChild(b);}else if(host){host.parentNode.insertBefore(b,host.nextSibling);host.parentNode.insertBefore(a,b);}else{lst.insertBefore(b,lst.firstChild);lst.insertBefore(a,b);}
  var run=function(){var m=+b.querySelector('.pm').value.replace(/\D/g,'');if(!m)return;var mx=capFor(m);
    var F=filt(),A=F.appliedFilters||{};A.price={value:[0,mx]};F.appliedFilters=A;try{sessionStorage.setItem('ptrPayMax',JSON.stringify({m:m,cap:mx,t:Date.now()}));if(window.gtag)gtag('event','ptr_shop_by_payment',{mo:m,max:mx});}catch(e){}try{b.querySelector('.pm').blur();}catch(e){}go(url(qs('search'),F));};
  b.querySelector('.go').onclick=run;b.querySelector('.pm').onkeydown=function(e){if(e.key==='Enter')run();};
  b.querySelector('.csh').onclick=function(){if(window.ptrSetCash)window.ptrSetCash(true);try{if(window.gtag)gtag('event','ptr_deal_set',{step:'pay_method',method:'cash',src:'srp_payment_bar'});}catch(e){}tick();};
  b.querySelector('.clr').onclick=function(){b.querySelector('.pm').value='';pmClear();};
  document.documentElement.classList.add('ptr-pb-on');paint(b);dock();}
/* phones: once the bar scrolls out of view it docks to the bottom of the screen (the spot the lead bar used) */
var dq=0;function dock(){dq=0;var b=document.getElementById('ptrPB'),a=document.getElementById('ptrPBa');if(!b||!a)return;
  var mob=window.matchMedia('(max-width: 1023px)').matches,past=mob;
  if(past&&!b.classList.contains('dock')){b.classList.add('dock');document.documentElement.classList.add('ptr-pb-dk');}
  else if(!past&&b.classList.contains('dock')){b.classList.remove('dock');document.documentElement.classList.remove('ptr-pb-dk');}}
window.addEventListener('scroll',function(){if(!dq){dq=1;requestAnimationFrame(dock);}},{passive:true});
function paint(b){var s=pmOn(),pm=b.querySelector('.pm'),ch=b.querySelector('.csh');if(ch){var cd=window.ptrSetCash?'':'none';if(ch.style.display!==cd)ch.style.display=cd;}if(s&&!pm.value&&document.activeElement!==pm)pm.value=s.m;b.classList.toggle('act',!!s);}
/* 12/14/2026: payment search recovery - closest matches, empty-state box, clean clear, re-cap when credit/down changes */
function pmUnhide(){[].forEach.call(document.querySelectorAll('[data-ptrpm]'),function(w){w.removeAttribute('data-ptrpm');w.style.display='';});[].forEach.call(document.querySelectorAll('.ptrPMo'),function(x){x.remove();});var n=document.getElementById('ptrPMN');if(n)n.remove();document.documentElement.classList.remove('ptrPMon');}
function pmClear(){try{sessionStorage.removeItem('ptrPayMax');}catch(z){}pmUnhide();var F=filt(),A=F.appliedFilters||{};delete A.price;F.appliedFilters=A;go(url(qs('search'),F));
  setTimeout(function(){try{tick();}catch(e){}},400);setTimeout(function(){try{tick();}catch(e){}if(!document.querySelector('[aria-label="Vehicle Card"]')&&!(filt().appliedFilters||{}).price)location.reload();},3000);}
function pmNear(s){var mx=capFor(Math.round(s.m*1.12));var F=filt(),A=F.appliedFilters||{};A.price={value:[0,mx]};F.appliedFilters=A;try{sessionStorage.setItem('ptrPayMax',JSON.stringify({m:s.m,cap:mx,t:Date.now(),near:1}));if(window.gtag)gtag('event','ptr_shop_by_payment_near',{mo:s.m});}catch(e){}go(url(qs('search'),F));}
window.addEventListener('ptrpay',function(){var s=pmS();if(!s||!pmOn())return;var mx=capFor(Math.round(s.near?s.m*1.12:s.m));if(mx===s.cap)return;var F=filt(),A=F.appliedFilters||{};A.price={value:[0,mx]};F.appliedFilters=A;try{s.cap=mx;s.t=Date.now();sessionStorage.setItem('ptrPayMax',JSON.stringify(s));}catch(e){}go(url(qs('search'),F));});
var pmE=0;
function cardPay(){var s=pmOn();document.documentElement.classList.toggle('ptrPMon',!!s);var cards=document.querySelectorAll('[aria-label="Vehicle Card"]');
  if(!s){if(document.querySelector('[data-ptrpm],.ptrPMo,#ptrPMN'))pmUnhide();pmE=0;return;}
  var lim=s.near?s.m*1.1:s.m,low=0,shown=0,pend=0;
  [].forEach.call(cards,function(c){var w=c.closest('[class*="VehicleCard-module"][class*="__ctn"]')||c;
    var box=c.querySelector('[class*="PricingDisplay-module"][class*="__pricingDisplay"]');if(!box||!box.__ptr){pend++;return;} /* wait for the pay tag */
    var lab=box.__ptr.l,v=lab&&lab.isConnected?+((lab.textContent.match(/\$([\d,]+)\/mo/)||[])[1]||'').replace(/,/g,''):0;
    if(v&&(!low||v<low))low=v;
    var hide=!v||v>lim,st=hide?'out':'in';if(w.getAttribute('data-ptrpm')!==st){w.setAttribute('data-ptrpm',st);w.style.display=hide?'none':'';}
    if(!hide)shown++;
    var ob=box.querySelector(':scope > .ptrPMo'),over=!hide&&v>s.m?Math.ceil(v-s.m):0;
    if(over){var t='Over your budget by $'+over.toLocaleString('en-US')+'/mo';if(!ob){ob=document.createElement('li');ob.className='ptrPMo';box.insertBefore(ob,box.firstChild);}if(ob.textContent!==t)ob.textContent=t;}else if(ob)ob.remove();});
  pmBox(s,shown,low,pend,cards.length);}
function pmBox(s,shown,low,pend,n){var b=document.getElementById('ptrPMN');
  var need=(shown===0&&!pend)||s.near;if(shown===0&&!pend){if(!pmE)pmE=Date.now();if(Date.now()-pmE<1200&&!b){setTimeout(function(){try{cardPay();}catch(e){}},1300);return;}}else pmE=0;
  if(!need){if(b)b.remove();return;}
  var M='$'+s.m.toLocaleString('en-US')+'/mo';
  var h=s.near?(shown?'<b>Showing the closest matches over '+M+'.</b><span>Vehicles over your budget are marked.</span>':'<b>Nothing within about 10% of '+M+' with your current settings.</b>')
    :'<b>No vehicles here match '+M+' with your current settings.</b>'+(low?'<span>The lowest shown is $'+low.toLocaleString('en-US')+'/mo.</span>':'');
  h+='<div class="r"><button type="button" class="ch">Change My Payment</button>'+(s.near?'':'<button type="button" class="nr">Show Closest Matches</button>')+'<button type="button" class="cl">Clear Payment Limit</button></div>';
  if(!b){b=document.createElement('div');b.id='ptrPMN';b.setAttribute('role','status');}
  if(b.__h!==h){b.innerHTML=h;b.__h=h;
    b.querySelector('.ch').onclick=function(){var p=document.querySelector('#ptrPB .pp')||document.querySelector('.ptrP-btn');if(p)p.click();};
    var nr=b.querySelector('.nr');if(nr)nr.onclick=function(){pmNear(s);};
    b.querySelector('.cl').onclick=function(){pmClear();};}
  var st=document.querySelector('main .ptr5.ptrB'),host=st?st.parentNode:document.querySelector('#inventory-results');if(!host)return;
  var ref=st||host.querySelector(':scope > section');if(b.parentNode!==host||b.nextSibling!==ref)host.insertBefore(b,ref||null);if(shown===0&&b.__sv!==h){b.__sv=h;var q=b.getBoundingClientRect();if(q.top<70||q.bottom>innerHeight-90)b.scrollIntoView({block:'center',behavior:'smooth'});}}
var css='#ptrNR{margin:12px 12px 16px;padding:14px;border:2px solid #B31111;border-radius:12px;background:#fff;font-family:inherit}#ptrNR .h{font-weight:800;font-size:17px;margin-bottom:8px}#ptrNR .sf{display:flex;gap:6px;margin-bottom:10px}#ptrNR .si{flex:1;padding:10px;border:1.5px solid #bbb;border-radius:8px;font-size:16px}#ptrNR .sf button,#ptrNR .ab{padding:10px 14px;border:0;border-radius:8px;background:#B31111;color:#fff;font-weight:800;font-size:15px;cursor:pointer}#ptrNR .cs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}#ptrNR .c{padding:8px 12px;border:1.5px solid #B31111;border-radius:18px;color:#B31111;font-weight:700;text-decoration:none;font-size:14px}#ptrNR .al{border-top:1px solid #eee;padding-top:10px}#ptrNR .al .t{font-size:14px;color:#555;margin:4px 0 8px}#ptrNR .al .r{display:flex;gap:6px;margin:6px 0}#ptrNR .al input{flex:1;min-width:0;padding:10px;border:1.5px solid #bbb;border-radius:8px;font-size:16px}#ptrNR .er{color:#c00;font-size:13px}#ptrNR .tc{font-size:11px;color:#777;margin-top:8px;line-height:1.35}#ptrNR .ab{width:100%}'+
'#ptrPB{display:flex;flex-wrap:nowrap;align-items:center;gap:5px;margin:4px 8px 8px;padding:6px 8px;border:1.5px solid #B31111;border-radius:10px;background:#fdf3f3;font-family:inherit;box-sizing:border-box}#ptrPB .d{font-weight:800;font-size:14px}#ptrPB .pm{width:72px;min-width:0;height:34px;padding:4px 6px;border:1.5px solid #bbb;border-radius:7px;font-size:16px;box-sizing:border-box}#ptrPB button{height:34px;padding:0 10px;border:0;border-radius:7px;background:#B31111;color:#fff;font-weight:800;font-size:13px;white-space:nowrap;cursor:pointer}#ptrPB .pp{background:#fff!important;color:#B31111!important;border:1.5px solid #B31111!important;padding:0 8px}#ptrPB .clr{display:none;background:#fff;color:#555;border:1.5px solid #bbb;padding:0 8px}#ptrPB.act .clr{display:inline-block}#ptrPBa{height:0}#ptrPB.dock{position:fixed;left:0;right:0;bottom:0;margin:0;border-radius:0;border-width:1.5px 0 0;z-index:60;justify-content:center;padding:12px 10px calc(12px + env(safe-area-inset-bottom,0px));gap:6px;box-shadow:0 -3px 10px rgba(0,0,0,.15)}html.ptr-pb-on #ptr-lb{display:none!important}#ptrPB.dock button,#ptrPB.dock .pm{height:44px}#ptrPB.dock .d{font-size:15px}html.ptr-pb-on.ptr-pb-dk body{padding-bottom:80px!important}html.ptrPMon #ptr-rc{display:none}body:has(#ptrNR) #ptr-nr{display:none!important}#ptr-mbar.ptr-has-mp{padding:0 4px!important}#ptr-mbar.ptr-has-mp>*{font-size:12px!important;padding:0 4px!important;gap:4px!important;white-space:normal!important;line-height:1.05!important;text-align:left}#ptr-mbar.ptr-has-mp>*:nth-child(2){white-space:nowrap!important;flex:0 0 auto!important}#ptrMP{flex:0 0 auto!important;white-space:nowrap!important}#ptrMP .i{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;border-radius:50%;background:#25345D;color:#fff;font-size:11px;font-weight:800}#ptrPS{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:2147483000;display:flex;align-items:flex-end;justify-content:center}#ptrPS .md{position:relative;background:#fff;width:100%;max-width:480px;border-radius:14px 14px 0 0;padding:18px 16px 24px;box-sizing:border-box;font-family:inherit;color:#111}#ptrPS .x{position:absolute;top:4px;right:8px;border:0;background:none;font-size:28px;line-height:1;padding:6px;cursor:pointer;color:#333}#ptrPS .h{display:block;font-size:18px;margin-bottom:12px}#ptrPS .r{display:flex;align-items:center;gap:6px;font-size:20px;font-weight:700;margin-bottom:12px}#ptrPS .pm{flex:1;min-width:0;padding:10px;border:1.5px solid #bbb;border-radius:8px;font-size:18px}#ptrPS .go{width:100%;padding:13px;border:0;border-radius:8px;background:#B31111;color:#fff;font-weight:800;font-size:16px;cursor:pointer}#ptrPS .cl{width:100%;margin-top:8px;padding:11px;border:1.5px solid #B31111;border-radius:8px;background:#fff;color:#B31111;font-weight:700;font-size:15px;cursor:pointer}#ptrPS .n{font-size:12px;color:#666;margin-top:10px;line-height:1.35}';
css+='#ptrPB .t,#ptrPB .br{display:none}@media(min-width:1024px){[class*="Collection-module"]>.ptr5.ptrB{grid-template-columns:repeat(3,minmax(0,1fr))!important;width:100%!important;max-width:none!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box}.ptr5.ptrB>:not(.afS){min-height:82px;box-sizing:border-box}#ptrPB.afS,#ptrCash.afS{grid-column:1/-1;order:9;margin:0}.ptr5.ptrB>#ptrPBa{display:none}}';
css+='@media(min-width:1024px){html.ptr-lay-d #inventory-results{display:grid!important;grid-template-columns:32px minmax(0,1.7fr) minmax(0,1fr) 32px!important;column-gap:0!important;align-items:stretch!important}html.ptr-lay-d #inventory-results>*{grid-column:1/-1;min-width:0;box-sizing:border-box}html.ptr-lay-d #inventory-results>[class*="__header"]{display:contents!important}html.ptr-lay-d #inventory-results>[class*="__header"]>*{grid-column:2/4;grid-row:1;margin:32px 0 0!important;min-width:0}html.ptr-lay-d #inventory-results>[class*="__header"]>[class*="searchAndSortAndCallo"]{grid-column:2;grid-row:2;margin:16px 0 0!important;height:56px;align-self:start}html.ptr-lay-d [class*="searchAndSortContainer"]{flex:1 1 auto;width:100%;height:56px;align-items:center;gap:10px}html.ptr-lay-d [class*="SrpInventorySearch"][class*="__inputCtn"]{flex:1 1 auto;max-width:none!important;width:auto!important}html.ptr-lay-d [class*="desktopSort"] button{height:52px!important;padding:0 18px!important;border:1.5px solid #cfd5df!important;border-radius:12px!important;background:#fff!important;font-weight:700!important}html.ptr-lay-d #inventory-results>#ptrPB,html.ptr-lay-d #inventory-results>#ptrCash{grid-column:2;grid-row:3;margin:10px 0 0!important;height:56px;box-sizing:border-box;padding:0 14px;gap:8px;border-width:2px;border-radius:12px;justify-content:flex-start;align-self:start}html.ptr-lay-d #ptrPB .t{display:block;font-weight:800;font-size:15px;color:#111;margin-right:6px;white-space:nowrap}html.ptr-lay-d #ptrPB .pm{width:90px;height:38px}html.ptr-lay-d #ptrPB button{height:38px}html.ptr-lay-d #inventory-results>.ptr5.ptrB{grid-column:3;grid-row:2/4;margin:16px 0 0 14px!important;width:auto!important;max-width:none!important;display:flex!important;flex-direction:column!important;gap:6px!important;align-self:stretch}html.ptr-lay-d .ptr5.ptrB>*{flex:1 1 0!important;min-height:0!important;height:auto!important;padding:0 12px!important;box-shadow:none!important;border-width:1.5px!important;font-size:13.5px;justify-content:flex-start!important;gap:8px!important;width:auto!important}html.ptr-lay-d .ptr5.ptrB .ptrB-c small,html.ptr-lay-d .ptr5.ptrB .ptrB-c .i{display:none}html.ptr-lay-d .ptr5.ptrB .ptrB-c svg{width:18px;height:18px}html.ptr-lay-d .ptr5.ptrB .ptr5.bn .ptr5-t{font-size:13.5px!important}html.ptr-lay-d .ptr5.ptrB .ptr5.bn .ptr5-s svg{width:14px!important;height:14px!important}html.ptr-lay-d .ptr5.ptrB .ptr5.bn .ptr5-g{width:17px!important;height:17px!important}html.ptr-lay-d #inventory-results>#ptr-rc{grid-column:2/4;grid-row:4;margin:14px 0 0!important}html.ptr-lay-d #inventory-results>#ptrPBa{display:none}html.ptr-lay-d #inventory-results>section{grid-row:5}}';
css+='#ptrPB .csh{background:#fff!important;color:#25345D!important;border:1.5px solid #25345D!important;padding:0 10px}#ptrPB .csh .s{display:none}html.ptr-lay-d #ptrPB .csh{margin-left:auto}@media(max-width:1023px){#ptrPB .csh .l{display:none}#ptrPB .csh .s{display:inline}#ptrPB.dock button{padding:0 7px!important;font-size:12.5px}#ptrPB.dock .pm{width:58px}}';
css+='html.ptr-lay-d #ptrPB .pm{flex:0 0 76px;min-width:64px}@media(min-width:1024px) and (max-width:1439px){html.ptr-lay-d #ptrPB .t{display:none!important}html.ptr-lay-d #ptrPB button{padding:0 9px;font-size:13px}}';
css+='#ptrPMN{margin:6px 0 12px;padding:14px 16px;border:2px solid #B31111;border-radius:12px;background:#fdf3f3;font-family:inherit;text-align:center;box-sizing:border-box}#ptrPMN b{display:block;font-size:16px;color:#111}#ptrPMN span{display:block;font-size:14px;color:#444;margin-top:3px}#ptrPMN .r{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:10px}#ptrPMN button{min-height:44px;padding:0 14px;border-radius:8px;border:1.5px solid #B31111;background:#fff;color:#B31111;font:inherit;font-size:14px;font-weight:800;cursor:pointer}#ptrPMN button.nr{background:#B31111;color:#fff}.ptrPMo{list-style:none;margin:0 0 6px;padding:5px 8px;border-radius:6px;background:#fff3cd;color:#7a4b00;font-size:12.5px;font-weight:800;text-align:center}html.ptr-lay-d #inventory-results>#ptrPMN{grid-column:2/4;grid-row:4;margin:14px 0 0}@media(max-width:1023px){#ptrPMN{margin:8px 10px 12px}}';
css+='#ptrCash{display:flex;align-items:center;justify-content:center;gap:10px;margin:4px 8px 8px;padding:8px 10px;border:1.5px solid #B31111;border-radius:10px;background:#fdf3f3;font-family:inherit;font-weight:800;font-size:14px;box-sizing:border-box}#ptrCash button{height:34px;padding:0 12px;border:1.5px solid #B31111;border-radius:7px;background:#fff;color:#B31111;font-weight:800;font-size:13px;cursor:pointer;font-family:inherit}@media(max-width:1023px){#ptrCash{position:fixed;left:0;right:0;bottom:0;margin:0;border-radius:0;border-width:1.5px 0 0;z-index:60;padding:12px 10px calc(12px + env(safe-area-inset-bottom,0px));box-shadow:0 -3px 10px rgba(0,0,0,.15)}#ptrCash button{height:44px}html.ptr-cash-on body{padding-bottom:80px!important}html.ptr-cash-on #ptr-lb{display:none!important}}';
css+='@media(max-width:1023px){#ptrPB.dock{flex-wrap:wrap;row-gap:6px;padding-top:8px;padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}#ptrPB.dock .d,#ptrPB.dock .pm,#ptrPB.dock .go{order:1}#ptrPB.dock .pm{flex:1 1 60px;width:auto;min-width:0}#ptrPB.dock .go{flex:0 0 auto;padding:0 18px!important;font-size:14px}#ptrPB.dock .br{display:block!important;order:2;flex:0 0 100%;height:0}#ptrPB.dock .pp,#ptrPB.dock .csh{order:3;flex:1 1 0;height:40px;font-size:13.5px}#ptrPB.dock .clr{order:3;height:40px}#ptrPB.dock .csh .l{display:inline}#ptrPB.dock .csh .s{display:none}html.ptr-pb-on.ptr-pb-dk body{padding-bottom:124px!important}html.ptr-pb-on.ptr-pb-dk button[class*="__floatingChatButton"]{bottom:calc(120px + env(safe-area-inset-bottom,0px))!important}html.ptr-cash-on button[class*="__floatingChatButton"]{bottom:calc(84px + env(safe-area-inset-bottom,0px))!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function tick(){if(document.hidden)return;try{words();}catch(e){}try{noRes();}catch(e){}try{bar();}catch(e){}try{mpay();}catch(e){}try{cardPay();}catch(e){}try{lay();}catch(e){}}
/* runs through the shared PTR scheduler (tag 10925: only when the page changes) instead of polling */
if(window.ptrReg)window.ptrReg(tick);else{(window.__ptrQ=window.__ptrQ||[]).push(tick);setTimeout(function(){if(!window.ptrReg)setInterval(tick,1500);},4000);}
ptrBurst(function(){if(pmS())tick();},1500);tick();
/* catch ?search= the moment it appears (before other tags rewrite the URL); just a string compare */
var lh='';ptrBurst(function(){if(location.href!==lh){lh=location.href;try{words();}catch(e){}}},250);})();

}catch(e){try{console.warn('PTR module 11360',e)}catch(_){}}
/* [11363] */
try{
(function(){if(window.__ptrPQ)return;window.__ptrPQ=1;
/* PTR Pre-qual -> rate sheet tier (12/13/2026).
   Motive's pre-qualify form (700Credit QuickQualify soft pull) returns the customer's credit score to the browser
   and then shows Motive's built-in national-average ranges/APRs. This tag reads the score from that response and:
   1) sets the customer's payment tier on our payments (ptrPay.t) to the matching Tinker rate sheet tier (sheet 73);
   2) rewrites Motive's stored range/APR (localStorage "user") to our tier and rate;
   3) swaps the range shown on the result screen for our tier label.
   Only the tier is saved, never the score. Rollback: disable this tag. */
var TIERS=[['Excellent','740+'],['Very Good','700-739'],['Good','660-699'],['Fair','625-659'],['Rebuilding','624 or below']];
var RANGE=['740-850','700-739','660-699','625-659','300-624'];
var NEWAPR=[5.99,6.99,10.24,11.74,18],USEDAPR=[6.69,7.69,10.94,12.44,18];
var MOT=[[760,850],[720,759],[660,719],[620,659],[580,619],[300,579]];
function tier(s){return s>=740?0:s>=700?1:s>=660?2:s>=625?3:4;}
function apply(score){var s=parseInt(score,10);if(!(s>=300&&s<=850))return;var t=tier(s);
  try{var p=JSON.parse(localStorage.getItem('ptrPay')||'null')||{t:0,m:'%',v:20};p.t=t;p.c=1;localStorage.setItem('ptrPay',JSON.stringify(p));localStorage.setItem('ptrPQ',JSON.stringify({t:t,d:Date.now()}));}catch(e){}
  try{window.dispatchEvent(new Event('ptrpay'));}catch(e){}
  try{gtag('event','ptr_prequal_tier',{tier:TIERS[t][0]});}catch(e){}
  setTimeout(function(){if(document.getElementById('ptrPQb'))return;var ret='/inventory';try{ret=sessionStorage.getItem('ptrPQret')||ret;}catch(e){}
    var b=document.createElement('div');b.id='ptrPQb';b.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:2147483602;background:#fff;border-top:2px solid #25345D;box-shadow:0 -4px 14px rgba(0,0,0,.2);padding:12px 14px calc(12px + env(safe-area-inset-bottom,0px));font-family:inherit;text-align:center';
    b.innerHTML='<div style="font-size:14px;font-weight:700;color:#25345D;margin-bottom:8px">\u2713 Your payments now use your '+TIERS[t][0]+' ('+TIERS[t][1]+') rate.</div><a href="'+ret.replace(/"/g,'')+'" style="display:block;padding:12px;border-radius:10px;background:#B31111;color:#fff;font-weight:800;font-size:16px;text-decoration:none">Back to vehicles \u25b8</a>';
    document.body.appendChild(b);try{sessionStorage.removeItem('ptrPQret');}catch(e){}},1500);
  var mr=MOT.filter(function(r){return s>=r[0]&&s<=r[1];})[0],ms=mr?mr[0]+'-'+mr[1]:'';
  /* Motive saves its own range/APR to localStorage "user" right after this response; overwrite it a few times */
  var lab=TIERS[t][0]+' ('+TIERS[t][1]+')',n=0;
  var iv=setInterval(function(){n++;
    try{var u=JSON.parse(localStorage.getItem('user')||'null');if(u&&(u.credit_range!==RANGE[t]||!u.apr||u.apr.new!==NEWAPR[t])){u.credit_range=RANGE[t];u.apr={new:NEWAPR[t],used:USEDAPR[t]};localStorage.setItem('user',JSON.stringify(u));}}catch(e){}
    if(ms){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),x;while((x=w.nextNode())){var v=x.nodeValue;if(v&&v.indexOf(ms)>=0&&!(x.parentElement&&x.parentElement.closest('script,style')))x.nodeValue=v.replace(ms,lab);}}
    if(n>=40)clearInterval(iv);},250);
}
function look(d){if(!d||typeof d!=='object')return;var o=d.data&&typeof d.data==='object'&&!Array.isArray(d.data)?d.data:d;
  if(('lead_id' in o||'lead' in o)&&o.credit_score!=null&&o.credit_score!=='')apply(o.credit_score);}
function onTxt(t){if(!t||t.indexOf('credit_score')<0)return;try{look(JSON.parse(t));}catch(e){}}
try{var of=window.fetch;if(of&&!of.__ptrPQ){var nf=function(a,b){var pr=of.apply(this,arguments);var mth=((b&&b.method)||(a&&a.method)||'GET').toUpperCase();if(mth!=='POST')return pr;try{pr.then(function(r){try{if(r&&/json/i.test(r.headers.get('content-type')||''))r.clone().text().then(onTxt,function(){});}catch(e){}},function(){});}catch(e){}return pr;};nf.__ptrPQ=1;window.fetch=nf;}}catch(e){}
try{var XO=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m){try{if(String(m).toUpperCase()==='POST')this.addEventListener('load',function(){try{if(this.responseType===''||this.responseType==='text')onTxt(this.responseText);else if(this.responseType==='json')look(this.response);}catch(e){}});}catch(e){}return XO.apply(this,arguments);};}catch(e){}
window.__ptrPQtest=function(s){apply(s);};
})();

}catch(e){try{console.warn('PTR module 11363',e)}catch(_){}}
/* [10861] */
try{
(function(){
  var LAT=36.0960, LON=-95.8868, RATE=3, ROAD=1.2;
  var zipSeen='';
  function onShip(){return location.pathname.replace(/\/$/,'')==='/shipping-estimate';}
  function setVal(el,v){var s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;s.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
  function vehicleLabel(){
    var t=(document.title||'').split(' at ')[0].replace(/[Â®â¢]/g,'').trim();
    var m=(document.body.innerText||'').match(/Stock #:?\s*([A-Z0-9-]+)/i);
    var seg=location.pathname.split('/').pop()||''; var vin=(seg.match(/([A-HJ-NPR-Z0-9]{17})$/i)||[])[1]||'';
    return t+(m?' | Stock '+m[1]:'')+(vin?' | VIN '+vin:'');
  }
  document.addEventListener('click',function(e){
    var path=e.composedPath?e.composedPath():[e.target];
    for(var i=0;i<path.length;i++){var el=path[i];
      if(el&&el.classList&&el.classList.contains('ptr-ship-btn')){e.preventDefault();e.stopPropagation();lastBtn=el;openModal(el.getAttribute('data-ptr-label')||vehicleLabel());return;}}
  },true);
  var EMBED=(function(){try{return window.self!==window.top;}catch(x){return true;}})();
  var MCSS='#ptr-ship-modal{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center}#ptr-ship-modal .pm-panel{position:relative;background:#fff;width:min(560px,100%);height:min(780px,100%);border-radius:12px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.3)}@media (max-width:600px){#ptr-ship-modal .pm-panel{border-radius:0;height:100%}}#ptr-ship-modal iframe{width:100%;height:100%;border:0;display:block}#ptr-ship-modal .pm-x{position:absolute;top:8px;right:10px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:#eee;font-size:24px;line-height:38px;cursor:pointer;color:#222}.ptr-ship-note{margin:6px 0 10px;text-align:center;font-size:14px;font-weight:700;color:#25345D}';
  function addStyle(id,css){if(!document.getElementById(id)){var st=document.createElement('style');st.id=id;st.textContent=css;document.head.appendChild(st);}}
  var lastBtn=null;
  function closeModal(summary){
    var ov=document.getElementById('ptr-ship-modal'); if(ov)ov.parentNode.removeChild(ov);
    document.documentElement.style.overflow=''; document.body.style.overflow='';
    if(summary){addStyle('ptr-ship-mcss',MCSS);var b=lastBtn||document.querySelector('.ptr-ship-btn'); if(b){var n=b.nextElementSibling; if(!n||!n.classList.contains('ptr-ship-note')){n=document.createElement('div');n.className='ptr-ship-note';b.parentNode.insertBefore(n,b.nextSibling);} n.textContent=summary;}}
  }
  window.ptrShipClose=closeModal;
  function openModal(label){
    if(document.getElementById('ptr-ship-modal'))return;
    addStyle('ptr-ship-mcss',MCSS);
    var url='/shipping-estimate?embed=1&v='+encodeURIComponent(label||vehicleLabel());
    var ov=document.createElement('div'); ov.id='ptr-ship-modal'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    ov.innerHTML='<div class="pm-panel"><button type="button" class="pm-x" aria-label="Close">&times;</button><iframe title="Calculate Shipping" src="'+url+'"></iframe></div>';
    ov.addEventListener('click',function(ev){if(ev.target===ov||(ev.target.classList&&ev.target.classList.contains('pm-x')))closeModal();});
    document.body.appendChild(ov); document.documentElement.style.overflow='hidden'; document.body.style.overflow='hidden';
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.getElementById('ptr-ship-modal'))closeModal();});
  var ECSS='[class*="SkipLink"],[class*="InfoBar-module"],[class*="NavBar-module"],footer,chat-widget,#ca-consent-root,[class*="FloatingChatButton"],[class*="elfsight-app"],#__EAAPS_PORTAL{display:none !important}main{margin-top:0 !important;padding-top:12px !important}main h1{font-size:24px !important;line-height:1.2 !important;margin:4px 48px 6px !important}body{background:#fff !important}#ptr-ship-result .pm-back{display:inline-block;margin-top:14px;padding:12px 22px;border-radius:6px;border:0;background:var(--primary,#B31111);color:#fff;font-weight:700;font-size:16px;cursor:pointer}#ptr-ship-result .pm-count{font-size:13px;color:#666;margin-top:8px}';
  function embedPrep(){ if(EMBED&&onShip()){addStyle('ptr-ship-ecss',ECSS);} }
  function finish(box,summary){
    if(!EMBED)return;
    var back=document.createElement('button'); back.type='button'; back.className='pm-back'; back.textContent='Back to the Vehicle';
    var cnt=document.createElement('div'); cnt.className='pm-count';
    box.appendChild(back); box.appendChild(cnt);
    var done=false; function go(){if(done)return;done=true;try{window.parent.ptrShipClose(summary);}catch(x){}}
    back.addEventListener('click',go);
    var n=10; cnt.textContent='Returning to the vehicle in '+n+'â¦';
    var t=setInterval(function(){n--; if(n<=0){clearInterval(t);go();} else cnt.textContent='Returning to the vehicle in '+n+'â¦';},1000);
  }
  function vf(){var fs=[].slice.call(document.querySelectorAll('main form'));for(var i=0;i<fs.length;i++){if(fs[i].offsetParent)return fs[i];}return fs[0]||null;}
  function hideOther(){var fs=[].slice.call(document.querySelectorAll('main form'));if(fs.length<2)return;var m=window.matchMedia('(max-width: 767px)').matches;var keep=m?fs[1]:fs[0],drop=m?fs[0]:fs[1];var w=drop;while(w.parentElement&&w.parentElement.tagName!=='MAIN'&&w.parentElement.querySelectorAll('form').length===1)w=w.parentElement;w.style.setProperty('display','none','important');var k=keep;while(k.parentElement&&k.parentElement.tagName!=='MAIN'&&k.parentElement.querySelectorAll('form').length===1)k=k.parentElement;k.style.removeProperty('display');}
  function capture(){var z=(vf()||document).querySelector('input[name$="FormNumberInput"]');if(z){zipSeen=(z.value||'').replace(/\D/g,'').slice(0,5);try{sessionStorage.setItem('ptrShipZip',zipSeen);}catch(x){}}}
  function prefill(){
    if(!onShip())return; hideOther(); var f=vf(); if(!f||f.dataset.ptrShip)return;
    f.dataset.ptrShip='1';
    var v=new URLSearchParams(location.search).get('v'); var inp=f.querySelector('input[name$="FormTextInput"]');
    if(v&&inp){setVal(inp,v);}
    f.addEventListener('submit',capture,true);
    var b=f.querySelector('button[type=submit]'); if(b)b.addEventListener('click',capture,true);
  }
  function hav(a,b,c,d){var R=3958.8,t=Math.PI/180,x=(c-a)*t,y=(d-b)*t,h=Math.pow(Math.sin(x/2),2)+Math.cos(a*t)*Math.cos(c*t)*Math.pow(Math.sin(y/2),2);return 2*R*Math.asin(Math.sqrt(h));}
  function findMsg(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n;while((n=w.nextNode())){if(n.nodeValue.indexOf('shipping estimate is below')>-1)return n.parentElement;}return null;}
  var CSS='#ptr-ship-result{max-width:600px;margin:8px auto 0;padding:8px 4px;border:0;border-radius:10px;text-align:center;font-family:inherit}#ptr-ship-result .amt{font-size:44px;line-height:1.1;font-weight:800;color:#25345D;margin:6px 0}#ptr-ship-result .sub{font-size:14px;color:#444}#ptr-ship-result .disc{font-size:12px;color:#666;margin-top:10px;font-style:italic}';
  function show(){
    if(!onShip()||document.getElementById('ptr-ship-result'))return;
    var main=document.querySelector('main'); if(!main)return; var msg=findMsg(main); if(!msg)return;
    var z=zipSeen; try{z=z||sessionStorage.getItem('ptrShipZip')||'';}catch(x){}
    var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
    var box=document.createElement('div'); box.id='ptr-ship-result'; box.innerHTML='<div class="sub">Calculating your estimateâ¦</div>';
    var host=msg.parentNode; host.style.setProperty('display','block','important'); host.style.textAlign='center';
    msg.style.setProperty('display','none','important'); host.insertBefore(box,msg.nextSibling);
    if(EMBED){var w=document.createTreeWalker(main,NodeFilter.SHOW_TEXT),n2;while((n2=w.nextNode())){if(n2.nodeValue.indexOf('Live out of town?')>-1){var pe=n2.parentElement.closest('section')||n2.parentElement;pe.style.display='none';break;}}}
    var disc='<div class="disc">For estimate purposes only. Please contact dealer for firm shipping quote.</div>';
    if(!/^\d{5}$/.test(z)){box.innerHTML='<div class="sub">Thanks! A team member will text you a shipping quote shortly.</div>'+disc;finish(box,'We\u2019ll text you a shipping quote shortly.');return;}
    var p;
    fetch('https://api.zippopotam.us/us/'+z).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){
      p=j.places[0];
      return fetch('https://router.project-osrm.org/route/v1/driving/'+LON+','+LAT+';'+(+p.longitude)+','+(+p.latitude)+'?overview=false').then(function(r){return r.json();}).then(function(o){if(o.code!=='Ok'||!o.routes||!o.routes.length)throw 1;return o.routes[0].distance/1609.344;}).catch(function(){return hav(LAT,LON,+p.latitude,+p.longitude)*ROAD;});
    }).then(function(miles){
      var mi=Math.max(1,Math.round(hav(36.0975,-95.8866,+p.latitude,+p.longitude)*1.2)); var cost=Math.ceil(mi*3/10)*10;
      var where='<div class="sub">Shipping to '+p['place name']+', '+p['state abbreviation']+' '+z+'</div>';if(/^(AK|HI)$/.test(p['state abbreviation'])){box.innerHTML=where+'<div class="amt" style="font-size:32px">Call For A Quote</div><div class="sub" style="font-weight:700;font-size:16px">Alaska and Hawaii delivery is quoted by a real person on our team.</div><a href="tel:9183723921" style="display:block;margin:12px 0 4px;padding:13px 14px;border-radius:10px;background:#B31111;color:#fff;font-weight:800;font-size:16px;white-space:nowrap;text-decoration:none;text-align:center">&#128222; Call For My Quote: (918) 372-3921</a>'+disc;finish(box,'Alaska and Hawaii delivery: call for a quote');return;}
      var okcMi=hav(35.4676,-97.5164,+p.latitude,+p.longitude);
      if(okcMi<=30){box.innerHTML=where+'<div class="amt">Included</div><div class="sub" style="font-weight:700;font-size:16px">OKC metro delivery is included with your purchase.</div><div style="margin:12px auto 8px;max-width:420px;border:3px dashed #B31111;border-radius:12px;padding:12px;background:#fffdf5"><div style="font-size:12px;font-weight:800;letter-spacing:2px;color:#B31111">COUPON</div><div style="font-size:24px;font-weight:900;color:#25345D">OKC-DELIVERS</div><div class="sub">Screenshot this and show it before you sign. Proof of address required.</div></div><a href="/free-delivery-okc-metro" target="_top" style="font-weight:700;color:#B31111;text-decoration:underline">See the details</a>'+disc;finish(box,'OKC metro delivery included. Show coupon OKC-DELIVERS before you sign.');return;}
      if(mi<=100){box.innerHTML=where+'<div class="amt">Included</div><div class="sub" style="font-weight:700;font-size:16px">Delivery to your home is included in the Patriot Price.</div><div class="sub">About '+mi.toLocaleString()+' driving miles from Patriot CDJR of Tulsa</div>'+disc;finish(box,'Delivery included to '+p['place name']+', '+p['state abbreviation']+'!');return;}
      box.innerHTML=where+'<div class="amt">$'+cost.toLocaleString()+'</div><div class="sub" style="font-weight:700;font-size:16px">Estimated delivery to your driveway</div><div class="sub">Delivered by our own insured drivers, usually in 2 to 5 days. A real person on our team will follow up to confirm your quote.</div>'+disc;finish(box,'Estimated delivery to '+p['place name']+', '+p['state abbreviation']+': $'+cost.toLocaleString());
    }).catch(function(){box.innerHTML='<div class="sub">Thanks! A team member will text you a shipping quote for ZIP '+z+' shortly.</div>'+disc;finish(box,'We\u2019ll text you a shipping quote shortly.');});
  }
  var TRUCK='<svg viewBox="0 0 24 24" width="1.2em" height="1.2em" aria-hidden="true" style="display:block"><path fill="currentColor" d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9 1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>';
  function truck(ic){ic.removeAttribute('data-icon');ic.textContent='';ic.innerHTML=TRUCK;ic.style.display='inline-flex';ic.style.alignItems='center';ic.style.justifyContent='center';}
  var LABEL='Estimate Shipping To Your Home';
  function vdpBtn(tpl,force){
    var c=tpl.cloneNode(true); c.classList.add('ptr-ship-btn'); c.setAttribute('aria-label',LABEL); c.removeAttribute('aria-busy');
    var ic=c.querySelector('i[data-icon]'); if(ic)truck(ic);
    var sp=c.querySelector('span')||c.querySelector('p'); if(sp)sp.textContent=LABEL;
    if(force)c.style.setProperty('display','flex','important');
    return c;
  }
  function injectVdp(){
    if(location.pathname.indexOf('/inventory/')!==0)return;
    if(window.innerWidth<1024)return; /* 12/18/2026: phones get shipping in the price box only (Brian) */
    var ss=[].slice.call(document.querySelectorAll('[class*="MultipleCTASection-module"][class*="multipleCTASe"]')).filter(function(x){return !x.closest('[aria-label="Vehicle Card"]');});
    var s=ss.filter(function(x){return x.offsetHeight>0;})[0]||ss[0]; if(!s)return;
    if(s.querySelector('.ptr-ship-btn'))return;
    var btns=[].slice.call(s.querySelectorAll(':scope > a, :scope > button')).filter(function(x){return !x.classList.contains('ptr5');}); if(!btns.length)return;
    var tpl=null; for(var i=0;i<btns.length;i++){if(/Call Us/i.test(btns[i].textContent))tpl=btns[i];} tpl=tpl||btns[btns.length-1];
    var vis=[]; for(var j=0;j<btns.length;j++){if(btns[j].offsetHeight>0)vis.push(btns[j]);}
    if(vis.length){var last=vis[vis.length-1]; last.parentNode.insertBefore(vdpBtn(tpl,false),last.nextSibling); return;}
    var cc=s.querySelector(':scope > [class*="customContent"]'); var nb=vdpBtn(tpl,true); nb.style.marginBottom='10px';
    if(cc)s.insertBefore(nb,cc); else s.appendChild(nb);
  }
  function injectSrp(){
    var groups=document.querySelectorAll('[aria-label="Vehicle Card CTAs"]');
    for(var i=0;i<groups.length;i++){var g=groups[i]; if(g.querySelector('.ptr-ship-btn'))continue;
      var kids=g.children; if(!kids.length)continue;
      var withIcon=null, sec=null;
      for(var k=0;k<kids.length;k++){if(kids[k].querySelector('i[data-icon]')&&!withIcon)withIcon=kids[k]; if(/__secondary/.test(kids[k].className))sec=kids[k];}
      var tpl=withIcon||kids[kids.length-1]; var c=tpl.cloneNode(true);
      for(var a=c.attributes.length-1;a>=0;a--){var nm=c.attributes[a].name; if(nm!=='class'&&nm!=='type')c.removeAttribute(nm);}
      c.setAttribute('type','button'); c.classList.add('ptr-ship-btn'); c.setAttribute('aria-label',LABEL);
      if(sec){var sc=sec.className.split(' ').filter(function(x){return /__secondary/.test(x);}); for(var q=0;q<sc.length;q++)c.classList.add(sc[q]);}
      c.classList.remove('btn-tap-text'); c.className=c.className.split(' ').filter(function(x){return !/WhispTap/.test(x);}).join(' ');
      var ic=c.querySelector('i[data-icon]'); if(ic)truck(ic);
      var lb=c.querySelector('p')||c; if(lb.tagName==='P')lb.textContent=LABEL;
      var src=g.querySelector('[data-vin]'); var lab='';
      if(src){var d=src.dataset; lab=[d.year,d.make,d.model].filter(Boolean).join(' ')+(d.stock?' | Stock '+d.stock:'')+(d.vin?' | VIN '+d.vin:'');}
      else{var card=g.closest('[aria-label="Vehicle Card"]'); var h=card&&card.querySelector('h2,h3,h4'); var ln=card&&card.querySelector('a[href*="/inventory/"]'); var vm=ln&&(ln.getAttribute('href').match(/([A-HJ-NPR-Z0-9]{17})$/i)||[])[1]; lab=(h?h.textContent.replace(/[Â®â¢]/g,'').trim():'')+(vm?' | VIN '+vm:'');}
      c.setAttribute('data-ptr-label',lab);
      g.style.setProperty('height','auto','important'); g.style.setProperty('max-height','none','important');
      g.appendChild(c);}
  }
  function inject(){injectVdp();injectSrp();}
  (window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(function(){embedPrep();inject();prefill();show();});
})();

}catch(e){try{console.warn('PTR module 10861',e)}catch(_){}}
/* [10884] */
try{
(function(){
  var USED=['Pre-Owned Under $25K','Pre-Owned Under $35K','Used Trucks','Used SUVs','Auto Gallery'];
  var NEW=['New Vehicles Under $35K','Trucks','Ram 1500','Grand Cherokee','Wranglers/Gladiators','RAM 2500/3500'];
  function run(){
    var p=location.pathname.replace(/\/$/,''); var hide=null;
    if(p==='/cars/new-inventory')hide=USED; else if(p==='/cars/used-inventory')hide=NEW;
    var btns=document.querySelectorAll('[class*="QuickTags-module"] button');
    for(var i=0;i<btns.length;i++){var b=btns[i],t=(b.textContent||'').trim();
      var h=!!(hide&&hide.indexOf(t)>-1); b.style.display=h?'none':'';}
  }
  (window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(run);
})();

}catch(e){try{console.warn('PTR module 10884',e)}catch(_){}}
/* [10889] */
try{
(function(){
  var ROUSH='/cars/roush-ram-trucks-tulsa-ok', WIDOW='/cars/black-widow-fox-factory-trucks-tulsa-ok';
  var CSS='[class*="LogoLockup-module"][class*="__lockup"]{align-items:center;gap:10px}'+
    '[class*="LogoLockup-module"][class*="__lockup"]>a:not([class*="CustomNavBadge"]){order:1}'+
    '[class*="LogoLockup-module"][class*="__lockup"]>[class*="OemBadge-module"]{order:2;padding-left:12px;border-left:1px solid rgba(0,0,0,.18);cursor:pointer}'+
    '[class*="LogoLockup-module"][class*="__lockup"]>[class*="CustomNavBadge-module"]{order:3}'+
    '[class*="LogoLockup-module"] [class*="OemBadge-module"] img,[class*="LogoLockup-module"] [class*="CustomNavBadge-module"] img{height:28px !important;width:auto !important;max-width:120px;object-fit:contain}';
  var MAKES={'Ram':1,'Jeep':1,'Dodge':1,'Chrysler':1};
  function makeUrl(mk){return '/cars/new-inventory?filters='+encodeURIComponent(JSON.stringify({sortBy:{option:{label:'Most Popular',value:'view_count',type:'value'},direction:'desc'},appliedFilters:{make:{value:(function(){var o={};o[mk]=true;return o;})()}}}));}
  CSS+='[class*="MegaMenuSectionGroup-module"][class*="__header"].ptr-mk{cursor:pointer}[class*="MegaMenuSectionGroup-module"][class*="__header"].ptr-mk:hover h5{text-decoration:underline}';
  function mkHeads(){var h=document.querySelectorAll('[class*="MegaMenuSectionGroup-module"][class*="__header"]');for(var i=0;i<h.length;i++){var t=(h[i].textContent||'').trim();if(MAKES[t]&&!h[i].classList.contains('ptr-mk')){h[i].classList.add('ptr-mk');h[i].setAttribute('role','link');h[i].setAttribute('tabindex','0');h[i].setAttribute('aria-label','Shop new '+t);}}}
  document.addEventListener('click',function(e){var h=e.target&&e.target.closest&&e.target.closest('[class*="MegaMenuSectionGroup-module"][class*="__header"].ptr-mk');if(h){e.preventDefault();e.stopPropagation();location.href=makeUrl((h.textContent||'').trim());}},true);
  function css(){if(!document.getElementById('ptr-emb-css')){var s=document.createElement('style');s.id='ptr-emb-css';s.textContent=CSS;document.head.appendChild(s);}}
  function links(){
    var as=document.querySelectorAll('[class*="LogoLockup-module"] a[class*="CustomNavBadge-module"]');
    for(var i=0;i<as.length;i++){if(as[i].getAttribute('href')!==WIDOW){as[i].setAttribute('href',WIDOW);as[i].setAttribute('aria-label','Black Widow and Fox Factory inventory');}}
    var o=document.querySelectorAll('[class*="LogoLockup-module"] [class*="OemBadge-module"]');
    for(var j=0;j<o.length;j++){o[j].setAttribute('role','link');o[j].setAttribute('aria-label','Roush inventory');o[j].setAttribute('tabindex','0');}
  }
  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest&&e.target.closest('[class*="LogoLockup-module"] [class*="OemBadge-module"]');
    if(t){e.preventDefault();e.stopPropagation();location.href=ROUSH;return;}
    var a=e.target&&e.target.closest&&e.target.closest('[class*="LogoLockup-module"] a[class*="CustomNavBadge-module"]');
    if(a){e.preventDefault();e.stopPropagation();location.href=WIDOW;}
  },true);
  (window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(function(){css();links();mkHeads();});
})();

}catch(e){try{console.warn('PTR module 10889',e)}catch(_){}}
/* [SEO3 12/15/2026] sister-store VDP meta, /pre-qualify H1, /directions map alt */
try{(function(){var ST={'patriotmac.com':['Patriot Chrysler Dodge Jeep Ram of McAlester','McAlester'],'gopatriotpryor.com':['Patriot Chrysler Jeep Dodge RAM of Pryor','Pryor']};function meta(){if(location.pathname.indexOf('/inventory/')!==0)return;var c=document.querySelector('link[rel=canonical]');if(!c)return;var h='';try{h=new URL(c.href).host.replace(/^www\./,'');}catch(e){return;}var s=ST[h];if(!s)return;var sel=['meta[name=description]','meta[property="og:description"]','meta[name="twitter:description"]'];for(var i=0;i<sel.length;i++){var m=document.querySelector(sel[i]);if(!m)continue;var t=m.getAttribute('content')||'';var n=t.replace(/available only at Patriot Chrysler Dodge Jeep Ram of Tulsa in Tulsa, Oklahoma\./,'available at '+s[0]+' in '+s[1]+', Oklahoma. We can bring it to our Tulsa store or deliver it to you.');if(n!==t)m.setAttribute('content',n);}}function pq(){if(location.pathname.replace(/\/$/,'')!=='/pre-qualify')return;var m=document.querySelector('main');if(!m||m.querySelector('h1'))return;var hs=m.querySelectorAll('h2');for(var i=0;i<hs.length;i++){if(/pre-qualified/i.test(hs[i].textContent)){var h1=document.createElement('h1');h1.className=hs[i].className;while(hs[i].firstChild)h1.appendChild(hs[i].firstChild);hs[i].parentNode.replaceChild(h1,hs[i]);return;}}}function alt(){if(location.pathname.replace(/\/$/,'')!=='/directions')return;var im=document.querySelectorAll('main [class*="HoursAndMap-module"] img, main [class*="HoursAndMap-module"]~* img');for(var i=0;i<im.length;i++){if(!im[i].getAttribute('alt'))im[i].setAttribute('alt','Map to Patriot Chrysler Dodge Jeep Ram of Tulsa, 4627 S Memorial Dr, Tulsa, OK 74145');}}(window.ptrReg||function(f){(window.ptrQ_seo3=window.ptrQ_seo3||[]).push(f);})(function(){meta();pq();alt();});function run(){try{meta();pq();alt();}catch(e){}}run();var n=0,iv=setInterval(function(){run();if(++n>20)clearInterval(iv);},500);})();}catch(e){try{console.warn('PTR module SEO3',e)}catch(_){}}
/* [10959] */
try{
(function(){

function vlinks(){
 try{
  document.querySelectorAll('.ptr-vlinks').forEach(function(b){
   if(b.getAttribute('data-done'))return;b.setAttribute('data-done','1');
   var mk=(b.getAttribute('data-make')||'').toLowerCase(),md=(b.getAttribute('data-model')||'').toLowerCase(),c=(b.getAttribute('data-cond')||'').toLowerCase();
   var used=c!=='new';var g=null;
   var M=[['grand wagoneer','/jeep-grand-wagoneer-research-hub'],['wagoneer','/jeep-wagoneer-research-hub'],['grand cherokee','/jeep-grand-cherokee-tulsa-ok'],['cherokee','/2027-jeep-cherokee-owasso-ok'],['wrangler','/2026-jeep-wrangler-owasso-ok'],['gladiator','/jeep-gladiator-tulsa-ok'],['compass','/jeep-compass-research-hub'],['1500','/2026-ram-1500-owasso-ok'],['2500','/ram-2500-3500-heavy-duty-tulsa-ok'],['3500','/ram-2500-3500-heavy-duty-tulsa-ok'],['promaster','/cars/new-van'],['durango','/dodge-durango-tulsa-ok'],['hornet','/dodge-hornet-research-hub'],['charger','/dodge-charger-research-hub'],['pacifica','/chrysler-pacifica-research-hub'],['voyager','/chrysler-voyager-research-hub']];
   var ours=['jeep','ram','dodge','chrysler','wagoneer'].indexOf(mk)>=0;
   if(used){
    if(mk==='ram'&&md.indexOf('1500')>=0)g='/used-ram-1500-tulsa-ok';
    else if(mk==='jeep')g='/used-jeeps-tulsa-ok';
    else if(/f-?150|f-?250|f-?350|silverado|sierra|tundra|tacoma|colorado|canyon|ranger|frontier|titan|2500|3500|ridgeline|maverick|gladiator/.test(md))g='/used-trucks-tulsa-ok';
    else g='/used-cars-under-20000-tulsa-ok';
   }
   if(!used&&ours){for(var i=0;i<M.length;i++){if(md.indexOf(M[i][0])>=0){g=M[i][1];break;}}}
   var a=b.querySelector('.ptr-vl-guide');if(a&&g)a.setAttribute('href',g);
   var o=b.querySelector('.ptr-vl-owasso');
   if(o){o.setAttribute('href',used?'/used-cars-owasso-ok':(mk==='jeep'?'/jeep-dealer-owasso-ok':(mk==='ram'?'/ram-truck-dealer-owasso-ok':'/owasso-ok-jeep-ram-service')));}
  });
 }catch(e){}
}

function fix(){
 vlinks();
 try{
  var p=location.pathname;
  if(p==='/service'||p==='/service/'){
   if(!document.querySelector('main h1')){
    var m=document.querySelector('main');
    if(m){var h=document.createElement('h1');h.id='ptr-svc-h1';h.textContent='Jeep, Ram, Dodge & Chrysler Service in Tulsa, OK';
     h.style.cssText='font-size:clamp(24px,4vw,34px);line-height:1.2;text-align:center;margin:18px 12px 6px';
     var s=document.createElement('p');s.textContent='Factory-certified technicians, genuine Mopar parts, shuttle and loaner vehicles at 4627 S Memorial Dr, serving Tulsa, Broken Arrow, Owasso, Jenks, Bixby, Sand Springs and Sapulpa.';
     s.style.cssText='text-align:center;max-width:760px;margin:0 auto 14px;padding:0 12px';
     m.insertBefore(s,m.firstChild);m.insertBefore(h,m.firstChild);}
   }
  }
  if(p.indexOf('/inventory/')===0){
   document.querySelectorAll('.badge .content h1, .badge .content h2').forEach(function(el){
    var d=document.createElement('div');var cs=getComputedStyle(el);
    d.innerHTML=el.innerHTML;d.className=el.tagName==='H1'?'pp-h1':'pp-h2';
    d.style.cssText='font-size:'+cs.fontSize+';font-weight:'+cs.fontWeight+';margin:'+cs.margin+';line-height:'+cs.lineHeight;
    el.parentNode.replaceChild(d,el);
   });
  }
 }catch(e){}
}
fix();
var n=0,t=setInterval(function(){fix();if(++n>20)clearInterval(t)},500);
window.addEventListener('popstate',function(){setTimeout(fix,600)});
var ps=history.pushState;history.pushState=function(){var r=ps.apply(this,arguments);setTimeout(fix,600);setTimeout(fix,1500);return r};
})();

}catch(e){try{console.warn('PTR module 10959',e)}catch(_){}}
/* [11105] */
try{
(function(){var C='#B31111';function paint(b){if(b.getAttribute('data-ptr-solid'))return;b.setAttribute('data-ptr-solid','1');b.style.setProperty('background',C,'important');b.style.setProperty('border-color',C,'important');b.style.setProperty('color','#fff','important');var k=b.querySelectorAll('*');for(var i=0;i<k.length;i++){if(k[i].tagName==='I'){k[i].style.setProperty('filter','brightness(0) invert(1)','important');continue;}k[i].style.setProperty('color','#fff','important');if(k[i].tagName==='svg'||k[i].tagName==='path')k[i].style.setProperty('fill','#fff','important');}}function run(){if(location.pathname.indexOf('/inventory/')!==0)return;var mobile=window.innerWidth<=767;var secs=[];var bs=document.querySelectorAll('button,a');for(var i=0;i<bs.length;i++){var b=bs[i];if(b.closest('[aria-label="Vehicle Card"]')||b.closest('dialog'))continue;var t=(b.textContent||'').trim();/* 12/18/2026: Check Availability stays on phones (top bar button removed) */if(t==='Call Us'||t==='Value Trade'||t==='Estimate Shipping To Your Home'){paint(b);if(secs.indexOf(b.parentElement)<0)secs.push(b.parentElement);}}secs.forEach(function(sec){var ch=sec.children,n=10;for(var j=0;j<ch.length;j++){var x=ch[j],tx=(x.textContent||'').trim();var o=n++;if(/5-Star Google/.test(tx))o=0;else if(tx==='Check Availability')o=1;else if(tx==='Call Us')o=2;else if(tx==='Value Trade')o=3;else if(tx==='Estimate Shipping To Your Home')o=4;x.style.order=o;}});}(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(run);setTimeout(run,1500);setTimeout(run,4000);})();
}catch(e){try{console.warn('PTR module 11105',e)}catch(_){}}
/* [11106] */
try{
(function(){if(window.__ptrDelPop)return;window.__ptrDelPop=1;var css='.ptrD-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:14px}'+'.ptrD-md{position:relative;background:#fff;border-radius:14px;width:100%;max-width:460px;max-height:88vh;overflow:auto;padding:22px 20px 18px;box-sizing:border-box;font-family:inherit;color:#222;box-shadow:0 10px 40px rgba(0,0,0,.35)}'+'.ptrD-x{position:absolute;top:8px;right:10px;width:36px;height:36px;border-radius:50%;border:0;background:#f1f1f1;font-size:24px;line-height:36px;cursor:pointer;color:#333}'+'.ptrD-md h3{margin:0 34px 4px 0;font-size:21px;line-height:1.2}.ptrD-md .s{margin:0 0 12px;color:#555;font-size:14.5px}'+'.ptrD-md ul{margin:0 0 16px;padding:0;list-style:none}.ptrD-md li{position:relative;padding:6px 0 6px 26px;font-size:15px;line-height:1.35}.ptrD-md li:before{content:"✓";position:absolute;left:2px;top:6px;color:#B31111;font-weight:800}'+'.ptrD-md a.b{display:block;text-align:center;text-decoration:none;font-weight:700;border-radius:8px;padding:13px 12px;margin-top:8px;font-size:15.5px}'+'.ptrD-md a.b1{background:#B31111;color:#fff}.ptrD-md a.b2{background:#fff;color:#B31111;border:2px solid #B31111}';var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);function open(){var o=document.createElement('div');o.className='ptrD-ov';o.innerHTML='<div class="ptrD-md" role="dialog" aria-modal="true" aria-label="Patriot Delivers"><button class="ptrD-x" aria-label="Close">×</button>'+'<h3>Patriot Delivers: Nationwide Delivery</h3><p class="s">Buy online and we bring it to your driveway.</p><ul>'+'<li>Delivered in all 50 states by our own insured drivers</li>'+'<li>One vehicle at a time, on our trailer</li>'+'<li>Most deliveries arrive in 2 to 5 days</li>'+'<li>Delivery included within 100 miles on every vehicle we sell</li>'+'<li>A real person handles your deal from start to finish</li></ul>'+'<a class="b b1" href="/shipping-estimate">Estimate Shipping to Your Home</a>'+'<a class="b b2" href="/ship-your-vehicle-to-your-door">How Patriot Delivers Works</a></div>';function close(){o.remove();document.removeEventListener('keydown',k);}function k(e){if(e.key==='Escape')close();}o.addEventListener('click',function(e){if(e.target===o||e.target.className==='ptrD-x')close();});document.addEventListener('keydown',k);document.body.appendChild(o);}document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="/ship-your-vehicle-to-your-door"]');if(!a)return;if(a.closest('.ptrD-md'))return;var t=(a.textContent||'');if(!/Deliver/i.test(t))return;if(!(a.closest('#ptr-mbar')||a.closest('.ptrB')||a.closest('.ptr5')||a.closest('[class*="VDPHeader"]')||/Nationwide/i.test(t)))return;e.preventDefault();e.stopPropagation();open();},true);})();
}catch(e){try{console.warn('PTR module 11106',e)}catch(_){}}
/* [11109] */
try{
(function(){if(window.__ptrQuote)return;window.__ptrQuote=1;var VEH='',VD={},CITY='',ST='';function parseVD(h,n){var seg=(h||'').split('?')[0].split('/').pop()||'';var p=seg.split('-');var vin=(seg.match(/([A-HJ-NPR-Z0-9]{17})$/i)||[])[1]||'';if(vin)p.pop();var d={vin:vin,year:'',make:'',model:'',trim:''};if(/^\d{4}$/.test(p[1]||'')){d.year=p[1];d.make=(p[2]||'').replace(/_/g,' ');d.model=(p[3]||'').replace(/_/g,' ');d.trim=p.slice(4).join(' ').replace(/_/g,' ');}if(n&&d.year){var nn=String(n).replace(/[\u00ae\u2122]/g,'').replace(/\s+/g,' ').trim();var pre=(d.year+' '+d.make+' ').toLowerCase();if(nn.toLowerCase().indexOf(pre)===0){var rest=nn.slice(pre.length);var m=d.model;if(rest.toLowerCase().indexOf((m+'-').toLowerCase())===0){m=rest.split(' ')[0];}if(rest.toLowerCase().indexOf(m.toLowerCase())===0){d.model=rest.slice(0,m.length);d.trim=rest.slice(m.length).trim();}}}return d;}function vdpLabel(){var t=(document.title||'').split(' at ')[0].replace(/[\u00ae\u2122]/g,'').trim();var m=(document.body.innerText||'').match(/Stock #:?\s*([A-Z0-9-]+)/i);var seg=location.pathname.split('/').pop()||'';var vin=(seg.match(/([A-HJ-NPR-Z0-9]{17})$/i)||[])[1]||'';return t+(m?' | Stock '+m[1]:'')+(vin?' | VIN '+vin:'');}function cardLabel(card){var ln=card.querySelector('a[href*="/inventory/"]');var hd=card.querySelector('h2,h3,h4');var nm=(hd&&hd.innerText)||(ln&&(ln.getAttribute('aria-label')||ln.innerText))||'Vehicle';nm=nm.replace(/\s+/g,' ').replace(/[\u00ae\u2122]/g,'').trim().slice(0,90);var m=(card.innerText||'').match(/Stock #:?\s*([A-Z0-9-]+)/i);var vin=ln?((ln.getAttribute('href').match(/([A-HJ-NPR-Z0-9]{17})/i)||[])[1]||''):'';return nm+(m?' | Stock '+m[1]:'')+(vin?' | VIN '+vin:'');}var R={a:3.5,b:3,c:2.5},LBL={a:'2 to 3 days',b:'3 to 5 days',c:'Over 5 days is OK'};var LAT=36.0975,LON=-95.8866,OLAT=35.4676,OLON=-97.5164;var css='.ptrQ-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:12px}'+'.ptrQ-md{position:relative;background:#fff;border-radius:14px;width:100%;max-width:480px;max-height:92vh;overflow:auto;padding:22px 18px 18px;box-sizing:border-box;font-family:inherit;color:#222;box-shadow:0 10px 40px rgba(0,0,0,.35)}'+'.ptrQ-x{position:absolute;top:8px;right:10px;width:36px;height:36px;border-radius:50%;border:0;background:#f1f1f1;font-size:24px;line-height:36px;cursor:pointer;color:#333}'+'.ptrQ-md h3{margin:0 34px 6px 0;font-size:21px;line-height:1.2}.ptrQ-md .s{margin:0 0 14px;color:#555;font-size:14px}'+'.ptrQ-md label{display:block;font-weight:700;font-size:14px;margin:10px 0 6px}'+'.ptrQ-zip{width:100%;box-sizing:border-box;font-size:18px;padding:12px;border:2px solid #ccc;border-radius:8px}'+'.ptrQ-sp{display:flex;flex-direction:column;gap:8px}.ptrQ-sp button{padding:12px;border:2px solid #B31111;background:#fff;color:#B31111;border-radius:8px;font-weight:700;font-size:15px;cursor:pointer}'+'.ptrQ-sp button.on{background:#B31111;color:#fff}'+'.ptrQ-go{display:block;width:100%;margin-top:14px;padding:14px;border:0;border-radius:8px;background:#B31111;color:#fff;font-weight:800;font-size:16px;cursor:pointer}'+'.ptrQ-res{margin-top:16px;padding:14px;border-radius:10px;background:#f6f6f6;text-align:center}.ptrQ-res .t{font-size:30px;font-weight:800;color:#25345D;margin:4px 0}'+'.ptrQ-off{margin-top:14px;padding:14px;border:2px dashed #B31111;border-radius:10px;text-align:center}.ptrQ-off b{color:#B31111}'+'.ptrQ-code{font-size:26px;font-weight:800;letter-spacing:1px;margin:8px 0;color:#B31111}.ptrQ-f{font-size:12px;color:#777;margin-top:10px;line-height:1.4}'+'.ptrQ-ifr{width:100%;height:380px;border:0;margin-top:10px}.ptrQ-err{color:#c00;font-size:14px;margin-top:8px}.ptrQ-tip{font-size:12.5px;color:#555;margin-top:6px}.ptrQ-cp{border:3px dashed #B31111;border-radius:14px;padding:22px 16px;text-align:center;margin:30px 0 12px;background:#fdf3f3}.ptrQ-cp .k{font-weight:800;font-size:17px;text-transform:uppercase;letter-spacing:1px;color:#333}.ptrQ-cp .ptrQ-code{font-size:30px;margin:10px 0;line-height:1.15}.ptrQ-cp .sv{font-size:20px;font-weight:800;color:#25345D}.ptrQ-cp .pr{margin-top:8px;font-size:20px}.ptrQ-cp .pr s{color:#999;font-size:16px}.ptrQ-cp .dt,.ptrQ-cp .vh{font-size:14px;color:#555;margin-top:6px}.ptrQ-cp .ex{font-size:14px;font-weight:800;color:#B31111;margin-top:10px}';var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);function dist(a1,o1,a2,o2){var r=3958.8,t=Math.PI/180,dl=(a2-a1)*t,dn=(o2-o1)*t;var a=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a1*t)*Math.cos(a2*t)*Math.sin(dn/2)*Math.sin(dn/2);return 2*r*Math.asin(Math.sqrt(a));}function money(n){return '$'+n.toLocaleString('en-US');}function code(){var d=new Date();return 'SHIP10-'+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2)+'-'+((VEH.match(/VIN ([A-Z0-9]{17})/i)||[])[1]||'0000').slice(-4);}function exp(){var d=new Date(Date.now()+7*864e5);return (d.getMonth()+1)+'/'+d.getDate()+'/'+d.getFullYear();}function ptrCss(fr,d){if(d.getElementById('ptrQcss'))return;var s=d.createElement('style');s.id='ptrQcss';s.textContent='html,body{height:auto!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#fff!important}body *{visibility:hidden!important}main form,main form *{visibility:visible!important}main form{position:absolute!important;left:0!important;top:0!important;right:0!important;width:auto!important;max-width:none!important;margin:0!important;padding:4px 2px 8px!important;height:auto!important;min-height:0!important;background:#fff!important;z-index:2147483647!important}';(d.head||d.documentElement).appendChild(s);try{fr.setAttribute('scrolling','no');}catch(x){}}function cellNote(fr,d){if(d.__ptrCell)return;d.__ptrCell=1;var dw=fr.contentWindow;function go(e){try{var f=d.querySelector('main form')||d.querySelector('form');if(!f)return;if(e.type==='keydown'&&e.key!=='Enter')return;if(e.type!=='keydown'){var b=e.target.closest&&e.target.closest('button');if(!b||b.type!=='submit')return;}var ph=f.querySelector('input[type=tel]');var pv=ph?(ph.value||'').trim():'';if(!pv)return;var vi=null;[].slice.call(f.querySelectorAll('input')).forEach(function(i){var w=i;while(w.parentElement&&w.parentElement!==f&&w.parentElement.querySelectorAll('input,textarea,select').length===1)w=w.parentElement;var lt=(w.textContent||'').replace(/\*/g,'').trim();if(lt==='Vehicle')vi=i;});if(!vi)return;var base=(vi.value||'').replace(/ \| Cell phone: .*$/,'');var nv=base+' | Cell phone: '+pv+' (mobile)';if(vi.value!==nv){Object.getOwnPropertyDescriptor(dw.HTMLInputElement.prototype,'value').set.call(vi,nv);vi.dispatchEvent(new dw.Event('input',{bubbles:true}));vi.dispatchEvent(new dw.Event('change',{bubbles:true}));}}catch(x){}}['pointerdown','mousedown','touchstart','keydown'].forEach(function(t){d.addEventListener(t,go,true);});}function slim(fr,d,v){ptrCss(fr,d);cellNote(fr,d);var f=d.querySelector('main form')||d.querySelector('form');if(!f)return;try{var b5=f.querySelector(':scope>.ptr5'),ff=f.querySelector(':scope>[class*="formFooter"]');if(b5&&ff&&(ff.compareDocumentPosition(b5)&2))ff.after(b5);}catch(x){}var n=f;while(n&&n!==d.body&&n.parentElement){var p=n.parentElement;[].forEach.call(p.children,function(c){if(c!==n&&c.tagName!=='SCRIPT'&&c.tagName!=='STYLE')c.style.setProperty('display','none','important');});if(p!==d.body){p.style.setProperty('margin-top','0','important');p.style.setProperty('padding-top','0','important');}n=p;}d.body.style.setProperty('margin','0','important');d.body.style.setProperty('padding','0','important');d.documentElement.style.setProperty('padding','0','important');[].slice.call(f.querySelectorAll('input')).forEach(function(i){if(i.type==='checkbox'||i.type==='hidden'||i.type==='radio')return;var w=i;while(w.parentElement&&w.parentElement!==f&&w.parentElement.querySelectorAll('input,textarea,select').length===1)w=w.parentElement;var t=(w.innerText||'')+' '+(i.placeholder||'')+' '+(i.name||'');if(/vehicle|customer city|customer state/i.test(t)&&!i.value&&v){var lt=(w.innerText||'');var val=/customer city/i.test(lt)?CITY:/customer state/i.test(lt)?ST:/vin/i.test(lt)?VD.vin:/year/i.test(lt)?VD.year:/make/i.test(lt)?VD.make:/model/i.test(lt)?VD.model:/trim/i.test(lt)?VD.trim:v;var dw=fr.contentWindow;Object.getOwnPropertyDescriptor(dw.HTMLInputElement.prototype,'value').set.call(i,val||'');i.dispatchEvent(new dw.Event('input',{bubbles:true}));i.dispatchEvent(new dw.Event('change',{bubbles:true}));}if(/vehicle|customer city|customer state/i.test(t)||(/zip/i.test(t)&&/^\d{5}$/.test(i.value)))w.style.setProperty('display','none','important');});fr.dataset.slim='1';function fit(){try{var mb=0;[].forEach.call(f.children,function(c){if(c.offsetHeight){var r=c.getBoundingClientRect().bottom;if(r>mb)mb=r;}});var h=Math.min(Math.ceil(mb+12),1100);if(h>40&&Math.abs((parseInt(fr.style.height,10)||0)-h)>4)fr.style.height=h+'px';}catch(x){}}fit();}function formStep(box,v,doneHtml,z,lockFn){lockFn();box.style.border='0';box.style.padding='0';box.innerHTML='<b>Last step:</b> fill this out and we\'ll take it from here.<iframe class="ptrQ-ifr" src="'+(/Delivery included/.test(v)?'/delivery-included-request':'/delivery-coupon-request')+(window.matchMedia('(max-width: 767px)').matches?'-m':'')+'?embed=1&v='+encodeURIComponent(v)+'"></iframe>';var fr=box.querySelector('iframe'),done=false,o=box.closest('.ptrQ-ov');var iv=setInterval(function(){if(!document.body.contains(o)){clearInterval(iv);return;}try{var dd=fr.contentWindow.document;var t=(dd.body&&dd.body.innerText)||'';var hasForm=!!dd.querySelector('form input');if(!hasForm&&fr.dataset.loaded){fr.dataset.miss=(+fr.dataset.miss||0)+1;}else{fr.dataset.miss=0;}if(!done&&dd.readyState==='complete'&&fr.dataset.loaded&&(+fr.dataset.miss>=2||/real person from our team will contact you/i.test(t))){done=true;clearInterval(iv);var md=o.querySelector('.ptrQ-md');if(md){md.innerHTML='<button class="ptrQ-x" aria-label="Close">\u00d7</button>'+doneHtml+'<button type="button" class="ptrQ-go ptrQ-done">Done</button>';md.scrollTop=0;md.querySelector('.ptrQ-done').addEventListener('click',function(){o.remove();});}else{box.innerHTML=doneHtml;}}if(hasForm){fr.dataset.loaded='1';if(!fr.dataset.z){var zin=[].slice.call(dd.querySelectorAll('input')).filter(function(i){return /zip/i.test(i.placeholder||'');})[0];if(zin){var dw=fr.contentWindow;var set=Object.getOwnPropertyDescriptor(dw.HTMLInputElement.prototype,'value').set;set.call(zin,z);zin.dispatchEvent(new dw.Event('input',{bubbles:true}));zin.dispatchEvent(new dw.Event('change',{bubbles:true}));if(zin.value===z)fr.dataset.z='1';}}slim(fr,dd,v);}}catch(x){}},700);}function open(){var sp='b',loc=null,locked=false;var o=document.createElement('div');o.className='ptrQ-ov';o.innerHTML='<div class="ptrQ-md" role="dialog" aria-modal="true" aria-label="Delivery quote"><button class="ptrQ-x" aria-label="Close">×</button>'+'<h3>Get Your Delivery Price</h3><p class="s">Two quick questions. Your price shows instantly, no information needed other than your home zip code!</p>'+'<label for="ptrQz">1. Your Home Zip Code</label><input id="ptrQz" class="ptrQ-zip" inputmode="numeric" maxlength="5" placeholder="e.g. 73102" autocomplete="postal-code">'+'<label>2. How fast do you want it?</label><div class="ptrQ-sp"><button type="button" data-s="a">2 to 3 days</button><button type="button" data-s="b" class="on">3 to 5 days</button><button type="button" data-s="c">Over 5 days is OK</button></div>'+'<button type="button" class="ptrQ-go">Show My Delivery Price</button><div class="ptrQ-out"></div>'+'<p class="ptrQ-f">Estimate based on approximate driving distance from our dealership to the zip code you used. Your final delivery price is confirmed by our team before you buy. We deliver to the address on your deal.</p></div>';var out=o.querySelector('.ptrQ-out'),zi=o.querySelector('.ptrQ-zip');function lock(){locked=true;}var THANKS='<b>You\'re all set!</b><p class="ptrQ-f">A real person from our team will contact you shortly. Not a bot, not AI.</p>';function syncDeal(sp){try{var v=sessionStorage.getItem('ptrGateV'),S=v?sessionStorage:localStorage,K=v?'ptrBMDv':'ptrBMD',d=JSON.parse(S.getItem(K)||'{}')||{};d.sz=loc.z;d.scity=CITY;d.sst=ST;d.slat=loc.la;d.slon=loc.lo;d.ship=sp;if(!d.zip){d.zip=loc.z;d.city=CITY;d.st=ST;d.lat=loc.la;d.lon=loc.lo;}/* 12/14/2026: writes the DELIVERY ZIP (same as Build My Deal shipping); never changes an existing registration ZIP */S.setItem(K,JSON.stringify(d));window.dispatchEvent(new StorageEvent('storage',{key:'ptrBMD'}));}catch(x){}}function render(){if(!loc)return;var m=loc.m,town=loc.town,z=loc.z;syncDeal(sp);if(m<=100||loc.okc){var why=loc.okc&&m>100?'Delivery is included in the Oklahoma City metro.':'You\'re within about 100 miles of our dealership.';out.innerHTML='<div class="ptrQ-res">About '+m+' miles to '+town+'<div class="t">Delivery Included</div>'+why+'<div class="ptrQ-tip">Added to your deal on every vehicle.</div></div>';return;}var tot=Math.ceil(m*R[sp]/10)*10,save=Math.round(tot*0.1),c=code(),e=exp();out.innerHTML='<div class="ptrQ-res">About '+m+' miles to '+town+' · '+LBL[sp]+'<div class="t">'+money(tot)+'</div>Your delivery total<div class="ptrQ-tip">Tap a different speed above to compare.</div></div>';/*12/17/2026 delivery coupon removed*/var _g=out.querySelector('.ptrQ-get');if(_g)_g.onclick=function(){var tt=out.querySelector('.ptrQ-res .t');if(tt)tt.innerHTML='<s style="color:#999;font-size:20px;font-weight:600">'+money(tot)+'</s> '+money(tot-save);var tip=out.querySelector('.ptrQ-tip');if(tt&&tt.nextSibling&&tt.nextSibling.nodeType===3)tt.nextSibling.textContent='Your delivery total with 10% off';if(tip)tip.style.display='none';formStep(out.querySelector('.ptrQ-off'),VEH+' | Shipping quote of '+money(tot-save)+' after 10% off coupon (was '+money(tot)+', saved '+money(save)+') | '+LBL[sp]+' to '+z+' ('+town+', about '+m+' mi) | Coupon '+c+' exp '+e,'<div class="ptrQ-cp"><div class="k">Your Delivery Coupon</div><div class="ptrQ-code">'+c+'</div><div class="sv">Save '+money(save)+' on Delivery</div><div class="pr"><s>'+money(tot)+'</s> <b>'+money(tot-save)+'</b></div><div class="dt">'+LBL[sp]+' to '+town+'</div><div class="vh">'+VEH.split(' | ').slice(0,2).join(' | ')+'</div><div class="ex">Valid through '+e+'</div></div><p class="ptrQ-f" style="text-align:center">Screenshot this coupon and show it to your salesperson. A real person from our team will contact you shortly. Final delivery price is confirmed by our team before you buy.</p>',z,lock);};}o.querySelectorAll('.ptrQ-sp button').forEach(function(b){b.onclick=function(){if(locked)return;o.querySelectorAll('.ptrQ-sp button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');sp=b.getAttribute('data-s');render();};});function close(){o.remove();document.removeEventListener('keydown',k);}function k(e){if(e.key==='Escape')close();}o.addEventListener('click',function(e){if(e.target===o||e.target.className==='ptrQ-x')close();});document.addEventListener('keydown',k);o.querySelector('.ptrQ-go').onclick=function(){var z=(zi.value||'').replace(/\D/g,'');if(z.length!==5){out.innerHTML='<p class="ptrQ-err">Please enter a 5-digit ZIP code.</p>';return;}locked=false;out.innerHTML='<p class="ptrQ-f">Calculating…</p>';fetch('https://api.zippopotam.us/us/'+z).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){var p=j.places[0],stt=p['state abbreviation'],la=+p.latitude,lo=+p.longitude;if(stt==='AK'||stt==='HI'){loc=null;out.innerHTML='<p class="ptrQ-err">Alaska and Hawaii delivery: call us at <a href="tel:9183723921">(918) 372-3921</a> for a quote.</p>';return;}CITY=p['place name'];ST=stt;loc={la:la,lo:lo,m:Math.round(dist(LAT,LON,la,lo)*1.2),okc:dist(OLAT,OLON,la,lo)<=30,town:p['place name']+', '+stt,z:z};render();}).catch(function(){loc=null;out.innerHTML='<p class="ptrQ-err">We couldn\'t find that ZIP code. Please check it and try again.</p>';});};function conv(){[].forEach.call(o.querySelectorAll('button,a'),function(el){if(el.onclick){var fn=el.onclick;el.onclick=null;el.addEventListener('click',fn);}});}try{new MutationObserver(conv).observe(o,{childList:true,subtree:true});}catch(x){}conv();document.body.appendChild(o);setTimeout(function(){zi.focus();},50);}document.addEventListener('click',function(e){var el=e.target.closest&&e.target.closest('a,button');if(!el)return;if(el.closest('.ptrQ-md'))return;if(!/Estimate Shipping/i.test(el.textContent||''))return;var card=el.closest('[aria-label="Vehicle Card"]');var lab='';if(card){lab=cardLabel(card);}else if(location.pathname.indexOf('/inventory/')===0){lab=vdpLabel();}else{return;}e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();var lnk=card?card.querySelector('a[href*="/inventory/"]'):null;VD=parseVD(card?(lnk?lnk.getAttribute('href'):''):location.pathname,lab.split(' | ')[0]);VEH=lab;open();},true);})();
}catch(e){try{console.warn('PTR module 11109',e)}catch(_){}}
/* [11132] */
try{
(function(){if(window.__ptrLR)return;window.__ptrLR=1;var FRM=true;try{localStorage.removeItem('ptrFormPrev');}catch(x){}var OFR=true;try{var qs=location.search;if(/[?&]ptroffer=1/.test(qs))localStorage.removeItem('ptrOfferPrev');if(/[?&]ptroffer=0/.test(qs))localStorage.setItem('ptrOfferPrev','0');OFR=localStorage.getItem('ptrOfferPrev')!=='0';}catch(x){}function ppVal(){try{var nw=document.querySelector('.ptr250-new');if(nw&&nw.offsetHeight&&/\$[\d,]{4,}/.test(nw.textContent))return nw.textContent.match(/\$[\d,]{4,}/)[0];var lab=[].slice.call(document.querySelectorAll('main *')).find(function(e){return /^PATRIOT PRICE\*?$/i.test((e.textContent||'').trim())&&e.offsetHeight>0&&!e.closest('[aria-label="Vehicle Card"]');});if(!lab)return '';var q=lab.parentElement;for(var j=0;j<4&&q;j++){var m=(q.textContent||'').replace(/PATRIOT PRICE/i,'').match(/\$[\d,]{4,}/);if(m)return m[0];q=q.parentElement;}}catch(x){}return '';}var PATH={'pay':'/lf-vdp-ask-about-payments-','vdp-ca':'/lf-vdp-check-availability-','vdp-st':'/lf-vdp-confirm-availability-','vdp-qp':'/lf-vdp-questions-on-price-','srp-qp':'/lf-srp-questions-on-price-'};var TTL={'pay':'Ask About Payments','vdp-ca':'Check Availability','vdp-st':'Confirm Availability','vdp-qp':'Make an Offer','srp-qp':'Make an Offer'};var SUB={'pay':'Tell us how to reach you and a real person will go over payment options on this vehicle.','vdp-ca':'Tell us how to reach you and a real person will confirm this vehicle is here and ready.','vdp-st':'Tell us how to reach you and a real person will confirm this vehicle is here and ready.','vdp-qp':'Tell us your offer on this vehicle and a real person will get back to you.','srp-qp':'Tell us your offer on this vehicle and a real person will get back to you.'};var css='.ptrL-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:12px}'+'.ptrL-md{position:relative;background:#fff;border-radius:14px;width:100%;max-width:480px;max-height:92vh;overflow:auto;padding:22px 18px 18px;box-sizing:border-box;font-family:inherit;color:#222;box-shadow:0 10px 40px rgba(0,0,0,.35)}'+'.ptrL-x{position:absolute;top:8px;right:10px;width:36px;height:36px;border-radius:50%;border:0;background:#f1f1f1;font-size:24px;line-height:36px;cursor:pointer;color:#333}'+'.ptrL-md h3{margin:0 34px 4px 0;font-size:21px;line-height:1.2}.ptrL-md .v{font-weight:700;font-size:14px;color:#B31111;margin:0 0 6px}.ptrL-md .s{margin:0 0 8px;color:#555;font-size:14px}'+'.ptrL-ifr{width:100%;height:420px;border:0;display:block}.ptrL-done{text-align:center;padding:26px 6px 6px}.ptrL-done .ck{font-size:44px;color:#25345D;line-height:1}.ptrL-done b{display:block;font-size:20px;margin:10px 0 6px}'+'.ptrL-sp{position:absolute;left:0;right:0;margin-top:70px;text-align:center;color:#555;font-size:15px}.ptrL-sp span{display:block;width:34px;height:34px;margin:0 auto 10px;border:4px solid #e3e3e3;border-top-color:#B31111;border-radius:50%;animation:ptrspin .8s linear infinite}@keyframes ptrspin{to{transform:rotate(360deg)}}.ptrL-go{display:block;width:100%;margin-top:16px;padding:14px;border:0;border-radius:8px;background:#B31111;color:#fff;font-weight:800;font-size:16px;cursor:pointer}';var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);function mob(){return window.matchMedia('(max-width: 767px)').matches;}function clean(s){return (s||'').replace(/[®™]/g,'').replace(/\s+/g,' ').trim();}function vdpLabel(){var t=clean((document.title||'').split(' at ')[0]);var m=(document.body.innerText||'').match(/Stock #:?\s*([A-Z0-9-]+)/i);var seg=location.pathname.split('/').pop()||'';var vin=(seg.match(/([A-HJ-NPR-Z0-9]{17})$/i)||[])[1]||'';return t+(m?' | Stock '+m[1]:'')+(vin?' | VIN '+vin:'');}function cardLabel(card){var ln=card.querySelector('a[href*="/inventory/"]');var hd=card.querySelector('h2,h3,h4');var nm=clean((hd&&hd.innerText)||(ln&&(ln.getAttribute('aria-label')||ln.innerText))||'Vehicle').slice(0,90);var m=(card.innerText||'').match(/Stock #:?\s*([A-Z0-9-]+)/i);var vin=ln?((ln.getAttribute('href').match(/([A-HJ-NPR-Z0-9]{17})/i)||[])[1]||''):'';return nm+(m?' | Stock '+m[1]:'')+(vin?' | VIN '+vin:'');}function parseVD(h,n){var seg=(h||'').split('?')[0].split('/').pop()||'';var p=seg.split('-');var vin=(seg.match(/([A-HJ-NPR-Z0-9]{17})$/i)||[])[1]||'';if(vin)p.pop();var d={vin:vin,year:'',make:'',model:'',trim:''};if(/^\d{4}$/.test(p[1]||'')){d.year=p[1];d.make=(p[2]||'').replace(/_/g,' ');d.model=(p[3]||'').replace(/_/g,' ');d.trim=p.slice(4).join(' ').replace(/_/g,' ');}if(n&&d.year){var nn=String(n).replace(/[\u00ae\u2122]/g,'').replace(/\s+/g,' ').trim();var pre=(d.year+' '+d.make+' ').toLowerCase();if(nn.toLowerCase().indexOf(pre)===0){var rest=nn.slice(pre.length);var m=d.model;if(rest.toLowerCase().indexOf((m+'-').toLowerCase())===0){m=rest.split(' ')[0];}if(rest.toLowerCase().indexOf(m.toLowerCase())===0){d.model=rest.slice(0,m.length);d.trim=rest.slice(m.length).trim();}}}return d;}function ptrCss(fr,d){if(d.getElementById('ptrLcss'))return;var s=d.createElement('style');s.id='ptrLcss';s.textContent='html,body{height:auto!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#fff!important}body *{visibility:hidden!important}main form,main form *{visibility:visible!important}main form{position:absolute!important;left:0!important;top:0!important;right:0!important;width:auto!important;max-width:none!important;margin:0!important;padding:4px 2px 8px!important;background:#fff!important;z-index:2147483647!important;height:auto!important;min-height:0!important}';(d.head||d.documentElement).appendChild(s);try{fr.setAttribute('scrolling','no');}catch(x){}}function cellNote(fr,d){if(d.__ptrCell)return;d.__ptrCell=1;var dw=fr.contentWindow;function go(e){try{var f=d.querySelector('main form')||d.querySelector('form');if(!f)return;if(e.type==='keydown'&&e.key!=='Enter')return;if(e.type!=='keydown'){var b=e.target.closest&&e.target.closest('button');if(!b||b.type!=='submit')return;}var ph=f.querySelector('input[type=tel]');var pv=ph?(ph.value||'').trim():'';if(!pv)return;var vi=null;[].slice.call(f.querySelectorAll('input')).forEach(function(i){var w=i;while(w.parentElement&&w.parentElement!==f&&w.parentElement.querySelectorAll('input,textarea,select').length===1)w=w.parentElement;var lt=(w.textContent||'').replace(/\*/g,'').trim();if(lt==='Vehicle')vi=i;});if(!vi)return;var base=(vi.value||'').replace(/ \| Cell phone: .*$/,'');var nv=base+' | Cell phone: '+pv+' (mobile)';if(vi.value!==nv){Object.getOwnPropertyDescriptor(dw.HTMLInputElement.prototype,'value').set.call(vi,nv);vi.dispatchEvent(new dw.Event('input',{bubbles:true}));vi.dispatchEvent(new dw.Event('change',{bubbles:true}));}}catch(x){}}['pointerdown','mousedown','touchstart','keydown'].forEach(function(t){d.addEventListener(t,go,true);});}function prep(fr,d,v,VD,key){ptrCss(fr,d);cellNote(fr,d);var f=d.querySelector('main form')||d.querySelector('form');if(!f)return;if(FRM&&/qp$/.test(key||'')&&!d.getElementById('ptrLh5')){var h5=d.createElement('style');h5.id='ptrLh5';h5.textContent='main form .ptr5{display:none!important}';(d.head||d.documentElement).appendChild(h5);}if(OFR&&/qp$/.test(key||'')){var g5=f.querySelector(':scope>.ptr5');if(g5&&g5.style.order!=='-2'){g5.style.order='-2';g5.style.marginBottom='10px';}}try{var b5=f.querySelector(':scope>.ptr5'),ff=f.querySelector(':scope>[class*="formFooter"]');if(b5&&ff&&(ff.compareDocumentPosition(b5)&2))ff.after(b5);}catch(x){}var dw=fr.contentWindow;[].slice.call(f.querySelectorAll('input')).forEach(function(i){if(i.type==='checkbox'||i.type==='hidden'||i.type==='radio')return;var w=i;while(w.parentElement&&w.parentElement!==f&&w.parentElement.querySelectorAll('input,textarea,select').length===1)w=w.parentElement;var lt=(w.innerText||w.textContent||'');var t=lt+' '+(i.placeholder||'');if(OFR&&/qp$/.test(key||'')&&/your offer|your price/i.test(lt)&&w.style.order!=='-1'){w.style.order='-1';}if(/contact preference/i.test(lt)){if(i.value!=='text'){Object.getOwnPropertyDescriptor(dw.HTMLInputElement.prototype,'value').set.call(i,'text');i.dispatchEvent(new dw.Event('input',{bubbles:true}));i.dispatchEvent(new dw.Event('change',{bubbles:true}));}w.style.setProperty('display','none','important');return;}if(/vehicle/i.test(t)){if(!i.value&&v){var val=/vin/i.test(lt)?VD.vin:/year/i.test(lt)?VD.year:/make/i.test(lt)?VD.make:/model/i.test(lt)?VD.model:/trim/i.test(lt)?VD.trim:v;Object.getOwnPropertyDescriptor(dw.HTMLInputElement.prototype,'value').set.call(i,val||'');i.dispatchEvent(new dw.Event('input',{bubbles:true}));i.dispatchEvent(new dw.Event('change',{bubbles:true}));}w.style.setProperty('display','none','important');}});try{var mb=0;[].forEach.call(f.children,function(c){if(c.offsetHeight){var r=c.getBoundingClientRect().bottom;if(r>mb)mb=r;}});var h=Math.min(Math.ceil(mb+12),1100);if(h>40&&Math.abs((parseInt(fr.style.height,10)||0)-h)>4)fr.style.height=h+'px';}catch(x){}}var PRE={};function cardPP(card){try{var nw=card.querySelector('.ptr250-new');if(nw&&nw.offsetHeight&&/\$[\d,]{4,}/.test(nw.textContent))return nw.textContent.match(/\$[\d,]{4,}/)[0];var m=(card.innerText||'').replace(/\s+/g,' ').match(/PATRIOT PRICE \$([\d,]{4,})/i);return m?'$'+m[1]:'';}catch(x){return '';}}function offerSub(key){if(!OFR)return '';var pp=key==='vdp-qp'?ppVal():key==='srp-qp'?window.__ptrCardPP:'';return pp?'Patriot Price '+pp+'. Make us an offer now and a real person will get back to you as soon as possible.':'';}function open(key,v,VD,pre){var dev=mob()?'m':'d';if(!pre&&PRE[key]&&document.body.contains(PRE[key])&&PRE[key].dataset.dev===dev){var po=PRE[key];delete PRE[key];po.__show(v,VD);return;}var o=document.createElement('div');o.className='ptrL-ov';var nm=v.split(' | ')[0];var sub=SUB[key];if(OFR&&key==='srp-qp'&&!pre&&window.__ptrCardPP){sub=offerSub(key);try{if(window.gtag)gtag('event','ptr_offer_open',{ptr_price_shown:1,ptr_from:'srp',send_to:'G-TXM5JHRWND'});}catch(x){}}if(OFR&&key==='vdp-qp'&&!pre){var pp=ppVal();if(pp){sub='Patriot Price '+pp+'. Make us an offer now and a real person will get back to you as soon as possible.';try{if(window.gtag)gtag('event','ptr_offer_open',{ptr_price_shown:1,send_to:'G-TXM5JHRWND'});}catch(x){}}}o.innerHTML='<div class="ptrL-md" role="dialog" aria-modal="true" aria-label="'+TTL[key]+'"><button class="ptrL-x" aria-label="Close">×</button><h3>'+TTL[key]+'</h3><p class="v">'+nm.replace(/</g,'')+'</p><p class="s">'+sub+'</p><iframe class="ptrL-ifr" src="'+PATH[key]+dev+'?embed=1"></iframe></div>';function close(){o.remove();document.removeEventListener('keydown',k);}function k(e){if(e.key==='Escape')close();}o.addEventListener('click',function(e){if(e.target===o||(e.target.className==='ptrL-x'))close();});if(pre){o.style.cssText='visibility:hidden!important;pointer-events:none!important';o.setAttribute('aria-hidden','true');o.dataset.dev=dev;PRE[key]=o;o.__show=function(nv,nVD){if(nv){v=nv;VD=nVD||{};nm=v.split(' | ')[0];var pv=o.querySelector('.ptrL-md p.v');if(pv)pv.textContent=nm.replace(/</g,'');}if(/qp$/.test(key)){var su=offerSub(key);if(su){var ps=o.querySelector('.ptrL-md p.s');if(ps)ps.textContent=su;try{if(window.gtag)gtag('event','ptr_offer_open',{ptr_price_shown:1,ptr_from:key==='srp-qp'?'srp':'vdp',send_to:'G-TXM5JHRWND'});}catch(x){}}}try{var dd0=o.querySelector('iframe').contentWindow.document;prep(o.querySelector('iframe'),dd0,v,VD,key);}catch(x){}o.style.cssText='';o.removeAttribute('aria-hidden');document.addEventListener('keydown',k);try{if(window.gtag)gtag('event','ptr_form_open',{ptr_form:key,ptr_preloaded:1,send_to:'G-TXM5JHRWND'});}catch(x){}};}else{document.addEventListener('keydown',k);try{if(window.gtag)gtag('event','ptr_form_open',{ptr_form:key,ptr_preloaded:0,send_to:'G-TXM5JHRWND'});}catch(x){}}document.body.appendChild(o);var fr=o.querySelector('iframe'),done=false;if(FRM&&/qp$/.test(key)&&window.ptr5El){try{fr.parentNode.insertBefore(window.ptr5El('sm'),fr);}catch(x){}}if(FRM){fr.style.visibility='hidden';var sp=document.createElement('div');sp.className='ptrL-sp';sp.innerHTML='<span></span>Loading the form...';fr.parentNode.insertBefore(sp,fr);}var iv=setInterval(function(){if(!document.body.contains(o)){clearInterval(iv);return;}try{var dd=fr.contentWindow.document;var t=(dd.body&&dd.body.innerText)||'';var hasForm=!!dd.querySelector('form input');if(hasForm){fr.dataset.loaded='1';prep(fr,dd,v,VD,key);if(FRM&&!fr.dataset.shown){fr.dataset.shown='1';setTimeout(function(){fr.style.visibility='';var sx=o.querySelector('.ptrL-sp');if(sx)sx.remove();},150);}if(key==='pay'){var sb=dd.querySelector('main form button[type=submit]');if(sb&&sb.textContent!=='Ask About Payments')sb.textContent='Ask About Payments';}}if(!hasForm&&fr.dataset.loaded){fr.dataset.miss=(+fr.dataset.miss||0)+1;}else{fr.dataset.miss=0;}if(!done&&dd.readyState==='complete'&&fr.dataset.loaded&&(+fr.dataset.miss>=2||/real person from our team will contact you/i.test(t))){done=true;clearInterval(iv);var md=o.querySelector('.ptrL-md');md.innerHTML='<button class="ptrL-x" aria-label="Close">×</button><div class="ptrL-done"><div class="ck">✓</div><b>Thank you!</b>A real person from our team will contact you shortly about the '+nm.replace(/</g,'')+'.</div><button type="button" class="ptrL-go">Done</button>';md.querySelector('.ptrL-go').addEventListener('click',close);}}catch(x){}},FRM?200:700);}document.addEventListener('click',function(e){var el=e.target.closest&&e.target.closest('a,button');if(!el)return;if(el.closest('.ptrL-md')||el.closest('.ptrQ-md')||el.closest('[role="dialog"]'))return;if(el.type==='submit'&&el.closest('form'))return;var txt=clean(el.innerText||el.textContent);var card=el.closest('[aria-label="Vehicle Card"]');var key=null;if(card){if(/^(Questions on Price\??|Make an Offer)$/i.test(txt))key='srp-qp';}else if(location.pathname.indexOf('/inventory/')===0){if(/^Check Availability$/i.test(txt))key='vdp-ca';else if(/^Confirm Availability$/i.test(txt))key='vdp-st';else if(/^(Questions on Price\??|Make (us )?an Offer)$/i.test(txt))key='vdp-qp';}if(!key)return;e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();if(FRM&&key==='srp-qp'&&card)window.__ptrCardPP=cardPP(card);if(OFR&&!FRM&&key==='srp-qp'&&card){var lk=card.querySelector('a[href*="/inventory/"]');if(lk){location.href=lk.href.split('#')[0]+'#ptr-offer';return;}}var v,VD;if(card){var ln=card.querySelector('a[href*="/inventory/"]');v=cardLabel(card);VD=parseVD(ln?ln.getAttribute('href'):'',v.split(' | ')[0]);}else{v=vdpLabel();VD=parseVD(location.pathname,v.split(' | ')[0]);}open(key,v,VD);},true);if(OFR&&location.hash==='#ptr-offer'&&location.pathname.indexOf('/inventory/')===0){var tries=0;var ai=setInterval(function(){tries++;var ready=ppVal()||tries>15;if(!ready)return;clearInterval(ai);try{history.replaceState(null,'',location.pathname+location.search);}catch(x){}var v0=vdpLabel();open('vdp-qp',v0,parseVD(location.pathname,v0.split(' | ')[0]));},400);}function preload(key){return false;}function pkey(el){var txt=clean(el.innerText||el.textContent||'');if(el.closest('[aria-label="Vehicle Card"]'))return null;if(/^Check Availability$/i.test(txt))return 'vdp-ca';if(/^Confirm Availability$/i.test(txt))return 'vdp-st';if(/^(Questions on Price\??|Make (us )?an Offer)$/i.test(txt))return 'vdp-qp';if(/^Ask About Payments$/i.test(txt))return 'pay';return null;}
/* 12/14/2026: Ask About Payments (units that show no payment) */
window.ptrAskPay=function(el){var card=el&&el.closest&&el.closest('[aria-label="Vehicle Card"]'),v,VD;if(card){var ln=card.querySelector('a[href*="/inventory/"]');v=cardLabel(card);VD=parseVD(ln?ln.getAttribute('href'):'',v.split(' | ')[0]);}else{v=vdpLabel();VD=parseVD(location.pathname,v.split(' | ')[0]);}open('pay',v,VD);};})();
}catch(e){try{console.warn('PTR module 11132',e)}catch(_){}}
/* [11174] */
try{
(function(){if(window.__ptrHT)return;window.__ptrHT=1;var MAP={'under-25k':'/cars/used-inventory','ram-hd':'/cars/new-inventory','prequal':'/pre-qualify','trade':'/trade-valuation','service':'/service','specials':'/cars/new-and-used-vehicle-specials'};function key(a){var c=(a.className||'').toString();if(c.indexOf('GroupCTA')<0&&c.indexOf('FilterButton')<0)return null;var t=(a.innerText||'').replace(/\s+/g,' ').trim();if(/Under \$?25K/i.test(t))return 'under-25k';if(/RAM 2500\/3500/i.test(t))return 'ram-hd';if(/^Get Pre-Qualified$/i.test(t))return 'prequal';if(/^Value Your Trade$/i.test(t))return 'trade';if(/^Schedule Service$/i.test(t))return 'service';if(/^Manager.s Specials$/i.test(t))return 'specials';return null;}function nav(u,rep){try{if(window.next&&window.next.router){if(rep)window.next.router.replace(u);else window.next.router.push(u);return;}}catch(x){}if(rep)location.replace(u);else location.href=u;}document.addEventListener('click',function(e){if(location.pathname!=='/')return;if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey)return;var a=e.target.closest&&e.target.closest('a');if(!a||!a.closest('main'))return;var k=key(a);if(!k)return;var h=a.getAttribute('href');if(!h)return;try{sessionStorage.setItem('ptrGoTo',h);}catch(x){return;}e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();nav('/go-home-'+k,false);},true);function chk(){var p=location.pathname.replace(/\/$/,'');if(p.indexOf('/go-home-')!==0)return;if(window.__ptrGoP===location.href)return;window.__ptrGoP=location.href;var t=null;try{t=sessionStorage.getItem('ptrGoTo');sessionStorage.removeItem('ptrGoTo');}catch(x){}if(!t)t=MAP[p.slice(9)]||'/';setTimeout(function(){nav(t,true);},700);}(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(chk);if(document.readyState!=='loading')chk();else document.addEventListener('DOMContentLoaded',chk);ptrBurst(chk,500);})();
}catch(e){try{console.warn('PTR module 11174',e)}catch(_){}}
/* [11179] */
try{
(function(){if(window.__ptrC41)return;window.__ptrC41=1;function lab(p){if(p.closest('[class*="ColorDisplay"],[class*="colorInfo"],[class*="Color-module"]'))return true;var a=[p.previousElementSibling,p.parentElement&&p.parentElement.previousElementSibling,p.parentElement&&p.parentElement.parentElement&&p.parentElement.parentElement.previousElementSibling];for(var i=0;i<a.length;i++){if(a[i]&&/colou?r/i.test(a[i].textContent||''))return true;}var r=p.closest('li,tr,dl,[class*="detail"],[class*="Detail"],[class*="spec"],[class*="Spec"]');return !!(r&&/colou?r/i.test((r.textContent||'').replace(/'?41/g,'')));}function fix(){if(location.pathname.indexOf('/inventory/')!==0)return;var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var t,hits=[];while((t=w.nextNode())){var v=t.nodeValue.trim();if(v==='41'||v==="'41")hits.push(t);}hits.forEach(function(t){var p=t.parentElement;if(p&&lab(p))t.nodeValue=t.nodeValue.replace(/'?41/,'41 (Green)');});}if(window.ptrReg)window.ptrReg(fix);else (window.__ptrQ=window.__ptrQ||[]).push(fix);fix();})();
}catch(e){try{console.warn('PTR module 11179',e)}catch(_){}}
/* [11314] */
try{
(function(){if(window.__ptr4x4)return;window.__ptr4x4=1;var M={},ssr=0;function vehOf(c){var k=Object.keys(c).find(function(x){return x.indexOf('__reactFiber')===0;});var f=k&&c[k],n=0;for(;f&&n<25;n++){var p=f.memoizedProps;if(p&&p.vehicle&&typeof p.vehicle==='object')return p.vehicle;f=f.return;}return null;}var TRK=/(F-?\d50|Silverado|Sierra|Ram\b|Tundra|Tacoma|Colorado|Canyon|Ranger|Frontier|Titan|Ridgeline|Maverick|Santa Cruz|Gladiator|Lightning|Cybertruck|Dakota|ProMaster|Transit|Express|Savana|Sprinter|Pickup|Truck)/i;function lbl(v,t){v=String(v||'').trim();if(/^(4WD|4X4|FOUR ?WHEEL|FourWheelDrive)/i.test(v))return '4x4';if(/^(AWD|ALL ?WHEEL|AllWheelDrive)/i.test(v))return 'AWD';if(/^(FWD|FRONT)/i.test(v))return 'FWD';if(/^(RWD|REAR|2WD|4X2|TWO)/i.test(v))return TRK.test(t||'')?'2WD':'RWD';return '';}function shortEng(t,mk,dz){t=String(t||'').trim();var d=(t.match(/(\d{1,2}\.\d)\s?L\b/i)||[])[1];dz=dz||/diesel/i.test(t);if(dz){var dn='';if(/cummins/i.test(t)||(/ram|dodge/i.test(mk)&&/^(6\.7|5\.9)$/.test(d||'')))dn='Cummins';else if(/duramax/i.test(t)||(/chevrolet|chevy|gmc/i.test(mk)&&/^(6\.6|3\.0)$/.test(d||'')))dn='Duramax';else if(/power ?stroke/i.test(t)||(/ford/i.test(mk)&&/^(6\.7|6\.4|6\.0|7\.3)$/.test(d||'')))dn='Powerstroke';else if(/ecodiesel/i.test(t)||(/ram|jeep/i.test(mk)&&d==='3.0'))dn='EcoDiesel';return [dn,d?d+'L':'','Diesel'].filter(function(s){return s;}).join(' ');}var nm=(t.match(/\b(HEMI|Hurricane|EcoBoost|Coyote)\b/i)||[])[1]||'';var c=(t.match(/\b([VIHW]\d{1,2})\b/)||[])[1];if(!c){var hu=(t.match(/Hurricane\s?(\d)\b/i)||[])[1];if(hu)c='I'+hu;}if(!c){var n=(t.match(/(\d{1,2})[- ]Cyl/i)||[])[1];if(n)c=n+'-Cyl';}var x='';if(/supercharg/i.test(t))x='Supercharged';else if(/turbo/i.test(t)&&!/ecoboost/i.test(nm))x='Turbo';var h=/hybrid/i.test(t)?'Hybrid':'';if(/electric/i.test(t)&&!d)return 'Electric';if(!d&&!c)return t;return [nm,d?d+'L':'',c||'',x,h].filter(function(s){return s;}).join(' ');}function addHits(o){try{var rs=o&&o.results?o.results:[o];rs.forEach(function(r){(r&&r.hits||[]).forEach(function(h){if(h&&h.stock_number)M[String(h.stock_number).trim()]=h.drivetrain||'';});});}catch(e){}}function eat(t){if(!t||t.indexOf('stock_number')<0)return;try{addHits(JSON.parse(t));}catch(e){}}try{var oo=XMLHttpRequest.prototype.open,os=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.open=function(m,u){this.__pu=String(u||'');return oo.apply(this,arguments);};XMLHttpRequest.prototype.send=function(){var x=this;if(/algolia/i.test(x.__pu))x.addEventListener('load',function(){try{eat(x.responseText);}catch(e){}});return os.apply(this,arguments);};}catch(e){}try{var of=window.fetch;window.fetch=function(u){var p=of.apply(this,arguments);try{var s=String(u&&u.url||u);if(/algolia/i.test(s))p.then(function(r){r.clone().text().then(eat);}).catch(function(){});}catch(e){}return p;};}catch(e){}function ld(){var ss=document.scripts;if(ss.length!==ssr){ssr=ss.length;var t='';for(var i=0;i<ss.length;i++){var s=ss[i];if(s.type==='application/ld+json'){try{var walk=function(x){if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object'){if(x.sku&&x.driveWheelConfiguration&&!(x.sku in M))M[String(x.sku).trim()]=String(x.driveWheelConfiguration).replace(/Configuration$/,'');for(var k in x)walk(x[k]);}};walk(JSON.parse(s.textContent));}catch(e){}}else if(!s.src&&s.textContent.indexOf('drivetrain')>-1)t+=s.textContent;}var ps=t.split('car_condition');for(var j=1;j<ps.length;j++){var a=ps[j].match(/stock_number\\*":\\*"([^"\\]+)/),d=ps[j].match(/drivetrain\\*":\\*"([^"\\]*)/);if(a&&!(a[1] in M))M[a[1]]=d?d[1]:'';}}}var PQ={};try{var SC=JSON.parse(sessionStorage.getItem('ptrDT')||'{}');for(var k0 in SC)if(!(k0 in M))M[k0]=SC[k0];}catch(e){}function q(st,card){if(!st||PQ[st]||!card)return;var a=card.querySelector('a[href*="/inventory/"]');if(!a)return;PQ[st]=1;setTimeout(function(){if(st in M)return;fetch(a.getAttribute('href'),{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){var m=t.match(/drivetrain\\*":\\*"([^"\\]*)/)||t.match(/driveWheelConfiguration\\*":\\*"([A-Za-z]+)/);var v=m?m[1].replace(/Configuration$/,''):'';M[st]=v;try{var s=JSON.parse(sessionStorage.getItem('ptrDT')||'{}');s[st]=v;sessionStorage.setItem('ptrDT',JSON.stringify(s));}catch(e){}}).catch(function(){});},1500);}var DT=/^(4WD|4X4|AWD|FWD|RWD|2WD)$/i;function mk(src,cls,key,txt,ctn){var ex=ctn.querySelector('.'+cls);if(ex&&ex.getAttribute('data-k')===key)return;if(ex)ex.remove();var n=src.cloneNode(true);n.classList.remove('ptr-b-eng');n.classList.remove('ptr-b-dt');n.classList.add(cls);n.setAttribute('data-k',key);n.removeAttribute('style');var ic=n.querySelector('svg,i');if(ic&&(cls==='ptr-4x4'||cls==='ptr-col'))ic.remove();var tt=n.querySelector('[class*="__badgeTitle"]');if(!tt){tt=document.createElement('div');n.appendChild(tt);}tt.textContent=txt;ctn.appendChild(n);}function run(){ld();document.querySelectorAll('[aria-label="Vehicle Card"] [class*="CardBadges-module"][class*="__scrollerCtn"]').forEach(function(ctn){if(!ctn.querySelector('i[data-icon="refresh"],i[data-icon="star"]'))return;var card=ctn.closest('[aria-label="Vehicle Card"]');var h4=card&&card.querySelector('h4');var make=h4?h4.textContent:'';var fu=ctn.querySelector('i[data-icon="local_gas_station"]');var dz=!!(fu&&/diesel/i.test(fu.parentElement.textContent));if(fu){var en=fu.parentElement.nextElementSibling;if(en&&!en.classList.contains('ptr-4x4')&&!en.classList.contains('ptr-engs')&&!DT.test(en.textContent.trim())&&!en.classList.contains('ptr-b-eng'))en.classList.add('ptr-b-eng');}var nat=null;[].slice.call(ctn.children).forEach(function(b){if(b.classList.contains('ptr-4x4')||b.classList.contains('ptr-engs'))return;var tx=b.textContent.trim();if(/^3rd Row$/i.test(tx)&&!b.classList.contains('ptr-b-3r'))b.classList.add('ptr-b-3r');if(DT.test(tx)){if(!b.classList.contains('ptr-b-dt'))b.classList.add('ptr-b-dt');nat=tx;}});if(!ctn.querySelector('.ptr-b-eng')){[].slice.call(ctn.children).some(function(b){var tx=b.textContent.trim();if(b.classList.contains('ptr-4x4')||b.classList.contains('ptr-engs')||b.tagName==='A'||DT.test(tx)||/3rd Row/i.test(tx)||b.querySelector('[class*="__miles"]')||b.querySelector('i'))return false;if(/(\d\.\d ?L|\bV\d+\b|\bI\d\b|HEMI|Electric|Turbo|kW|Hybrid)/i.test(tx)){b.classList.add('ptr-b-eng');return true;}return false;});}var eb=ctn.querySelector('.ptr-b-eng');var se='';if(eb){var et=eb.textContent.trim();se=shortEng(et,make,dz);mk(eb,'ptr-engs',et+'|'+se,se,ctn);}if(fu){var ft=fu.parentElement.textContent.trim();var alt=/electric|hybrid|plug/i.test(ft)&&!/hybrid|electric/i.test(se);fu.parentElement.classList.toggle('ptr-b-dsl',(dz&&!eb)||alt);}try{var cv=vehOf(card),gc=cv&&String(cv.generic_exterior_color||'').trim();var cs0=eb||ctn.querySelector('.ptr-b-dt')||(ctn.querySelector('i[data-icon="numbers"]')||{}).parentElement;if(gc&&!/^(other|unknown|n\/a)$/i.test(gc)&&cs0)mk(cs0,'ptr-col',gc,gc,ctn);}catch(e){}var sb=ctn.querySelector('i[data-icon="numbers"]');var st=sb?sb.parentElement.textContent.trim():'';var L;if(nat!==null)L=lbl(nat,make);else if(st&&(st in M))L=lbl(M[st],make);else{q(st,card);return;}if(!L){var e2=ctn.querySelector('.ptr-4x4');if(e2)e2.remove();return;}var src=eb||ctn.querySelector('.ptr-b-dt')||(sb&&sb.parentElement);if(!src)return;mk(src,'ptr-4x4',st+L,L,ctn);});}if(window.ptrReg)window.ptrReg(run);else (window.__ptrQ=window.__ptrQ||[]).push(run);run();})();
}catch(e){try{console.warn('PTR module 11314',e)}catch(_){}}
/* [11339] */
try{
(function(){if(window.__ptrUsedSort)return;window.__ptrUsedSort=1;var F='?filters='+encodeURIComponent(JSON.stringify({sortBy:{option:{label:'Price',value:'price',type:'value'},direction:'desc'},appliedFilters:{}}));var last='';
function go(){var p=location.pathname.replace(/\/+$/,'');var k=p+location.search;if(k===last)return;last=k;if(p!=='/cars/used-inventory'||location.search)return;try{if(window.next&&window.next.router&&window.next.router.replace){window.next.router.replace(p+F);return;}}catch(e){}history.replaceState(null,'',p+F);location.reload();}
/* clicks on a plain Used Inventory link go straight to the sorted URL (one page load instead of two) */
document.addEventListener('click',function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank')return;var u;try{u=new URL(a.href,location.href);}catch(x){return;}if(u.origin!==location.origin||u.pathname.replace(/\/+$/,'')!=='/cars/used-inventory'||u.search)return;try{if(window.next&&window.next.router&&window.next.router.push){e.preventDefault();window.next.router.push('/cars/used-inventory'+F);}}catch(x){}},true);
ptrBurst(go,400);})();
}catch(e){try{console.warn('PTR module 11339',e)}catch(_){}}
/* [11340] */
try{
(function(){if(window.__ptrVminiPos)return;window.__ptrVminiPos=1;var q=false;
function pos(){q=false;var b=document.getElementById('ptr-vmini');if(!b||!b.classList.contains('on'))return;var n=document.querySelector('nav[class*="GlassNavBar"]');var nb=n?Math.max(0,Math.round(n.getBoundingClientRect().bottom)):56;var hd=document.querySelector('[class*="VDPHeader-module"][class*="__header"]');var hb=hd?Math.round(hd.getBoundingClientRect().bottom):0;var tp=Math.max(nb,hb);if(b.style.top!==tp+'px'){b.style.top=tp+'px';document.documentElement.style.setProperty('--ptrvb',(tp+(b.offsetHeight||51))+'px');}}
function req(){if(!q){q=true;requestAnimationFrame(pos);}}
window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',req,{passive:true});window.addEventListener('wheel',req,{passive:true});if(window.ptrReg)window.ptrReg(req);else (window.__ptrQ=window.__ptrQ||[]).push(req);})();
}catch(e){try{console.warn('PTR module 11340',e)}catch(_){}}
/* [11341] */
try{
(function(){if(window.__ptrMS)return;window.__ptrMS=1;
var K='ptrMS2',V=null,busy=0;
var css='.ptrMS{position:absolute;bottom:0;right:0;width:165px;height:165px;overflow:hidden;z-index:5;pointer-events:none}'+
'.ptrMS span{position:absolute;display:block;width:250px;right:-65px;bottom:52px;transform:rotate(-45deg);background:#33F533;color:#111;text-align:center;font:900 12px/1 Arial,Helvetica,sans-serif;letter-spacing:.3px;padding:6px 0;text-shadow:1px 1px 0 #8a8a8a;box-shadow:0 -2px 6px rgba(0,0,0,.35);text-transform:uppercase;white-space:nowrap}'+
'.ptrMS.v{width:240px;height:240px}.ptrMS.v span{width:360px;right:-90px;bottom:76px;font-size:17px;padding:8px 0;text-shadow:1.5px 1.5px 0 #8a8a8a}'+
'@media(max-width:820px){.ptrMS.v{width:165px;height:165px}.ptrMS.v span{width:250px;right:-65px;bottom:52px;font-size:12px;padding:6px 0}}'+
'.ptr-msw [class*="CarouselChrome-module"][class*="__count"]:not([class*="Ctn"]){position:absolute!important;top:12px!important;right:12px!important;bottom:auto!important;left:auto!important;margin:0!important}';
function sty(){if(document.getElementById('ptr-ms-css'))return;var s=document.createElement('style');s.id='ptr-ms-css';s.textContent=css;document.head.appendChild(s);}
function load(){try{var c=JSON.parse(sessionStorage.getItem(K)||'null');if(c&&Date.now()-c.t<1800000){V=c.v;return;}}catch(e){}
if(busy)return;busy=1;fetch('/cars/used-manager-special',{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){var m,re=/"vin[^A-Za-z0-9]{1,8}([A-HJ-NPR-Z0-9]{17})/g,o={};while((m=re.exec(h)))o[m[1]]=1;V=o;try{sessionStorage.setItem(K,JSON.stringify({t:Date.now(),v:o}))}catch(e){}busy=0;run();}).catch(function(){busy=0;});}
/* specials from the vehicle's own data (Motive "collections" spx-YYYYMMDD stamp set each Sunday, good for 7 days) - no page downloads */
var SPXD=null,SPXT=0;function spxDays(){if(!SPXD||Date.now()-SPXT>60000){SPXT=Date.now();var f=function(o){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()+o*864e5)).replace(/\D/g,'');};var h=+new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',hourCycle:'h23'}).format(new Date());SPXD={t:f(0),y:f(-1),w:f(-6),w7:f(-7),early:h<3};}return SPXD;}
function spxOn(v){if(!v)return false;var d=spxDays();return (v.collections||[]).some(function(c){var m=/^spx-(\d{8})[a-l]?$/.exec(String(c));return !!m&&(m[1]<=d.t&&(m[1]>=d.w||(d.early&&m[1]===d.w7)));});}
function spxF(el,vin){var k=Object.keys(el).find(function(x){return x.indexOf('__reactFiber')===0;});var f=k&&el[k],n=0;for(;f&&n<30;n++){var p=f.memoizedProps;if(p&&p.vehicle&&typeof p.vehicle==='object'&&(!vin||String(p.vehicle.vin||'').toUpperCase()===vin))return p.vehicle;f=f.return;}return null;}
var SPXC={};function spxVdp(vin){vin=String(vin||'').toUpperCase();if(SPXC[vin])return SPXC[vin];var els=document.querySelectorAll('[class*="PrintableVehicleCard"] img,[class*="PrintableVehicleCard"] picture,main img,main h1');for(var i=0;i<els.length&&i<80;i++){var v=spxF(els[i],vin);if(v){SPXC[vin]=v;return v;}}return null;}

function vinOf(a){var m=(a||'').match(/([A-HJ-NPR-Z0-9]{17})(?:[/?#]|$)/);return m?m[1]:null}
function add(w,vdp){if(!w)return;if(w.querySelector(':scope>.ptrMS'))return;var d=document.createElement('div');d.className='ptrMS'+(vdp?' v':'');d.setAttribute('aria-label',"Manager's Special");d.innerHTML='<span>Manager&#8217;s Special</span>';w.appendChild(d);w.classList.add('ptr-msw');}
function rem(w){if(!w)return;var x=w.querySelector(':scope>.ptrMS');if(x)x.remove();w.classList.remove('ptr-msw');}
function run(){var cards=document.querySelectorAll('[aria-label="Vehicle Card"]');var isV=location.pathname.indexOf('/inventory/')===0;if(!cards.length&&!isV)return;sty();
[].forEach.call(cards,function(c){var a=c.querySelector('a[href*="/inventory/"]');var v=a&&vinOf(a.getAttribute('href'));var w=c.querySelector('[class*="VehicleCarousel-module"][class*="__wrapper"]');var vv=spxF(c,null);if(!vv)return;if((vv.car_condition==='Used'||vv.car_condition==='New')&&spxOn(vv))add(w,0);else rem(w);});
if(isV){var v=vinOf(location.pathname),vv=v&&spxVdp(v),ok=!!(vv&&vv.car_condition==='Used'&&spxOn(vv));if(v&&!vv)return;[].forEach.call(document.querySelectorAll('[class*="VehicleCarousel-module"][class*="__wrapper"]'),function(w){if(w.closest('[aria-label="Vehicle Card"]'))return;if(ok)add(w,1);else rem(w);});}}
if(window.ptrReg)window.ptrReg(run);else (window.__ptrQ=window.__ptrQ||[]).push(run);run();})();
}catch(e){try{console.warn('PTR module 11341',e)}catch(_){}}
/* [11342] */
try{
(function(){if(window.__ptrSpS)return;window.__ptrSpS=1;
var last='',since=0,done='';
function dest(q){var s=q.toLowerCase().replace(/[^a-z]+/g,' ').trim();
var m=s.match(/^(new |used |pre owned |preowned )?(manager s |managers |manager |manager s|managers|manager)?(special|specials|deal|deals)?$/);
if(!m||(!m[2]&&!m[3]))return null;
if(m[2]&&!m[3]&&s.indexOf('manager')<0)return null;
if(m[2])return '/cars/used-manager-special';
if(m[1]&&m[1].indexOf('new')===0)return '/cars/new-vehicle-specials';
if(m[1])return '/cars/used-manager-special';
return '/cars/new-and-used-vehicle-specials';}
function go(p){try{if(window.next&&window.next.router){window.next.router.push(p);return;}}catch(e){}location.href=p;}
function tick(){var q='';try{q=new URLSearchParams(location.search).get('search')||'';}catch(e){}
if(!q){last='';return;}
if(q!==last){last=q;since=Date.now();return;}
if(Date.now()-since<900)return;
var d=dest(q);if(!d)return;var key=location.pathname+'|'+q;if(done===key)return;done=key;
try{var i=document.activeElement;if(i&&i.blur)i.blur();}catch(e){}
go(d);}
ptrBurst(tick,300);})();
}catch(e){try{console.warn('PTR module 11342',e)}catch(_){}}
/* [11345] */
try{
(function(){if(window.__ptrMSC)return;window.__ptrMSC=1;
var S={name:'Patriot Chrysler Dodge Jeep Ram of Tulsa',url:'www.GoPatriotTulsa.com',close:{1:21,2:21,3:21,4:21,5:21,6:21},list:'/cars/new-vehicle-specials',form:'/lf-vdp-manager-special-coupon',off:250};
var FP='No cash value. Discount applies to vehicle purchase price only. Valid only for the named individual on the vehicle shown, through the expiration date and time. Named individual must be on the purchase agreement. Must be presented at time of purchase. Limit one per household. Not valid on prior sales. Vehicle subject to prior sale.';
var K='ptrMSC1',V=null,busy=0;
function mob(){return window.matchMedia('(max-width: 767px)').matches;}
function money(n){return '$'+Math.round(n).toLocaleString('en-US');}
function esc(s){return String(s||'').replace(/[<>&"]/g,function(c){return {'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c];});}
function ct(d){var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short'}).formatToParts(d).forEach(function(x){p[x.type]=x.value;});return p;}
function expiry(){var p=ct(new Date());var y=+p.year,m=+p.month,d=+p.day;var dt=new Date(Date.UTC(y,m-1,d,12));var n=0,g=0;
for(var i=0;i<14&&n<2;i++){dt=new Date(dt.getTime()+864e5);var mm=dt.getUTCMonth()+1,dd=dt.getUTCDate(),wd=dt.getUTCDay();if(mm===12&&dd===25)continue;if(!S.close[wd])continue;n++;}
var mm2=dt.getUTCMonth()+1,dd2=dt.getUTCDate(),wd2=dt.getUTCDay();var h=(mm2===12&&dd2===24)?14:S.close[wd2];var hh=h>12?h-12:h;var ap=h>=12?'PM':'AM';
function z(v){return (v<10?'0':'')+v;}return z(mm2)+'/'+z(dd2)+'/'+dt.getUTCFullYear()+' at '+hh+':00 '+ap;}
/* specials from the vehicle's own data (Motive "collections" spx-YYYYMMDD stamp set each Sunday, good for 7 days) - no page downloads */
var SPXD=null,SPXT=0;function spxDays(){if(!SPXD||Date.now()-SPXT>60000){SPXT=Date.now();var f=function(o){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()+o*864e5)).replace(/\D/g,'');};var h=+new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',hourCycle:'h23'}).format(new Date());SPXD={t:f(0),y:f(-1),w:f(-6),w7:f(-7),early:h<3};}return SPXD;}
function spxOn(v){if(!v)return false;var d=spxDays();return (v.collections||[]).some(function(c){var m=/^spx-(\d{8})[a-l]?$/.exec(String(c));return !!m&&(m[1]<=d.t&&(m[1]>=d.w||(d.early&&m[1]===d.w7)));});}
function spxF(el,vin){var k=Object.keys(el).find(function(x){return x.indexOf('__reactFiber')===0;});var f=k&&el[k],n=0;for(;f&&n<30;n++){var p=f.memoizedProps;if(p&&p.vehicle&&typeof p.vehicle==='object'&&(!vin||String(p.vehicle.vin||'').toUpperCase()===vin))return p.vehicle;f=f.return;}return null;}
var SPXC={};function spxVdp(vin){vin=String(vin||'').toUpperCase();if(SPXC[vin])return SPXC[vin];var els=document.querySelectorAll('[class*="PrintableVehicleCard"] img,[class*="PrintableVehicleCard"] picture,main img,main h1');for(var i=0;i<els.length&&i<80;i++){var v=spxF(els[i],vin);if(v){SPXC[vin]=v;return v;}}return null;}
function vinOf(a){var m=(a||'').match(/([A-HJ-NPR-Z0-9]{17})(?:[/?#]|$)/i);return m?m[1].toUpperCase():null;}
function load(){try{var c=JSON.parse(sessionStorage.getItem(K)||'null');if(c&&Date.now()-c.t<900000){V=c.v;return;}}catch(e){}
if(busy)return;busy=1;var o={},pages=[S.list,S.list+'?page=2'];Promise.all(pages.map(function(u){return fetch(u,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():'';}).catch(function(){return '';});})).then(function(hs){hs.forEach(function(h){var m,re=/"vin[^A-Za-z0-9]{1,8}([A-HJ-NPR-Z0-9]{17})/g;while((m=re.exec(h)))o[m[1]]=1;});V=o;try{sessionStorage.setItem(K,JSON.stringify({t:Date.now(),v:o}));}catch(e){}busy=0;run();});}
function veh(){var t=(document.title||'').split(' at ')[0].replace(/[\u00ae\u2122]/g,'').replace(/ +/g,' ').trim();var b=document.body.innerText||'';var sm=b.match(/Stock #:? *([A-Z0-9-]+)/i);var vin=vinOf(location.pathname);
var seg=location.pathname.split('/').pop()||'';var p=seg.split('-');var yr=p[1]||'',mk=(p[2]||'').replace(/_/g,' '),md=(p[3]||'').replace(/_/g,' ');var rest=t.toLowerCase().indexOf((yr+' '+mk+' '+md).toLowerCase())===0?t.slice((yr+' '+mk+' '+md).length).trim():'';
var price=null;var leaf=[].slice.call(document.querySelectorAll('main *')).find(function(e){return e.children.length===0&&/^PATRIOT PRICE$/i.test((e.textContent||'').trim())&&e.offsetHeight>0&&!e.closest('[aria-label="Vehicle Card"]');});
if(leaf){var r=leaf;for(var i=0;i<6&&r;i++){var mm=(r.innerText||'').match(/[$]([0-9][0-9,]{3,})/);if(mm){price=+mm[1].replace(/,/g,'');break;}r=r.parentElement;}}
return {title:t,stock:sm?sm[1]:'',vin:vin,year:yr,make:mk,model:md,trim:rest,price:price};}
var css='.qmsO{position:absolute;z-index:6;background:#33F533;color:#111;text-shadow:1px 1px 0 #8a8a8a;border-radius:10px;font-weight:800;line-height:1.2;box-shadow:0 3px 12px rgba(0,0,0,.35);cursor:pointer;font-family:Arial,Helvetica,sans-serif;left:14px;bottom:44px;padding:9px 14px;font-size:17px}.qmsO small{display:block;font-weight:600;margin-top:2px;font-size:12.5px}'+
'.qmsBar{display:none}@media(max-width:767px){.qmsBar{display:block;position:fixed;left:0;right:0;bottom:0;z-index:50;background:#33F533;color:#111;text-shadow:1px 1px 0 #8a8a8a;font-family:Arial,Helvetica,sans-serif;font-weight:800;font-size:15px;line-height:1.2;padding:9px 72px calc(9px + env(safe-area-inset-bottom)) 44px;box-shadow:0 -3px 12px rgba(0,0,0,.25);cursor:pointer;text-align:left}.qmsBar small{display:block;font-weight:600;font-size:10.5px;margin-top:2px;white-space:nowrap;letter-spacing:-.1px}body.qmsHasBar{padding-bottom:64px!important}}'+
'@media(max-width:767px){.qmsO{left:8px;right:8px;bottom:46px;padding:7px 10px;font-size:15px;text-align:center}.qmsO small{font-size:11.5px}}'+
'.qmsB{display:block;width:100%;box-sizing:border-box;padding:14px 10px;border:0;border-radius:8px;background:#33F533;color:#111;text-shadow:1px 1px 0 #8a8a8a;font-weight:800;font-size:16px;line-height:1.2;box-shadow:0 2px 8px rgba(0,0,0,.18);cursor:pointer;font-family:inherit}.qmsB small{display:block;font-weight:600;font-size:12.5px;margin-top:2px}.qmsLT{margin:6px 0 0;text-align:center;font-weight:700;font-size:13px;color:#1a7f37}'+
'.qmsOv{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:10px;font-family:Arial,Helvetica,sans-serif}.qmsOv *{font-family:Arial,Helvetica,sans-serif;box-sizing:border-box}'+
'.qmsM{background:#fff;border-radius:14px;width:100%;max-width:420px;max-height:96vh;overflow:auto;padding:40px 16px 16px;position:relative;color:#111}'+
'.qmsX{position:absolute;top:8px;right:8px;border:0;background:#f2f2f2;border-radius:50%;width:30px;height:30px;font-size:20px;line-height:30px;padding:0;color:#111;cursor:pointer}'+
'.qmsM h2{font-size:26px;font-weight:800;color:#1a7f37;text-align:center;margin:-12px 0 4px;line-height:1.15}.qmsSub{text-align:center;font-size:15px;margin:0 0 12px;color:#333}'+
'.qmsP{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 8px;padding:10px 12px;background:#f4f8f5;border-radius:8px}.qmsP s{color:#888;font-size:15px}.qmsP b{color:#1a7f37;font-size:24px}'+
'.qmsIf{width:100%;height:380px;border:0;display:block}.qmsE{color:#1a7f37;font-weight:700;font-size:13px;text-align:center;margin:8px 0 0}'+
'.qmsC{border:3px dashed #1a7f37;border-radius:12px;padding:14px 12px;text-align:center;margin:0 0 12px;background:#fff}.qmsC .lg{height:40px;max-width:180px;object-fit:contain;display:block;margin:0 auto 4px}.qmsC .st{font-size:14px;font-weight:700;color:#25345D;margin:0 0 10px}'+
'.qmsC .big{font-size:40px;font-weight:900;color:#1a7f37;line-height:1}.qmsC .ms{font-size:13px;font-weight:800;letter-spacing:2px;color:#1a7f37;margin:4px 0 12px}.qmsC .vh{font-weight:700;font-size:15px}.qmsC .vn{font-size:12px;color:#666;margin:2px 0 12px}'+
'.qmsC .pr{font-size:15px;margin:0 0 10px}.qmsC .pr s{color:#888}.qmsC .pr b{color:#1a7f37;font-size:24px}.qmsC .ex{font-size:13px;line-height:1.5;color:#444}.qmsC .ex b{color:#1a7f37}.qmsC .ur{margin:10px 0 0;padding-top:8px;border-top:1px solid #e5e5e5;font-size:15px;font-weight:800;color:#25345D}.qmsC .fp{margin:8px 0 0;font-size:10px;line-height:1.35;color:#777}'+
'.qmsK{display:flex;gap:8px}.qmsK button,.qmsEm{flex:1;padding:12px;border-radius:8px;border:2px solid #1a7f37;background:#fff;color:#1a7f37;font-weight:800;font-size:15px;cursor:pointer}.qmsSv{display:block;width:100%;background:#33F533;color:#111;text-shadow:1px 1px 0 #8a8a8a;border:0;border-radius:8px;padding:13px;font-weight:800;font-size:17px;cursor:pointer}.qmsEm{display:block;width:100%;margin-top:8px}.qmsOr{text-align:center;font-size:12px;color:#777;margin-top:7px}'+
'[class*="MobileStickyCTA-module"]{z-index:30!important}[class*="MobileNavBar-module"]{z-index:31!important}@media print{body>*:not(.qmsOv){display:none!important}.qmsOv{position:static;background:#fff;padding:0}.qmsM{max-height:none;overflow:visible;box-shadow:none}.qmsX,.qmsK,.qmsSv,.qmsEm,.qmsOr{display:none!important}}';
function fx(e){if(e.closest&&e.closest('[class*="MobileStickyCTA-module"],[class*="MobileNavBar-module"],[class*="StickyCTA"]'))return true;while(e&&e!==document.body){if(getComputedStyle(e).position==='fixed')return true;e=e.parentElement;}return false;}
function sty(){if(document.getElementById('qms-css'))return;var s=document.createElement('style');s.id='qms-css';s.textContent=css;document.head.appendChild(s);}
function logo(){var im=[].slice.call(document.querySelectorAll('header img, nav img, img')).filter(function(i){return /patriot/i.test((i.alt||'')+i.src)&&i.offsetHeight>0;})[0];return im?im.src:'';}
function setv(dw,i,val){Object.getOwnPropertyDescriptor(dw.HTMLInputElement.prototype,'value').set.call(i,val);i.dispatchEvent(new dw.Event('input',{bubbles:true}));i.dispatchEvent(new dw.Event('change',{bubbles:true}));}
function prep(fr,d,v,ex,cap){if(!d.getElementById('qmsIcss')){var s=d.createElement('style');s.id='qmsIcss';s.textContent='html,body{height:auto!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#fff!important}body *{visibility:hidden!important}main form,main form *{visibility:visible!important}main form{position:absolute!important;left:0!important;top:0!important;right:0!important;width:auto!important;max-width:none!important;margin:0!important;padding:4px 2px 8px!important;background:#fff!important;z-index:2147483647!important;display:block!important;height:auto!important;min-height:0!important}main form>*{margin:0 0 8px!important;height:auto!important}.ptr5-rv{display:none!important}';(d.head||d.documentElement).appendChild(s);try{fr.setAttribute('scrolling','no');}catch(e){}}
var f=d.querySelector('main form')||d.querySelector('form');if(!f)return;var dw=fr.contentWindow;
[].slice.call(f.querySelectorAll('input')).forEach(function(i){if(i.type==='checkbox'||i.type==='hidden'||i.type==='radio')return;var w=i;while(w.parentElement&&w.parentElement!==f&&w.parentElement.querySelectorAll('input,textarea,select').length===1)w=w.parentElement;var lt=((w.innerText||w.textContent||'')+' '+(i.placeholder||'')).replace(/[*]/g,'').trim();
if(/^vehicle/i.test(lt)){var val=/vin/i.test(lt)?v.vin:/year/i.test(lt)?v.year:/make/i.test(lt)?v.make:/model/i.test(lt)?v.model:/trim/i.test(lt)?v.trim:(v.title+' | Stock '+v.stock+' | VIN '+v.vin+' | MANAGER SPECIAL $250 COUPON | Patriot Price '+money(v.price)+' | Coupon -$250 | Price with coupon '+money(v.price-S.off)+' plus TT&L | Expires '+ex);if(i.value!==val)setv(dw,i,val||'');w.style.setProperty('display','none','important');}
else if(/first/i.test(lt))cap.first=i.value;else if(/last/i.test(lt))cap.last=i.value;else if(/mail/i.test(lt))cap.email=i.value;else if(i.type==='tel'||/phone|cell/i.test(lt))cap.phone=i.value;});
try{var mb=0;[].forEach.call(f.children,function(c){if(c.offsetHeight){var r=c.getBoundingClientRect().bottom;if(r>mb)mb=r;}});var h=Math.min(Math.ceil(mb+12),900);if(h>40&&Math.abs((parseInt(fr.style.height,10)||0)-h)>4)fr.style.height=h+'px';}catch(e){}}
function couponHtml(v,ex,nm,m){var L=logo();return '<div class="qmsC" id="qmsCoupon">'+(L?'<img class="lg" alt="" crossorigin="anonymous" src="'+esc(L)+'">':'')+'<div class="st">'+esc(S.name)+'</div><div class="big">$250 OFF</div><div class="ms">MANAGER&#39;S SPECIAL</div><div class="vh">'+esc(v.title)+' &middot; #'+esc(v.stock)+'</div><div class="vn">VIN '+esc(v.vin)+'</div><div class="pr"><s>'+money(v.price)+'</s>&nbsp; <b>'+money(v.price-S.off)+'</b> + TT&amp;L</div><div class="ex">'+esc(nm)+'<br><b>Expires '+esc(ex)+'</b></div><div class="ur">'+esc(S.url)+'</div><div class="fp">'+esc(FP)+'</div></div>'+
(m?'<button type="button" class="qmsSv">&#11015; Save to Your Phone</button><button type="button" class="qmsEm">&#9993; Email Me</button><div class="qmsOr">or take a screenshot</div>':'<div class="qmsK"><button type="button" class="qp">&#128424; Print</button><button type="button" class="qe">&#9993; Email Me</button></div>');}
function mailto(v,ex,nm,em){var b=S.name+' - $250 MANAGER\'S SPECIAL COUPON\n\n'+v.title+'\nStock #'+v.stock+'\nVIN '+v.vin+'\nPatriot Price: '+money(v.price)+'\nManager Special Coupon: -$250\nYour Price: '+money(v.price-S.off)+' + TT&L\n\nName: '+nm+'\nExpires '+ex+'\n\nShow this email at purchase.\n'+S.url+'\n\n'+FP;return 'mailto:'+encodeURIComponent(em||'')+'?subject='+encodeURIComponent('Your $250 Manager Special Coupon - '+v.title)+'&body='+encodeURIComponent(b);}
function wrap(c,t,x,y,mw,lh){var w=t.split(' '),l='';for(var i=0;i<w.length;i++){var tt=l?l+' '+w[i]:w[i];if(c.measureText(tt).width>mw&&l){c.fillText(l,x,y);y+=lh;l=w[i];}else l=tt;}if(l){c.fillText(l,x,y);y+=lh;}return y;}
function draw(v,ex,nm,img){var W=1080,H=1500,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,W,H);c.setLineDash([24,14]);c.lineWidth=8;c.strokeStyle='#1a7f37';c.strokeRect(30,30,W-60,H-60);c.setLineDash([]);c.textAlign='center';var y=90;
if(img){try{var ih=110,iw=img.naturalWidth*ih/img.naturalHeight;if(iw>460){iw=460;ih=img.naturalHeight*iw/img.naturalWidth;}c.drawImage(img,(W-iw)/2,y,iw,ih);y+=ih+50;}catch(e){y+=10;}}else y+=20;
c.fillStyle='#25345D';c.font='bold 38px Arial';c.fillText(S.name,W/2,y);y+=120;c.fillStyle='#1a7f37';c.font='900 120px Arial';c.fillText('$250 OFF',W/2,y);y+=60;c.fillStyle='#1a7f37';c.font='800 36px Arial';c.fillText("MANAGER'S SPECIAL",W/2,y);y+=90;
c.fillStyle='#111';c.font='bold 42px Arial';y=wrap(c,v.title+' \u00b7 #'+v.stock,W/2,y,W-140,52);c.fillStyle='#666';c.font='32px Arial';c.fillText('VIN '+v.vin,W/2,y);y+=100;
c.font='38px Arial';c.fillStyle='#888';var a=money(v.price),bb=money(v.price-S.off);c.textAlign='right';c.fillText(a,W/2-20,y);var aw=c.measureText(a).width;c.fillRect(W/2-20-aw,y-13,aw,3);c.textAlign='left';c.fillStyle='#1a7f37';c.font='bold 64px Arial';c.fillText(bb,W/2+10,y);var bw=c.measureText(bb).width;c.fillStyle='#111';c.font='36px Arial';c.fillText(' + TT&L',W/2+10+bw,y);c.textAlign='center';y+=90;
c.fillStyle='#444';c.font='36px Arial';c.fillText(nm,W/2,y);y+=52;c.fillStyle='#1a7f37';c.font='bold 38px Arial';c.fillText('Expires '+ex,W/2,y);y+=60;c.fillStyle='#e5e5e5';c.fillRect(100,y,W-200,3);y+=62;c.fillStyle='#25345D';c.font='800 42px Arial';c.fillText(S.url,W/2,y);y+=60;c.fillStyle='#777';c.font='26px Arial';wrap(c,FP,W/2,y,W-160,36);return cv;}
function save(v,ex,nm,btn){btn.textContent='Preparing...';function go(img){var cv=draw(v,ex,nm,img),fn='Patriot-250-Coupon-'+v.stock+'.png';var done=function(){btn.innerHTML='&#11015; Save to Your Phone';};var dl=function(){try{var u=cv.toDataURL('image/png');var a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();}catch(e){}done();};
try{cv.toBlob(function(bl){if(!bl){dl();return;}var file=null;try{file=new File([bl],fn,{type:'image/png'});}catch(e){}if(file&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file],title:'$250 Manager Special Coupon'}).then(done,function(){done();});}else{var u=URL.createObjectURL(bl);var a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},4000);done();}},'image/png');}catch(e){draw(v,ex,nm,null).toBlob?go(null):dl();}}
var L=logo();if(!L){go(null);return;}var im=new Image();im.crossOrigin='anonymous';im.onload=function(){try{var t=document.createElement('canvas');t.width=1;t.height=1;var tc=t.getContext('2d');tc.drawImage(im,0,0);tc.getImageData(0,0,1,1);go(im);}catch(e){go(null);}};im.onerror=function(){go(null);};im.src=L+(L.indexOf('?')<0?'?':'&')+'cors=1';}
function open(){var v=veh();if(!v.price||!v.vin)return;var ex=expiry(),m=mob(),cap={};sty();var o=document.createElement('div');o.className='qmsOv';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','$250 Manager Special Coupon');
o.innerHTML='<div class="qmsM"><button type="button" class="qmsX" aria-label="Close">&times;</button><h2>$250 Off This Vehicle</h2><div class="qmsSub"><b><i>Not valid with any other website coupon or discount.</i></b></div><div class="qmsP"><s>'+money(v.price)+'</s><b>'+money(v.price-S.off)+'</b></div><iframe class="qmsIf" title="Claim form" src="'+S.form+'?embed=1"></iframe><div class="qmsE">Limited Time Offer &middot; Expires '+esc(ex)+'</div></div>';
function close(){clearInterval(iv);o.remove();document.removeEventListener('keydown',k);}function k(e){if(e.key==='Escape')close();}
o.addEventListener('click',function(e){if(e.target===o||(e.target.classList&&e.target.classList.contains('qmsX')))close();});document.addEventListener('keydown',k);document.body.appendChild(o);
var fr=o.querySelector('iframe'),fin=false;var iv=setInterval(function(){if(!document.body.contains(o)){clearInterval(iv);return;}try{var dd=fr.contentWindow.document;var t=(dd.body&&dd.body.innerText)||'';var has=!!dd.querySelector('form input');if(has){fr.dataset.ld='1';prep(fr,dd,v,ex,cap);}fr.dataset.miss=(!has&&fr.dataset.ld)?(+fr.dataset.miss||0)+1:0;
if(!fin&&dd.readyState==='complete'&&fr.dataset.ld&&(+fr.dataset.miss>=2||/coupon is ready/i.test(t))){fin=true;clearInterval(iv);var nm=((cap.first||'')+' '+(cap.last||'')).trim();var md=o.querySelector('.qmsM');md.innerHTML='<button type="button" class="qmsX" aria-label="Close">&times;</button>'+couponHtml(v,ex,nm,m);
var p=md.querySelector('.qp');if(p)p.addEventListener('click',function(){window.print();});var e1=md.querySelector('.qe')||md.querySelector('.qmsEm');if(e1)e1.addEventListener('click',function(){location.href=mailto(v,ex,nm,cap.email);});var sv=md.querySelector('.qmsSv');if(sv)sv.addEventListener('click',function(){save(v,ex,nm,sv);});try{window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'ptr_manager_special_coupon',vin:v.vin,stock:v.stock});}catch(e){}}}catch(e){}},700);}
function nobar(){var b=document.querySelector('.qmsBar');if(b){b.remove();document.body.classList.remove('qmsHasBar');}}
function run(){var path=location.pathname;if(path.indexOf('/inventory/New-')!==0){nobar();return;}var vin=vinOf(path);if(!vin){nobar();return;}var vv=spxVdp(vin);if(!vv)return;if(!(vv.car_condition==='New'&&spxOn(vv))){nobar();return;}if(window.__qmsVin&&window.__qmsVin!==vin){nobar();}window.__qmsVin=vin;sty();var ex=expiry();
[].forEach.call(document.querySelectorAll('[class*="VehicleCarousel-module"][class*="__wrapper"]'),function(w){if(w.closest('[aria-label="Vehicle Card"]')||w.offsetHeight<80)return;if(w.querySelector(':scope>.qmsO'))return;var b=document.createElement('div');b.className='qmsO';b.setAttribute('role','button');b.innerHTML='&#127991; Claim $250 Off This Vehicle<small>Limited Time Offer &middot; Expires '+esc(ex)+'</small>';b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open();});w.appendChild(b);});
if(!document.querySelector('.qmsBar')){var sb=document.createElement('div');sb.className='qmsBar';sb.setAttribute('role','button');sb.innerHTML='&#127991; Claim $250 Off This Vehicle<small>Limited Time Offer &middot; Expires '+esc(ex)+'</small>';sb.addEventListener('click',function(e){e.preventDefault();open();});document.body.appendChild(sb);document.body.classList.add('qmsHasBar');}
if(!document.querySelector('.qmsB')){var leaf=[].slice.call(document.querySelectorAll('main *')).find(function(e){return e.children.length===0&&/^Other Offers You May Qualify For/.test((e.textContent||'').trim())&&e.offsetHeight>0&&!e.closest('[aria-label="Vehicle Card"]')&&!fx(e);});var n=null;
if(leaf){n=leaf;while(n.parentElement&&!/PATRIOT PRICE/.test(n.parentElement.textContent))n=n.parentElement;var pv=n.previousElementSibling;if(pv&&pv.tagName==='HR')n=pv;}else{var pl=[].slice.call(document.querySelectorAll('main *')).find(function(e){return e.children.length===0&&/^PATRIOT PRICE$/i.test((e.textContent||'').trim())&&e.offsetHeight>0&&!e.closest('[aria-label="Vehicle Card"]')&&!fx(e);});if(pl){n=pl;for(var i=0;i<3&&n.parentElement;i++)n=n.parentElement;n=n.nextElementSibling;}}
if(n&&n.parentNode&&!fx(n)){var x=document.createElement(n.parentElement.tagName==='UL'?'li':'div');x.style.cssText='list-style:none;display:block;width:100%;margin:12px 0 10px';x.innerHTML='<button class="qmsB" type="button">&#127991; Claim $250 Manager Special Discount<small>Claim Your Coupon &middot; Limited Time Offer</small></button><div class="qmsLT">Expires '+esc(ex)+'</div>';x.querySelector('button').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open();});n.parentNode.insertBefore(x,n);}}}
if(window.ptrReg)window.ptrReg(run);else (window.__ptrQ=window.__ptrQ||[]).push(run);run();})();

}catch(e){try{console.warn('PTR module 11345',e)}catch(_){}}
/* [11351] */
try{
(function(){
if(window.__ptrRC)return;window.__ptrRC=1;
var st=document.createElement('style');
st.textContent='[class*="SrpInventorySearch-module"][class*="__res"]{display:none!important}#ptr-rc{font-size:15px;font-weight:700;color:#222;margin:4px 0 8px;line-height:1.2}@media(max-width:820px){#ptr-rc{font-size:14px;margin:2px 2px 6px}}';
document.head.appendChild(st);
var moves=0;
function go(){
  var list=document.querySelector('[aria-label="Inventory List"]')||(document.documentElement.classList.contains('ptr-sx')?document.querySelector('#inventory-results section[aria-label="Vehicles List"]'):null);
  var ex=document.getElementById('ptr-rc');
  var inp=document.querySelector('input[aria-label*=" results"]');
  var m=inp&&(inp.getAttribute('aria-label')||'').match(/(\d[\d,]*)\s+results?/i);
  if(!list||!m){if(ex)ex.remove();return;}
  var n=parseInt(m[1].replace(/,/g,''),10);
  var txt=n.toLocaleString('en-US')+(n===1?' vehicle':' vehicles');
  var anchor=list;
  for(var p=list.previousElementSibling;p;p=p.previousElementSibling){if(p.id==='ptr-rc')continue;if(/\bptr/.test(String(p.className))||/^ptr/.test(p.id||'')){anchor=p;}else break;}
  if(!ex){ex=document.createElement('div');ex.id='ptr-rc';ex.setAttribute('aria-live','polite');}
  if(ex.nextElementSibling!==anchor){if(moves>15)return;moves++;anchor.parentNode.insertBefore(ex,anchor);}
  if(ex.textContent!==txt)ex.textContent=txt;
  var h=document.querySelector('main h1')||list;var dl=Math.round(h.getBoundingClientRect().left-anchor.parentNode.getBoundingClientRect().left);var ml=(window.innerWidth>820&&dl>0&&dl<200)?dl+'px':'';if(ex.style.marginLeft!==ml)ex.style.marginLeft=ml;
}
var t=0;function q(){if(!t)t=setTimeout(function(){t=0;try{go();}catch(e){}},300);}
try{new MutationObserver(q).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-label']});}catch(e){}
q();setTimeout(q,1500);
addEventListener('popstate',function(){moves=0;q();});
})();

}catch(e){try{console.warn('PTR module 11351',e)}catch(_){}}
/* [11354] */
try{
(function(){
if(window.__ptrPay)return;window.__ptrPay=1;
try{if(/[?&]ptrpay=1/.test(location.search))sessionStorage.setItem('ptrPayPrev','1');if(/[?&]ptrpay=0/.test(location.search))sessionStorage.removeItem('ptrPayPrev');}catch(e){}
var on=false;try{on=sessionStorage.getItem('ptrPayPrev')==='1';}catch(e){}
/* LIVE for all visitors (Dec 12 2026) */
/* ===== Tinker rate sheet, effective 12/9/2026 \u2014 longest allowed term per model-year group ===== */
var TIERS=[['Excellent','740+'],['Very Good','700\u2013739'],['Good','660\u2013699'],['Fair','625\u2013659'],['Rebuilding','624 or below']];
var GROUPS=[{from:2025,to:2027,term:84,apr:[5.99,6.99,10.24,11.74]},{from:2022,to:2024,term:84,apr:[6.24,7.24,10.49,11.99]},{from:2020,to:2021,term:72,apr:[6.54,7.54,10.79,12.29]},{from:2008,to:2019,term:60,apr:[6.69,7.69,10.94,12.44]}];
var MINFIN=5000,NOTE='Estimate only, with approved credit. Rate set at lender\u2019s approval and may vary.';
var BANDS={2025:[[66,[5.79,6.79,10.04,11.54]],[72,[5.89,6.89,10.14,11.64]],[84,[5.99,6.99,10.24,11.74]]],2022:[[66,[6.04,7.04,10.29,11.79]],[72,[6.14,7.14,10.39,11.89]],[84,[6.24,7.24,10.49,11.99]]],2020:[[66,[6.39,7.39,10.64,12.14]],[72,[6.54,7.54,10.79,12.29]]],2008:[[60,[6.69,7.69,10.94,12.44]]]};
function bandApr(g,t,term){var b=BANDS[g.from];if(b)for(var i=0;i<b.length;i++)if(term<=b[i][0])return b[i][1][t];return g.apr[t];}
function chT(){try{var v=sessionStorage.getItem('ptrGateV'),s=JSON.parse((v?sessionStorage.getItem('ptrBMDv'):localStorage.getItem('ptrBMD'))||'{}')||{};return +s.term||0;}catch(e){return 0;}}
function grp(y){y=+y;for(var i=0;i<GROUPS.length;i++)if(y>=GROUPS[i].from&&y<=GROUPS[i].to)return GROUPS[i];return null;}
function load(){var d={t:0,m:'%',v:20};try{var s=JSON.parse(localStorage.getItem('ptrPay')||'null');if(s&&s.t>=0&&s.t<5&&(s.m==='%'||s.m==='$')&&s.v>=0)d=s;}catch(e){}return d;}
function save(p){try{localStorage.setItem('ptrPay',JSON.stringify(p));}catch(e){}}
var P=load();window.addEventListener('ptrpay',function(){P=load();try{sch();}catch(e){}});
function gids(){var o=[];try{(window.dataLayer||[]).forEach(function(e){if(e&&e[0]==='config'&&/^G-/.test(e[1])&&o.indexOf(e[1])<0)o.push(e[1]);});}catch(x){}return o;}
function pgt(){var p=location.pathname;return p.indexOf('/inventory/')===0?'vdp':(p.indexOf('/cars/')===0?'srp':'other');}
function ga(n,p){try{p=p||{};p.ptr_feature='personalized_payments';p.ptr_page_type=pgt();p.ptr_status=P.c?'personalized':'default';if(window.gtag){var ids=gids();if(ids.length)p.send_to=ids;window.gtag('event',n,p);}else{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:n},p));}}catch(x){}}
var upd=0;function up(){try{if(window.gtag&&gids().length){window.gtag('set','user_properties',{ptr_pay_status:P.c?'personalized':'default',ptr_pay_tier:P.c?TIERS[P.t][0]:'not set'});upd=1;}}catch(x){}}
function money(n){return '$'+Math.round(n).toLocaleString('en-US');}function moneyF(n){return '$'+Math.floor(n).toLocaleString('en-US');}
function pmt(a,apr,n){var r=apr/1200;return r?a*r/(1-Math.pow(1+r,-n)):a/n;}
function veh(el){var k=Object.keys(el).find(function(x){return x.indexOf('__reactFiber')===0;});var f=k&&el[k],n=0;for(;f&&n<60;n++){var p=f.memoizedProps;if(p&&p.vehicle&&typeof p.vehicle==='object'&&('make_year' in p.vehicle||'year' in p.vehicle))return p.vehicle;f=f.return;}return null;}
function num(t){var m=String(t||'').match(/\$\s*([\d,]+)/);return m?+m[1].replace(/,/g,''):0;}
var css='.ptrP-ln{font-size:12px;color:#555;line-height:1.3;text-align:right;margin-top:1px}.ptrP-x{width:100%;flex-basis:100%;text-align:right;margin-top:2px}.ptrP-note{font-size:11px;color:#777;font-style:italic;text-align:right;line-height:1.3}.ptrP-note .ptrP-ed{margin:0 0 0 4px;font-style:normal;font-size:11.5px}.ptrP-ed{display:inline;margin-top:0;font-size:12px;font-weight:700;color:#B31111;text-decoration:underline;cursor:pointer;background:none;border:0;padding:0}.ptrP-cta{display:inline-block;margin-top:4px;padding:7px 12px;border-radius:8px;background:#B31111;color:#fff!important;font-weight:700;font-size:13px;text-decoration:none}'+
'#ptrP-bg{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147483600}#ptrP-sh{position:fixed;left:0;right:0;bottom:0;z-index:2147483601;background:#fff;border-radius:16px 16px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;box-shadow:0 -6px 24px rgba(0,0,0,.25);font-family:inherit}'+
'#ptrP-sh h3{margin:0 0 4px;font-size:18px}#ptrP-sh p{margin:0 0 10px;font-size:13px;color:#555}#ptrP-sh .tl{display:grid;gap:6px;margin-bottom:12px}#ptrP-sh .tb{display:flex;justify-content:space-between;align-items:center;border:1.5px solid #ccc;border-radius:10px;padding:10px 12px;font-size:15px;font-weight:700;background:#fff;color:#222;cursor:pointer;text-align:left}#ptrP-sh .tb small{font-weight:600;color:#666}#ptrP-sh .tb.sel{border-color:#B31111;background:#fdeeee}#ptrP-sh .ptrP-md{display:flex;gap:6px;margin-bottom:10px}#ptrP-sh .ptrP-md button{flex:1;min-height:44px;padding:9px 6px;border:1.5px solid #B31111;border-radius:10px;background:#fff;color:#B31111;font-size:13px;font-weight:800;line-height:1.2;cursor:pointer;font-family:inherit}#ptrP-sh .ptrP-md button.sel{background:#B31111;color:#fff}#ptrP-sh .ptrP-pq{font-size:13px;color:#444;line-height:1.35;margin-bottom:8px}#ptrP-sh .ptrP-pqok{font-size:13px;color:#25345D;margin-bottom:8px}#ptrP-sh .ptrP-pqgo{width:100%;padding:11px;margin-bottom:12px;border:1.5px solid #B31111;border-radius:10px;background:#fdeeee;color:#B31111;font-size:15px;font-weight:800;cursor:pointer;font-family:inherit}'+
'#ptrP-sh .dw{display:flex;gap:8px;align-items:center;margin-bottom:12px}#ptrP-sh .dw input{flex:1;min-width:0;font-size:16px;padding:10px;border:1.5px solid #ccc;border-radius:10px}#ptrP-sh .sg{display:flex;border:1.5px solid #ccc;border-radius:10px;overflow:hidden}#ptrP-sh .sg button{border:0;background:#fff;padding:10px 14px;font-size:15px;font-weight:700;cursor:pointer}#ptrP-sh .sg button.sel{background:#222;color:#fff}'+
'#ptrP-sh .go{width:100%;padding:13px;border:0;border-radius:10px;background:#B31111;color:#fff;font-size:16px;font-weight:800;cursor:pointer}#ptrP-sh .x{position:absolute;right:12px;top:10px;border:0;background:none;font-size:22px;cursor:pointer;color:#666}#ptrP-sh .ft{font-size:11px;color:#777;margin-top:8px;text-align:center}';
css+='[role=tab].ptrP-tab{font-size:0!important;background:#fdeeee!important;border:1.5px solid #B31111!important;border-radius:8px!important;box-shadow:0 1px 4px rgba(179,17,17,.25)!important}[role=tab].ptrP-tab *{font-size:0!important}[role=tab].ptrP-tab::after{content:"Show My Payments \\25B8";font-size:14px;white-space:nowrap;font-weight:800;color:#B31111;letter-spacing:.2px}';
css+='.ptrP-big{font-size:22px!important;font-weight:800!important;color:#B31111!important;line-height:1.15!important}.ptrP-hi{border-radius:8px;animation:ptrPf 1.8s ease-out}@keyframes ptrPf{0%{background:#ffd9cf;box-shadow:0 0 0 3px #B31111}100%{background:transparent;box-shadow:0 0 0 0 transparent}}#ptrP-toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;font-size:14px;font-weight:700;white-space:nowrap;z-index:2147483602;box-shadow:0 4px 14px rgba(0,0,0,.3)}';
css+='[class*="VDPCard-module"][class*="__vdpCard"]:has([class*="EstimatePayment-module"]){display:none!important}.ptrP-ed.ptrP-rate{display:inline-flex;align-items:baseline;gap:3px;margin:0 8px 0 0;padding:4px 10px;border:1.5px solid #B31111;border-radius:999px;background:#fff;color:#B31111;font-size:13px;font-weight:700;line-height:1.1;cursor:pointer;vertical-align:middle;white-space:nowrap;font-family:inherit}.ptrP-rate b{font-size:17px;font-weight:800}.ptrP-rate span{font-size:12px}#ptrP-sh .ptrP-wz{margin:2px 0 10px}#ptrP-sh .ptrP-wzbar{display:flex;gap:4px;margin-bottom:5px}#ptrP-sh .ptrP-wzbar i{flex:1;height:5px;border-radius:3px;background:#e5e5e5}#ptrP-sh .ptrP-wzbar i.on{background:#B31111}#ptrP-sh .ptrP-wzt{font-size:12px;font-weight:700;color:#B31111}#ptrP-sh .ptrP-nx{width:100%;min-height:46px;margin-top:4px;border:0;border-radius:10px;background:#B31111;color:#fff;font-size:15px;font-weight:800;cursor:pointer;font-family:inherit}#ptrP-sh .ptrP-bk{display:block;margin:10px auto 0;border:0;background:none;color:#555;font-size:14px;font-weight:700;padding:8px 12px;cursor:pointer;font-family:inherit}.ptrP-x .ptrP-ed.ptrP-btn{display:block;width:100%;box-sizing:border-box;margin:7px 0 0;padding:9px 12px;border:1.5px solid #B31111;border-radius:8px;background:#fdeeee;color:#B31111;font-size:14px;font-weight:800;font-style:normal;text-decoration:none;text-align:center;line-height:1.2}';
css+='.ptrNP{display:flex!important;flex-direction:column;align-items:stretch!important;gap:6px;list-style:none;margin:6px 0 2px;padding:8px 0 2px;text-align:right}.ptrNP span{font-size:13px;font-weight:700;color:#333}.ptrNP-b{border:1.5px solid #B31111;background:#fdeeee;color:#B31111;border-radius:8px;padding:8px 14px;min-height:40px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;width:100%}html body [class*="__pricingDisplay"]:has(>.ptrNP)>li.ptrBD-li.ptrBD-pmr.ptrBD-pmr{display:none!important}.ptrNP{width:100%!important;box-sizing:border-box}';
css+='.ptrP-val b.ptrP-apr{font-weight:800;color:#111}.ptrP-x .ptrP-cta.ptrP-cta2{display:block;text-align:center;margin:7px 0 0;padding:10px 12px;font-size:14px}';
css+='[role=tab].ptrP-tab{display:none!important}[class*="DetailedPricing-module"][class*="__toggleCtn"]:has(.ptrP-tab):not(:has([role=tab]~[role=tab]~[role=tab])){display:none!important}';/* 12/14: no Price/Show My Payments tabs, payment is in the price box */
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function flash(){var rows=[].slice.call(document.querySelectorAll('.ptrP-lab')).map(function(l){return l.closest('[class*="__line"]')||l.parentElement;});var vis=null;rows.forEach(function(r){r.classList.remove('ptrP-hi');void r.offsetWidth;r.classList.add('ptrP-hi');var b=r.getBoundingClientRect();if(!vis&&b.height&&b.bottom>0&&b.top<innerHeight)vis=r;});if(!vis){var f=rows.filter(function(r){return r.getBoundingClientRect().height;})[0];if(f)f.scrollIntoView({block:'center',behavior:'smooth'});}var o=document.getElementById('ptrP-toast');if(o)o.remove();o=document.createElement('div');o.id='ptrP-toast';o.textContent='\u2713 Payments updated on every vehicle';document.body.appendChild(o);setTimeout(function(){o.remove();},2800);}
function sheet(src,wiz,st0){
  var old=document.getElementById('ptrP-sh');if(old)return;var saved=0;ga('ptr_pay_open',{open_source:src||'unknown',credit_tier_before:P.c?TIERS[P.t][0]:'default',walkthrough:wiz?'yes':'no'});
  var t=P.t,m=P.m,v=P.v,pq=null;try{pq=JSON.parse(localStorage.getItem('ptrPQ')||'null');}catch(x){}var md=pq&&pq.t===P.t?'p':'';var st=st0||1,picked=!!P.c;
  var bg=document.createElement('div');bg.id='ptrP-bg';var sh=document.createElement('div');sh.id='ptrP-sh';sh.setAttribute('role','dialog');sh.setAttribute('aria-label',wiz?'Change my rate':'Personalize your payment');
  function rv(){var i=sh.querySelector('.dw input');return i?(parseFloat(i.value)>=0?parseFloat(i.value):0):v;}
  var NAMES=['','Interest rate','Down payment','Term & your deal'];
  function rateH(){var h='<div style="font-size:14px;font-weight:700;margin-bottom:6px">Interest Rate</div><div class="ptrP-md"><button type="button" data-md="k" class="'+(md==='k'?'sel':'')+'">I Know My Credit Score</button><button type="button" data-md="p" class="'+(md==='p'?'sel':'')+'">Soft Credit Pull To Find My Rate</button></div>';
    if(md==='p'){h+=(pq&&pq.t>=0&&pq.t<5?'<div class="ptrP-pqok">\u2713 Your rate is set from your pre-qualification: <b>'+TIERS[pq.t][0]+' ('+TIERS[pq.t][1]+')</b></div>':'')+'<div class="ptrP-pq"><b>Find your real rate in about 90 seconds.</b><br>Soft pull: no effect on your credit score, no SSN. Your payments update to your rate on every vehicle.</div><button type="button" class="ptrP-pqgo">'+(pq?'Check My Rate Again':'Check My Rate')+' \u25b8</button>';}
    h+='<div class="tl"'+(md!=='k'?' style="display:none"':'')+'>';
    for(var i=0;i<TIERS.length;i++)h+='<button class="tb'+(i===t?' sel':'')+'" data-t="'+i+'">'+TIERS[i][0]+' <small>'+TIERS[i][1]+'</small></button>';
    return h+'</div>';}
  function downH(){return '<div style="font-size:14px;font-weight:700;margin-bottom:6px">Down payment</div><div class="dw"><input type="number" inputmode="decimal" min="0" value="'+v+'" aria-label="Down payment"><div class="sg"><button data-m="$" class="'+(m==='$'?'sel':'')+'">$</button><button data-m="%" class="'+(m==='%'?'sel':'')+'">%</button></div></div>';}
  function ftH(){return '<div class="ft">'+NOTE+(function(){try{var gv=sessionStorage.getItem('ptrGateV'),dd=JSON.parse((gv?sessionStorage.getItem('ptrBMDv'):localStorage.getItem('ptrBMD'))||'{}')||{};return dd.tax&&dd.zip?' Estimated TT&L is included in your payments.':' Tax, title & license extra.';}catch(x){return ' Tax, title & license extra.';}})()+'</div>';}
  function draw(){
    var h='<button class="x" aria-label="Close">\u00d7</button>';
    if(!wiz){h+='<h3>Personalize your payment</h3><p>Set your credit and down payment. We\u2019ll show your estimated payment on every vehicle.</p>'+rateH()+downH()+'<button class="go">Show My Payments</button>'+ftH();}
    else{h+='<h3>Change My Rate</h3><div class="ptrP-wz"><div class="ptrP-wzbar">'+[1,2,3].map(function(n){return '<i class="'+(n<=st?'on':'')+'"></i>';}).join('')+'</div><div class="ptrP-wzt">Step '+st+' of 3 \u00b7 '+NAMES[st]+'</div></div>';
      if(st===1){h+='<p>Pick how you want to set your rate. It updates the payment on every vehicle.</p>'+rateH()+(picked?'<button type="button" class="ptrP-nx">'+(md==='k'?'Next: Down payment':'Keep '+TIERS[t][0]+' ('+TIERS[t][1]+') & continue')+' \u25b8</button>':'');}
      else if(st===2){h+='<p>How much are you putting down? Trade equity goes in the next step.</p>'+downH()+'<button type="button" class="ptrP-nx">Next: Term & your deal \u25b8</button><button type="button" class="ptrP-bk">\u25c2 Back</button>';}
      else{h+='<p>Pick your term, then add tax, delivery or a trade if you want them in your payment.</p><button class="go">Show My Payment</button><button type="button" class="ptrP-bk">\u25c2 Back</button>'+ftH();}
    }
    sh.innerHTML=h;sh.scrollTop=0;
    if(wiz)ga('ptr_rate_step',{step:st,step_name:NAMES[st],open_source:src||'unknown'});
    sh.querySelector('.x').onclick=close;
    [].forEach.call(sh.querySelectorAll('.ptrP-md button'),function(b){b.onclick=function(){v=rv();md=b.getAttribute('data-md');ga('ptr_pay_mode',{mode:md==='p'?'soft_pull':'self_select'});draw();};});
    var pg=sh.querySelector('.ptrP-pqgo');if(pg)pg.onclick=function(){var x=rv();if(m==='%'&&x>100)m='$';P={t:t,m:m,v:x,c:1};save(P);saved=1;ga('ptr_pay_softpull_click',{open_source:src||'unknown'});try{sessionStorage.setItem('ptrPQret',location.pathname+location.search);}catch(z){}close();try{if(window.next&&window.next.router){window.next.router.push('/pre-qualify');return;}}catch(z){}location.href='/pre-qualify';};
    [].forEach.call(sh.querySelectorAll('.tb'),function(b){b.onclick=function(){t=+b.getAttribute('data-t');v=rv();picked=true;if(wiz&&st===1){st=2;}draw();};});
    [].forEach.call(sh.querySelectorAll('.sg button'),function(b){b.onclick=function(){var nm=b.getAttribute('data-m');if(nm!==m){m=nm;v=(m==='%')?20:2000;}else v=rv();draw();};});
    var nx=sh.querySelector('.ptrP-nx');if(nx)nx.onclick=function(){v=rv();if(m==='%'&&v>100)m='$';if(st===2){P={t:t,m:m,v:v,c:1};save(P);saved=1;run();}st++;draw();};
    var bk=sh.querySelector('.ptrP-bk');if(bk)bk.onclick=function(){v=rv();st--;draw();};
    var go=sh.querySelector('.go');if(go)go.onclick=function(){var x=rv();if(m==='%'&&x>100)m='$';var first=!P.c,pt=P.t;P={t:t,m:m,v:x,c:1};save(P);saved=1;up();ga('ptr_pay_set',{credit_tier:TIERS[t][0],down_type:m==='%'?'percent':'dollars',down_value:x,first_time:first?'yes':'no',tier_changed:(first||pt!==t)?'yes':'no',open_source:src||'unknown',walkthrough:wiz?'yes':'no'});close();run();flash();};
  }
  function close(){if(!saved)ga('ptr_pay_close',{open_source:src||'unknown',walkthrough:wiz?'yes':'no',last_step:wiz?st:0});bg.remove();sh.remove();}
  bg.onclick=close;draw();document.body.appendChild(bg);document.body.appendChild(sh);
}
/* Finance tab opens the picker instead of Motive's fixed-rate panel */
document.addEventListener('click',function(e){var tb=e.target.closest&&e.target.closest('[role=tab]');if(tb&&/^\s*Finance\s*$/i.test(tb.textContent)){e.preventDefault();e.stopPropagation();sheet('payments_tab');}var ed=e.target.closest&&e.target.closest('.ptrP-ed');if(ed){e.preventDefault();var wz=!!ed.getAttribute('data-wiz');sheet(wz?(ed.getAttribute('data-src')||'change_my_rate'):'link_'+ed.textContent.trim().toLowerCase().replace(/\s+/g,'_'),wz);}var ct=e.target.closest&&e.target.closest('.ptrP-cta');if(ct)ga('ptr_pay_get_my_rate',{});},true);
function priceIn(box){var lis=[].slice.call(box.querySelectorAll('*')).filter(function(x){return x.children.length===0&&/^\s*PATRIOT PRICE\s*$/i.test(x.textContent);});for(var k=0;k<lis.length;k++){var row=lis[k];for(var i=0;i<5&&row&&row!==box.parentElement;i++){var a=num(row.textContent);if(a)return a;row=row.parentElement;}}return 0;}
function setT(el,t){if(el&&el.textContent!==t)el.textContent=t;}
function setH(el,h){if(el&&el.__h!==h){el.innerHTML=h;el.__h=h;}}
function setV(el,h){if(el&&el.innerHTML!==h)el.innerHTML=h;}
window.ptrOpenRate=function(s){sheet('resume',true,s||1);};
function run(){try{if(sessionStorage.getItem('ptrWizResume')&&!document.getElementById('ptrBD-sh')&&!document.getElementById('ptrP-sh')){var rs=+sessionStorage.getItem('ptrWizResume')||3;sessionStorage.removeItem('ptrWizResume');setTimeout(function(){if(!document.getElementById('ptrP-sh'))sheet('resume',true,rs);},350);}}catch(x){}
  if(!upd)up();
  [].forEach.call(document.querySelectorAll('[role=tab]'),function(tb){if(!tb.classList.contains('ptrP-tab')&&/^\s*Finance\s*$/i.test(tb.textContent))tb.classList.add('ptrP-tab');});
  var boxes=document.querySelectorAll('[class*="PricingDisplay-module"][class*="__pricingDisplay"]');
  var K=JSON.stringify(P)+'|'+chT();
  [].forEach.call(boxes,function(box){
    var c=box.__ptr,Kb=K+'|'+(box.getAttribute('data-ptr-tot')||'');
    if(c&&c.k===Kb){if(c.l){if(c.l.isConnected&&box.contains(c.l)&&c.l.textContent===c.t&&c.l.classList.contains('ptrP-lab'))return;}else if(c.n===box.textContent.length)return;}
    var lab=one(box);try{npNote(box,!lab&&priceIn(box)>0);}catch(x){}
    if(lab&&!window.__ptrSeen){window.__ptrSeen=1;try{if(!sessionStorage.getItem('ptrPaySeen')){sessionStorage.setItem('ptrPaySeen','1');ga('ptr_pay_seen',{});}}catch(x){}}
    box.__ptr=lab?{k:Kb,l:lab,t:lab.textContent}:{k:Kb,l:null,n:box.textContent.length};
  });
}
/* 12/14/2026: no payments on cab & chassis trucks (Ram model codes DD = 3500 chassis cab, DP = 4500/5500; any make whose model/trim/body says chassis or cab-to-axle) */
window.ptrIsCC=function(v){if(!v)return false;var mc=String(v.model_code||'').toUpperCase(),t=[v.model,v.trim,v.car_trim,v.body_type,v.body_subtype,v.series_detail].join(' ');return (/^D[DP]/.test(mc)&&/ram/i.test(String(v.make||'')))||/chassis|\bC\/C\b|\b\d{2,3}\s?(CA|C\.A\.)\b/i.test(t);};
function npNote(box,on){var n=box.querySelector(':scope > .ptrNP');if(!on){if(n)n.remove();return;}if(n)return;var L=[].slice.call(box.children),at=null;for(var i=0;i<L.length;i++){var t=L[i].textContent||'';if(/PATRIOT PRICE|Tax, Title/i.test(t)&&L[i].tagName==='LI')at=L[i];}if(!at)return;n=document.createElement('li');n.className='ptrNP';n.innerHTML='<span>Payments May Be Available \u2013 Contact Dealer</span><button type="button" class="ptrNP-b">Ask About Payments \u25b8</button>';at.parentNode.insertBefore(n,at.nextSibling);}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ptrNP-b');if(!b)return;e.preventDefault();e.stopPropagation();ga('ptr_ask_payments',{});if(window.ptrAskPay)window.ptrAskPay(b);else location.href='/contact';},true);
function one(box){{
    var leaves=[].slice.call(box.querySelectorAll('div,span,p'));
    var lab=leaves.filter(function(x){return x.classList.contains('ptrP-lab')||(x.children.length===0&&/^\s*\$[\d,]+\/mo\s*$/.test(x.textContent));})[0];
    if(!lab)return null;
    var row=lab.parentElement;var rpt=(lab.parentNode.querySelector(':scope > .ptrP-rate')||{}).textContent||'';for(var i=0;i<3&&row&&!row.querySelector('.ptrP-val')&&!/(down|APR)/i.test(row.textContent.replace(lab.textContent,'').replace(rpt,''));i++)row=row.parentElement;
    if(!row)return null;
    var val=row.querySelector('.ptrP-val')||[].slice.call(row.querySelectorAll('div,span,p')).filter(function(x){return x.children.length===0&&x!==lab&&/down|APR/i.test(x.textContent);})[0];
    var v=veh(box)||veh(lab);if(window.ptrIsCC(v)){var cl=lab.closest('li')||lab.parentElement;if(cl&&cl.style.display!=='none')cl.style.display='none';box.setAttribute('data-ptr-nopay','1');return null;}var y=v&&(v.make_year||v.year);var g=grp(y);var price=priceIn(box);
    if(!g||!price)return null;
    lab.classList.add('ptrP-lab');if(val)val.classList.add('ptrP-val');
    if(row.style.height!=='auto'){row.style.setProperty('height','auto','important');row.style.setProperty('min-height','0','important');row.style.setProperty('max-height','none','important');row.style.setProperty('flex-wrap','nowrap','important');}
    var extra=row.querySelector('.ptrP-x');if(!extra){extra=document.createElement('div');extra.className='ptrP-x';row.appendChild(extra);}
    var down=P.m==='%'?price*P.v/100:P.v;var tot=+box.getAttribute('data-ptr-tot')||0,otd=box.getAttribute('data-ptr-otd')==='1';var amt=(tot||price)-down;
    var rp=lab.parentNode.querySelector(':scope > .ptrP-rate');
    if(amt<MINFIN){if(rp)rp.remove();lab.classList.remove('ptrP-big');setT(lab,'Contact us');setT(val,money(down)+' down leaves less than '+money(MINFIN)+' to finance.');setH(extra,'<button class="ptrP-ed" type="button">Change terms</button>');return lab;}
    var reb=P.t===4,mx=reb?Math.min(72,g.term):g.term,TL=[36,48,60,72,84].filter(function(x){return x<=mx;}),ct=chT(),term=ct?(TL.filter(function(x){return x<=ct;}).pop()||TL[TL.length-1]):TL[TL.length-1],apr=reb?18:bandApr(g,P.t,term);lab.classList.toggle('ptrP-big',!!P.c);setT(lab,moneyF(pmt(amt,apr,term))+'/mo');
    var srp=true;/* 12/14: no APR pill anywhere; APR is bold in the line under the payment */if(srp&&rp){rp.remove();rp=null;}if(!rp&&!srp){rp=document.createElement('button');rp.type='button';rp.className='ptrP-ed ptrP-rate';rp.setAttribute('data-wiz','1');rp.setAttribute('data-src','rate_badge');rp.setAttribute('aria-label','Change my rate');lab.parentNode.insertBefore(rp,lab);}
    var rh='<b>'+apr.toFixed(2)+'%</b> APR'+(reb?' est.':'')+' <span>\u270e</span>';if(rp&&rp.__h!==rh){rp.innerHTML=rh;rp.__h=rh;}
    setV(val,money(down)+' down'+(tot?' on '+(otd?'est. out-the-door ':'your deal ')+money(tot):'')+', '+term+' months at <b class="ptrP-apr">'+apr.toFixed(2)+'% APR</b> \u00b7 '+TIERS[P.t][0]+' credit ('+TIERS[P.t][1]+')'+(function(){try{var q=JSON.parse(localStorage.getItem('ptrPQ')||'null');return q&&q.t===P.t?' \u00b7 from your pre-qualification':'';}catch(x){return '';}})());
    setH(extra,'<div class="ptrP-note">'+NOTE+'</div>'+(reb?'<a class="ptrP-cta ptrP-cta2" href="/pre-qualify">Get My Real Rate \u25B8</a>':'')+'<button class="ptrP-ed ptrP-btn" type="button">'+(P.c?'Change My Payment \u25B8':'Personalize My Payment \u25B8')+'</button>');
    return lab;
  }
}
var q=0;function go(){q=0;try{run();}catch(e){}}function sch(){if(q)return;q=1;if(window.requestAnimationFrame)requestAnimationFrame(go);else setTimeout(go,16);}
function mine(n){n=n&&n.nodeType===3?n.parentElement:n;return !!(n&&n.closest&&n.closest('.ptrP-x,.ptrP-rate,.ptrNP,#ptrP-sh,#ptrP-toast,#ptrP-bg'));}
try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(!mine(ms[i].target)){sch();return;}}}).observe(document.body,{childList:true,subtree:true,characterData:true});}catch(e){}
sch();setTimeout(sch,1500);
})();

}catch(e){try{console.warn('PTR module 11354',e)}catch(_){}}
/* [11362] */
try{
(function(){if(window.__ptrOfTop)return;window.__ptrOfTop=1;
/* PTR Make an Offer right under the price on the mobile VDP (12/13/2026).
   Copies the existing Make an Offer card (VDP card 28732, used vehicles only) into the price box right below PATRIOT PRICE and hides the original card.
   Build My Deal (11356) inserts its rows after this line. Rollback: disable this tag. */
var st=document.createElement('style');st.textContent='li.ptr-offer-top{list-style:none;display:block;margin:8px 0 6px;padding:0}li.ptr-offer-top .ptr-offer{margin:0}@media (max-width:1024px){[class*="VDPCard"] .badge:has(>a.cta[href="/pre-qualify"]){display:none!important}}.ptr-offer-src-hid{display:none!important}';document.head.appendChild(st);
window.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('.ptr-pq-cta');if(!a)return;ev.preventDefault();ev.stopPropagation();try{sessionStorage.setItem('ptrPQret',location.pathname+location.search);}catch(z){}try{gtag('event','ptr_vdp_preapproved_click',{});}catch(z){}try{if(window.next&&window.next.router){window.next.router.push('/pre-qualify');return;}}catch(z){}location.href='/pre-qualify';},true);
function pqBtn(){var sh=[].slice.call(document.querySelectorAll('[class*="MultipleCTASection-module"] a')).filter(function(a){return /Estimate Shipping/i.test(a.textContent);});
  sh.forEach(function(s){var ex=[].slice.call(s.parentNode.querySelectorAll(':scope > .ptr-pq-cta'));if(ex.length){ex.slice(1).forEach(function(x){x.remove();});if(s.nextElementSibling!==ex[0])s.parentNode.insertBefore(ex[0],s.nextSibling);return;}var c=s.cloneNode(true);c.classList.add('ptr-pq-cta');c.setAttribute('href','/pre-qualify');c.removeAttribute('target');c.setAttribute('aria-label','Get Pre-Approved');
    var sp=c.querySelector('span');if(sp)sp.textContent='Get Pre-Approved';var ic=c.querySelector('i');if(ic)ic.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.1 4.9-4.9 1.4 1.4-6.3 6.3z"/></svg>';
    c.classList.remove('ccc-btn');
    s.parentNode.insertBefore(c,s.nextSibling);});}
function run(){if(location.pathname.indexOf('/inventory/')!==0)return;try{pqBtn();}catch(e){}
  var src=[].slice.call(document.querySelectorAll('.ptr-offer')).filter(function(o){return !o.closest('li.ptr-offer-top');})[0];
  if(!src)return;var card=src.closest('[class*="VDPCard-module"][class*="__vdpCard"]')||src.parentElement;
  if(getComputedStyle(src).display==='none'&&!card.classList.contains('ptr-offer-src-hid'))return; /* new vehicles: the offer is hidden by design */
  var boxes=[].slice.call(document.querySelectorAll('[class*="__pricingDisplay"]')).filter(function(b){return !b.closest('[class*="PrintableVehicleCard"]')&&b.getBoundingClientRect().height>0;});
  var placed=false;
  boxes.forEach(function(box){var kids=[].slice.call(box.children);var pp=kids.filter(function(li){return /PATRIOT PRICE/i.test(li.textContent||'')&&!li.classList.contains('ptrBD-li')&&!li.classList.contains('ptr-offer-top');})[0];if(!pp)return;
    var top=box.querySelector(':scope > li.ptr-offer-top');
    if(top&&top.previousElementSibling===pp){placed=true;return;}
    if(top)top.remove();
    var li=document.createElement('li');li.className='ptr-offer-top';li.innerHTML=src.outerHTML;pp.insertAdjacentElement('afterend',li);placed=true;});
  if(placed&&!card.classList.contains('ptr-offer-src-hid'))card.classList.add('ptr-offer-src-hid');}
if(window.ptrReg)window.ptrReg(run);else (window.__ptrQ=window.__ptrQ||[]).push(run);run();})();

}catch(e){try{console.warn('PTR module 11362',e)}catch(_){}}
/* [new 12/14/2026] SEO: tracking pixels and other images with no alt attribute get alt="" (decorative) so Lighthouse/crawlers don't flag them */
try{(function(){if(window.__ptrAlt)return;window.__ptrAlt=1;
function fix(){try{var im=document.querySelectorAll('img:not([alt])');for(var i=0;i<im.length;i++){var g=im[i],w=g.getAttribute('width'),h=g.getAttribute('height');var px=g.parentNode===document.body||(w&&+w<=2)||(h&&+h<=2)||/(^|;)\s*(display\s*:\s*none|visibility\s*:\s*hidden)/i.test(g.getAttribute('style')||'')||((g.naturalWidth&&g.naturalWidth<=2));if(px)g.setAttribute('alt','');}}catch(e){}}
fix();var tq=0;try{new MutationObserver(function(){if(!tq)tq=setTimeout(function(){tq=0;fix();},400);}).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
document.addEventListener('DOMContentLoaded',fix);window.addEventListener('load',fix);})();}catch(e){}
function __ptrLazy(){
/* [11085] */
try{
(function(){
if(window.__ptrLeadBar)return;window.__ptrLeadBar=1;
var CSS='#ptr-lb{position:fixed;left:0;right:0;bottom:0;z-index:45;display:none;gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));background:#fff;box-shadow:0 -4px 12px rgba(0,0,0,.18);box-sizing:border-box}'+
'#ptr-lb.on{display:flex}#ptr-lb a{flex:1 1 0;display:flex;align-items:center;justify-content:center;text-align:center;min-height:44px;padding:8px 6px;border-radius:8px;font-family:inherit;font-weight:700;font-size:15px;line-height:1.2;text-decoration:none!important}'+
'#ptr-lb .a1{background:#B31111;color:#fff!important}#ptr-lb .a2{background:#25345D;color:#fff!important}'+
'html.ptr-lb-on body{padding-bottom:72px!important}'+
'html.ptr-lb-on [class*="FloatingChatButton-module"]{bottom:76px!important}html.ptr-lb-on [class*="FloatingChat-module"][class*="chatCtn"]{bottom:76px!important}html.ptr-lb-on .ca-banner-floater-wrap{bottom:76px!important}'+
'#ptr-lbd{display:none;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;background:#25345D;color:#fff;padding:10px 44px 10px 14px;position:relative;font-family:inherit;font-size:15px;line-height:1.35}'+
'#ptr-lbd.on{display:flex}#ptr-lbd a.b{background:#B31111;color:#fff!important;text-decoration:none!important;font-weight:700;padding:8px 16px;border-radius:6px;white-space:nowrap}'+
'#ptr-lbd button{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:transparent;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:4px 8px}'+
'@media(min-width:1024px){#ptr-lb{display:none!important}html.ptr-lb-on body{padding-bottom:0!important}}@media(max-width:1023px){#ptr-lbd{display:none!important}}';
function onPage(){var p=location.pathname.replace(/\/$/,'');return p==='/inventory'||/^\/cars\/[^\/]+$/.test(p);}
function css(){if(!document.getElementById('ptr-lb-css')){var s=document.createElement('style');s.id='ptr-lb-css';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);}}
var closed=false;try{closed=sessionStorage.getItem('ptrLbdX')==='1';}catch(e){}
function ensure(){
 var on=onPage()&&!!document.querySelector('#ptrNR,#ptr-nr');/* 12/14/2026: Find My Vehicle bar only when a search returns 0 vehicles */
 document.documentElement.classList.toggle('ptr-lb-on',on);
 var b=document.getElementById('ptr-lb'),d=document.getElementById('ptr-lbd');
 if(!on){if(b)b.classList.remove('on');if(d)d.classList.remove('on');return;}
 css();
 if(!b){b=document.createElement('div');b.id='ptr-lb';b.setAttribute('role','region');b.setAttribute('aria-label','Find my vehicle');
  b.innerHTML='<a class="a1" href="/find-my-vehicle">Find My Vehicle</a><a class="a2" href="/trade-valuation">Value My Trade</a>';document.body.appendChild(b);}
 b.classList.add('on');
 var m=document.querySelector('main');
 if(m&&!closed){
  if(!d){d=document.createElement('div');d.id='ptr-lbd';d.setAttribute('role','note');
   d.innerHTML='<span><strong>Don&#39;t see exactly what you want?</strong> Tell us and a real person will find it for you, fast.</span><a class="b" href="/find-my-vehicle">Find My Vehicle</a><button type="button" aria-label="Close">&times;</button>';
   d.querySelector('button').addEventListener('click',function(){closed=true;try{sessionStorage.setItem('ptrLbdX','1');}catch(e){}d.remove();});}
  if(d.parentNode!==m){var h=document.getElementById('ptr-hol');if(h&&h.parentNode===m)m.insertBefore(d,h.nextSibling);else m.insertBefore(d,m.firstChild);}
  d.classList.add('on');
 }
}
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(ensure);
if(document.body)ensure();else document.addEventListener('DOMContentLoaded',ensure);
setTimeout(ensure,1500);

var NRC='#ptr-nr{grid-column:1/-1;justify-self:center;width:100%;margin:16px auto;max-width:640px;background:#fff;border:2px solid #25345D;border-radius:12px;padding:20px 18px;text-align:center;font-family:inherit;box-sizing:border-box}#ptr-nr h3{margin:0 0 6px;font-size:21px;color:#25345D;line-height:1.25}#ptr-nr p{margin:0 0 14px;font-size:15px;line-height:1.45;color:#222}#ptr-nr .r{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}#ptr-nr a{flex:1 1 180px;max-width:260px;display:block;padding:12px 10px;border-radius:8px;font-weight:700;text-decoration:none!important;font-size:15px}#ptr-nr .x1{background:#B31111;color:#fff!important}#ptr-nr .x2{background:#25345D;color:#fff!important}';
function want(){var u='';try{u=decodeURIComponent(location.search);}catch(e){u=location.search;}var mk=(u.match(/"make":\{"value":\{"([^"]+)":true/)||[])[1]||'',md=(u.match(/"model":\{"value":\{"([^"]+)":true/)||[])[1]||'';return (mk+' '+md).replace(/\+/g,' ').trim();}
function noRes(){
 var h=null,hs=document.querySelectorAll('main h3');for(var i=0;i<hs.length;i++){if(/don.t have any vehicles that match/i.test(hs[i].textContent)){h=hs[i];break;}}
 var ex=document.getElementById('ptr-nr');
 if(!h){if(ex)ex.remove();return;}
 var box=h.closest('[class*="EndCard-module"][class*="__container"]')||h.parentElement;if(!box)return;
 if(ex&&ex.nextSibling===box)return;if(ex)ex.remove();
 if(!document.getElementById('ptr-nr-css')){var s=document.createElement('style');s.id='ptr-nr-css';s.textContent=NRC;document.head.appendChild(s);}
 var w=want();var d=document.createElement('div');d.id='ptr-nr';
 d.innerHTML='<h3>'+(w?'Looking for a '+w.replace(/[<>&"]/g,'')+'? We\'ll find it.':'Can\'t find it? We\'ll find it for you.')+'</h3><p>Tell us what you want. We check new arrivals, trade-ins and our sister stores, and a real person gets back to you fast.</p><div class="r"><a class="x1" href="/find-my-vehicle">Find My Vehicle</a><a class="x2" href="/trade-valuation">Value My Trade</a></div>';
 box.parentNode.insertBefore(d,box);
}
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(noRes);
setTimeout(noRes,1500);setTimeout(noRes,4000);
})();

}catch(e){try{console.warn('PTR module 11085',e)}catch(_){}}
/* [11089] */
try{
(function(){
if(window.__ptrDest)return;window.__ptrDest=1;
var PH='(Including Destination Charges)';
function css(){if(document.getElementById('ptr-dest-css'))return;var s=document.createElement('style');s.id='ptr-dest-css';s.textContent='.ptr-dest{font-size:.78em!important;font-weight:400!important;font-style:normal;white-space:nowrap}';(document.head||document.documentElement).appendChild(s);}
function fix(){
 var root=document.body;if(!root)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.nodeValue&&n.nodeValue.indexOf(PH)>-1&&n.nodeValue.indexOf('MSRP')>-1?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP;}});
 var list=[],n;while((n=w.nextNode()))list.push(n);
 if(!list.length)return;css();
 for(var i=0;i<list.length;i++){var t=list[i],p=t.parentNode;if(!p)continue;
  var nx=t.nextSibling;if(nx&&nx.className==='ptr-dest')nx.remove();
  t.nodeValue=t.nodeValue.replace(' '+PH,' ').replace(PH,'');
  var s=document.createElement('span');s.className='ptr-dest';s.textContent=PH;p.insertBefore(s,t.nextSibling);}
}
(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(fix);
if(document.body)fix();setTimeout(fix,1500);setTimeout(fix,4000);
})();

}catch(e){try{console.warn('PTR module 11089',e)}catch(_){}}
/* [11091] */
try{
(function(){
if(window.__ptrPgModal)return;window.__ptrPgModal=1;
var HIDE='header,nav,footer,[class*="InfoBar-module"],[class*="NavBar-module"],[class*="Footer-module"],[class*="FloatingChat"],#ptr-lb,#ptr-lbd,#ptr-mbar,#ptr-hol,.ca-cookieconsent,[class*="SkipLink"]{display:none!important}body{padding:0!important}main{padding-top:0!important;margin-top:0!important}';
function open(url){
 var o=document.createElement('div');
 o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','The Patriot Pledge');
 o.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:12px';
 o.innerHTML='<div style="position:relative;background:#fff;border-radius:14px;width:100%;max-width:760px;height:88vh;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.35)"><button type="button" aria-label="Close" style="position:absolute;top:8px;right:10px;z-index:2;width:36px;height:36px;border-radius:50%;border:0;background:#f1f1f1;font-size:24px;line-height:36px;cursor:pointer;color:#333">&times;</button><iframe title="The Patriot Pledge" src="'+url+'" style="width:100%;height:100%;border:0;display:block"></iframe></div>';
 function close(){o.remove();document.removeEventListener('keydown',k);document.documentElement.style.overflow='';}
 function k(e){if(e.key==='Escape')close();}
 o.addEventListener('click',function(e){if(e.target===o||e.target.getAttribute('aria-label')==='Close')close();});
 document.addEventListener('keydown',k);document.documentElement.style.overflow='hidden';
 var f=o.querySelector('iframe');
 f.addEventListener('load',function(){try{var d=f.contentDocument;var s=d.createElement('style');s.textContent=HIDE;d.head.appendChild(s);var b=d.createElement('base');b.target='_top';d.head.appendChild(b);d.addEventListener('click',function(ev){var a=ev.target&&ev.target.closest&&ev.target.closest('a[href]');if(a&&!/^(#|javascript:|tel:|mailto:)/i.test(a.getAttribute('href'))){ev.preventDefault();window.top.location.href=a.href;}},true);var t=0,iv=setInterval(function(){try{if(!d.getElementById('ptr-pg-hide')){var s2=d.createElement('style');s2.id='ptr-pg-hide';s2.textContent=HIDE;d.head.appendChild(s2);}}catch(e){}if(++t>10)clearInterval(iv);},800);}catch(e){}});
 document.body.appendChild(o);
}
document.addEventListener('click',function(e){
 var a=e.target&&e.target.closest&&e.target.closest('a[href*="ptr-modal=1"]');if(!a)return;
 e.preventDefault();e.stopPropagation();
 var u=a.getAttribute('href').replace(/([?&])ptr-modal=1&?/,'$1').replace(/[?&]$/,'');
 open(u+(u.indexOf('?')>-1?'&':'?')+'embed=1');
},true);
})();

}catch(e){try{console.warn('PTR module 11091',e)}catch(_){}}
}
if(document.readyState==='complete')setTimeout(__ptrLazy,0);else window.addEventListener('load',function(){setTimeout(__ptrLazy,0);});
})();

/* 12/23/2026: #PricesAreReal sales map. Fills <div id="ptr-sales-map"> only when it scrolls near view, so it costs
   nothing on page load. One red dot per delivery area (ZIP centroid, rounded), no clustering; counts only, no customer data. */
(function(){if(window.__ptrSalesMap)return;window.__ptrSalesMap=1;
var DATA='https://cdn.jsdelivr.net/gh/brianscreed/patriot-ttl-data@bffb781af192885b00e1d8f8ac327a5665d980d6/data/sales-map.json',U='https://unpkg.com/';
function css(h){var l=document.createElement('link');l.rel='stylesheet';l.href=h;document.head.appendChild(l);}
function js(s){return new Promise(function(ok,no){var e=document.createElement('script');e.src=s;e.onload=ok;e.onerror=no;document.head.appendChild(e);});}
function build(el){if(el.__done)return;el.__done=1;
 css(U+'leaflet@1.9.4/dist/leaflet.css');
 js(U+'leaflet@1.9.4/dist/leaflet.js').then(function(){return fetch(DATA).then(function(r){return r.json();});}).then(function(pts){
  var L=window.L,R=L.canvas({padding:.5}),map=L.map(el,{scrollWheelZoom:false,preferCanvas:true,zoomSnap:.25});
  map.fitBounds([[24.5,-124.8],[49.4,-66.9]],{padding:[6,6]});
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',{maxZoom:12,attribution:'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, OpenStreetMap contributors'}).addTo(map);
  /* dots sized to read as dense coverage; Oklahoma (n=-1, every OK ZIP) a little bigger so home reads as one solid blob */
  var r=function(h){var k=map.getZoom(),v=k<4.5?4.6:k<6?6:8;return h?v*1.5:v;};
  var ms=pts.map(function(p){var h=p[2]<0,m=L.circleMarker([p[0],p[1]],{renderer:R,radius:r(h),stroke:false,fillColor:'#A50D25',fillOpacity:h?.95:.85,interactive:!h});m.__h=h;if(!h)m.bindPopup(p[2]+(p[2]===1?' vehicle':' vehicles')+' delivered here');return m.addTo(map);});
  map.on('zoomend',function(){ms.forEach(function(m){m.setRadius(r(m.__h));});});
  /* Oklahoma, home of all Patriot stores, solid red */
  js('https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js').then(function(){return fetch('https://cdn.jsdelivr.net/npm/us-atlas@3.0.1/states-10m.json').then(function(x){return x.json();});}).then(function(t){
   /* states with deliveries (from the sales files, plus Oklahoma) shaded light red under the darker dots */
   var DEL='01,02,04,05,06,08,09,10,12,13,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,45,46,47,48,49,50,51,53,54,55,56'.split(',');
   var fs=window.topojson.feature(t,t.objects.states).features.filter(function(x){return DEL.indexOf(x.id)>-1;});
   if(!map.getPane('ptrShade')){map.createPane('ptrShade').style.zIndex=350;}
   L.geoJSON({type:'FeatureCollection',features:fs},{pane:'ptrShade',renderer:L.svg({pane:'ptrShade'}),interactive:false,style:{stroke:false,fillColor:'#F4A3A8',fillOpacity:.55}}).addTo(map);
   /* state outlines on top of the dots */
   L.geoJSON(window.topojson.mesh(t,t.objects.states,function(a,b){return a!==b;}),{interactive:false,style:{color:'#333',weight:1.1,opacity:.75,fill:false}}).addTo(map);
   L.geoJSON(window.topojson.mesh(t,t.objects.nation),{interactive:false,style:{color:'#333',weight:1.3,opacity:.8,fill:false}}).addTo(map);
  }).catch(function(){});
 }).catch(function(){el.style.display='none';});}
/* waits for the shopper's first scroll/touch/mouse move (Google's speed test never does that), then loads when the map is near view */
var acted=false,EV=['scroll','touchstart','pointermove','keydown'];function act(){acted=true;EV.forEach(function(n){window.removeEventListener(n,act,true);});run();}
EV.forEach(function(n){window.addEventListener(n,act,{capture:true,passive:true});});
function run(){var el=document.getElementById('ptr-sales-map');if(!el||el.__obs||!acted)return;el.__obs=1;
 if(!('IntersectionObserver' in window))return build(el);
 var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;})){io.disconnect();build(el);}},{rootMargin:'300px'});io.observe(el);}
if(window.ptrReg)window.ptrReg(run);else (window.__ptrQ=window.__ptrQ||[]).push(run);run();})();
/* [TAXZIP] Patriot Delivers page: shopper ZIP -> no Oklahoma tax + their state's law and estimate (12/23/2026) */
try{(function(){if(window.__ptrTaxZip)return;window.__ptrTaxZip=1;
var B='https://cdn.jsdelivr.net/gh/brianscreed/patriot-ttl-data@0d2ddbf3ece16f32d1947336711a4c40786f894e/';
var D={price:33601,msrp:34325,weight:3650,gvwr:4950,hp:17.5,mpg:27,mpgCity:24,isNew:true,financed:true,trade:0,fuel:'gas',modelYear:2027,body:'car'};
var LAW=null,ENG=null;
function j(u){return fetch(B+u).then(function(r){if(!r.ok)throw 0;return r.json();});}
function law(){return LAW||(LAW=j('data/state-law.json'));}
function eng(){if(window.PatriotTTL)return Promise.resolve(window.PatriotTTL);return ENG||(ENG=new Promise(function(res,rej){var s=document.createElement('script');s.src=B+'engine/ttl.js';s.onload=function(){window.PatriotTTL?res(window.PatriotTTL):rej(0);};s.onerror=rej;document.head.appendChild(s);}));}
function m(n){return '$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});}
var css='#ptr-tax-zip{max-width:760px;margin:24px auto;border:3px solid #B31111;border-radius:14px;padding:18px;background:#fff7f6;font-family:inherit;box-sizing:border-box}#ptr-tax-zip h2{margin:0 0 6px;font-size:24px;color:#B31111;line-height:1.2}#ptr-tax-zip .s{margin:0 0 12px;font-size:15px;color:#333;line-height:1.45}#ptr-tax-zip .f{display:flex;gap:8px;flex-wrap:wrap}#ptr-tax-zip input{flex:1 1 150px;font-size:18px;padding:12px;border:2px solid #ccc;border-radius:8px;min-width:0}#ptr-tax-zip button{padding:12px 18px;border:0;border-radius:8px;background:#B31111;color:#fff;font-weight:800;font-size:16px;cursor:pointer}#ptr-tax-zip .o{margin-top:14px}#ptr-tax-zip .h{font-size:21px;font-weight:800;color:#B31111;margin:0 0 6px}#ptr-tax-zip .o p{margin:0 0 10px;line-height:1.5;font-size:15px}#ptr-tax-zip table{width:100%;border-collapse:collapse;background:#fff;margin:6px 0 8px;font-size:15px}#ptr-tax-zip td{padding:8px 10px;border-bottom:1px solid #eee}#ptr-tax-zip td+td{text-align:right;white-space:nowrap}#ptr-tax-zip tr.t td{font-weight:800;border-bottom:0;background:#f3f5f8}#ptr-tax-zip .cap{font-size:13px;color:#555;margin:0 0 4px}#ptr-tax-zip .ch{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}#ptr-tax-zip .ch button{background:#fff;color:#25345D;border:2px solid #25345D;font-size:14px;padding:8px 12px}#ptr-tax-zip .ch button.on{background:#25345D;color:#fff}#ptr-tax-zip .e{color:#c00;font-size:14px}#ptr-tax-zip a.g{display:inline-block;margin-top:4px;color:#B31111;font-weight:800;text-decoration:underline}';
function build(el){if(el.dataset.on)return;el.dataset.on='1';var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
el.innerHTML='<h2>What Taxes Will You Pay?</h2><p class="s">Enter your home ZIP code to see your state\u2019s rules and an estimate of your tax, title and registration.</p><div class="f"><input inputmode="numeric" maxlength="5" placeholder="Your Home ZIP Code" aria-label="Your home ZIP code" autocomplete="postal-code"><button type="button">Show My Taxes</button></div><div class="o" aria-live="polite"></div>';
var inp=el.querySelector('input'),out=el.querySelector('.o');
function go(){var z=(inp.value||'').replace(/\D/g,'');if(z.length!==5){out.innerHTML='<p class="e">Please enter a 5-digit ZIP code.</p>';return;}out.innerHTML='<p>Looking up your state\u2026</p>';
fetch('https://api.zippopotam.us/us/'+z).then(function(r){if(!r.ok)throw 1;return r.json();}).then(function(g){var p=g.places[0],sa=p['state abbreviation'],town=p['place name'];
return law().then(function(L){var S=L.states[sa];if(!S)throw 1;var nm=S.S;
var head=sa==='OK'?'<div class="h">You Live in Oklahoma.</div><p>You pay the same Oklahoma tax you would pay at any Oklahoma dealer. Delivery is included within 100 miles of our dealership.</p>':'<div class="h">You Pay No Oklahoma Tax.</div><p>Buying from Patriot in Oklahoma, you pay <b>zero Oklahoma sales or excise tax</b>. The only tax you pay is '+S.tax+', when you register the vehicle in '+nm+'. We handle the paperwork so you can register it at home.</p>';
var guide=S.slug?'<a class="g" href="/'+S.slug+'">See Our Full '+nm+' Delivery Guide</a>':'';
if(sa==='AK'||sa==='HI'){out.innerHTML=head+'<p>Alaska and Hawaii delivery is quoted by a real person on our team. Call us and we\u2019ll walk you through '+nm+' tax and registration.</p><a href="tel:9183723921" style="display:block;margin:12px 0 4px;padding:13px 14px;border-radius:10px;background:#B31111;color:#fff;font-weight:800;font-size:16px;white-space:nowrap;text-decoration:none;text-align:center">&#128222; Call For My Quote: (918) 372-3921</a>';return;}
return Promise.all([eng(),j('rules/'+sa+'.json'),j('zips/'+sa+'.json').catch(function(){return null;})]).then(function(a){var E=a[0],R=a[1],Z=a[2],opts=[null];
if(Z){var zz=(Z.zips||Z)[z];if(zz)opts=(Array.isArray(zz)?zz:[zz]).slice().sort(function(x,y){return (y.s||0)-(x.s||0);});}
var lab=function(k){var o=(L.slabels[sa]||{})[k]||L.labels[k]||(k.charAt(0).toUpperCase()+k.slice(1).replace(/_/g,' '));return o.replace('{S}',nm);};
function show(i){var o=opts[i],r;try{r=E.calc(R,o,D);}catch(x){out.innerHTML=head+(S.sum?'<p>'+S.sum+'</p>':'')+guide;return;}
var rows='';Object.keys(r.lines).forEach(function(k){var v=r.lines[k];if(v)rows+='<tr><td>'+lab(k)+'</td><td>'+m(v)+'</td></tr>';});
var ch='';if(opts.length>1&&opts[0]){ch='<p class="cap"><b>Which City?</b> Your ZIP code crosses tax lines. Pick where you live:</p><div class="ch">'+opts.map(function(x,n){return '<button type="button" data-i="'+n+'"'+(n===i?' class="on"':'')+'>'+(x.n||x.c||('Option '+(n+1)))+'</button>';}).join('')+'</div>';}
out.innerHTML=head+(S.sum?'<p><b>'+nm+' in plain English:</b> '+S.sum+'</p>':'')+ch+'<p class="cap">Estimated '+nm+' tax, title and registration on a $33,601 2027 Jeep Compass, '+(o&&o.n?o.n:town)+', '+sa+' '+z+'</p><table>'+rows+'<tr class="t"><td>Estimated total</td><td>'+m(r.total)+'</td></tr></table>'+guide;
[].forEach.call(out.querySelectorAll('.ch button'),function(b){b.addEventListener('click',function(){show(+b.getAttribute('data-i'));});});}
show(0);});});}).catch(function(){out.innerHTML='<p class="e">We couldn\u2019t find that ZIP code. Please check it and try again.</p>';});}
el.querySelector('button').addEventListener('click',go);inp.addEventListener('keydown',function(e){if(e.key==='Enter')go();});}
function scan(){var el=document.getElementById('ptr-tax-zip');if(el)build(el);}
if(window.ptrReg)window.ptrReg(scan);else{(window.__ptrQ=window.__ptrQ||[]).push(scan);}setTimeout(scan,1500);
})();}catch(e){try{console.warn('PTR module TAXZIP',e)}catch(_){}}
/* [DELZIP] Patriot Delivers page: shopper ZIP -> lowest online delivery price popup, no contact info (12/23/2026) */
try{(function(){if(window.__ptrDelZip)return;window.__ptrDelZip=1;
var LAT=36.0975,LON=-95.8866,OLAT=35.4676,OLON=-97.5164;
function hv(a1,o1,a2,o2){var r=3958.8,t=Math.PI/180,dl=(a2-a1)*t,dn=(o2-o1)*t;var a=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a1*t)*Math.cos(a2*t)*Math.sin(dn/2)*Math.sin(dn/2);return 2*r*Math.asin(Math.sqrt(a));}
var css='#ptr-del-zip{max-width:760px;margin:24px auto;border:3px solid #25345D;border-radius:14px;padding:18px;background:#f4f7fb;font-family:inherit;box-sizing:border-box}#ptr-del-zip h2{margin:0 0 6px;font-size:24px;color:#25345D;line-height:1.2}#ptr-del-zip .s{margin:0 0 12px;font-size:15px;color:#333;line-height:1.45}#ptr-del-zip .f{display:flex;gap:8px;flex-wrap:wrap}#ptr-del-zip input{flex:1 1 150px;font-size:18px;padding:12px;border:2px solid #ccc;border-radius:8px;min-width:0}#ptr-del-zip button{padding:12px 18px;border:0;border-radius:8px;background:#B31111;color:#fff;font-weight:800;font-size:16px;cursor:pointer}#ptr-del-zip .e{color:#c00;font-size:14px;margin:8px 0 0}.ptrDZ-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:12px}.ptrDZ-md{position:relative;background:#fff;border-radius:14px;width:100%;max-width:440px;padding:24px 20px 20px;box-sizing:border-box;font-family:inherit;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.35)}.ptrDZ-x{position:absolute;top:8px;right:10px;width:36px;height:36px;border-radius:50%;border:0;background:#f1f1f1;font-size:24px;line-height:36px;cursor:pointer;color:#333}.ptrDZ-md .w{font-size:15px;color:#555;margin:0 30px 6px}.ptrDZ-md .k{font-size:15px;font-weight:800;color:#25345D;text-transform:uppercase;letter-spacing:.5px;margin-top:6px}.ptrDZ-md .p{font-size:44px;font-weight:900;color:#25345D;line-height:1.1;margin:4px 0 12px}.ptrDZ-md .dr{font-size:18px;font-weight:900;color:#B31111;margin:0 0 12px;letter-spacing:.3px}.ptrDZ-md .p{margin-bottom:6px!important}.ptrDZ-md ul{list-style:none;padding:0;margin:0 0 16px;text-align:left}.ptrDZ-md li{padding:8px 0 8px 28px;position:relative;font-size:16px;line-height:1.4;border-top:1px solid #eee}.ptrDZ-md li:before{content:"\\2713";position:absolute;left:4px;top:8px;color:#B31111;font-weight:900}.ptrDZ-md a.b{display:block;padding:14px;border-radius:8px;background:#B31111;color:#fff;font-weight:800;font-size:16px;text-decoration:none;margin-top:8px}.ptrDZ-md a.b2{background:#fff;color:#B31111;border:2px solid #B31111}';
function money(n){return '$'+n.toLocaleString('en-US');}
function pop(html){var o=document.createElement('div');o.className='ptrDZ-ov';o.innerHTML='<div class="ptrDZ-md" role="dialog" aria-modal="true" aria-label="Your delivery price"><button class="ptrDZ-x" aria-label="Close">\u00d7</button>'+html+'</div>';function c(){o.remove();document.removeEventListener('keydown',k);}function k(e){if(e.key==='Escape')c();}o.addEventListener('click',function(e){if(e.target===o||e.target.className==='ptrDZ-x')c();});document.addEventListener('keydown',k);document.body.appendChild(o);}
var BTN_DEF='<a class="b" href="/cars/new-inventory">Shop New Vehicles</a><a class="b b2" href="/cars/used-inventory">Shop Used Vehicles</a>';/* 12/29/2026: model pages can set window.__ptrDelBtn to their own new/used buttons */
function build(el){if(el.dataset.on)return;el.dataset.on='1';var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
el.innerHTML='<h2>What Will Delivery Cost?</h2><p class="s">Enter your home ZIP code and see your delivery price in seconds. No name, no phone number, no email.</p><div class="f"><input inputmode="numeric" maxlength="5" placeholder="Your Home ZIP Code" aria-label="Your home ZIP code" autocomplete="postal-code"><button type="button">Show My Delivery Price</button></div><div class="o" aria-live="polite"></div>';
var inp=el.querySelector('input'),out=el.querySelector('.o');
function go(){var z=(inp.value||'').replace(/\D/g,'');if(z.length!==5){out.innerHTML='<p class="e">Please enter a 5-digit ZIP code.</p>';return;}out.innerHTML='';
fetch('https://api.zippopotam.us/us/'+z).then(function(r){if(!r.ok)throw 1;return r.json();}).then(function(g){var p=g.places[0],sa=p['state abbreviation'],la=+p.latitude,lo=+p.longitude,town=p['place name']+', '+sa;
if(sa==='AK'||sa==='HI'){pop('<p class="w">Delivery to '+town+' '+z+'</p><div class="k">Alaska and Hawaii Delivery</div><div class="p" style="font-size:32px">Call For A Quote</div><div class="dr">DELIVERED RIGHT TO YOUR DRIVEWAY!</div><ul><li>A real person on our team quotes every Alaska and Hawaii delivery.</li><li>Ask about financing it with your purchase!</li></ul><a href="tel:9183723921" style="display:block;margin:12px 0 4px;padding:13px 14px;border-radius:10px;background:#B31111;color:#fff;font-weight:800;font-size:16px;white-space:nowrap;text-decoration:none;text-align:center">&#128222; Call For My Quote: (918) 372-3921</a>'+(window.__ptrDelBtn||BTN_DEF));return;}
var m=Math.round(hv(LAT,LON,la,lo)*1.2),okc=hv(OLAT,OLON,la,lo)<=30;
if(m<=100||okc){pop('<p class="w">Delivery to '+town+' '+z+'</p><div class="k">Your Delivery</div><div class="p">Included</div><div class="dr">DELIVERED RIGHT TO YOUR DRIVEWAY!</div><ul><li>'+(okc&&m>100?'Delivery is included in the Oklahoma City metro.':'You\u2019re within about 100 miles of our dealership, so delivery is included.')+'</li><li>Usually delivered in 2 to 5 days.</li></ul>'+(window.__ptrDelBtn||BTN_DEF));return;}
var low=Math.ceil(m*2.5/10)*10;
pop('<p class="w">Delivery to '+town+' '+z+'</p><div class="k">Delivery Starting At</div><div class="p">'+money(low)+'</div><div class="dr">DELIVERED RIGHT TO YOUR DRIVEWAY!</div><ul><li>Ask about financing it with your purchase!</li><li>Usually delivered in 2 to 5 days.</li><li>Our own insured drivers, on our trailer, one vehicle at a time.</li></ul>'+(window.__ptrDelBtn||BTN_DEF));
}).catch(function(){out.innerHTML='<p class="e">We couldn\u2019t find that ZIP code. Please check it and try again.</p>';});}
el.querySelector('button').addEventListener('click',go);inp.addEventListener('keydown',function(e){if(e.key==='Enter')go();});}
function scan(){var el=document.getElementById('ptr-del-zip');if(el)build(el);}
if(window.ptrReg)window.ptrReg(scan);else{(window.__ptrQ=window.__ptrQ||[]).push(scan);}setTimeout(scan,1500);
})();}catch(e){try{console.warn('PTR module DELZIP',e)}catch(_){}}
/* [CAREDGE] Footer: CarEdge Certified compact badge, not clickable, image only (no CarEdge script) (12/29/2026) */
try{(function(){if(window.__ptrCE)return;window.__ptrCE=1;
var SRC='https://caredge.com/dti-api/badge/patriot-chrysler-dodge-jeep-ram--3831004751046276657/image?format=pill&variant=light';
function add(){var f=document.querySelector('footer');if(!f||document.getElementById('ptr-ce-foot'))return;var cap=f.querySelector('[class*="CaptchaNotice-module"]');
var d=document.createElement('div');d.id='ptr-ce-foot';d.style.cssText='text-align:center;padding:14px 12px 4px';
d.innerHTML='<img src="'+SRC+'" alt="CarEdge Certified for pricing transparency: Patriot Chrysler Dodge Jeep RAM of Tulsa" width="200" height="46" loading="lazy" decoding="async" style="width:200px;height:46px;display:inline-block">';
if(cap&&cap.parentNode)cap.parentNode.insertBefore(d,cap);else f.appendChild(d);}
if(window.ptrReg)window.ptrReg(add);else{(window.__ptrQ=window.__ptrQ||[]).push(add);}setTimeout(add,2500);
})();}catch(e){try{console.warn('PTR module CAREDGE',e)}catch(_){}}
/* [PTRCLICK] 1/1/2027: what shoppers tap on vehicle and search pages -> GA4 "ptr_click" (button name, where on the page, page type). Motive's own click events don't send the button name. */
try{(function(){if(window.__ptrClk)return;window.__ptrClk=1;var GA='G-TXM5JHRWND',last='',lt=0;
function pgt(){var p=location.pathname;if(/^\/inventory\/./.test(p))return 'vdp';if(/^\/(cars|collections)\//.test(p)||/^\/inventory\/?$/.test(p))return /used/i.test(p)?'srp_used':'srp';return '';}
function area(el){if(el.closest('[aria-label="Vehicle Card"]'))return 'card';if(el.closest('.ptrCX-ov,.qmsOv,#ptrBD-sh,.ptrQ-ov,[role=dialog],[aria-modal=true]'))return 'popup';if(el.closest('header,nav'))return 'header';if(el.closest('footer'))return 'footer';if(el.closest('[class*="MobileStickyCTA"],[class*="StickyCTA"],.qmsBar'))return 'sticky_bar';if(el.closest('[class*="PricingDisplay-module"],.ptrBD-li,.ptrCX-chip'))return 'price_box';if(el.closest('[class*="VehicleCarousel"],[class*="Gallery"],[class*="gallery"]'))return 'photos';if(el.closest('[class*="ilter"],aside'))return 'filters';return 'page';}
function nm(el){var h=el.tagName==='A'?(el.getAttribute('href')||''):'';if(h&&/\/inventory\/[^/?#]+/.test(h)&&el.closest('[aria-label="Vehicle Card"]')&&(el.querySelector('img')||/^\s*(19|20)\d\d\b/.test(el.textContent||'')))return 'Open Vehicle';
var tx=(el.innerText||el.textContent||'').replace(/\s+/g,' ').trim(),al=(el.getAttribute('aria-label')||el.getAttribute('title')||'').trim(),n=tx&&tx.length<=70?tx:(al||tx);
try{var c=window.ptrCX&&window.ptrCX.who&&window.ptrCX.who();if(c&&c.f){var f=String(c.f).trim();f=f.charAt(0).toUpperCase()+f.slice(1);n=n.split(f+'\u2019s ').join('').split(f+', ').join('').split(', '+f).join('');}}catch(e){}
return n.replace(/\$\s?[\d,]+(\.\d+)?/g,'$#').replace(/\b\d{3,}\b/g,'#').slice(0,60)||el.tagName.toLowerCase();}
document.addEventListener('click',function(e){try{var pt=pgt();if(!pt||!e.target.closest)return;var el=e.target.closest('a,button,[role=button],summary,select,input[type=checkbox],input[type=radio]');if(!el)return;
var n=nm(el),a=area(el),k=n+'|'+a,t=Date.now();if(k===last&&t-lt<1000)return;last=k;lt=t;
if(window.gtag)gtag('event','ptr_click',{ptr_button:n,ptr_area:a,ptr_page_type:pt,send_to:GA});}catch(x){}},true);
})();}catch(e){try{console.warn('PTR module PTRCLICK',e)}catch(_){}}
/* [REBTEST] 1/1/2027: home-region rebate test panel, only with ?ptrreb=1 (?ptrreb=0 off). Shoppers never see it.
   Reads site/rebates-141.json (weekly DealerCONNECT Incentives Configurator pull, consumer cash only; Brian approved
   publishing program names, codes, end dates and amounts). The live price already includes Tulsa-area regional cash
   from vAuto; this shows the shopper's home-region/state cash instead. National and VIN cash never change. */
try{(function(){if(window.__ptrRebT)return;window.__ptrRebT=1;
var on=false;try{var qs=location.search;if(/[?&]ptrreb=1/.test(qs))localStorage.setItem('ptrRebPrev','1');if(/[?&]ptrreb=0/.test(qs))localStorage.removeItem('ptrRebPrev');on=localStorage.getItem('ptrRebPrev')==='1';}catch(x){}
if(!on)return;
var URL_='https://cdn.jsdelivr.net/gh/brianscreed/patriot-ttl-data@623220890fa8f970d3d4bcfb3d81f1b2c3e4ba40/site/rebates-141.json',DATA=null;
var BCN={SW:'Southwest',W:'West',MW:'Midwest',GL:'Great Lakes',SE:'Southeast',FL:'Florida',NE:'Northeast',TX:'Texas'};
var ST={SW:'AL AR LA MS NM OK',W:'AK AZ CA CO HI ID MT NV OR UT WA WY',MW:'IL IA KS MN MO NE ND SD WI',GL:'IN KY MI OH TN WV',SE:'DC GA MD NC SC VA',FL:'FL',NE:'CT DE ME MA NH NJ NY PA RI VT',TX:'TX'};
function bcOf(s){for(var k in ST)if((' '+ST[k]+' ').indexOf(' '+s+' ')>=0)return k;return '';}
function money(n){return '$'+Math.round(n).toLocaleString('en-US');}
function sum(a){return (a||[]).reduce(function(t,x){return t+(+x[1]||0);},0);}
function vinOf(){var m=location.pathname.match(/([A-HJ-NPR-Z0-9]{17})\/?$/i);return m?m[1].toUpperCase():'';}
function rec(){var v=vinOf();if(!v||!DATA)return null;var k=(DATA.map&&DATA.map[v])||v;return DATA.r&&DATA.r[k]||null;}
function pp(){var t=(document.querySelector('main')||document.body).innerText||'';var m=t.match(/PATRIOT PRICE\s*\$([\d,]{4,})/i);return m?+m[1].replace(/,/g,''):0;}
function list(a){return (a||[]).map(function(x){var n=DATA.names&&DATA.names[x[0]];return x[0]+' '+money(x[1])+(n&&n.e?' (ends '+n.e+')':'');}).join(', ')||'none';}
var css='.ptrRT{position:fixed;left:12px;bottom:12px;z-index:2147483000;width:310px;background:#fff;border:2px solid #0A3161;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.25);font:14px/1.35 inherit;color:#111;padding:10px 12px}.ptrRT b.h{display:block;color:#0A3161;margin:0 0 6px}.ptrRT input{width:110px;padding:5px 8px;border:1px solid #999;border-radius:6px;font:inherit}.ptrRT button.go{margin-left:6px;padding:5px 10px;border:0;border-radius:6px;background:#B31111;color:#fff;font-weight:700;cursor:pointer}.ptrRT .o{margin-top:8px}.ptrRT .x{position:absolute;right:8px;top:4px;background:none;border:0;color:#555;font-size:18px;cursor:pointer}';
function show(){var old=document.querySelector('.ptrRT');if(location.pathname.indexOf('/inventory/New-')!==0){if(old)old.remove();return;}if(old&&old.dataset.p===location.pathname)return;if(old)old.remove();
  var R=rec();
  if(!document.getElementById('ptrRTcss')){var s=document.createElement('style');s.id='ptrRTcss';s.textContent=css;document.head.appendChild(s);}
  var d=document.createElement('div');d.className='ptrRT';d.dataset.p=location.pathname;
  d.innerHTML='<button class="x" aria-label="Close">\u00d7</button><b class="h">Rebate Test (only you see this)</b>'+(R?'Tulsa price includes regional cash: '+list(R.home)+'.':'No rebate data for this VIN yet.')+'<div style="margin-top:8px"><input inputmode="numeric" maxlength="5" placeholder="Shopper ZIP"><button class="go">Check</button></div><div class="o"></div>'+(DATA?'<div style="color:#777;font-size:11px;margin-top:6px">Data pulled '+DATA.v+'</div>':'');
  document.body.appendChild(d);var inp=d.querySelector('input'),o=d.querySelector('.o');
  d.querySelector('.x').onclick=function(){d.remove();};
  function go(){if(!R){o.textContent='No rebate data for this VIN.';return;}var z=(inp.value||'').replace(/\D/g,'');if(z.length!==5){o.textContent='Enter a 5-digit ZIP.';return;}o.textContent='Looking up '+z+'...';
    fetch('https://api.zippopotam.us/us/'+z).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){var p=j.places&&j.places[0];var st=p&&p['state abbreviation'];var bc=bcOf(st);if(!bc){o.textContent='No business center for '+st+'.';return;}
      var sh=R[bc]||[],diff=sum(sh)-sum(R.home),cur=pp();
      o.innerHTML='<b>'+z+'</b> ('+p['place name']+', '+st+') \u2192 <b>'+BCN[bc]+'</b><br>Their regional cash: <b>'+list(sh)+'</b>'+(diff?'<br>Difference vs Tulsa: <b>'+(diff>0?'\u2212':'+')+money(Math.abs(diff))+'</b>':'<br>Same as Tulsa')+(cur?'<br>Their Patriot Price: <b>'+money(cur-diff)+'</b> (site now '+money(cur)+')':'');
    }).catch(function(){o.textContent='ZIP not found.';});}
  d.querySelector('.go').onclick=go;inp.addEventListener('keydown',function(e){if(e.key==='Enter')go();});}
fetch(URL_).then(function(r){return r.json();}).then(function(j){DATA=j;var o=document.querySelector('.ptrRT');if(o)o.remove();show();}).catch(function(){});
var lp='';setInterval(function(){if(location.pathname!==lp){lp=location.pathname;setTimeout(show,800);}},500);
})();}catch(e){try{console.warn('PTR REBTEST',e)}catch(_){}}
