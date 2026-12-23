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

  /* ---------- the one form: Personaliza Tu Experiencia ---------- */
  function sheet(html,bind){
    var ov=document.createElement('div');ov.className='ptrCX-ov';ov.innerHTML='<div class="ptrCX-sh" role="dialog" aria-modal="true">'+html+'</div>';
    document.body.appendChild(ov);var sh=ov.firstChild;
    function close(){ov.remove();}
    ov.addEventListener('click',function(e){if(e.target===ov)close();});
    var x=sh.querySelector('.ptrCX-x');if(x)x.onclick=close;
    bind(sh,close);var f=sh.querySelector('input');if(f&&window.innerWidth>767)f.focus();
  }
  function cxForm(after,o){
    o=o||{};var T=o.title||'Personaliza Tu Experiencia',B=o.btn||'Personalizar Mi Experiencia',SRC=o.src||'CUSTOMIZE MY EXPERIENCE';
    ga('ptr_cx_open',{page:location.pathname});
    sheet('<button class="ptrCX-x" aria-label="Cerrar">×</button><h3>'+T+'</h3>'+
      '<p class="s">'+(o.intro||'Est\u00e1s a un clic de una experiencia personalizada de verdad. Te mostramos impuestos, placas y env\u00edo <i>solo para ti</i>!<br>Solo tienes que hacer esto una vez. No vendemos tu informaci\u00f3n.<br><b>Sin spam. Sin juegos. Sin trucos.</b>')+'</p>'+
      '<div class="r2"><div><label>Nombre</label><input class="f" autocomplete="given-name"></div><div><label>Apellido</label><input class="l" autocomplete="family-name"></div></div>'+
      '<div class="r2"><div><label>Celular</label><input class="p" type="tel" inputmode="tel" autocomplete="tel"></div><div><label>C\u00f3digo postal</label><input class="z" inputmode="numeric" maxlength="5" autocomplete="postal-code"></div></div>'+
      '<label>Correo electr\u00f3nico</label><input class="e" type="email" autocomplete="email">'+
      '<div class="er"></div><button class="go">'+B+'</button>'+
      
      '<div class="ft">Al tocar '+B+', acepto la <a href="/privacy-policy" target="_blank">Pol\u00edtica de Privacidad</a> y que Patriot Auto Group, sus dealers y/o sus proveedores pueden usar el n\u00famero que di para hacer llamadas o mandar textos de telemercadeo con tecnolog\u00eda automatizada. Pueden aplicar cargos de tu compa\u00f1\u00eda de tel\u00e9fono.</div>',
    function(sh,close){
      var c=getC()||{};['f','l','p','z','e'].forEach(function(k){var i=sh.querySelector('.'+k);if(i&&c[k])i.value=c[k];});
      sh.querySelector('.go').onclick=function(){
        var v=function(k){return sh.querySelector('.'+k).value.trim();},f=v('f'),l=v('l'),p=v('p').replace(/\D/g,'').slice(-10),z=v('z').replace(/\D/g,''),e=v('e'),er=sh.querySelector('.er'),m='';
        if(!f||!l)m='Escribe tu nombre y apellido.';else if(p.length!==10)m='Escribe un n\u00famero de celular de 10 d\u00edgitos.';else if(z.length!==5)m='Escribe un c\u00f3digo postal de 5 d\u00edgitos.';else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))m='Escribe tu correo electr\u00f3nico.';
        if(m){er.textContent=m;er.style.display='block';return;}
        setC({f:f,l:l,p:p,e:e,z:z});ga('ptr_cx_save',{page:location.pathname,src:SRC});sendCX(SRC);close();[].slice.call(document.querySelectorAll('.ptrCX-chip')).forEach(function(x){x.remove();});personalize(true);if(after)after();
      };
    });
  }
  /* sends the one lead through the same hidden Motive form Build My Deal uses */
  function sendCX(src){
    var c=getC();if(!c)return;try{if(c.f==='Test Brian'&&c.l==='Test Creed'&&localStorage.getItem('ptrNoLead')==='1')return;}catch(e){}
    var veh=(location.pathname.indexOf('/inventory/')===0?(document.title||'').split(' at ')[0].replace(/[\u00ae\u2122]/g,'')+' | ':'');
    var txt=((src||'CUSTOMIZE MY EXPERIENCE')+' | '+veh+'Page: '+location.pathname+' | ZIP '+c.z).slice(0,950);
    var fr=document.createElement('iframe');fr.setAttribute('aria-hidden','true');fr.tabIndex=-1;fr.style.cssText='position:fixed;left:-10000px;top:0;width:390px;height:900px;opacity:0;pointer-events:none;border:0';
    fr.src='/lf-wyd-deal-'+(window.matchMedia('(max-width: 767px)').matches?'m':'d')+'?embed=1';document.body.appendChild(fr);var n=0,clicked=0;
    var iv=setInterval(function(){n++;try{var d=fr.contentWindow.document,w=fr.contentWindow,fm=d.querySelector('main form')||d.querySelector('form');
      if(clicked){if(n>clicked+12){clearInterval(iv);fr.remove();ga('ptr_cx_lead',{src:src||'CUSTOMIZE MY EXPERIENCE'});}return;}
      if(!fm||!fm.querySelector('input[type=tel]')){if(n>60){clearInterval(iv);fr.remove();}return;}
      var set=Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set,V={'Vehicle':txt,'First Name':c.f,'Last Name':c.l,'Cell Phone':c.p,'Email':c.e,'ZIP Code':c.z};
      [].slice.call(fm.querySelectorAll('input')).forEach(function(i){if(i.type==='checkbox'||i.type==='hidden')return;var lb=lab(i,fm),val=V[lb];if(val==null)return;set.call(i,val);i.dispatchEvent(new w.Event('input',{bubbles:true}));i.dispatchEvent(new w.Event('change',{bubbles:true}));});
      var b=fm.querySelector('button[type=submit]');if(b){b.click();clicked=n;}}catch(e){if(n>60){clearInterval(iv);fr.remove();}}},500);
  }
  function lab(i,f){var x=i;while(x.parentElement&&x.parentElement!==f&&x.parentElement.querySelectorAll('input,textarea,select').length===1)x=x.parentElement;return ((x.innerText||'').replace(/\*/g,'').replace(/\s+/g,' ').trim()||i.placeholder||'').replace(/\s+\*$/,'');}

  /* ---------- every Motive lead form after that: prefilled, contact fields hidden, still needs Send ---------- */
  var CONTACT={'first name':'f','last name':'l','cell phone':'p','phone':'p','phone number':'p','mobile phone':'p','your phone':'p','email':'e','email address':'e','your email':'e','zip code':'z','zip':'z','nombre':'f','tu nombre':'f','apellido':'l','celular':'p','tel\u00e9fono':'p','n\u00famero de tel\u00e9fono':'p','correo':'e','correo electr\u00f3nico':'e','c\u00f3digo postal':'z','c\u00f3digo postal de entrega':'z'};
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
    who.innerHTML='Enviando como <b>'+esc(cap(c.f)+' '+cap(c.l))+'</b> \u00b7 '+esc(masked(c.p))+'<a>\u00bfNo eres t\u00fa?</a>';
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
    [/^(make an offer|haz una oferta)$/i,function(n){return 'Haz Una Oferta, '+n;}],
    [/^(value (your )?trade|valora tu intercambio)/i,function(n){return n+', Val\u00faa Tu Trade-In';}],
    [/^(check availability|verificar disponibilidad)$/i,function(n){return n+', Verifica la Disponibilidad';}],
    [/^(confirm availability|confirmar disponibilidad)$/i,function(n){return n+', Confirma la Disponibilidad';}],
    [/^(get pre-?(qualified|approved)|obtener precalificaci\u00f3n|obtenga preaprobaci\u00f3n|obt\u00e9n tu preaprobaci\u00f3n|precalif\u00edcate)$/i,function(n){return n+', Precalif\u00edcate';}],
    [/^(personalize my payment|personalizar mi pago)/i,function(n){return n+', Personaliza Tu Pago \u25B8';}],
    [/^(show my payments|ver mis pagos)/i,function(n){return 'Los Pagos de '+n+' \u25B8';}],
    [/^(estimat\w* shipping to your home|calcula el env\u00edo a tu casa)$/i,function(n){return n+', Calcula el Env\u00edo a Tu Casa';}],
    [/^(personalize|personalizar)\s*\u25B8?$/i,function(n){return n+', Personalizar \u25B8';}],
    [/^(shop by payment|buscar por pago)$/i,function(n){return n+', Buscar Por Pago';}]
  ];
  var QUICK=/make an offer|haz una oferta|value (your )?trade|valora tu intercambio|availability|disponibilidad|pre-?(qualified|approved)|precalific|preaprobaci|personaliz|show my payments|ver mis pagos|estimat\w* shipping|calcula el env|shop by payment|buscar por pago/i;
  function personalize(force){
    var n=nm();if(!n)return;
    [].slice.call(document.querySelectorAll('a,button,[role=button]')).forEach(function(b){
      if(b.closest('.ptrCX-ov'))return;var bt=b.textContent;if(!bt||bt.length>80||!QUICK.test(bt)||bt.indexOf(n)>=0&&!/^\s*(make an offer|value|check|confirm|get pre|personalize|show my|estimat|shop by)/i.test(bt))return;
      var tw=document.createTreeWalker(b,NodeFilter.SHOW_TEXT,null),tn,list=[];while((tn=tw.nextNode()))list.push(tn);
      list.forEach(function(x){var t=x.textContent.trim();if(!t||t.indexOf(n)>=0)return;for(var i=0;i<MAP.length;i++){if(MAP[i][0].test(t)){x.textContent=MAP[i][1](n);break;}}});
    });
    [].slice.call(document.querySelectorAll('input[type=search],input[placeholder*="earch"]')).forEach(function(i){if(i.placeholder.indexOf(n)<0)i.placeholder=n+', puedes buscar lo que quieras, en serio';});
    if(!document.querySelector('.ptrCX-wb')&&(force||!sessionStorage.getItem('ptrCXwb'))){
      try{sessionStorage.setItem('ptrCXwb','1');}catch(e){}
      var wb=document.createElement('div');wb.className='ptrCX-wb';wb.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:2147482000;background:'+NAVY+';color:#fff;padding:10px 16px;border-radius:999px;font-weight:800;font-size:14px;box-shadow:0 4px 14px rgba(0,0,0,.25)';
      wb.textContent=(force?'Listo, ':'Bienvenido de nuevo, ')+n+'. Todo est\u00e1 personalizado para ti.';document.body.appendChild(wb);setTimeout(function(){wb.remove();},3500);
    }
  }

  /* ---------- entry point for people we don't know yet ---------- */
  function chip(){
    if(getC()){[].slice.call(document.querySelectorAll('.ptrCX-chip')).forEach(function(x){x.remove();});return;}
    if(location.pathname.indexOf('/inventory/')!==0)return; /* vehicle pages only, per Brian 12/17 - no chip on SRP */
    /* a VDP has two price boxes (one hidden by layout); put the button above each so whichever shows has it */
    [].slice.call(document.querySelectorAll('[class*="PricingDisplay-module"][class*="__pricingDisplay"]')).forEach(function(host){
      if(host.__ptrCXchip||!host.parentNode)return;host.__ptrCXchip=1;
      var b=document.createElement('button');b.type='button';b.className='ptrCX-chip';b.innerHTML='\u2728 Personaliza Tu Experiencia \u25b8';
      b.onclick=function(){cxForm();};host.parentNode.insertBefore(b,host);
      if(!chip.seen){chip.seen=1;ga('ptr_cx_chip_seen',{type:'vdp'});}
    });
  }

  /* ---------- Build My Deal TT&L and Shipping: ask once, in the Customize look, then open what they tapped ---------- */
  var GATE={tax:{title:'Personaliza Tus Impuestos y Placas',btn:'Ver Mis Impuestos y Placas',src:'CUSTOMIZE TT&L',intro:'Est\u00e1s a un clic de personalizar tus impuestos y placas en todos los veh\u00edculos de nuestro sitio.<br>Solo tienes que hacer esto una vez. No vendemos tu informaci\u00f3n.<br><b>Sin spam. Sin juegos. Sin trucos.</b>'},
            ship:{title:'Personaliza Tu Cotizaci\u00f3n de Env\u00edo',btn:'Ver Mi Cotizaci\u00f3n de Env\u00edo',src:'CUSTOMIZE SHIPPING',intro:'Est\u00e1s a un clic de personalizar tu cotizaci\u00f3n de env\u00edo en todos los veh\u00edculos de nuestro sitio.<br>Solo tienes que hacer esto una vez. No vendemos tu informaci\u00f3n.<br><b>Sin spam. Sin juegos. Sin trucos.</b>'}};
  window.addEventListener('click',function(e){
    if(getC()||!e.target.closest)return;
    if(GATE.pass)return;var b=e.target.closest('.ptrBD-fn[data-k="tax"],.ptrBD-fn[data-k="ship"],[data-g="tax"],[data-g="ship"]');if(!b)return;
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
    'complete_non-credit_deal_tool':'Deal Builder',submit_photo_request:'Photo Request',ptr_cx_lead:'Personaliza Tu Experiencia',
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
