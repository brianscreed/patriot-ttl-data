(function(){
/* PATRIOT BMD - built 12/14/2026 from live Tulsa tags; each module keeps its original tag id */
if(window.__ptrBuilt_BMD)return;window.__ptrBuilt_BMD=1;
/* [11356] */
try{
(function(){
if(window.__ptrBMD)return;window.__ptrBMD=1;
/* LIVE 12/13/2026 on phones, 12/14/2026 on desktop too. ?ptrdeal=1 forces on (any device), ?ptrdeal=0 forces off, ?ptrdeal=auto resets. */
try{if(/[?&]ptrdeal=1/.test(location.search))localStorage.setItem('ptrDealPrev','1');if(/[?&]ptrdeal=0/.test(location.search))localStorage.setItem('ptrDealPrev','0');if(/[?&]ptrdeal=auto/.test(location.search))localStorage.removeItem('ptrDealPrev');}catch(e){}
var V='';try{var gm=location.search.match(/[?&]ptrgate=([abcd]|off)/);if(gm){if(gm[1]==='off')sessionStorage.removeItem('ptrGateV');else sessionStorage.setItem('ptrGateV',gm[1]);}V=sessionStorage.getItem('ptrGateV')||'';}catch(e){}
var PV=V;if(!V)V='d';
var on=true;try{var pv=localStorage.getItem('ptrDealPrev');on=pv!=='0';}catch(e){} /* 12/14/2026: desktop too */
if(PV)on=true;
if(!on)return;
/* ===== Payment grid: must match tag 11354 (Tinker rate sheet 12/9/2026) ===== */
var TIERS=[['Excellent','740+'],['Very Good','700-739'],['Good','660-699'],['Fair','625-659'],['Rebuilding','624 or below']];
var GROUPS=[{from:2025,to:2027,term:84,apr:[5.99,6.99,10.24,11.74]},{from:2022,to:2024,term:84,apr:[6.24,7.24,10.49,11.99]},{from:2020,to:2021,term:72,apr:[6.54,7.54,10.79,12.29]},{from:2008,to:2019,term:60,apr:[6.69,7.69,10.94,12.44]}];
var MINFIN=5000;
/* term bands from Motive rate sheet 73: [max term, APR by tier] */
var BANDS={2025:[[66,[5.79,6.79,10.04,11.54]],[72,[5.89,6.89,10.14,11.64]],[84,[5.99,6.99,10.24,11.74]]],2022:[[66,[6.04,7.04,10.29,11.79]],[72,[6.14,7.14,10.39,11.89]],[84,[6.24,7.24,10.49,11.99]]],2020:[[66,[6.39,7.39,10.64,12.14]],[72,[6.54,7.54,10.79,12.29]]],2008:[[60,[6.69,7.69,10.94,12.44]]]};
var TERMS=[36,48,60,72,84];
function terms(g,t){var mx=t===4?Math.min(72,g.term):g.term;return TERMS.filter(function(x){return x<=mx;});}
function aprFor(g,t,term){if(t===4)return 18;var b=BANDS[g.from];for(var i=0;i<b.length;i++)if(term<=b[i][0])return b[i][1][t];return g.apr[t];}
function grp(y){y=+y;for(var i=0;i<GROUPS.length;i++)if(y>=GROUPS[i].from&&y<=GROUPS[i].to)return GROUPS[i];return null;}
function payP(){var d={t:0,m:'%',v:20};try{var s=JSON.parse(localStorage.getItem('ptrPay')||'null');if(s&&s.t>=0&&s.t<5&&(s.m==='%'||s.m==='$')&&s.v>=0)d=s;}catch(e){}return d;}
/* ===== Taxes (12/15/2026) =====
   Estimated tax, title & license for 48 states + DC from github.com/brianscreed/patriot-ttl-data (state rules + ZIP local rates, sources cited there).
   Loaded from jsDelivr only for the shopper's state. version.json (@main, cached up to 12h) names the data commit; files at that commit are immutable.
   If the data can't load, falls back to the 12/14/2026 flat estimate below. AK/HI: figured with the deal. */
var SN={OK:'Oklahoma',KS:'Kansas',MO:'Missouri',AR:'Arkansas',TX:'Texas',AK:'Alaska',HI:'Hawaii'};
var TTLB='https://cdn.jsdelivr.net/gh/brianscreed/patriot-ttl-data@',TTLV='4184394b198f888204216e09d092ae11a28bdac5',TTLS={},TTLE=null,TTLP=null,TTLN=0;
function ttlVer(){if(TTLP)return TTLP;TTLP=fetch(TTLB+'main/version.json').then(function(r){return r.json();}).then(function(j){if(j&&/^[0-9a-f]{40}$/.test(j.sha))TTLV=j.sha;}).catch(function(){});return TTLP;}
function ttlEng(){if(TTLE)return TTLE;TTLE=new Promise(function(ok,no){if(window.PatriotTTL)return ok();var s=document.createElement('script');s.src=TTLB+TTLV+'/engine/ttl.js';s.async=true;s.onload=function(){window.PatriotTTL?ok():no();};s.onerror=no;document.head.appendChild(s);});TTLE.catch(function(){TTLE=null;});return TTLE;}
function ttlJ(p){return fetch(TTLB+TTLV+'/'+p).then(function(r){if(!r.ok)throw r.status;return r.json();});}
/* Load one state's rules + ZIP file (once). Resolves to TTLS[st]. */
function ttlLoad(st){if(!st||st==='AK'||st==='HI')return Promise.resolve(null);var s=TTLS[st];if(s)return s.p;s=TTLS[st]={};
  s.p=ttlVer().then(function(){return Promise.all([ttlEng(),ttlJ('rules/'+st+'.json'),ttlJ('zips/'+st+'.json').catch(function(){return null;})]);})
   .then(function(a){s.R=a[1];s.Z=a[2]&&a[2].zips||null;return s;},function(){s.fail=1;return s;});
  s.p.then(function(){TTLN++;refresh();});return s.p;}
/* ZIP's tax-area choices ("Which City?"): [{n:name, c:county, ...}] */
function ttlOpts(st,z){var s=TTLS[st];return s&&s.Z&&s.Z[z]||[];}
function ttlOpt(){var os=ttlOpts(D.st,D.zip);return (D.tcz===D.zip&&os.filter(function(o){return o.n===D.tco;})[0])||os[0]||null;}
/* Vehicle facts the engine needs. Curb weight / GVWR aren't in the feed: approximate by model (pounds). */
var WT=[[/wagoneer s/i,5650,6300],[/grand wagoneer/i,6300,7850],[/wagoneer/i,6050,7850],[/grand cherokee l/i,4900,6300],[/grand cherokee.*4xe/i,5400,6500],[/grand cherokee/i,4650,6100],[/wrangler.*4xe/i,5100,6000],[/wrangler/i,4350,5450],[/gladiator/i,5000,6250],[/compass/i,3650,4950],[/cherokee/i,4000,5200],[/recon/i,5900,6800],
  [/3500/,7300,12000],[/2500/,6900,10000],[/promaster/i,5000,9350],[/1500|ram.*rev/i,5350,7100],[/durango/i,4900,6500],[/charger.*daytona/i,5800,6900],[/charger/i,4400,5500],[/hornet/i,3750,4950],[/pacifica/i,4600,6050],[/voyager/i,4400,5950],[/challenger/i,4200,5100]];
function ttlDeal(v,price,trade,isNew,year){v=v||{};var mm=(v.make||'')+' '+(v.model||'')+' '+(v.car_trim||''),cat=String(v.category||''),w=null;
  for(var i=0;i<WT.length;i++)if(WT[i][0].test(mm)){w=WT[i];break;}
  if(!w)w=/truck/i.test(cat)?[0,5300,7100]:/van/i.test(cat)?[0,4800,6500]:/suv|crossover/i.test(cat)?[0,4300,5700]:[0,3500,4600];
  var ft=String(v.standardized_fuel_type||v.fuel_type||''),fuel=/plug/i.test(ft)?'phev':/electric/i.test(ft)?'ev':/hybrid/i.test(ft)?'hybrid':'gas';
  var cy=+v.cylinder||4,dp=+v.displacement||0,hp=cy<=3?13:cy===4?17.5:cy===6?(dp&&dp<=3.0?26.2:34.3):(dp>=6.4?54:49.1);if(/diesel/i.test(ft))hp=40.3;
  var c=+v.city_mpg||0,h=+v.highway_mpg||0,reb=isNew?(+v.rebate_price||0):0;
  return {price:price,rebate:reb,trade:trade||0,isNew:!!isNew,modelYear:+year||new Date().getFullYear(),regYear:new Date().getFullYear(),financed:!D.cash,fuel:fuel,
    body:/truck|van/i.test(cat)||/1500|2500|3500|promaster|gladiator/i.test(mm)?'truck':'car',weight:w[1],gvwr:w[2],msrp:+v.msrp||price,hp:hp,
    mpg:c&&h?Math.round(1/(.55/c+.45/h)):fuel==='ev'?100:24,mpgCity:c||(fuel==='ev'?100:20)};}
/* 12/14/2026 flat estimate, used only if the data can't load */
var ST50={AL:[4.5,1,45],AZ:[8.54,1,520],CA:[9.03,0,250],CO:[7.89,1,250],CT:[6.35,1,255],DE:[5.25,1,40],DC:[7,0,100],FL:[6,1,375],GA:[7,1,40],ID:[6.03,1,70],IL:[8.98,1,320],IN:[7,1,150],IA:[5,1,150],KY:[6,1,30],LA:[10.13,1,140],ME:[5.5,1,100],MD:[6.5,1,150],MA:[6.25,1,135],MI:[6,12000,200],MN:[6.875,1,300],MS:[5,1,50],MT:[0,0,250],NE:[6.98,1,100],NV:[8.24,1,400],NH:[0,0,300],NJ:[6.625,1,275],NM:[4,1,60],NY:[8.54,1,215],NC:[3,1,115],ND:[5,1,100],OH:[7.29,'n',65],OR:[0,0,300],PA:[6.34,1,120],RI:[7,1,100],SC:[5,1,55],SD:[4,1,60],TN:[7,1,45],TX:[6.25,1,120],UT:[7.42,1,150],VT:[6,1,100],VA:[4.15,0,55],WA:[9.87,1,250],WV:[6,1,60],WI:[5.72,1,165],WY:[5.39,1,60],OK:[4.5,0,107],KS:[8.65,1,50],MO:[8.33,1,8.5],AR:[6.5,1,35]};
function tax50(st,price,trade,isNew){var r=ST50[st];if(!r)return null;var rule=r[1],cr=rule===1?trade:rule==='n'?(isNew?trade:0):typeof rule==='number'?Math.min(trade,rule):0;return Math.max(0,price-cr)*r[0]/100+r[2];}
/* {amt, ok:1, est:1, opt:'City' when the ZIP has a city choice} | {ok:0,load:1} while the state's data loads | {ok:0} AK/HI */
function taxes(price,trade,isNew,year,v){
  if(!D.zip||!D.st)return null;var st=D.st;
  if(st==='AK'||st==='HI')return {amt:0,ok:0};
  var s=TTLS[st];if(!s||(!s.R&&!s.fail)){ttlLoad(st);return {amt:0,ok:0,load:1};}
  if(s.R){try{var os=ttlOpts(st,D.zip),o=ttlOpt(),r=PatriotTTL.calc(s.R,o,ttlDeal(v,price,trade,isNew,year));if(r&&isFinite(r.total))return {amt:r.total,ok:1,est:1,opt:os.length>1&&o?o.n:null};}catch(e){}}
  var a=tax50(st,price,trade,isNew);return a!=null?{amt:a,ok:1,est:1}:{amt:0,ok:0};
}
/* ===== Delivery: same rules as the live Instant Delivery Quote (tag 11109) ===== */
var LAT=36.0975,LON=-95.8866,OLAT=35.4676,OLON=-97.5164,R={a:3.5,b:3,c:2.5},LBL={a:'2 to 3 days',b:'3 to 5 days',c:'Over 5 days is OK'};
function dist(a1,o1,a2,o2){var r=3958.8,t=Math.PI/180,dl=(a2-a1)*t,dn=(o2-o1)*t;var a=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a1*t)*Math.cos(a2*t)*Math.sin(dn/2)*Math.sin(dn/2);return 2*r*Math.asin(Math.sqrt(a));}
function shipCost(){var la=D.slat!=null?D.slat:D.lat,lo=D.slat!=null?D.slon:D.lon;if(!D.ship||la==null)return null;var m=Math.round(dist(LAT,LON,la,lo)*1.2);if(m<=100||dist(OLAT,OLON,la,lo)<=30)return {amt:0,m:m};return {amt:Math.ceil(m*R[D.ship]/10)*10,m:m};}
function geo(z){return fetch('https://api.zippopotam.us/us/'+z).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){var p=j.places[0];return {city:p['place name'],st:p['state abbreviation'],lat:+p.latitude,lon:+p.longitude};});}
/* ===== Saved deal (follows the shopper sitewide) ===== */
function SS(){return PV?sessionStorage:localStorage;}function SK(){return PV?'ptrBMDv':'ptrBMD';}
var CUR='',FORCE=0;function free(){return !FORCE&&(V==='d'||(V==='c'&&CUR==='trade'));}
function load(){var d={};try{d=JSON.parse(SS().getItem(SK())||'{}')||{};}catch(e){}return d;}
/* 12/14/2026: multi-tab safe. save() re-reads the stored deal and applies only the fields THIS tab changed, so an older tab never overwrites newer info from another tab. */
var B0='{}';function snap(){try{B0=JSON.stringify(D);}catch(e){}}
function save(){try{var b=JSON.parse(B0||'{}')||{},f=load(),k,ch=0;for(k in D){if(JSON.stringify(D[k])!==JSON.stringify(b[k])){f[k]=D[k];ch=1;}}for(k in b){if(!(k in D)){delete f[k];ch=1;}}D=f;if(ch)SS().setItem(SK(),JSON.stringify(D));snap();}catch(e){}}
var D=load();snap();
/* 1/1/2027 Home-ZIP rebates (Brian): the Patriot Price includes Tulsa-area (Southwest) regional cash from vAuto.
   For a shopper ZIP, swap in that shopper's regional/state cash from site/rebates-141.json (weekly DealerCONNECT
   Incentives Configurator pull, consumer cash only). National and VIN cash (Red Bow etc.) never change.
   Test only with ?ptrreb=1 until launch (?ptrreb=0 off). */
var REBON=false;try{if(/[?&]ptrreb=1/.test(location.search))localStorage.setItem('ptrRebPrev','1');if(/[?&]ptrreb=0/.test(location.search))localStorage.removeItem('ptrRebPrev');REBON=localStorage.getItem('ptrRebPrev')==='1';}catch(x){}
var REBURL='https://cdn.jsdelivr.net/gh/brianscreed/patriot-ttl-data@623220890fa8f970d3d4bcfb3d81f1b2c3e4ba40/site/rebates-141.json',REB=null,REBL=0;
var RBC={SW:'AL AR LA MS NM OK',W:'AK AZ CA CO HI ID MT NV OR UT WA WY',MW:'IL IA KS MN MO NE ND SD WI',GL:'IN KY MI OH TN WV',SE:'DC GA MD NC SC VA',FL:'FL',NE:'CT DE ME MA NH NJ NY PA RI VT',TX:'TX'};
var RBN={SW:'Southwest',W:'West',MW:'Midwest',GL:'Great Lakes',SE:'Southeast',FL:'Florida',NE:'Northeast',TX:'Texas'};
function rebLoad(){if(REBL)return;REBL=1;fetch(REBURL).then(function(r){return r.json();}).then(function(j){REB=j;try{refresh();}catch(x){}}).catch(function(){});}
function rebFor(vin,st){if(!vin||!st)return null;if(!REB){rebLoad();return null;}var k=(REB.map&&REB.map[vin])||vin,R=REB.r&&REB.r[k];if(!R)return null;var bc='';for(var b in RBC)if((' '+RBC[b]+' ').indexOf(' '+String(st).toUpperCase()+' ')>=0)bc=b;if(!bc)return null;
  var sum=function(a){return (a||[]).reduce(function(t,x){return t+(+x[1]||0);},0);};var sh=R[bc]||[],hm=R.home||[];return {bc:bc,name:RBN[bc],lines:sh,delta:sum(sh)-sum(hm)};}
function money(n){return '$'+Math.round(n).toLocaleString('en-US');}
function pmt(a,apr,n){var r=apr/1200;return r?a*r/(1-Math.pow(1+r,-n)):a/n;}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function gids(){var o=[];try{(window.dataLayer||[]).forEach(function(e){if(e&&e[0]==='config'&&/^G-/.test(e[1])&&o.indexOf(e[1])<0)o.push(e[1]);});}catch(x){}return o;}
function ga(n,p){try{p=p||{};p.ptr_feature='build_my_deal';if(window.gtag){var ids=gids();if(ids.length)p.send_to=ids;window.gtag('event',n,p);}}catch(x){}}
/* ===== Capture Motive Trade's dealer valuation (its tool, its numbers) ===== */
function grab(url,txt){if(!/ridemotive\.com\/dealers\/\d+\/trade/.test(url))return;try{var j=JSON.parse(txt),L=j.lead||{};if(!(+j.value>0))return;
  D.trade={v:+j.value,min:+(j.value_min||j.value),max:+(j.value_max||j.value),veh:[L.year,L.model&&L.model.indexOf(L.make||'~')===0?L.model:[L.make,L.model].join(' '),L.trim].filter(Boolean).join(' '),src:'motive'};save();ga('ptr_deal_trade_value',{trade_value:Math.round(D.trade.min)});refresh();toast('\u2713 Trade value added to your deal');setTimeout(function(){sendLead('trade value');},300);}catch(e){}}
try{var of=window.fetch;if(of)window.fetch=function(u){var url=String(u&&u.url||u),p=of.apply(this,arguments);if(/ridemotive\.com\/dealers\/\d+\/trade/.test(url))p.then(function(r){r.clone().text().then(function(t){grab(url,t);});}).catch(function(){});return p;};}catch(e){}
try{var xo=XMLHttpRequest.prototype.open,xs=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.open=function(m,u){this.__pu=u;return xo.apply(this,arguments);};XMLHttpRequest.prototype.send=function(){var x=this;if(/ridemotive\.com\/dealers\/\d+\/trade/.test(x.__pu||''))x.addEventListener('load',function(){grab(String(x.__pu),x.responseText);});return xs.apply(this,arguments);};}catch(e){}
/* 12/17/2026: stock # / engine / drivetrain / color (+ window sticker) sit under the year/make/model/trim/miles, not in the price box */
function specTop(sp1,ws,box){var html=(sp1?'<span>'+sp1+'</span>':'')+ws;var root=box||document;while(root&&root!==document&&!root.querySelector('section[aria-label="Vehicle Title"]'))root=root.parentElement;if(!root)root=document;[].forEach.call(root.querySelectorAll('section[aria-label="Vehicle Title"]'),function(sec){var d=sec.querySelector('.ptrBD-spectop');if(!html){if(d)d.remove();return;}if(!d){d=document.createElement('div');d.className='ptrBD-spectop';sec.appendChild(d);}if(d.innerHTML!==html)d.innerHTML=html;});}
/* ===== Styles ===== */
var css='.ptrBD-spectop{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:2px 12px;margin-top:4px;font-size:13px;color:#555;line-height:1.35;text-align:center}.ptrBD-spectop .ptrBD-ws{padding:4px 0}.ptrBD-li .ptrBD-specin{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:2px 10px;width:100%;font-size:13px;color:#555;line-height:1.3}.ptrBD-ws{color:#B31111!important;font-weight:800;text-decoration:underline;white-space:nowrap;padding:10px 0;display:inline-block}li.ptrBD-li .ptrBD-fn{display:inline-block;padding:12px 4px;margin:-12px 0}li.ptrBD-li .ptrBD-cmr{display:inline-block;margin:-12px 0 -12px 6px;padding:12px 4px;font-size:inherit!important;font-weight:800!important;color:#B31111!important;text-decoration:underline;background:none;border:0;cursor:pointer;font-family:inherit}.ptrBD-apr{font-size:17px;color:#B31111}.ptrBD-fn{border:0;background:none;padding:0 0 0 4px;color:#B31111;font-weight:800;font-size:inherit;text-decoration:underline;cursor:pointer;font-family:inherit}.ptrBD-dg{display:flex;gap:6px}.ptrBD-dg .ptrBD-dbtn{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border:1.5px solid #B31111;border-radius:9px;background:#fff;text-decoration:none;font-size:13px;line-height:1.15}.ptrBD-dg .ptrBD-dbtn small{font-size:11px;font-weight:600;color:#555}.ptrBD-dg .ptrBD-dbtn.on{background:#fdeeee}.ptrBD-dg .ptrBD-dbtn.on small{color:#25345D}.ptrBD-li .ptrBD-sub{display:block;font-size:11px;color:#777;font-weight:500;line-height:1.2}.ptrBD-z{color:#999}.ptrBD-g{color:#25345D!important}.ptr250-old{display:none!important}'+
'.ptrBD-tot [class*="lineText"]{font-weight:800!important}.ptrBD-tot{border-top:2px solid #222!important;margin-top:4px!important;padding-top:6px!important}.ptrBD-pay [class*="lineText"]{color:#B31111!important;font-weight:800!important}.ptrBD-pay .ptrBD-sub{color:#777}.ptrBD-hid{display:none!important}#ptrBD-sh .cb{border:1.5px solid #B31111;border-radius:12px;padding:10px 12px 12px;margin:4px 0 10px;background:#fffaf8}#ptrBD-sh .cbh{font-weight:800;font-size:15px;color:#B31111}#ptrBD-sh .tc{text-align:left;line-height:1.35}#ptrBD-sh .tc a{color:#777}.ptrBD-tms{display:flex;gap:4px}.ptrBD-li.ptrBD-rbn{display:block!important;list-style:none;margin:4px 0 6px;padding:7px 9px;border-radius:6px;background:#fff8e1;color:#7a4b00;font-size:12px;font-weight:700;line-height:1.35;text-align:left}.ptrBD-tm.ptrBD-pm{min-width:0;padding:5px 10px;font-size:13.5px;white-space:nowrap}.ptrBD-cash>li:has(.ptrP-lab){display:none!important}.ptrBD-cash>.ptrBD-tot [class*="lineRight"] span{font-size:22px!important;font-weight:800!important;color:#B31111!important}.ptrBD-dp{display:inline-flex;align-items:center;gap:3px;font-weight:800}.ptrBD-dp input{width:104px;height:44px;padding:4px 8px;border:1.5px solid #bbb;border-radius:7px;font-size:16px;font-weight:700;text-align:right;box-sizing:border-box;background:#fff;font-family:inherit}.ptrBD-tm{min-width:44px;min-height:44px;padding:5px 8px;border:1.5px solid #ccc;border-radius:8px;background:#fff;color:#222;font-size:15px;font-weight:800;cursor:pointer;font-family:inherit}.ptrBD-tm.on{border-color:#B31111;background:#B31111;color:#fff}[class*="__pricingDisplay"]>li.ptrBD-li:not(.ptrBD-pay){display:flex!important}[class*="__pricingDisplay"]>hr.ptrBD-li{display:block!important}.ptrBD-has .ptrP-lab,.ptrBD-has .ptrP-val{display:none!important}'+
'#ptrBD-bg{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147483600}#ptrBD-sh{position:fixed;left:0;right:0;bottom:0;z-index:2147483601;background:#fff;border-radius:16px 16px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;box-shadow:0 -6px 24px rgba(0,0,0,.25);font-family:inherit;max-height:88vh;overflow:auto;box-sizing:border-box}@media(min-width:1024px){#ptrBD-sh{top:50%;bottom:auto;transform:translateY(-50%);border-radius:16px;max-height:86vh;padding-bottom:16px;box-shadow:0 12px 40px rgba(0,0,0,.35)}}'+
'#ptrBD-sh h3{margin:0 0 4px;font-size:18px}#ptrBD-sh p{margin:0 0 10px;font-size:13px;color:#555}#ptrBD-sh label{display:block;font-size:13px;font-weight:700;margin:8px 0 4px}#ptrBD-sh input,#ptrBD-sh select{width:100%;box-sizing:border-box;font-size:16px;padding:10px;border:1.5px solid #ccc;border-radius:10px;background:#fff}#ptrBD-sh .r2{display:flex;gap:8px}#ptrBD-sh .r2>div{flex:1;min-width:0}'+
'#ptrBD-sh .go{width:100%;margin-top:12px;padding:13px;border:0;border-radius:10px;background:#B31111;color:#fff;font-size:16px;font-weight:800;cursor:pointer}#ptrBD-sh .g2{width:100%;margin-top:8px;padding:12px;border:1.5px solid #B31111;border-radius:10px;background:#fdeeee;color:#B31111;font-size:15px;font-weight:800;cursor:pointer}#ptrBD-sh .x{position:absolute;right:12px;top:10px;border:0;background:none;font-size:22px;cursor:pointer;color:#666}'+
'#ptrBD-sh .lk{display:block;margin-top:10px;border:0;background:none;color:#B31111;font-weight:700;font-size:13px;text-decoration:underline;cursor:pointer;padding:0}#ptrBD-sh .ft{font-size:11px;color:#777;margin-top:8px;text-align:center}#ptrBD-sh .tv{border:1.5px solid #25345D;background:#eef1f8;border-radius:10px;padding:10px 12px;font-size:14px;margin:6px 0}#ptrBD-sh .tv b{font-size:17px}#ptrBD-sh .er{color:#c00;font-size:12.5px;margin-top:6px}'+
'#ptrBD-sh .sp{display:grid;gap:6px}#ptrBD-sh .sp button{padding:11px;border:1.5px solid #ccc;border-radius:10px;background:#fff;font-size:15px;font-weight:700;cursor:pointer;text-align:left}#ptrBD-sh .sp button.on{border-color:#B31111;background:#fdeeee;color:#B31111}'+
'#ptrBD-toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;font-size:14px;font-weight:700;white-space:nowrap;z-index:2147483602;box-shadow:0 4px 14px rgba(0,0,0,.3)}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function toast(t){var o=document.getElementById('ptrBD-toast');if(o)o.remove();o=document.createElement('div');o.id='ptrBD-toast';o.textContent=t;document.body.appendChild(o);setTimeout(function(){o.remove();},2800);}
/* ===== Bottom sheets ===== */
function sheet(title,sub,body,wire){
  var old=document.getElementById('ptrBD-sh');if(old){old.remove();var ob=document.getElementById('ptrBD-bg');if(ob)ob.remove();}
  var bg=document.createElement('div');bg.id='ptrBD-bg';var sh=document.createElement('div');sh.id='ptrBD-sh';sh.setAttribute('role','dialog');sh.setAttribute('aria-label',title);
  sh.innerHTML='<button class="x" aria-label="Close">\u00d7</button><h3>'+title+'</h3><p>'+sub+'</p>'+body;
  function close(){bg.remove();sh.remove();}
  bg.onclick=close;sh.querySelector('.x').onclick=close;document.body.appendChild(bg);document.body.appendChild(sh);wire(sh,close);
}
function zipAuto(sh){var z=sh.querySelector('.z'),c=sh.querySelector('.c');if(!z)return;z.addEventListener('input',function(){var v=z.value.replace(/\D/g,'');if(v.length===5)geo(v).then(function(g){z.__g=g;z.__gz=v;if(c&&!c.__typed)c.value=g.city;}).catch(function(){});});if(c){c.addEventListener('input',function(){c.__typed=1;});c.addEventListener('focus',function(){try{c.select();}catch(e){}});c.addEventListener('blur',function(){c.value=dd(c.value);});}}
function dd(v){v=String(v||'').replace(/\s+/g,' ').trim();var m=v.match(/^(.+)\1$/i);return m?m[1]:v;}
function setLoc(zv,g,cv){D.zip=zv;D.city=dd(cv||(g&&g.city)||D.city);D.st=g?g.st:D.st;if(g){D.lat=g.lat;D.lon=g.lon;}}
/* ===== One-time contact ask (shows on whichever form they open first) + lead to Vin via Motive form /lf-wyd-deal-(m|d) ===== */
function mu(){try{return JSON.parse(localStorage.getItem('user')||'null')||{};}catch(e){return {};}}
function adopt(){if(D.c||PV)return;var u=mu(),p=String(u.phone||'').replace(/\D/g,'');if(u.first_name&&u.last_name&&p.length>=10){D.c={f:u.first_name,l:u.last_name,p:p.slice(-10),e:u.email||''};save();}}
function syncMU(){if(PV)return;try{var u=mu(),p=D.c.p;u.first_name=D.c.f;u.last_name=D.c.l;u.email=D.c.e;u.phone='('+p.slice(0,3)+') '+p.slice(3,6)+'-'+p.slice(6);if(D.zip||D.c.z)u.zipcode=D.zip||D.c.z;u.updated_at=Date.now();localStorage.setItem('user',JSON.stringify(u));}catch(e){}}
/* Motive Trade asks for contact before showing the value: fill it from what they already gave us and submit, so they never type it twice */
function fillMotive(){if(!D.c||PV)return;var f=document.querySelector('form[class*="ContactPage"]');if(!f||f.__ptrF||!f.getBoundingClientRect().width)return;f.__ptrF=1;var set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set,V={'First Name':D.c.f,'Last Name':D.c.l,'Email Address':D.c.e,'Phone Number':D.c.p},n=0;
  [].slice.call(f.querySelectorAll('input')).forEach(function(i){var v=V[i.placeholder];if(v==null||i.value)return;set.call(i,v);i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));n++;});
  ga('ptr_deal_motive_prefill',{fields:n});setTimeout(function(){var b=f.querySelector('button[type=submit]');if(b&&document.body.contains(f))b.click();},450);}
