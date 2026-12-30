/* PTR model page content: New Jeep Wrangler (Tulsa 141). Built 12/29/2026.
   Written for the Wrangler buyer: two doors or four, which engine, how far off-road,
   and building it with Patriot Customs before it ships. Preview first, Brian approves before live. */
(function(){
if(window.__ptrModelWR)return;window.__ptrModelWR=1;
if(!/^\/cars\/new-wranglers(-preview)?\/?$/.test(location.pathname))return;
window.__ptrDelBtn='<a class="b" href="/cars/new-wranglers">Shop New Wranglers</a><a class="b b2" href="/cars/all-jeep-wrangler-inventory">Shop New &amp; Used Wranglers</a>';
if(/[?&]page=([2-9]|\d\d)/.test(location.search))return;

var CSS='.wrx{font-family:inherit;color:#20252b;grid-column:1/-1;width:100%;max-width:1100px;margin:18px auto 28px;box-sizing:border-box}'
+'.wrx *{box-sizing:border-box}'
+'.wrx-hero{background:#0A3161;border-radius:12px;padding:34px 22px;margin:8px 0 26px;text-align:center}'
+'.wrx-hero h2{color:#fff;margin:0 0 12px;font-size:clamp(28px,5vw,42px);line-height:1.15}'
+'.wrx-hero p{color:#e8ecf4;max-width:760px;margin:0 auto 18px;font-size:17px;line-height:1.5}'
+'.wrx-hero a{display:inline-block;margin:6px;padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none;font-size:16px}'
+'.wrx-hero a.r{background:#D84022;color:#fff}.wrx-hero a.w{background:#fff;color:#0A3161}'
+'.wrx h2.s{font-size:24px;line-height:1.25;color:#20252b;margin:34px 0 10px;padding:0 0 0 14px;border-left:6px solid #5b6b3a}'
+'.wrx p{font-size:16px;line-height:1.62;margin:8px 0 12px}'
+'.wrx a{color:#C8102E;font-weight:700}'
+'.wrx-dr{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:10px 0}'
+'.wrx-dr>div{border-radius:12px;padding:18px;background:#f3f5f8}'
+'.wrx-dr h3{margin:0 0 10px;font-size:20px;color:#0A3161}'
+'.wrx-dr dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:15px}'
+'.wrx-dr dt{font-weight:700;color:#5a6573}.wrx-dr dd{margin:0}'
+'.wrx-en{width:100%;border-collapse:collapse;margin:8px 0;font-size:15px}'
+'.wrx-en th,.wrx-en td{padding:11px 12px;text-align:left;vertical-align:top;border-bottom:1px solid #d6dde8}'
+'.wrx-en th{background:#5b6b3a;color:#fff}.wrx-en td:nth-child(2),.wrx-en td:first-child{white-space:nowrap}.wrx-en td:first-child{font-weight:700;color:#0A3161}'
+'.wrx-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}'
+'.wrx-tr{margin:10px 0;border-left:4px solid #d6dde8;padding-left:18px}'
+'.wrx-tr div{position:relative;margin:0 0 16px}'
+'.wrx-tr div:before{content:"";position:absolute;left:-27px;top:4px;width:14px;height:14px;border-radius:50%;background:#5b6b3a;border:2px solid #fff}'
+'.wrx-tr div:last-child:before{background:#C8102E}'
+'.wrx-tr b{display:block;color:#0A3161;font-size:17px;margin-bottom:2px}'
+'.wrx-tr span{font-size:15px;line-height:1.5}'
+'.wrx-cu{background:#20252b;color:#e8ecf4;border-radius:12px;padding:22px;margin:10px 0}'
+'.wrx-cu h3{color:#fff;margin:0 0 8px;font-size:20px}.wrx-cu p{color:#e8ecf4}.wrx-cu a{color:#ffb4a3}'
+'.wrx-rv{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(260px,calc((100% - 36px) / 3)),1fr));grid-auto-rows:1fr;gap:18px;margin:10px 0}'
+'.wrx-rv>div{border-top:4px solid #5b6b3a;background:#f3f5f8;border-radius:0 0 12px 12px;padding:18px}'
+'.wrx-rv p{font-size:15.5px;font-style:italic;margin:0 0 10px}.wrx-rv span{font-size:13.5px;color:#5a6573}'
+'.wrx-faq div{padding:12px 0;border-bottom:1px solid #d6dde8}'
+'.wrx-faq h3{margin:0 0 4px;font-size:17px;color:#0A3161}.wrx-faq p{margin:0;font-size:15.5px}'
+'.wrx-go{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}'
+'.wrx-go a{background:#f3f5f8;border-radius:22px;padding:10px 16px;color:#0A3161;text-decoration:none;font-size:15px}'
+'@media(max-width:760px){.wrx-dr{grid-template-columns:1fr}.wrx-hero{padding:26px 16px}}';

var H=''
+'<section class="wrx" id="wrangler-buyers-guide" aria-label="Buying a Jeep Wrangler from Patriot">'
+'<div class="wrx-hero"><h2>Pick Your Doors, Pick Your Trail, Get the Real Price</h2>'
+'<p>Every Wrangler starts with three choices: two doors or four, which engine, and how hard you plan to wheel it. Make them here, see the real price on the exact Jeep, and have it delivered to your driveway anywhere in the United States.</p>'
+'<a class="r" href="/prices-are-real">#PricesAreReal</a><a class="w" href="/ship-your-vehicle-to-your-door">#PatriotDelivers</a></div>'

+'<h2 class="s">Two Doors or Four?</h2>'
+'<div class="wrx-dr">'
+'<div><h3>2-Door</h3><dl><dt>Wheelbase</dt><dd>96.8 inches</dd><dt>Towing</dt><dd>Up to 2,000 lbs</dd><dt>Trims</dt><dd>Sport, Sport S, Willys, Rubicon, Rubicon X</dd><dt>Best for</dt><dd>Tight trails, short turns and the classic Jeep feel</dd></dl></div>'
+'<div><h3>4-Door</h3><dl><dt>Wheelbase</dt><dd>118.4 inches</dd><dt>Towing</dt><dd>Up to 5,000 lbs on the Willys, Rubicon and Rubicon X</dd><dt>Trims</dt><dd>Every trim, and the only way to get a Sahara or a 392</dd><dt>Best for</dt><dd>Families, road trips and a smoother highway ride</dd></dl></div>'
+'</div>'
+'<p>The full breakdown is in our <a href="/jeep-wrangler-2-door-vs-4-door-tulsa-ok">2-door vs. 4-door Wrangler</a> comparison.</p>'

+'<h2 class="s">Three Engines</h2>'
+'<div class="wrx-wrap"><table class="wrx-en"><thead><tr><th>Engine</th><th>Power</th><th>Transmission</th><th>Where you find it</th></tr></thead><tbody>'
+'<tr><td>3.6L Pentastar V6</td><td>285 hp, 260 lb-ft</td><td>6-speed manual or 8-speed automatic</td><td>The standard engine, and the one to pick if you want to row your own gears</td></tr>'
+'<tr><td>2.0L Turbo I4</td><td>270 hp, 295 lb-ft</td><td>8-speed automatic</td><td>More low-end torque than the V6 for climbing and passing</td></tr>'
+'<tr><td>6.4L HEMI V8</td><td>470 hp, 470 lb-ft</td><td>8-speed automatic</td><td>Willys 392 and Moab 392, four-door only</td></tr>'
+'</tbody></table></div>'
+'<p>Torn between the two smaller engines? Read <a href="/jeep-wrangler-2-0-turbo-vs-3-6-v6-tulsa-ok">2.0 turbo vs. 3.6 V6</a>. Shopping a V8? Compare the <a href="/jeep-wrangler-willys-392-vs-moab-392-tulsa-ok">Willys 392 and Moab 392</a>. The 4xe plug-in hybrid is no longer sold new.</p>'

+'<h2 class="s">How Far Off-Road Are You Going?</h2>'
+'<p>Every Wrangler is a 4x4, and a properly equipped Wrangler can ford up to 34 inches of water. What changes as you move up is the hardware underneath.</p>'
+'<div class="wrx-tr">'
+'<div><b>Weekend dirt roads and snow</b><span>Sport, Sport S and Willys use the Command-Trac part-time 4x4 system with a 2.72:1 low range. See <a href="/jeep-wrangler-sport-vs-sport-s-tulsa-ok">Sport vs. Sport S</a>.</span></div>'
+'<div><b>Daily driving with 4x4 when you need it</b><span>The available Selec-Trac full-time 4x4 system lets you leave it in 4WD on wet or icy roads, and the Sahara is the comfort-first four-door. See <a href="/jeep-wrangler-sahara-vs-rubicon-tulsa-ok">Sahara vs. Rubicon</a>.</span></div>'
+'<div><b>Rocks, ruts and real trails</b><span>Rubicon and Rubicon X get the Rock-Trac 4x4 system with a 4:1 low range and a crawl ratio up to 100:1, electronic front and rear locking differentials and a front sway bar disconnect. See <a href="/jeep-wrangler-rubicon-vs-rubicon-x-tulsa-ok">Rubicon vs. Rubicon X</a>.</span></div>'
+'</div>'

+'<h2 class="s">Build It Before It Ships</h2>'
+'<div class="wrx-cu"><h3>Patriot Customs</h3><p>Want a lift, bigger tires or new wheels? Our Patriot Customs team does the work in-house before you take delivery, so your Wrangler shows up at your door already built the way you want it. Our <a href="/jeep-wrangler-lift-kit-guide-tulsa-ok">Wrangler lift guide</a> explains the options.</p></div>'

+'<h2 class="s">The Real Price, Even From Another State</h2>'
+'<p>Each Wrangler shows MSRP, our discount and every rebate on its own line, and our dealer fee is already in the advertised price. You do not need to trade in or finance with us to get it. Our pricing is independently verified: <a href="https://caredge.com/dealer/patriot-chrysler-dodge-jeep-ram--3831004751046276657" target="_blank" rel="noopener">CarEdge</a> certified it with an A grade and a 100/100 transparency score.</p>'
+'<p>Build My Deal adds your home state&rsquo;s tax, title and registration, your trade and your delivery, and you can sign almost everything electronically from home.</p>'
+'<div id="ptr-tax-zip"><h3>What Taxes Will You Pay?</h3><p>Enter your home ZIP code to see your state&rsquo;s rules and an estimate of your tax, title and registration.</p></div>'

+'<h2 class="s">Delivered to Your Driveway</h2>'
+'<p>Delivery is included within 100 miles of our Tulsa store, and we deliver to all 50 states. Our own insured driver brings your Wrangler on our trailer, and he can take your trade back with him. Most deliveries arrive in 2 to 5 days, and a real person on our team quotes Alaska and Hawaii.</p>'
+'<div id="ptr-del-zip"><h3>What Will Delivery Cost?</h3><p>Enter your ZIP code and see your delivery price in seconds. No name, phone number or email.</p></div>'
+'<p>Wranglers from our lot are on trails in <a href="/vehicle-delivery-arkansas">Arkansas</a>, <a href="/vehicle-delivery-texas">Texas</a>, <a href="/vehicle-delivery-kansas">Kansas</a>, <a href="/vehicle-delivery-missouri">Missouri</a>, <a href="/vehicle-delivery-illinois">Illinois</a>, <a href="/vehicle-delivery-new-mexico">New Mexico</a> and <a href="/vehicle-delivery-colorado">Colorado</a>, and our state pages explain how registration works where you live.</p>'
+'<div class="ptr-stx" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(max(200px,calc((100% - 30px) / 4)),1fr));grid-auto-rows:1fr;gap:10px;margin:12px 0 8px"><a href="/vehicle-delivery-arkansas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#C8102E;border:2px solid #C8102E;border-radius:24px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Wrangler Delivery to Arkansas</a><a href="/vehicle-delivery-texas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#C8102E;border:2px solid #C8102E;border-radius:24px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Wrangler Delivery to Texas</a><a href="/vehicle-delivery-kansas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#C8102E;border:2px solid #C8102E;border-radius:24px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Wrangler Delivery to Kansas</a><a href="/vehicle-delivery-missouri" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#C8102E;border:2px solid #C8102E;border-radius:24px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Wrangler Delivery to Missouri</a><a href="/vehicle-delivery-colorado" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#C8102E;border:2px solid #C8102E;border-radius:24px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Wrangler Delivery to Colorado</a><a href="/vehicle-delivery-new-mexico" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#C8102E;border:2px solid #C8102E;border-radius:24px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Wrangler Delivery to New Mexico</a><a href="/vehicle-delivery-illinois" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#C8102E;border:2px solid #C8102E;border-radius:24px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Wrangler Delivery to Illinois</a><a href="/delivery-included-okc-metro" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#C8102E;border:2px solid #C8102E;border-radius:24px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Included in the OKC Metro</a></div>'

+'<h2 class="s">What Wrangler Buyers Say</h2>'
+'<div class="wrx-rv">'
+'<div><p>&ldquo;He informed me the Wrangler had just arrived, was not spoken for and he sent me photos. I was in love immediately. I live 100 miles from the dealership.&rdquo;</p><span>joni.jeepjk &middot; DealerRater</span></div>'
+'<div><p>&ldquo;James Wilkens sold me a Jeep Wrangler Unlimited Sport and it was the easiest process I have ever experienced at a dealership. Nobody was pushy.&rdquo;</p><span>cb &middot; DealerRater</span></div>'
+'<div><p>&ldquo;They were extremely attentive and kind.&rdquo; Shared after buying a Jeep Wrangler from our team.</p><span>nataliek800 &middot; DealerRater</span></div>'
+'</div>'

+'<h2 class="s">Wrangler Questions</h2>'
+'<div class="wrx-faq">'
+'<div><h3>How much can a 2027 Jeep Wrangler tow?</h3><p>A properly equipped four-door Willys, Rubicon or Rubicon X tows up to 5,000 pounds. Two-door models tow up to 2,000 pounds, and the 392 models are rated at 3,500 pounds.</p></div>'
+'<div><h3>Can I still get a Wrangler with a manual transmission?</h3><p>Yes. The 3.6L Pentastar V6 is available with a six-speed manual on eligible models.</p></div>'
+'<div><h3>Is there still a V8 Wrangler?</h3><p>Yes. The Willys 392 and Moab 392 use a 470-horsepower 6.4L HEMI V8 and come as four-doors only.</p></div>'
+'<div><h3>Can you lift my new Wrangler before you deliver it?</h3><p>Yes. Patriot Customs installs lifts, tires and wheels in-house before delivery.</p></div>'
+'<div><h3>Can I buy a Wrangler from Patriot if I live in another state?</h3><p>Yes. The whole deal can be done by phone, text and email, signed electronically and delivered to your door. You pay your home state&rsquo;s tax and register it where you live.</p></div>'
+'</div>'

+'<h2 class="s">More Wrangler Help</h2>'
+'<div class="wrx-go">'
+'<a href="/jeep-wrangler-research-hub">Wrangler research hub</a>'
+'<a href="/cars/all-jeep-wrangler-inventory">New and used Wranglers</a>'
+'<a href="/jeep-wrangler-vs-gladiator-tulsa-ok">Wrangler vs. Gladiator</a>'
+'<a href="/jeep-wrangler-vs-recon-tulsa-ok">Wrangler vs. Recon</a>'
+'<a href="/cars/new-jeep-wrangler-392">New Wrangler 392s</a>'
+'<a href="/jeep-ram-lease-tulsa-ok">Jeep lease guide</a>'
+'<a href="/how-a-remote-car-deal-works">How a remote deal works</a>'
+'<a href="/finance-a-car-remotely">Financing from out of state</a>'
+'</div>'
+'</section>';

function place(){
  if(document.getElementById('wrangler-buyers-guide'))return true;
  var list=document.querySelector('[class*="vehiclesListContent"]');if(!list)return false;
  var cards=list.querySelectorAll('[aria-label="Vehicle Card"]');if(!cards.length)return false;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var box=document.createElement('div');box.innerHTML=H;var sec=box.firstChild;
  var at=cards.length>=24?cards[23]:cards[cards.length-1];
  var n=at;while(n.parentElement&&n.parentElement!==list)n=n.parentElement;
  if(n.nextSibling)list.insertBefore(sec,n.nextSibling);else list.appendChild(sec);
  var h1=document.querySelector('h1');if(h1&&/^PREVIEW/.test(h1.textContent))h1.textContent='New Jeep Wrangler for Sale in Tulsa, OK';
  return true;
}
var tries=0;(function go(){if(place()||++tries>60)return;setTimeout(go,250);})();
})();
