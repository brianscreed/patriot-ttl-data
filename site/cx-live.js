/* PATRIOT CUSTOMIZE YOUR EXPERIENCE - LIVE 12/17/2026 - Tulsa (141), Pryor (144), McAlester (89).
   One contact form (Customize / TT&L / Shipping), then prefilled one-tap Motive forms + name on buttons. */
(function(){
  try{if(window.top!==window)return;}catch(e){return;}
  var Q=location.search;
  /* LIVE for everyone. ?ptrcx=0 turns it off in one browser (testing), ?ptrcx=1 turns it back on. */
  try{
    if(/[?&]ptrcx=0/.test(Q))localStorage.setItem('ptrCX','0');
    if(/[?&]ptrcx=1/.test(Q))localStorage.removeItem('ptrCX');
    if(localStorage.getItem('ptrCX')==='0')return;
  }catch(e){}

  var RED='#D84022',NAVY='#0A3161';
  function ga(n,p){try{window.gtag&&gtag('event',n,p||{});}catch(e){}try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:n},p||{}));}catch(e){}}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function cap(s){s=String(s||'').trim();return s?s.charAt(0).toUpperCase()+s.slice(1):'';}

  /* ---------- contact memory (shared with Build My Deal + Motive's own "user") ---------- */
  function getC(){
    var c=null;
    try{c=JSON.parse(localStorage.getItem('ptrCXc')||'null');}catch(e){}
    if(!c){try{var b=JSON.parse(localStorage.getItem('ptrBMD')||'{}');if(b.c&&b.c.f)c={f:b.c.f,l:b.c.l,p:b.c.p,e:b.c.e||'',z:b.c.z||b.zip||''};}catch(e){}}
    if(!c){try{var u=JSON.parse(localStorage.getItem('user')||'{}');var p=String(u.phone||'').replace(/\D/g,'');if(u.first_name&&p.length>=10)c={f:u.first_name,l:u.last_name||'',p:p.slice(-10),e:u.email||'',z:u.zip||''};}catch(e){}}
    return c;
  }
  function setC(c){
    try{localStorage.setItem('ptrCXc',JSON.stringify(c));}catch(e){}
    try{var b=JSON.parse(localStorage.getItem('ptrBMD')||'{}');b.c={f:c.f,l:c.l,p:c.p,e:c.e};if(c.z){b.c.z=c.z;if(!b.zip)b.zip=c.z;}localStorage.setItem('ptrBMD',JSON.stringify(b));}catch(e){}
    try{var u=JSON.parse(localStorage.getItem('user')||'{}');u.first_name=c.f;u.last_name=c.l;u.phone=c.p;u.email=c.e;if(c.z)u.zip=c.z;localStorage.setItem('user',JSON.stringify(u));}catch(e){}
  }
  function clearC(){try{localStorage.removeItem('ptrCXc');var b=JSON.parse(localStorage.getItem('ptrBMD')||'{}');delete b.c;localStorage.setItem('ptrBMD',JSON.stringify(b));localStorage.removeItem('user');}catch(e){}}
  function nm(){var c=getC();return c?cap(c.f):'';}
  function masked(p){p=String(p||'');return p.length===10?'('+p.slice(0,3)+') •••-'+p.slice(6):'';}

  /* ---------- styles ---------- */
  var css=document.createElement('style');
  css.textContent='.ptrCX-ov{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483647;display:flex;align-items:flex-end;justify-content:center}'+
  '@media(min-width:768px){.ptrCX-ov{align-items:center}}'+
  '.ptrCX-sh{background:#fff;width:100%;max-width:460px;max-height:92vh;overflow:auto;border-radius:16px 16px 0 0;padding:22px 20px 18px;box-shadow:0 -6px 30px rgba(0,0,0,.25);font-family:inherit;color:#222}'+
  '@media(min-width:768px){.ptrCX-sh{border-radius:14px}}'+
  '.ptrCX-sh h3{text-align:center;margin:0 0 6px;font-size:22px;line-height:1.2;color:'+NAVY+'}.ptrCX-sh p.s{text-align:center;margin:0 0 14px;font-size:15px;line-height:1.45;color:#444}'+
  '.ptrCX-sh label{display:block;font-size:13px;font-weight:700;margin:10px 0 4px;color:#333}.ptrCX-sh input,.ptrCX-sh textarea{width:100%;box-sizing:border-box;border:1px solid #bbb;border-radius:8px;padding:12px;font-size:16px;min-height:44px}'+
  '.ptrCX-sh .r2{display:flex;gap:10px}.ptrCX-sh .r2>div{flex:1}'+
  '.ptrCX-sh .go{display:block;width:100%;margin:16px 0 8px;background:'+RED+';color:#fff;border:0;border-radius:10px;padding:14px;font-size:17px;font-weight:800;min-height:48px;cursor:pointer}'+
  '.ptrCX-sh .er{color:#b00020;font-size:14px;margin-top:8px;display:none}.ptrCX-sh .ft{font-size:11.5px;line-height:1.4;color:#666}.ptrCX-sh .rp{font-size:13px;color:#2e7d32;font-weight:700;text-align:center;margin:4px 0 8px}'+
  '.ptrCX-x{float:right;background:none;border:0;font-size:26px;line-height:1;color:#666;cursor:pointer;margin:-8px -6px 0 8px}'+
  '.ptrCX-who{background:#f3f6fa;border:1px solid #dbe3ee;border-radius:10px;padding:10px 12px;font-size:14px;margin:0 0 12px;color:#222}.ptrCX-who a{color:'+NAVY+';font-weight:700;margin-left:6px;cursor:pointer;text-decoration:underline}'+
  '.ptrCX-chip{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px auto;max-width:640px;background:'+NAVY+';color:#fff;border:0;border-radius:999px;padding:12px 18px;font-size:15px;font-weight:800;cursor:pointer;min-height:44px}'+
  '.ptrCX-hide{display:none!important}';
  document.head.appendChild(css);

  /* ---------- the one form: Customize Your Experience ---------- */
  function sheet(html,bind){
    var ov=document.createElement('div');ov.className='ptrCX-ov';ov.innerHTML='<div class="ptrCX-sh" role="dialog" aria-modal="true">'+html+'</div>';
    document.body.appendChild(ov);var sh=ov.firstChild;
    function close(){ov.remove();}
    ov.addEventListener('click',function(e){if(e.target===ov)close();});
    var x=sh.querySelector('.ptrCX-x');if(x)x.onclick=close;
    bind(sh,close);var f=sh.querySelector('input');if(f&&window.innerWidth>767)f.focus();
  }
  function cxForm(after,o){
    o=o||{};var T=o.title||'Customize Your Experience',B=o.btn||'Customize My Experience',SRC=o.src||'CUSTOMIZE MY EXPERIENCE';
    ga('ptr_cx_open',{page:location.pathname});
    sheet('<button class="ptrCX-x" aria-label="Close">×</button><h3>'+T+'</h3>'+
      '<p class="s">'+(o.intro||'You\u2019re one click away from a truly customized experience. We will display TT&amp;L and shipping <i>just for you</i>!<br>You only have to do this once. We won\u2019t sell your info.<br><b>No spam. No games. No gimmicks.</b>')+'</p>'+
      '<div class="r2"><div><label>First name</label><input class="f" autocomplete="given-name"></div><div><label>Last name</label><input class="l" autocomplete="family-name"></div></div>'+
      '<div class="r2"><div><label>Cell phone</label><input class="p" type="tel" inputmode="tel" autocomplete="tel"></div><div><label>ZIP code</label><input class="z" inputmode="numeric" maxlength="5" autocomplete="postal-code"></div></div>'+
      '<label>Email</label><input class="e" type="email" autocomplete="email">'+
      '<div class="er"></div><button class="go">'+B+'</button>'+
      
      '<div class="ft">By tapping '+B+', I agree to the <a href="/privacy-policy" target="_blank">Privacy Policy</a> and that Patriot Auto Group, and Patriot Auto Group dealers and/or their vendors may use the number provided to make telemarketing calls or texts via automated technology. Carrier charges may apply.</div>',
    function(sh,close){
      var c=getC()||{};['f','l','p','z','e'].forEach(function(k){var i=sh.querySelector('.'+k);if(i&&c[k])i.value=c[k];});
      sh.querySelector('.go').onclick=function(){
        var v=function(k){return sh.querySelector('.'+k).value.trim();},f=v('f'),l=v('l'),p=v('p').replace(/\D/g,'').slice(-10),z=v('z').replace(/\D/g,''),e=v('e'),er=sh.querySelector('.er'),m='';
        if(!f||!l)m='Enter your first and last name.';else if(p.length!==10)m='Enter a 10-digit cell phone number.';else if(z.length!==5)m='Enter a 5-digit ZIP code.';else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))m='Enter your email.';
        if(m){er.textContent=m;er.style.display='block';return;}
        setC({f:f,l:l,p:p,e:e,z:z});ga('ptr_cx_save',{page:location.pathname,src:SRC});sendCX(SRC);close();[].slice.call(document.querySelectorAll('.ptrCX-chip')).forEach(function(x){x.remove();});personalize(true);if(after)after();
      };
    });
  }
  /* sends the one lead through the same hidden Motive form Build My Deal uses */
  function sendCX(src,ev){
    var c=getC();if(!c)return;try{if(c.f==='Test Brian'&&c.l==='Test Creed'&&localStorage.getItem('ptrNoLead')==='1')return;}catch(e){}
    var veh=(location.pathname.indexOf('/inventory/')===0?(document.title||'').split(' at ')[0].replace(/[\u00ae\u2122]/g,'')+' | ':'');
    var txt=((src||'CUSTOMIZE MY EXPERIENCE')+' | '+veh+'Page: '+location.pathname+' | ZIP '+c.z).slice(0,950);
    var fr=document.createElement('iframe');fr.setAttribute('aria-hidden','true');fr.tabIndex=-1;fr.style.cssText='position:fixed;left:-10000px;top:0;width:390px;height:900px;opacity:0;pointer-events:none;border:0';
    fr.src='/lf-wyd-deal-'+(window.matchMedia('(max-width: 767px)').matches?'m':'d')+'?embed=1';document.body.appendChild(fr);var n=0,clicked=0;
    var iv=setInterval(function(){n++;try{var d=fr.contentWindow.document,w=fr.contentWindow,fm=d.querySelector('main form')||d.querySelector('form');
      if(clicked){if(n>clicked+12){clearInterval(iv);fr.remove();ga(ev||'ptr_cx_lead',{src:src||'CUSTOMIZE MY EXPERIENCE'});}return;}
      if(!fm||!fm.querySelector('input[type=tel]')){if(n>60){clearInterval(iv);fr.remove();}return;}
      var set=Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set,V={'Vehicle':txt,'First Name':c.f,'Last Name':c.l,'Cell Phone':c.p,'Email':c.e,'ZIP Code':c.z};
      [].slice.call(fm.querySelectorAll('input')).forEach(function(i){if(i.type==='checkbox'||i.type==='hidden')return;var lb=lab(i,fm),val=V[lb];if(val==null)return;set.call(i,val);i.dispatchEvent(new w.Event('input',{bubbles:true}));i.dispatchEvent(new w.Event('change',{bubbles:true}));});
      var b=fm.querySelector('button[type=submit]');if(b){b.click();clicked=n;}}catch(e){if(n>60){clearInterval(iv);fr.remove();}}},500);
  }
  function lab(i,f){var x=i;while(x.parentElement&&x.parentElement!==f&&x.parentElement.querySelectorAll('input,textarea,select').length===1)x=x.parentElement;return ((x.innerText||'').replace(/\*/g,'').replace(/\s+/g,' ').trim()||i.placeholder||'').replace(/\s+\*$/,'');}

  /* ---------- every Motive lead form after that: prefilled, contact fields hidden, still needs Send ---------- */
  var CONTACT={'first name':'f','last name':'l','cell phone':'p','phone':'p','phone number':'p','mobile phone':'p','your phone':'p','email':'e','email address':'e','your email':'e','zip code':'z','zip':'z'};
  function fixForm(fm){
    if(fm.__ptrCX||fm.closest('.ptrCX-ov'))return;var c=getC();if(!c)return;
    if(!fm.querySelector('input[type=tel],input[type=email]'))return;
    var w=window,set=Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set,hid=0;
    [].slice.call(fm.querySelectorAll('input')).forEach(function(i){
      if(i.type==='hidden')return;
      if(i.type==='checkbox'){var t=(i.closest('label')||i.parentElement||{}).innerText||'';if(/telemarketing|automated technology/i.test(t)){if(!i.checked)i.click();}return;}
      var k=CONTACT[lab(i,fm).toLowerCase()];if(!k||!c[k])return;
      set.call(i,c[k]);i.dispatchEvent(new w.Event('input',{bubbles:true}));i.dispatchEvent(new w.Event('change',{bubbles:true}));
      var x=i;while(x.parentElement&&x.parentElement!==fm&&x.parentElement.querySelectorAll('input,textarea,select').length===1)x=x.parentElement;x.classList.add('ptrCX-hide');hid++;
    });
    if(!hid)return;fm.__ptrCX=1;
    var who=document.createElement('div');who.className='ptrCX-who';
    who.innerHTML='Sending as <b>'+esc(cap(c.f)+' '+cap(c.l))+'</b> \u00b7 '+esc(masked(c.p))+'<a>Not you?</a>';
    who.querySelector('a').onclick=function(e){e.preventDefault();clearC();location.reload();};
    fm.insertBefore(who,fm.firstChild);
    [].slice.call(fm.querySelectorAll('*')).forEach(function(el){if(/^how should we reach you\??$/i.test(el.textContent.trim())&&![].some.call(el.children,function(k){return /how should we reach you/i.test(k.textContent);}))el.classList.add('ptrCX-hide');});
    var dlg=fm.closest('[role=dialog],[aria-modal=true],dialog'),h=null;if(dlg){var vis=function(x){return x.offsetParent!==null;};h=[].slice.call(fm.querySelectorAll('h1,h2,h3,h4,h5')).filter(vis)[0]||[].slice.call(dlg.querySelectorAll('h2,h3,h4,h5')).filter(function(x){return vis(x)&&!/^questions on price\??$/i.test(x.textContent.trim());})[0]||null;}
    if(h&&!h.__ptrCX){h.__ptrCX=1;var t=h.textContent.trim();if(t&&t.indexOf(cap(c.f))<0)h.textContent=cap(c.f)+', '+t.charAt(0).toLowerCase()+t.slice(1);}
    ga('ptr_cx_prefill',{page:location.pathname});
  }
  /* the first time someone fills a normal Motive form, remember them so every form after is one tap */
  document.addEventListener('submit',function(e){var fm=e.target;if(!fm||fm.__ptrCX||getC())return;var v={};
    [].slice.call(fm.querySelectorAll('input')).forEach(function(i){var k=CONTACT[lab(i,fm).toLowerCase()];if(k&&i.value)v[k]=k==='p'?i.value.replace(/\D/g,'').slice(-10):i.value.trim();});
    if(v.f&&v.p&&v.p.length===10){setC({f:v.f,l:v.l||'',p:v.p,e:v.e||'',z:v.z||''});ga('ptr_cx_learned',{});setTimeout(function(){personalize(true);},1500);}},true);

  /* ---------- name on the site ---------- */
  var MAP=[
    [/^make an offer$/i,function(n){return 'Make An Offer, '+n;}],
    [/^value (your )?trade$/i,function(n){return n+', Value Your Trade';}],
    [/^check availability$/i,function(n){return n+', Check Availability';}],
    [/^confirm availability$/i,function(n){return n+', Confirm Availability';}],
    [/^get pre-?(qualified|approved)$/i,function(n){return n+', Get Pre-Qualified';}],
    [/^personalize my payment/i,function(n){return n+', Personalize Your Payment \u25B8';}],
    [/^show my payments/i,function(n){return n+'\u2019s Payments \u25B8';}],
    [/^estimat\w* shipping to your home$/i,function(n){return n+', Estimate Shipping To Your Home';}],
    [/^personalize\s*\u25B8?$/i,function(n){return n+', Personalize \u25B8';}],
    [/^shop by payment$/i,function(n){return n+', Shop By Payment';}]
  ];
  var QUICK=/make an offer|value (your )?trade|availability|pre-?(qualified|approved)|personalize|show my payments|estimat\w* shipping|shop by payment/i;
  function personalize(force){
    var n=nm();if(!n)return;
    [].slice.call(document.querySelectorAll('a,button,[role=button]')).forEach(function(b){
      if(b.closest('.ptrCX-ov'))return;var bt=b.textContent;if(!bt||bt.length>80||!QUICK.test(bt)||bt.indexOf(n)>=0&&!/^\s*(make an offer|value|check|confirm|get pre|personalize|show my|estimat|shop by)/i.test(bt))return;
      var tw=document.createTreeWalker(b,NodeFilter.SHOW_TEXT,null),tn,list=[];while((tn=tw.nextNode()))list.push(tn);
      list.forEach(function(x){var t=x.textContent.trim();if(!t||t.indexOf(n)>=0)return;for(var i=0;i<MAP.length;i++){if(MAP[i][0].test(t)){x.textContent=MAP[i][1](n);break;}}});
    });
    [].slice.call(document.querySelectorAll('input[type=search],input[placeholder*="earch"]')).forEach(function(i){if(i.placeholder.indexOf(n)<0)i.placeholder=n+', you can search anything, really';});
    if(!document.querySelector('.ptrCX-wb')&&(force||!sessionStorage.getItem('ptrCXwb'))){
      try{sessionStorage.setItem('ptrCXwb','1');}catch(e){}
      var wb=document.createElement('div');wb.className='ptrCX-wb';wb.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:2147482000;background:'+NAVY+';color:#fff;padding:10px 16px;border-radius:999px;font-weight:800;font-size:14px;box-shadow:0 4px 14px rgba(0,0,0,.25)';
      wb.textContent=(force?'All set, ':'Welcome back, ')+n+'. Everything is customized for you.';document.body.appendChild(wb);setTimeout(function(){wb.remove();},3500);
    }
  }

  /* ---------- $250 PATRIOT DISCOUNT TEST (1/1/2027) ----------
     PREVIEW ONLY until Brian approves: ?ptr250=1 turns it on in one browser, ?ptr250=0 turns it off.
     With it on: no contact gate on TT&L / Shipping; the Customize button is replaced by "Save $250 Now"
     (shows on VDPs once a ZIP is known and we don't have their contact yet). Manager Special units get the
     Manager Special coupon button in that spot instead. Claimed coupon: 7 days, any vehicle, not with other site coupons. */
  var P250=false;
  try{if(/[?&]ptr250=1/.test(Q))localStorage.setItem('ptr250prev','1');if(/[?&]ptr250=0/.test(Q))localStorage.removeItem('ptr250prev');P250=localStorage.getItem('ptr250prev')==='1';var cm=Q.match(/[?&]ptr250c=(red|green)/);if(cm)localStorage.setItem('ptr250c',cm[1]);}catch(e){}
  var P250C='green';try{P250C=localStorage.getItem('ptr250c')||'green';}catch(e){}
  var STORE='Patriot Chrysler Dodge Jeep Ram of Tulsa',SITE='www.GoPatriotTulsa.com',GRN='#1a7f37';
  var FP250='Good toward the purchase of any new or used vehicle in our inventory. No cash value. Valid only for the named individual, who must be on the purchase agreement, through the expiration date. Must be presented at time of purchase. Not valid with the Manager\u2019s Special coupon or any other website coupon. Limit one per household. Not valid on prior sales.';
  function cpGet(){try{var c=JSON.parse(localStorage.getItem('ptr250')||'null');if(c&&c.x>Date.now())return c;}catch(e){}return null;}
  function msUnit(){return !!document.querySelector('.qmsB,.qmsBar,.qmsO');}
  function zipKnown(){try{var b=JSON.parse(localStorage.getItem('ptrBMD')||'{}');if(b.zip||b.sz)return true;}catch(e){}var c=getC();return !!(c&&c.z);}
  function ctDate(ms){return new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short',month:'short',day:'numeric',year:'numeric'}).format(new Date(ms));}
  function ctYMD(ms){var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(ms)).forEach(function(x){p[x.type]=x.value;});return p;}
  function vehName(){return location.pathname.indexOf('/inventory/')===0?(document.title||'').split(' at ')[0].replace(/[\u00ae\u2122]/g,'').replace(/\s+/g,' ').trim():'';}
  function stockNo(){var m=(document.body.innerText||'').match(/Stock #:?\s*([A-Z0-9-]+)/i);return m?m[1]:'';}
  var css250=document.createElement('style');
  css250.textContent='.ptrCX-chip.p250o{flex-direction:column;gap:2px;line-height:1.1;padding:12px 30px;min-width:250px;border-radius:12px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.3);animation:p250p 2.2s ease-in-out infinite}'+'.ptrCX-chip.p250o.g{background:linear-gradient(180deg,#43b04d,#35973f);box-shadow:0 0 0 0 rgba(53,151,63,.55)}.ptrCX-chip.p250o.r{background:linear-gradient(180deg,#ff2a2a,#c8102e);box-shadow:0 0 0 0 rgba(200,16,46,.55)}'+'.ptrCX-chip.p250o b{font-size:22px;font-weight:900;letter-spacing:1px}.ptrCX-chip.p250o i{font-size:14px;font-weight:700;text-decoration:underline}'+'@keyframes p250p{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(0,0,0,0)}50%{transform:scale(1.04);box-shadow:0 0 0 8px rgba(255,200,0,.35)}}@media(prefers-reduced-motion:reduce){.ptrCX-chip.p250o{animation:none}}'+'.ptr250-nc{border:0;background:none;padding:12px 4px;margin:-12px 0;color:#35973f!important;font-weight:900;font-size:inherit;text-decoration:underline;cursor:pointer;font-family:inherit;letter-spacing:.3px}'+
  '.ptrCX-chip.p250m{background:#33F533;color:#111;text-shadow:1px 1px 0 #8a8a8a;flex-direction:column;gap:0;line-height:1.2;padding:10px 18px}.ptrCX-chip.p250m small{font-size:12px;font-weight:600}'+
  '.ptrCX-chip.p250h{background:#fff;color:'+GRN+';border:2px dashed '+GRN+';border-radius:12px;font-size:14px;flex-direction:column;gap:0;line-height:1.25;padding:8px 14px}.ptrCX-chip.p250h small{font-size:12px;font-weight:600;color:#444}'+
  '.p250C{border:3px dashed '+GRN+';border-radius:12px;padding:16px 12px;text-align:center;margin:0 0 12px;background:#fff}.p250C .st{font-size:14px;font-weight:700;color:'+NAVY+';margin:0 0 10px}.p250C .big{font-size:44px;font-weight:900;color:'+GRN+';line-height:1}.p250C .ms{font-size:13px;font-weight:800;letter-spacing:2px;color:'+GRN+';margin:4px 0 12px}'+
  '.p250C .cd{display:inline-block;font-size:22px;font-weight:900;letter-spacing:1px;color:#111;border:2px solid #111;border-radius:8px;padding:6px 12px;margin:0 0 12px}.p250C .nm{font-size:16px;font-weight:700}.p250C .vh{font-size:13px;color:#555;margin:4px 0 0}.p250C .ex{font-size:15px;font-weight:800;color:'+GRN+';margin:10px 0 0}'+
  '.p250C .ur{margin:10px 0 0;padding-top:8px;border-top:1px solid #e5e5e5;font-size:15px;font-weight:800;color:'+NAVY+'}.p250C .fp{margin:8px 0 0;font-size:10px;line-height:1.35;color:#777}.p250S{text-align:center;font-size:14px;font-weight:700;color:#333;margin:0 0 10px}';
  document.head.appendChild(css250);
  function cpShow(c){
    ga('ptr_250_view',{page:location.pathname});
    sheet('<button class="ptrCX-x" aria-label="Close">\u00d7</button><div class="p250C"><div class="st">'+esc(STORE)+'</div><div class="big">$250 OFF</div><div class="ms">PATRIOT DISCOUNT</div><div class="cd">'+esc(c.c)+'</div><div class="nm">'+esc(c.n)+'</div>'+(c.v?'<div class="vh">Claimed on '+esc(c.v)+'</div>':'')+'<div class="ex">Expires '+esc(c.d)+'</div><div class="ur">'+esc(SITE)+'</div><div class="fp">'+esc(FP250)+'</div></div>'+
      '<div class="p250S">Take a screenshot and show it to your salesperson.</div><button class="go">Done</button>',function(sh,close){sh.querySelector('.go').onclick=close;});
  }
  function claim250(){
    ga('ptr_250_open',{page:location.pathname});var zc='';try{var b=JSON.parse(localStorage.getItem('ptrBMD')||'{}');zc=b.zip||b.sz||'';}catch(e){}
    sheet('<button class="ptrCX-x" aria-label="Close">\u00d7</button><h3>Save $250 Now</h3><p class="s">Claim a <b>$250 Patriot Discount</b> good on any vehicle in our inventory for 7 days. It shows in your price on every vehicle.</p>'+
      '<div class="r2"><div><label>First name</label><input class="f" autocomplete="given-name"></div><div><label>Last name</label><input class="l" autocomplete="family-name"></div></div>'+
      '<div class="r2"><div><label>Cell phone</label><input class="p" type="tel" inputmode="tel" autocomplete="tel"></div><div><label>Email</label><input class="e" type="email" autocomplete="email"></div></div>'+
      (zc?'<input class="z" type="hidden">':'<label>ZIP code</label><input class="z" inputmode="numeric" maxlength="5" autocomplete="postal-code">')+'<div class="er"></div><button class="go">Claim My $250</button>'+
      '<div class="ft">By tapping Claim My $250, I agree to the <a href="/privacy-policy" target="_blank">Privacy Policy</a> and that Patriot Auto Group, and Patriot Auto Group dealers and/or their vendors may use the number provided to make telemarketing calls or texts via automated technology. Carrier charges may apply. Not valid with the Manager\u2019s Special coupon or any other website coupon.</div>',
    function(sh,close){
      var c=getC()||{};if(!c.z&&zc)c.z=zc;['f','l','p','z','e'].forEach(function(k){var i=sh.querySelector('.'+k);if(i&&c[k])i.value=c[k];});
      sh.querySelector('.go').onclick=function(){
        var v=function(k){return sh.querySelector('.'+k).value.trim();},f=v('f'),l=v('l'),p=v('p').replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'').slice(-10),z=v('z').replace(/\D/g,''),e=v('e'),er=sh.querySelector('.er'),m='';
        if(!f||!l)m='Enter your first and last name.';else if(p.length!==10)m='Enter a 10-digit cell phone number.';else if(z.length!==5)m='Enter a 5-digit ZIP code.';else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))m='Enter your email.';
        if(m){er.textContent=m;er.style.display='block';return;}
        var now=Date.now(),y=ctYMD(now+7*864e5),x=Date.parse(y.year+'-'+y.month+'-'+y.day+'T23:59:59-06:00'),t=ctYMD(now);
        var cp={c:'P250-'+t.month+t.day+'-'+p.slice(-4),n:cap(f)+' '+cap(l),v:vehName()+(stockNo()?' \u00b7 #'+stockNo():''),d:ctDate(x),x:x,t:now};
        setC({f:f,l:l,p:p,e:e,z:z});try{localStorage.setItem('ptr250',JSON.stringify(cp));}catch(e2){}
        ga('ptr_250_claim',{page:location.pathname});
        sendCX('SAVE $250 COUPON | Code '+cp.c+' | $250 Patriot Discount, any vehicle, not with other website coupons | Expires '+cp.d,'ptr_250_lead');
        try{sessionStorage.setItem('ptrCXwb','1');}catch(e3){}close();tick();cpShow(cp);
      };
    });
  }
  function chip250(){
    [].slice.call(document.querySelectorAll('.ptrCX-chip:not(.p250)')).forEach(function(x){x.remove();});
    if(location.pathname.indexOf('/inventory/')!==0){[].slice.call(document.querySelectorAll('.p250')).forEach(function(x){x.remove();});return;}
    var cp=cpGet(),mode=msUnit()?'m':cp?'h':offer()?'o':'';
    [].slice.call(document.querySelectorAll('[class*="PricingDisplay-module"][class*="__pricingDisplay"]')).forEach(function(host){
      if(!host.parentNode||host.closest('[aria-label="Vehicle Card"]'))return;var ex=host.previousElementSibling;
      if(ex&&ex.classList.contains('p250')){if(ex.getAttribute('data-m')===mode)return;ex.remove();}
      if(!mode)return;
      var b=document.createElement('button');b.type='button';b.className='ptrCX-chip p250 p250'+mode;b.setAttribute('data-m',mode);
      if(mode==='o'){b.className+=' '+(P250C==='red'?'r':'g');b.innerHTML='<b>SAVE $250 NOW</b><i>Click Here</i>';b.onclick=claim250;if(!chip250.seen){chip250.seen=1;ga('ptr_250_seen',{page:location.pathname});}}
      else if(mode==='m'){b.innerHTML='Claim $250 Manager Special Discount<small>Claim Your Coupon \u00b7 Limited Time Offer</small>';b.onclick=function(){ga('ptr_250_ms_click',{page:location.pathname});var t=document.querySelector('.qmsB')||document.querySelector('.qmsBar')||document.querySelector('.qmsO');if(t)t.click();};}
      else{b.innerHTML='$250 Coupon Applied<small>Code '+esc(cp.c)+' \u00b7 Expires '+esc(cp.d)+' \u00b7 View Coupon</small>';b.onclick=function(){cpShow(cpGet()||cp);};}
      host.parentNode.insertBefore(b,host);
    });
  }
  function offer(){return P250&&location.pathname.indexOf('/inventory/')===0&&!cpGet()&&!msUnit()&&!getC()&&zipKnown();}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ptr250-nc');if(!b)return;e.preventDefault();e.stopPropagation();ga('ptr_250_row_click',{page:location.pathname});claim250();},true);
  window.ptr250={on:P250,get:function(){return P250?cpGet():null;},ms:msUnit,offer:offer};

  /* ---------- entry point for people we don't know yet ---------- */
  function chip(){
    if(P250){chip250();return;}
    if(getC()){[].slice.call(document.querySelectorAll('.ptrCX-chip')).forEach(function(x){x.remove();});return;}
    if(location.pathname.indexOf('/inventory/')!==0)return; /* vehicle pages only, per Brian 12/17 - no chip on SRP */
    /* a VDP has two price boxes (one hidden by layout); put the button above each so whichever shows has it */
    [].slice.call(document.querySelectorAll('[class*="PricingDisplay-module"][class*="__pricingDisplay"]')).forEach(function(host){
      if(host.__ptrCXchip||!host.parentNode)return;host.__ptrCXchip=1;
      var b=document.createElement('button');b.type='button';b.className='ptrCX-chip';b.innerHTML='\u2728 Customize Your Experience \u25B8';
      b.onclick=function(){cxForm();};host.parentNode.insertBefore(b,host);
      if(!chip.seen){chip.seen=1;ga('ptr_cx_chip_seen',{type:'vdp'});}
    });
  }

  /* ---------- Build My Deal TT&L and Shipping: ask once, in the Customize look, then open what they tapped ---------- */
  var GATE={tax:{title:'Customize Your Tag, Tax, and License',btn:'Show My Tag, Tax, and License',src:'CUSTOMIZE TT&L',intro:'You\u2019re one click away from customizing your TT&amp;L across every vehicle on our website.<br>You only have to do this once. We won\u2019t sell your info.<br><b>No spam. No games. No gimmicks.</b>'},
            ship:{title:'Customize Your Shipping Quote',btn:'Show My Shipping Quote',src:'CUSTOMIZE SHIPPING',intro:'You\u2019re one click away from customizing your shipping quote for every vehicle on our website.<br>You only have to do this once. We won\u2019t sell your info.<br><b>No spam. No games. No gimmicks.</b>'}};
  window.addEventListener('click',function(e){
    if(getC()||!e.target.closest)return;
    if(GATE.pass||P250)return;var b=e.target.closest('.ptrBD-fn[data-k="tax"],.ptrBD-fn[data-k="ship"],[data-g="tax"],[data-g="ship"]');if(!b)return;
    var k=b.getAttribute('data-k')||b.getAttribute('data-g');if(!GATE[k])return;
    e.preventDefault();e.stopImmediatePropagation();
    var attr=b.hasAttribute('data-g')?'data-g':'data-k',sel=(attr==='data-k'?'.ptrBD-fn':'')+'['+attr+'="'+k+'"]';
    cxForm(function(){setTimeout(function(){var t=[].slice.call(document.querySelectorAll(sel)).filter(function(x){return x.offsetParent!==null;})[0]||(b.isConnected?b:null);
      if(!t)return;GATE.pass=1;try{t.click();}finally{GATE.pass=0;}},350);},GATE[k]);
  },true);

  /* ---------- once shipping is in the price box, the separate Estimate Shipping button goes away ---------- */
  function bmd(){try{var v=sessionStorage.getItem('ptrGateV');return JSON.parse((v?sessionStorage.getItem('ptrBMDv'):localStorage.getItem('ptrBMD'))||'{}')||{};}catch(e){return {};}}
  function boxDone(k){var f=[].slice.call(document.querySelectorAll('.ptrBD-fn[data-k="'+k+'"]')).filter(function(x){return x.offsetParent!==null;})[0];return f?!/figure now/i.test(f.textContent):null;}
  function shipDone(){var b=boxDone('ship');if(b!==null)return b;var d=bmd();return !!(d.ship&&(d.slat!=null||d.lat!=null));}
  function tradeDone(){var b=boxDone('trade');if(b!==null)return b;return !!bmd().trade;}
  function pqDone(){try{return !!JSON.parse(localStorage.getItem('ptrPQ')||'null');}catch(e){return false;}}
  /* once something is already in the price box (or done), the matching button lower on the page goes away */
  function shipBtn(){
    var vdp=location.pathname.indexOf('/inventory/')===0;
    var R=[[/estimate shipping/i,shipDone()],[/value (your )?trade/i,vdp&&tradeDone()],[/get pre-?(qualified|approved)/i,vdp&&pqDone()]];
    if(!/^\/(inventory|cars)\b/.test(location.pathname))return;
    [].slice.call(document.querySelectorAll('a,button')).forEach(function(b){
      var t=b.textContent||'';if(t.length>80||!/estimate shipping|value (your )?trade|pre-?(qualified|approved)/i.test(t))return;
      if(b.closest('header,nav,footer,[role=menu],.ptrQ-ov,.ptrQ-md,#ptrBD-sh,#ptrBD-tov,.ptrCX-ov'))return;
      for(var i=0;i<R.length;i++){if(R[i][0].test(t)){if(R[i][1])b.classList.add('ptrCX-hide');else b.classList.remove('ptrCX-hide');return;}}
    });
  }

  /* ---------- GA: one clean "generate_lead" for every real lead (12/17/2026) ----------
     Watches the events Motive and our scripts already send, turns each completed lead into one generate_lead
     (deduped 10s), and skips Test Brian / Test Creed / 918-555-0142 so key events stay clean. */
  var LEADMAP={complete_offer_form:'Make An Offer',complete_check_availability_form:'Check Availability',
    complete_quick_qualify_form:'Pre-Qualify',complete_motive_trade_tool:'Value Your Trade',submit_contact_form:'Contact Us',
    submit_custom_form:'Lead Form',submit_parts_inquiry:'Parts',complete_chat_lead_form:'Chat',complete_deal_builder:'Deal Builder',
    'complete_non-credit_deal_tool':'Deal Builder',submit_photo_request:'Photo Request',ptr_cx_lead:'Customize Your Experience',ptr_250_lead:'Save $250 Coupon',
    ptr_deal_lead:'Build My Deal',complete_credit_application:'Credit Application',submit_credit_application:'Credit Application',
    asc_form_submission:'Form'};
  var lastLead=0,dlI=0;
  function isTest(){var c=getC();return !!(c&&((/^test brian$/i.test(c.f||'')&&/^test creed$/i.test(c.l||''))||c.p==='9185550142'));}
  function leadSeen(name,p){
    var now=Date.now();if(now-lastLead<10000)return;lastLead=now;
    if(isTest())return;
    var vin=(location.pathname.match(/([A-HJ-NPR-Z0-9]{17})$/i)||[])[1]||(p&&(p.vehicle_vin||p.item_id))||'';
    try{window.gtag&&gtag('event','generate_lead',{form_name:name,lead_page:location.pathname.split('/')[1]||'home',vehicle_vin:vin,store:location.hostname.replace(/^www\./,'')});}catch(e){}
  }
  function scanDL(){
    var dl=window.dataLayer;if(!dl||!dl.length)return;
    if(dlI>dl.length)dlI=0;
    for(;dlI<dl.length;dlI++){var a=dl[dlI],n=null,p=null;
      try{if(a&&a[0]==='event'){n=a[1];p=a[2];}else if(a&&a.event){n=a.event;p=a;}}catch(e){}
      if(!n||!LEADMAP[n])continue;
      if(p&&p.submit_status&&p.submit_status!=='success')continue;
      var nm=LEADMAP[n];if(n==='asc_form_submission'&&p&&p.form_type)nm=cap(String(p.form_type))+' Form';
      leadSeen(nm,p);}
  }
  try{dlI=(window.dataLayer||[]).length;}catch(e){}
  setInterval(scanDL,700);

  /* ---------- run ---------- */
  var busy=0;
  function tick(){if(busy)return;busy=1;try{
    [].slice.call(document.querySelectorAll('form')).forEach(fixForm);
    personalize(false);chip();shipBtn();
  }finally{busy=0;}}
  /* 12/18/2026 speed: ride the shared PTR scheduler (Early 10925) instead of a second whole-page observer; first pass waits for idle */
  function later(){clearTimeout(tick.t);tick.t=setTimeout(tick,500);}
  function start(){(window.ptrReg||function(f){(window.__ptrQ=window.__ptrQ||[]).push(f);})(later);
    if(window.requestIdleCallback)requestIdleCallback(tick,{timeout:1500});else setTimeout(tick,300);}
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
  window.ptrCX={open:cxForm,clear:function(){clearC();location.reload();},who:getC};
})();