function cBlock(z){adopt();if(free())return z&&!D.zip?'<div class="cb"><label>ZIP code</label><input class="cz" inputmode="numeric" maxlength="5" autocomplete="postal-code"><div class="er cer" style="display:none"></div></div>':'';if(D.c)return '';return '<div class="cb"><div class="cbh">Where should we send your deal?</div><div class="r2"><div><label>First name</label><input class="cf" autocomplete="given-name"></div><div><label>Last name</label><input class="cl" autocomplete="family-name"></div></div><div class="r2"><div><label>Cell phone</label><input class="cp" type="tel" inputmode="tel" autocomplete="tel"></div><div><label>Email</label><input class="ce" type="email" inputmode="email" autocomplete="email"></div></div>'+(z&&!D.zip?'<label>ZIP code</label><input class="cz" inputmode="numeric" maxlength="5" autocomplete="postal-code">':'')+'<div class="er cer" style="display:none"></div></div>';}
function cTcpa(b){if(D.c||free())return '';return '<div class="ft tc">By tapping '+b+', I agree to the <a href="/privacy-policy" target="_blank">Privacy Policy</a> and that Patriot Auto Group, and Patriot Auto Group dealers and/or their vendors may use the number provided to make telemarketing calls or texts via automated technology. Carrier charges may apply.</div>';}
function cOk(sh){if(D.c)return true;if(free()){var fz=sh.querySelector('.cz'),fv=fz?fz.value.replace(/\D/g,''):'',fe=sh.querySelector('.cer');if(fz&&fv.length!==5){if(fe){fe.textContent='Enter a 5-digit ZIP code.';fe.style.display='block';}return false;}if(fv&&!D.zip){D.zip=fv;save();}return true;}var g=function(k){var x=sh.querySelector(k);return x?x.value.trim():'';},f=g('.cf'),l=g('.cl'),ph=g('.cp').replace(/\D/g,'').replace(/^1(?=\d{10}$)/,''),em=g('.ce'),cz=sh.querySelector('.cz'),zz=cz?cz.value.replace(/\D/g,''):'',er=sh.querySelector('.cer'),m='';
  if(!f||!l)m='Enter your first and last name.';else if(ph.length!==10)m='Enter a 10-digit cell phone number.';else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))m='Enter your email.';else if(cz&&zz.length!==5)m='Enter a 5-digit ZIP code.';
  if(m){if(er){er.textContent=m;er.style.display='block';}return false;}
  D.c={f:f,l:l,p:ph,e:em};if(zz)D.c.z=zz;save();syncMU();ga('ptr_deal_contact',{});return true;}
function vehCtx(){var b=[].slice.call(document.querySelectorAll('[class*="PricingDisplay-module"][class*="__pricingDisplay"]')).filter(function(x){return x.getBoundingClientRect().height>0&&x.querySelector('.ptrBD-li');})[0];
  if(!vdp()||!b)return {lab:D.lv?D.lv.lab:'(deal built on a search page)',rows:'',v:D.lv||{}};var v=veh(b)||{},vin=(location.pathname.match(/([A-HJ-NPR-Z0-9]{17})/i)||[])[1]||v.vin||'';
  var lv={y:v.make_year||v.year||'',mk:v.make||'',md:v.model||'',tr:v.trim||'',vin:vin,lab:(document.title||'').split(' at ')[0].replace(/[\u00ae\u2122]/g,'')+(v.stock_number?' | Stock '+v.stock_number:'')+(vin?' | VIN '+vin:'')};D.lv=lv;save();
  var rows=[].slice.call(b.querySelectorAll(':scope > .ptrBD-li')).filter(function(r){return !r.classList.contains('ptrBD-tmr')&&!r.classList.contains('ptrBD-pmr');}).map(function(r){return r.innerText.replace(/\s*\n\s*/g,' ').replace(/\(Figure now\)|\bedit\b|Enter ZIP/g,'').replace(/\s+/g,' ').trim();});
  return {lab:lv.lab,rows:rows.join(' | '),v:lv};}
function sendLead(step){if(!D.c||PV)return;try{if(D.c.f==='Test Brian'&&D.c.l==='Test Creed'&&localStorage.getItem('ptrNoLead')==='1')return;}catch(e){}var cx=vehCtx(),P=payP(),T=D.trade;
  var txt=('BUILD MY DEAL ('+step+') | '+cx.lab+' | '+cx.rows+(T&&T.src==='motive'?' | Motive trade range '+money(T.min)+'-'+money(T.max):'')+(T&&T.src==='manual'?' | Trade (needs appraisal): '+[T.yr,T.mk,T.md].join(' ')+(T.mi?', '+T.mi+' mi':'')+', '+T.cd:'')+(D.cash?' | Paying cash':' | Credit '+TIERS[P.t][0]+' ('+TIERS[P.t][1]+'), down '+(P.m==='%'?P.v+'%':money(P.v))+(D.term?', term '+D.term:''))+(D.c.pref?' | Contact pref: '+D.c.pref:'')).slice(0,950);
  var key=step+'|'+txt;if(D.lk===key)return;D.lk=key;save();
  var fr=document.createElement('iframe');fr.setAttribute('aria-hidden','true');fr.tabIndex=-1;fr.style.cssText='position:fixed;left:-10000px;top:0;width:390px;height:900px;opacity:0;pointer-events:none;border:0';
  fr.src='/lf-wyd-deal-'+(window.matchMedia('(max-width: 767px)').matches?'m':'d')+'?embed=1';document.body.appendChild(fr);var n=0,clicked=0;
  var iv=setInterval(function(){n++;try{var d=fr.contentWindow.document,w=fr.contentWindow,f=d.querySelector('main form')||d.querySelector('form');
    if(clicked){if(n>clicked+12){clearInterval(iv);fr.remove();ga('ptr_deal_lead',{step:step});}return;}
    if(!f||!f.querySelector('input[type=tel]')){if(n>60){clearInterval(iv);fr.remove();}return;}
    var set=Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set,V={'Vehicle':txt,'First Name':D.c.f,'Last Name':D.c.l,'Cell Phone':D.c.p,'Email':D.c.e,'ZIP Code':D.zip||D.c.z||'','Vehicle Make':cx.v.mk||'','Vehicle Model':cx.v.md||'','Vehicle Trim':cx.v.tr||'','Vehicle VIN':cx.v.vin||'','Vehicle Year':String(cx.v.y||''),'Customer City':D.city||'','Customer State':D.st||''};
    [].slice.call(f.querySelectorAll('input')).forEach(function(i){if(i.type==='checkbox'||i.type==='hidden')return;var x=i;while(x.parentElement&&x.parentElement!==f&&x.parentElement.querySelectorAll('input,textarea,select').length===1)x=x.parentElement;var lb=(x.innerText||'').replace(/\*/g,'').replace(/\s+/g,' ').trim()||i.placeholder||'';var val=V[lb];if(val==null&&/year/i.test(i.placeholder||''))val=V['Vehicle Year'];if(val==null)return;set.call(i,val);i.dispatchEvent(new w.Event('input',{bubbles:true}));i.dispatchEvent(new w.Event('change',{bubbles:true}));});
    var b=f.querySelector('button[type=submit]');if(b){b.click();clicked=n;}}catch(e){if(n>60){clearInterval(iv);fr.remove();}}},500);}
function taxSheet(){CUR='tax';ga('ptr_deal_open',{step:'taxes'});
  sheet('Figure my TT&L','Tax, title & license for where the vehicle will be registered.',
   '<div class="r2"><div><label>ZIP code</label><input class="z" inputmode="numeric" maxlength="5" autocomplete="postal-code" value="'+esc(D.zip||D.sz||'')+'"></div><div><label>City</label><input class="c" autocomplete="address-level2" value="'+esc(D.city||(!D.zip&&D.sz?D.scity:'')||'')+'"></div></div>'+cBlock(0)+'<div class="er" style="display:none"></div><button class="go">Figure My TT&amp;L</button>'+cTcpa('Figure My TT&amp;L')+(D.tax?'<button class="lk rm">Set TT&amp;L back to $0</button>':'')+'<div class="ft">Estimate only. Final taxes and fees are figured on your buyer\u2019s order.</div>',
   function(sh,close){zipAuto(sh);var z=sh.querySelector('.z'),c=sh.querySelector('.c'),er=sh.querySelector('.er'),go=sh.querySelector('.go');
    go.onclick=function(){var zv=z.value.replace(/\D/g,''),cv=c.value.trim();if(zv.length!==5){er.textContent='Enter a 5-digit ZIP code.';er.style.display='block';return;}if(!cOk(sh))return;
      go.disabled=true;go.textContent='Figuring\u2026';var g=z.__gz===zv?Promise.resolve(z.__g):geo(zv);
      g.then(function(r){return r;},function(){return null;}).then(function(r){if(!r&&!cv){go.disabled=false;go.textContent='Figure My TT&L';er.textContent='We couldn\u2019t find that ZIP code.';er.style.display='block';return;}
        setLoc(zv,r,cv);
        function fin(){D.tax=1;save();ga('ptr_deal_set',{step:'taxes',tax_state:D.st||'other',tax_city:D.tcz===zv&&D.tco||''});close();refresh();toast('\u2713 TT&L added to every vehicle');setTimeout(function(){sendLead('TT&L');},300);}
        ttlLoad(D.st).then(function(){var os=ttlOpts(D.st,zv);if(os.length<2){D.tco=null;D.tcz=zv;return fin();}
          var pick=D.tcz===zv&&D.tco?D.tco:(os.filter(function(o){return o.n.toLowerCase()===String(D.city||'').toLowerCase();})[0]||{}).n;
          go.style.display='none';er.className='wc';er.style.display='block';
          er.innerHTML='<label>Which City?</label><p style="margin:0 0 8px">ZIP '+esc(zv)+' has more than one tax rate. Where will the vehicle be registered?</p><div class="sp">'+os.map(function(o){return '<button type="button" class="'+(o.n===pick?'on':'')+'" data-n="'+esc(o.n)+'">'+esc(o.n)+'<br><small style="font-weight:400">'+esc(o.c)+(/County|Parish|City$/.test(o.c)?'':D.st==='LA'?' Parish':' County')+'</small></button>';}).join('')+'</div>';
          [].slice.call(er.querySelectorAll('button')).forEach(function(bt){bt.onclick=function(){D.tco=bt.getAttribute('data-n');D.tcz=zv;fin();};});});});};
    var rm=sh.querySelector('.rm');if(rm)rm.onclick=function(){D.tax=0;save();close();refresh();};});
}
function shipSheet(){CUR='ship';ga('ptr_deal_open',{step:'shipping'});var sp=D.ship||'b';
  sheet('Figure my shipping','We deliver to your driveway in all 50 states. Delivery is included within about 100 miles of the dealership.',
   '<label>Delivery ZIP code</label><input class="z" inputmode="numeric" maxlength="5" autocomplete="postal-code" value="'+esc(D.sz||D.zip||'')+'"><label>How fast do you want it?</label><div class="sp">'+['a','b','c'].map(function(k){return '<button type="button" data-s="'+k+'" class="'+(k===sp?'on':'')+'">'+LBL[k]+'</button>';}).join('')+'</div>'+cBlock(0)+'<div class="er" style="display:none"></div><button class="go">Figure My Shipping</button>'+cTcpa('Figure My Shipping')+(D.ship?'<button class="lk rm">Set shipping back to $0</button>':'')+'<div class="ft">Estimate based on approximate driving distance. Final delivery price is confirmed by our team before you buy. We deliver to the address on your deal.</div>',
   function(sh,close){zipAuto(sh);var z=sh.querySelector('.z'),er=sh.querySelector('.er'),go=sh.querySelector('.go');
    [].forEach.call(sh.querySelectorAll('.sp button'),function(b){b.onclick=function(){sp=b.getAttribute('data-s');[].forEach.call(sh.querySelectorAll('.sp button'),function(x){x.classList.toggle('on',x===b);});};});
    go.onclick=function(){var zv=z.value.replace(/\D/g,'');if(zv.length!==5){er.textContent='Enter a 5-digit ZIP code.';er.style.display='block';return;}if(!cOk(sh))return;go.disabled=true;go.textContent='Figuring\u2026';
      (z.__gz===zv?Promise.resolve(z.__g):geo(zv)).then(function(g){if(g.st==='AK'||g.st==='HI'){go.disabled=false;go.textContent='Figure My Shipping';er.innerHTML='Alaska and Hawaii delivery: call <a href="tel:9183723921">(918) 372-3921</a> for a quote.';er.style.display='block';return;}
        D.sz=zv;D.scity=dd((D.zip===zv&&D.city)||g.city||'');D.sst=g.st;D.slat=g.lat;D.slon=g.lon;if(!D.zip)setLoc(zv,g,null);D.ship=sp;save();var c=shipCost();ga('ptr_deal_set',{step:'shipping',ship_miles:c?c.m:0,ship_amount:c?c.amt:0});close();refresh();toast(c&&c.amt===0?'\u2713 Delivery included \u2014 added to every vehicle':'\u2713 Shipping added to every vehicle');setTimeout(function(){sendLead('shipping');},300);},
      function(){go.disabled=false;go.textContent='Figure My Shipping';er.textContent='We couldn\u2019t find that ZIP code.';er.style.display='block';});};
    var rm=sh.querySelector('.rm');if(rm)rm.onclick=function(){D.ship=0;save();close();refresh();};});
}
(function(){var s=document.createElement('style');s.textContent='#ptrBD-sh .ptrBD-ul{list-style:none;padding:0;margin:6px 0 10px}#ptrBD-sh .ptrBD-ul li{font-weight:700;margin:4px 0;color:#222}.ptrBD-pfs{display:flex;gap:8px;margin:6px 0 10px}.ptrBD-pf{flex:1;padding:9px 0;border:1.5px solid #B31111;border-radius:8px;background:#fff;color:#B31111;font-weight:800;font-family:inherit;cursor:pointer}.ptrBD-pf.on{background:#B31111;color:#fff}';document.head.appendChild(s);})();
var FLDS='<div class="cb"><div class="r2"><div><label>First name</label><input class="cf" autocomplete="given-name"></div><div><label>Last name</label><input class="cl" autocomplete="family-name"></div></div><div class="r2"><div><label>Cell phone</label><input class="cp" type="tel" inputmode="tel" autocomplete="tel"></div><div><label>Email</label><input class="ce" type="email" inputmode="email" autocomplete="email"></div></div><div class="er cer" style="display:none"></div></div>';
function pfH(){return '<div class="cbh" style="margin-top:8px">How should we reach you?</div><div class="ptrBD-pfs"><button type="button" class="ptrBD-pf on" data-p="Text">Text</button><button type="button" class="ptrBD-pf" data-p="Call">Call</button><button type="button" class="ptrBD-pf" data-p="Email">Email</button></div>';}
function pfW(sh){var p='Text';[].forEach.call(sh.querySelectorAll('.ptrBD-pf'),function(b){b.onclick=function(ev){ev.preventDefault();[].forEach.call(sh.querySelectorAll('.ptrBD-pf'),function(x){x.classList.remove('on');});b.classList.add('on');p=b.getAttribute('data-p');};});return function(){return p;};}
function gateSheet(then){ga('ptr_gate_open',{v:V});sheet('See your real numbers','Unlock your out-the-door price on every vehicle and work your deal without a salesman.','<ul class="ptrBD-ul"><li>\u2713 Taxes, title &amp; tags for your ZIP</li><li>\u2713 Your trade value and payoff</li><li>\u2713 Delivery to your door</li><li>\u2713 Saved on every vehicle. We only ask once.</li></ul>'+FLDS+pfH()+'<button class="go">Unlock My Numbers</button>'+cTcpa('Unlock My Numbers'),function(sh,close){var gp=pfW(sh);sh.querySelector('.go').onclick=function(){if(!cOk(sh))return;D.c.pref=gp();save();ga('ptr_gate_unlock',{v:V,pref:D.c.pref});close();then();};});}
function saveSheet(){ga('ptr_gate_open',{v:V,step:'save'});FORCE=1;var tc=cTcpa('Save My Deal');FORCE=0;sheet('Save &amp; Text Me This Deal','We\u2019ll send this exact deal to you so you can pick it back up anytime. We only ask once.',FLDS+pfH()+'<button class="go">Save My Deal</button>'+tc,function(sh,close){var gp=pfW(sh);sh.querySelector('.go').onclick=function(){FORCE=1;var ok=cOk(sh);FORCE=0;if(!ok)return;D.c.pref=gp();save();ga('ptr_gate_save',{v:V,pref:D.c.pref});close();refresh();setTimeout(function(){sendLead('saved deal');},300);};});}
function menuSheet(){sheet('Build my deal','Add or change any part of your deal. It carries to every vehicle.','<button class="g2" data-g="tax">TT&amp;L \u25B8</button><button class="g2" data-g="ship">Shipping \u25B8</button><button class="g2" data-g="trade">Trade-In \u25B8</button>',function(sh,close){[].forEach.call(sh.querySelectorAll('[data-g]'),function(b){b.onclick=function(){var g=b.getAttribute('data-g');close();if(g==='tax')taxSheet();else if(g==='ship')shipSheet();else tradeSheet();};});});}
var T2=0;
function openMotiveTrade(){if(document.getElementById('ptrBD-tov'))return;var was=JSON.stringify(load().trade||null);
  if(!document.getElementById('ptrBD-tovc')){var c=document.createElement('style');c.id='ptrBD-tovc';c.textContent='#ptrBD-tov{position:fixed;inset:0;z-index:2147483646;background:#fff;display:flex;flex-direction:column}#ptrBD-tov .tb{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #ddd;font-size:17px;font-family:inherit}#ptrBD-tov .x{border:0;background:#eee;border-radius:50%;width:36px;height:36px;font-size:22px;line-height:36px;cursor:pointer}#ptrBD-tov iframe{flex:1;width:100%;border:0}';document.head.appendChild(c);}
  var o=document.createElement('div');o.id='ptrBD-tov';o.innerHTML='<div class="tb"><b>Value your trade</b><button type="button" class="x" aria-label="Close">\u00d7</button></div><iframe src="/trade-valuation" title="Value your trade"></iframe>';document.body.appendChild(o);var fr=o.querySelector('iframe'),iv;
  function shut(keep){clearInterval(iv);if(keep){o.style.display='none';o.id='';setTimeout(function(){o.remove();},15000);}else o.remove();D=load();snap();refresh();}
  o.querySelector('.x').onclick=function(){shut(0);};
  fr.addEventListener('load',function(){try{var d=fr.contentDocument,st=d.createElement('style');st.textContent='header,footer,[class*="NavBar-module"],[class*="InfoBar-module"],[class*="SkipLink"],chat-widget,[class*="FloatingChatButton"],[class*="MobileStickyCTA"]{display:none!important}main{margin-top:0!important;padding-top:8px!important}';d.head.appendChild(st);}catch(e){}});
  iv=setInterval(function(){var t=load().trade;if(t&&t.src==='motive'&&JSON.stringify(t)!==was){shut(1);toast('\u2713 Trade value added to your deal');}},700);
}
function tradeSheet(manual){CUR='trade';ga('ptr_deal_open',{step:'trade'});
  var T=D.trade,CB=cBlock(1),h='',fresh=T2;T2=0;
  if(manual){var y=new Date().getFullYear()+1,o='<option value="">Year</option>';for(var i=y;i>=y-30;i--)o+='<option'+(T&&T.yr==i?' selected':'')+'>'+i+'</option>';
    h='<div class="r2"><div><label>Year</label><select class="yr">'+o+'</select></div><div><label>Make</label><input class="mk" value="'+esc(T&&T.mk||'')+'"></div></div><label>Model</label><input class="md" value="'+esc(T&&T.md||'')+'"><div class="r2"><div><label>Miles</label><input class="mi" inputmode="numeric" value="'+esc(T&&T.mi||D.tmi||'')+'"></div><div><label>Condition</label><select class="cd"><option>Good</option><option>Fair</option><option>Rough</option><option>Excellent</option></select></div></div>';
  }else if(T&&T.src==='motive'&&!fresh){h='<div class="tv">'+esc(T.veh)+'<br>Trade value: <b>'+money(T.min)+' \u2013 '+money(T.max)+'</b><br><small>We use '+money(T.min)+' in your deal so there are no surprises.</small></div><button class="lk again">Value a different vehicle</button>';
  }else if(T&&T.src==='manual'&&!fresh){h='<div class="tv">'+esc([T.yr,T.mk,T.md].join(' '))+'<br><b>Value pending</b> \u2014 a manager will appraise it.</div>'+'<label>Miles on your trade</label><input class="tmi" inputmode="numeric" placeholder="e.g. 85,000" value="'+esc(D.tmi||'')+'"><div class="er tmer" style="display:none"></div>'+'<button class="g2 val">Get My Trade Value (60 seconds) \u25b8</button>';
  }else{h='<label>Miles on your trade</label><input class="tmi" inputmode="numeric" placeholder="e.g. 85,000" value="'+esc(D.tmi||'')+'"><div class="er tmer" style="display:none"></div>'+'<button class="g2 val">Get My Trade Value (60 seconds) \u25b8</button><button class="lk man">Can\u2019t get a value? Tell us about your vehicle</button>';}
  h=CB+h;h+='<label>Do you still owe on it? Payoff amount</label><input class="po" inputmode="decimal" placeholder="$0 if paid off" value="'+(D.payoff?esc(D.payoff):'')+'">';
  h+='<button class="go">Update My Deal</button>'+cTcpa(T&&!manual?'Update My Deal':'Get My Trade Value or Update My Deal')+(T||D.payoff?'<button class="lk rm">Set trade back to $0</button>':'')+'<div class="ft">Trade value is an estimate until we see your vehicle in person.</div>';
  sheet(manual?'Tell us about your trade':'Figure my trade-in',manual?'We\u2019ll appraise it and send you a value.':'Get your trade value, add your payoff, and we\u2019ll work it into every vehicle.',h,function(sh,close){
    function po(){var v=parseFloat(String(sh.querySelector('.po').value).replace(/[^\d.]/g,''));D.payoff=v>0?Math.round(v):0;}
    var val=sh.querySelector('.val');if(val)val.onclick=function(){var mt=sh.querySelector('.tmi'),mv=mt?+mt.value.replace(/\D/g,''):0,me=sh.querySelector('.tmer');if(mt&&!mv){if(me){me.textContent='Enter the miles on your trade.';me.style.display='block';}return;}if(!cOk(sh))return;if(mv)D.tmi=mv;po();save();if(mv>120000){ga('ptr_deal_trade_highmiles',{miles:mv});tradeSheet(1);return;}close();refresh();ga('ptr_deal_trade_tool',{});openMotiveTrade();};
    var ag=sh.querySelector('.again');if(ag)ag.onclick=function(){po();save();T2=1;tradeSheet();};
    var mn=sh.querySelector('.man');if(mn)mn.onclick=function(){po();save();tradeSheet(1);};
    var rm=sh.querySelector('.rm');if(rm)rm.onclick=function(){delete D.trade;D.payoff=0;save();close();refresh();};
    sh.querySelector('.go').onclick=function(){if(!cOk(sh))return;po();
      if(manual){var yr=sh.querySelector('.yr').value,mk=sh.querySelector('.mk').value.trim(),md=sh.querySelector('.md').value.trim();if(yr&&mk&&md)D.trade={src:'manual',yr:yr,mk:mk,md:md,mi:sh.querySelector('.mi').value.replace(/\D/g,''),cd:sh.querySelector('.cd').value};}
      save();ga('ptr_deal_set',{step:'trade',trade_source:D.trade?D.trade.src:'none',has_payoff:D.payoff?'yes':'no'});close();refresh();toast('\u2713 Trade added to every vehicle');setTimeout(function(){sendLead(manual?'trade (needs appraisal)':'trade');},300);};
  });
}
function dpSet(i){var x=Math.round(+String(i.value).replace(/[^\d.]/g,''))||0;var q=payP();if(q.m==='$'&&+q.v===x)return;q.m='$';q.v=x;q.c=1;try{localStorage.setItem('ptrPay',JSON.stringify(q));}catch(z){}try{window.dispatchEvent(new Event('ptrpay'));}catch(z){}ga('ptr_deal_set',{step:'down',down_value:x});refresh();}
document.addEventListener('change',function(e){var i=e.target.closest&&e.target.closest('.ptrBD-dp input');if(i)dpSet(i);},true);
document.addEventListener('keydown',function(e){var i=e.target.closest&&e.target.closest('.ptrBD-dp input');if(i&&e.key==='Enter'){e.preventDefault();i.blur();}},true);
document.addEventListener('click',function(e){var pmb=e.target.closest&&e.target.closest('.ptrBD-pm');if(pmb){e.preventDefault();e.stopPropagation();var c=pmb.getAttribute('data-pm')==='c';if(!!D.cash!==c){if(c)D.cash=1;else delete D.cash;save();ga('ptr_deal_set',{step:'pay_method',method:c?'cash':'finance'});refresh();}return;}var tm=e.target.closest&&e.target.closest('.ptrBD-tm');if(tm){e.preventDefault();e.stopPropagation();D.term=+tm.getAttribute('data-t');save();ga('ptr_deal_set',{step:'term',term:D.term});refresh();return;}var b=e.target.closest&&e.target.closest('.ptrBD-fn');if(!b)return;e.preventDefault();e.stopPropagation();var k=b.getAttribute('data-k');if(b.hasAttribute('data-apply')){try{if(document.querySelector('#ptrP-sh .ptrP-wz'))sessionStorage.setItem('ptrWizResume','3');}catch(z){}var pg=document.querySelector('#ptrP-sh .go');if(pg)pg.click();}var fx=k==='menu'?menuSheet:k==='tax'?taxSheet:k==='ship'?shipSheet:k==='save'?saveSheet:tradeSheet;if(V==='b'&&!D.c&&k!=='save')gateSheet(fx);else fx();},true);
/* ===== Line items inside Motive's mathbox ===== */
function veh(el){var k=Object.keys(el).find(function(x){return x.indexOf('__reactFiber')===0;});var f=k&&el[k],n=0;for(;f&&n<60;n++){var p=f.memoizedProps;if(p&&p.vehicle&&typeof p.vehicle==='object'&&('make_year' in p.vehicle||'year' in p.vehicle))return p.vehicle;f=f.return;}return null;}
function num(t){var m=String(t||'').match(/\$\s*([\d,]+)/);return m?+m[1].replace(/,/g,''):0;}
function kids(box){return [].slice.call(box.children).filter(function(c){return !c.classList.contains('ptrBD-li');});}
function vdp(){return location.pathname.indexOf('/inventory/')===0;}
function build(box){
  var v=veh(box);if(!v)return null;var L=kids(box),pp=null,ttl=null,tmpl=null;
  L.forEach(function(li){var t=li.textContent||'';if(!pp&&/PATRIOT PRICE/i.test(t)&&num(t))pp=li;else if(/Tax, Title, & License Extra/i.test(t))ttl=li;else if(!tmpl&&li.tagName==='LI'&&/Doc\/Admin Fee|Vehicle Price/i.test(t))tmpl=li;});
  if(!pp||!tmpl)return null;var price=num(pp.textContent.replace(/YES!.*?real!/i,''));if(!price)return null;
  var ls=tmpl.querySelector('[class*="lineLeft"]'),rs=tmpl.querySelector('[class*="lineRight"]'),sp=tmpl.querySelector('[class*="lineText"]');if(!ls||!rs||!sp)return null;
  var hr=L.filter(function(x){return x.tagName==='HR';})[0];
  var isNew=/new/i.test(v.car_condition||''),y=v.make_year||v.year,T=D.trade,tv=T&&T.src==='motive'?T.min:0,po=D.payoff||0;
  /* 1/1/2027 $250 Patriot Discount test (cx tag, ?ptr250=1): VDP only, never on Manager Special units */
  var CP=null;try{CP=vdp()&&window.ptr250&&!window.ptr250.ms()?window.ptr250.get():null;}catch(x){}var cpo=CP?250:0;
  var rb=null,rz=D.zip||D.sz,rst=D.st||D.sst;try{rb=REBON&&vdp()&&isNew&&rz&&rst?rebFor(v.vin,rst):null;}catch(x){}var rd=rb?rb.delta:0;
  var tx=D.tax?taxes(price-cpo-rd,tv,isNew,y,v):null,sc=shipCost();
  function row(lab,sub,val,cls){return '<li class="'+tmpl.className+' ptrBD-li'+(cls?' '+cls:'')+'"><div class="'+ls.className+'"><span class="'+sp.className+'">'+lab+(sub?'<span class="ptrBD-sub">'+sub+'</span>':'')+'</span></div><div class="'+rs.className+'"><span class="'+sp.className+'">'+val+'</span></div></li>';}
  function fn(k,t){return '<button type="button" class="ptrBD-fn" data-k="'+k+'">'+t+'</button>';}
  var h='',vd=vdp(),any=!!(tx||sc||T||po||CP);
  var cash=!!D.cash;
  if(!vd&&!any&&!D.term&&!cash)return null;
  if(vd){
  try{var sp1=[v.stock_number?'Stock #'+esc(v.stock_number):'',esc(String(v.engine||'').replace(/\s+\d+V\b.*$/,'')),esc(v.drivetrain||''),esc(v.generic_exterior_color||v.exterior_color||'')].filter(Boolean).join(' \u00b7 ');var ws=isNew&&v.vin&&/^(chrysler|dodge|jeep|ram|fiat|alfa romeo|wagoneer)$/i.test(String(v.make||'').trim())?'<a class="ptrBD-ws" href="https://www.chrysler.com/hostd/windowsticker/getWindowStickerPdf.do?vin='+encodeURIComponent(v.vin)+'" target="_blank" rel="noopener">Window Sticker \u25b8</a>':'';specTop(sp1,ws,box);}catch(x){}
  if(rb)h+=row('Rebates For Your ZIP',esc(rb.name)+' \u00b7 '+esc(rz),rd>0?'<span class="ptrBD-g">\u2212'+money(rd)+'</span>':rd<0?'+'+money(-rd):'<span class="ptrBD-z">No change</span>','ptrBD-reb');
  if(tx&&tx.ok)h+=row('TT&amp;L '+fn('tax','edit'),esc(tx.opt||D.city||'')+(D.st?', '+D.st:'')+(tx.est?' \u00b7 estimate':''),'+'+money(tx.amt));
  else if(tx&&tx.load)h+=row('TT&amp;L '+fn('tax','edit'),esc(D.city||'')+(D.st?', '+D.st:''),'<span class="ptrBD-z">Figuring\u2026</span>');
  else if(tx&&!tx.ok)h+=row('TT&amp;L '+fn('tax','edit'),'Figured with your deal for '+(SN[D.st]||'your state'),'<span class="ptrBD-z">$0</span>');
  else h+=row('TT&amp;L '+fn('tax','(Figure now)'),'','<span class="ptrBD-z">Not figured</span>');
  if(sc)h+=row('Shipping '+fn('ship','edit'),esc((D.sz?D.scity:D.city)||D.sz||D.zip)+((D.sz?D.sst:D.st)?', '+(D.sz?D.sst:D.st):'')+' \u00b7 '+(sc.amt?LBL[D.ship]:'about '+sc.m+' mi'),sc.amt?'+'+money(sc.amt):'<span class="ptrBD-g">Included</span>');
  else h+=row('Shipping','',fn('ship','Enter ZIP'));/* 12/30/2026: was "(Figure now) $0" */
  if(T&&T.src==='motive')h+=row('Trade-In '+fn('trade','edit'),esc(T.veh),'<span class="ptrBD-g">\u2212'+money(tv)+'</span>');
  else if(T)h+=row('Trade-In '+fn('trade','edit'),'Value pending appraisal','<span class="ptrBD-z">$0</span>');
  else h+=row('Trade-In '+fn('trade','(Figure now)'),'','<span class="ptrBD-z">$0</span>');
  if(po)h+=row('Trade payoff','',T&&T.src==='manual'?'<span class="ptrBD-z">pending</span>':'+'+money(po));
  }
  var total=price-cpo-rd+(tx&&tx.ok?tx.amt:0)+(sc?sc.amt:0)-tv+(T&&T.src==='manual'?0:po);
  if(any||cash)h+=row((cash?(tx&&tx.ok?'CASH OUT-THE-DOOR':'CASH PRICE'):(tx&&tx.ok?'EST. OUT-THE-DOOR':'YOUR PRICE'))+(vd?'':' '+fn('menu','edit')),vd?(tx&&tx.ok?'':'Before TT&amp;L'):[tx&&tx.ok?'TT&amp;L':'',sc?'shipping':'',T||po?'trade':''].filter(Boolean).join(', ')+(tx&&tx.ok?'':' \u00b7 before TT&amp;L'),money(total),'ptrBD-tot');
  if(vd&&!rb&&D.st&&String(D.st).toUpperCase()!=='OK'&&D.zip)h+='<li class="'+tmpl.className+' ptrBD-li ptrBD-rbn"><span>Rebates shown are for Oklahoma buyers. We\u2019ll confirm the rebates for your ZIP ('+esc(D.zip)+').</span></li>';/* 12/14/2026 out-of-state registration note */
  try{box.setAttribute('data-ptr-tot',any?String(Math.round(total)):'');box.setAttribute('data-ptr-otd',tx&&tx.ok?'1':'');}catch(e){}
  var lab=box.querySelector('.ptrP-lab'),hasPay=!!lab&&!/Contact us/i.test(lab.textContent||'');
  if(vd)h+='<li class="'+tmpl.className+' ptrBD-li ptrBD-pmr"><div class="'+ls.className+'"><span class="'+sp.className+'">Paying</span></div><div class="'+rs.className+'"><span class="ptrBD-tms"><button type="button" class="ptrBD-tm ptrBD-pm'+(cash?'':' on')+'" data-pm="f">Finance</button><button type="button" class="ptrBD-tm ptrBD-pm'+(cash?' on':'')+'" data-pm="c">I\u2019m Paying Cash</button></span></div></li>';
  if(hasPay&&!cash){var P=payP(),g=grp(y),down=P.m==='%'?price*P.v/100:P.v,amt=total-down;
    if(vd)h+='<li class="'+tmpl.className+' ptrBD-li ptrBD-dpr"><div class="'+ls.className+'"><span class="'+sp.className+'">Down payment</span></div><div class="'+rs.className+'"><span class="ptrBD-dp">$<input type="text" inputmode="numeric" enterkeyhint="done" value="'+Math.round(down)+'" aria-label="Down payment"></span></div></li>';
    if(g&&amt>=MINFIN){var TL=terms(g,P.t),term=D.term&&TL.indexOf(D.term)>=0?D.term:(D.term?TL.filter(function(x){return x<=D.term;}).pop()||TL[TL.length-1]:TL[TL.length-1]),apr=aprFor(g,P.t,term);
      /* payment itself now lives in the main red payment (tag 11354 reads data-ptr-tot) */
      if(vd)h+=row('Rate <button type="button" class="ptrP-ed ptrBD-cmr" data-wiz="1" data-src="deal_rate_row">Change My Rate \u25b8</button>',TIERS[P.t][0]+' credit ('+TIERS[P.t][1]+')','<b class="ptrBD-apr">'+apr.toFixed(2)+'% APR'+(P.t===4?' est.':'')+'</b>','ptrBD-rater');
      if(vd)h+='<li class="'+tmpl.className+' ptrBD-li ptrBD-tmr"><div class="'+ls.className+'"><span class="'+sp.className+'">Term</span></div><div class="'+rs.className+'"><span class="ptrBD-tms">'+TL.map(function(x){return '<button type="button" class="ptrBD-tm'+(x===term?' on':'')+'" data-t="'+x+'">'+x+'</button>';}).join('')+'</span></div></li>';}}
  /* 1/1/2027: Save & Text Me This Deal row removed (Brian: it does nothing) */
  /* 1/1/2027: $250 Coupon row sits in Motive's math box right under Doc/Admin Fee; when claimed the Patriot Price shows $250 less */
  var c='';if(vd){var OF=false;try{OF=!CP&&window.ptr250&&window.ptr250.offer&&window.ptr250.offer();}catch(x){}
    if(CP)c=row('$250 Coupon','Code '+esc(CP.c)+' \u00b7 expires '+esc(String(CP.d).replace(/^\w+, /,'')),'<span class="ptrBD-g">\u2212$250</span>','ptr250-row');
    else if(OF)c=row('$250 Coupon','','<button type="button" class="ptr250-nc">NOT CLAIMED</button>','ptr250-row');}
  var doc=L.filter(function(li){return li.tagName==='LI'&&/Doc\/Admin Fee/i.test(li.textContent||'');})[0]||null;
  return {h:h,pp:pp,ttl:ttl,c:c,doc:doc,np:CP?price-cpo:0};
}
/* show the coupon price in Motive's PATRIOT PRICE line without touching Motive's own number (hidden, kept first so price reads stay on the original) */
function ppSwap(pp,np){try{var old=pp.querySelector('.ptr250-old'),nw=pp.querySelector('.ptr250-new');
  if(!np){if(nw)nw.remove();if(old)old.classList.remove('ptr250-old');return;}
  if(!old){old=[].slice.call(pp.querySelectorAll('*')).filter(function(e){return e.children.length===0&&/^\$[\d,]+$/.test((e.textContent||'').trim());}).pop();if(!old)return;old.classList.add('ptr250-old');}
  if(!nw){nw=document.createElement(old.tagName);nw.className=old.className.replace(/\bptr250-old\b/,'').trim()+' ptr250-new';old.parentNode.insertBefore(nw,old.nextSibling);}
  var st=old.getAttribute('style')||'';if((nw.getAttribute('style')||'')!==st)nw.setAttribute('style',st);
  var t=money(np);if(nw.textContent!==t)nw.textContent=t;}catch(e){}}
function tsel(){var ps=document.getElementById('ptrP-sh');if(!ps)return;var go=ps.querySelector('.go');if(!go)return;var w=ps.querySelector('.ptrBD-tsel');
  if(!w){w=document.createElement('div');w.className='ptrBD-tsel';w.innerHTML='<div style="font-size:14px;font-weight:700;margin-bottom:6px">Term (months)</div><div class="ptrBD-tms" style="margin-bottom:6px">'+TERMS.map(function(x){return '<button type="button" class="ptrBD-tm" data-t="'+x+'">'+x+'</button>';}).join('')+'</div><div style="font-size:11px;color:#777;margin-bottom:12px">Older vehicles use the longest term they qualify for.</div>';go.parentNode.insertBefore(w,go);}
  var cur=D.term||84;[].forEach.call(w.querySelectorAll('.ptrBD-tm'),function(b){b.classList.toggle('on',+b.getAttribute('data-t')===cur);});
  var dw=ps.querySelector('.ptrBD-dsel');if(!dw){dw=document.createElement('div');dw.className='ptrBD-dsel';go.parentNode.insertBefore(dw,go);}
  var sc=shipCost(),dh='<div style="font-size:14px;font-weight:700;margin-bottom:6px">Add to your deal</div><div class="ptrBD-dg">'+[['tax','TT&amp;L',D.tax&&D.st?(D.city?esc(D.city)+', ':'')+D.st:''],['ship','Shipping',D.ship&&sc?(sc.amt?'added':'included'):''],['trade','Trade-In',D.trade?'added':'']].map(function(a){return '<button type="button" class="ptrBD-fn ptrBD-dbtn'+(a[2]?' on':'')+'" data-k="'+a[0]+'" data-apply="1"><b>'+a[1]+'</b><small>'+(a[2]?'\u2713 '+a[2]:'Add \u25b8')+'</small></button>';}).join('')+'</div><div style="font-size:11px;color:#777;margin:6px 0 12px">Payments update on every vehicle.</div>';
  if(dw.__h!==dh){dw.innerHTML=dh;dw.__h=dh;}}
function run(){
  try{fillMotive();}catch(e){}try{tsel();}catch(e){}
  var boxes=document.querySelectorAll('[class*="PricingDisplay-module"][class*="__pricingDisplay"]'),K=JSON.stringify(D)+localStorage.getItem('ptrPay')+TTLN;try{if(window.ptr250&&window.ptr250.on)K+=JSON.stringify(window.ptr250.get())+window.ptr250.ms()+(window.ptr250.offer?window.ptr250.offer():'');}catch(e){}
  [].forEach.call(boxes,function(box){
    if(box.__ptrB&&box.__ptrB.n>0){[].forEach.call(box.querySelectorAll('li'),function(li){if(/Tax, Title, & License Extra/i.test(li.textContent||'')&&!li.classList.contains('ptrBD-hid'))li.classList.add('ptrBD-hid');});}
    var lab=box.querySelector('.ptrP-lab'),lk=lab?lab.textContent:'',mine=box.querySelectorAll(':scope > .ptrBD-li'),c=box.__ptrB;
    if(c&&c.k===K&&c.l===lk&&c.n===0&&!mine.length)return;if(c&&c.k===K&&c.l===lk&&mine.length&&mine[0].isConnected&&c.n===mine.length)return;
    var r=build(box);
    [].forEach.call(mine,function(x){x.remove();});
    if(!r){try{var p0=box.querySelector('.ptr250-old');if(p0){var p1=p0.parentNode.querySelector('.ptr250-new');if(p1)p1.remove();p0.classList.remove('ptr250-old');}}catch(e){}box.classList.remove('ptrBD-has');box.classList.remove('ptrBD-cash');box.removeAttribute('data-ptr-tot');box.removeAttribute('data-ptr-otd');box.__ptrB={k:K,l:lk,n:0};return;}
    if(r.ttl&&!r.ttl.classList.contains('ptrBD-hid'))r.ttl.classList.add('ptrBD-hid');
    (r.pp.nextElementSibling&&r.pp.nextElementSibling.classList.contains('ptr-offer-top')?r.pp.nextElementSibling:r.pp).insertAdjacentHTML('afterend',r.h);if(r.c&&r.doc)r.doc.insertAdjacentHTML('afterend',r.c);ppSwap(r.pp,r.c&&r.doc?r.np:0);box.classList.toggle('ptrBD-has',r.h.indexOf('ptrBD-pay')>=0);box.classList.toggle('ptrBD-cash',!!D.cash);
    box.__ptrB={k:K,l:lk,n:box.querySelectorAll(':scope > .ptrBD-li').length};
  });
  /* 1/1/2027: phone sticky bar shows the same coupon Patriot Price */
  try{if(vdp()){var sb=document.querySelector('[class*="MobileStickyCTA-module"]'),vb=[].slice.call(boxes).filter(function(b){return b.offsetParent;})[0]||boxes[0],nn=0;if(vb){var nw=vb.querySelector('.ptr250-new'),od=vb.querySelector('.ptr250-old');if(nw&&od)nn=num(nw.textContent);}if(sb)ppSwap(sb,nn);}}catch(e){}
}
function refresh(){try{run();}catch(e){}}
window.ptrSetCash=function(c){if(!!D.cash===!!c)return;if(c)D.cash=1;else delete D.cash;save();ga('ptr_deal_set',{step:'pay_method',method:c?'cash':'finance'});refresh();};
var q=0;function go(){q=0;refresh();}function sch(){if(q)return;q=1;if(window.requestAnimationFrame)requestAnimationFrame(go);else setTimeout(go,16);}
function mineN(n){n=n&&n.nodeType===3?n.parentElement:n;return !!(n&&n.closest&&n.closest('.ptrBD-li,#ptrBD-sh,#ptrBD-toast,#ptrBD-bg'));}
try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(mineN(m.target))continue;var only=m.type==='childList'&&[].slice.call(m.addedNodes).concat([].slice.call(m.removedNodes)).every(function(n){return n.nodeType===1&&n.classList&&n.classList.contains('ptrBD-li');});if(!only){sch();return;}}}).observe(document.body,{childList:true,subtree:true,characterData:true});}catch(e){}
window.addEventListener('storage',function(e){if(e.key==='ptrBMD'){D=load();snap();sch();}if(e.key==='ptrPay')sch();});
sch();setTimeout(sch,1500);
})();

}catch(e){try{console.warn('PTR module 11356',e)}catch(_){}}
})();
