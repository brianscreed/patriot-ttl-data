/* PTR model page content: New Jeep Gladiator (Tulsa 141). Built 12/29/2026.
   Written for the Gladiator buyer: a pickup that is also a Jeep. Bed, tow and payload numbers,
   which trim for which terrain, open-air features, Patriot Customs. Preview first, Brian approves before live. */
(function(){
if(window.__ptrModelGL)return;window.__ptrModelGL=1;
if(!/^\/cars\/new-gladiators(-preview)?\/?$/.test(location.pathname))return;
window.__ptrDelBtn='<a class="b" href="/cars/new-gladiators">Shop New Gladiators</a><a class="b b2" href="/cars/all-jeep-gladiator-inventory">Shop New &amp; Used Gladiators</a>';
if(/[?&]page=([2-9]|\d\d)/.test(location.search))return;

var CSS='.glx{font-family:inherit;color:#20252b;grid-column:1/-1;width:100%;max-width:1100px;margin:18px auto 28px;box-sizing:border-box}'
+'.glx *{box-sizing:border-box}'
+'.glx-hero{background:#0A3161;border-radius:12px;padding:34px 22px;margin:8px 0 26px;text-align:center}'
+'.glx-hero h2{color:#fff;margin:0 0 12px;font-size:clamp(28px,5vw,42px);line-height:1.15}'
+'.glx-hero p{color:#e8ecf4;max-width:760px;margin:0 auto 18px;font-size:17px;line-height:1.5}'
+'.glx-hero a{display:inline-block;margin:6px;padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none;font-size:16px}'
+'.glx-hero a.r{background:#D84022;color:#fff}.glx-hero a.w{background:#fff;color:#0A3161}'
+'.glx h2.s{font-size:24px;line-height:1.25;color:#0A3161;margin:34px 0 12px;text-transform:uppercase;letter-spacing:.03em}'
+'.glx h2.s:after{content:"";display:block;width:70px;height:4px;background:#C8102E;margin-top:8px}'
+'.glx p{font-size:16px;line-height:1.62;margin:8px 0 12px}'
+'.glx a{color:#C8102E;font-weight:700}'
+'.glx-nm{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:0;margin:10px 0;border:2px solid #0A3161;border-radius:12px;overflow:hidden}'
+'.glx-nm>div{padding:18px 12px;text-align:center;border-right:1px solid #d6dde8}.glx-nm>div:last-child{border-right:0}'
+'.glx-nm b{display:block;font-size:30px;color:#0A3161;line-height:1.1}.glx-nm span{display:block;font-size:14px;color:#5a6573;margin-top:4px}'
+'.glx-tr{width:100%;border-collapse:collapse;margin:8px 0;font-size:15px}'
+'.glx-tr th,.glx-tr td{padding:12px;text-align:left;vertical-align:top;border-bottom:1px solid #d6dde8}'
+'.glx-tr th{background:#0A3161;color:#fff}.glx-tr td:first-child{font-weight:800;color:#0A3161;white-space:nowrap}'
+'.glx-tr tr:nth-child(even) td{background:#f7f8fa}'
+'.glx-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}'
+'.glx-two{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:10px 0}'
+'.glx-two>div{border-radius:12px;padding:18px;background:#f3f5f8}'
+'.glx-two>div:last-child{background:#20252b;color:#e8ecf4}.glx-two>div:last-child h3{color:#fff}.glx-two>div:last-child a{color:#ffb4a3}'
+'.glx-two h3{margin:0 0 8px;font-size:19px;color:#0A3161}.glx-two p{font-size:15.5px;margin:0}'
+'.glx-rv{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:18px;margin:10px 0}'
+'.glx-rv>div{border-left:5px solid #C8102E;background:#f3f5f8;border-radius:0 12px 12px 0;padding:16px 18px}'
+'.glx-rv p{font-size:15.5px;font-style:italic;margin:0 0 8px}.glx-rv span{font-size:13.5px;color:#5a6573}'
+'.glx-faq div{padding:14px 0;border-bottom:1px dashed #b8c2d0}'
+'.glx-faq h3{margin:0 0 4px;font-size:17px;color:#0A3161}.glx-faq p{margin:0;font-size:15.5px}'
+'.glx-go{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(220px,calc((100% - 36px) / 4)),1fr));grid-auto-rows:1fr;gap:12px;margin:8px 0}'
+'.glx-go a{display:flex;align-items:center;justify-content:center;text-align:center;background:#0A3161;color:#fff;border-radius:10px;padding:14px;text-decoration:none;font-size:15px}'
+'@media(max-width:760px){.glx-nm{grid-template-columns:1fr 1fr}.glx-nm>div:nth-child(2){border-right:0}.glx-nm>div:nth-child(-n+2){border-bottom:1px solid #d6dde8}.glx-two,.glx-rv{grid-template-columns:1fr}.glx-hero{padding:26px 16px}}';

var H=''
+'<section class="glx" id="gladiator-buyers-guide" aria-label="Buying a Jeep Gladiator from Patriot">'
+'<div class="glx-hero"><h2>A Real Pickup That Is Still a Jeep</h2>'
+'<p>Take the doors off, fold the windshield down and still tow a camper home. Find the Gladiator that fits how you use a truck, see the real price on the exact one, and have it delivered to your driveway anywhere in the United States.</p>'
+'<a class="r" href="/prices-are-real">#PricesAreReal</a><a class="w" href="/ship-your-vehicle-to-your-door">#PatriotDelivers</a></div>'

+'<h2 class="s">The Numbers That Matter</h2>'
+'<div class="glx-nm">'
+'<div><b>7,700</b><span>lbs max towing, properly equipped</span></div>'
+'<div><b>1,720</b><span>lbs max payload</span></div>'
+'<div><b>5 ft</b><span>steel bed, 60.3 in with the tailgate closed</span></div>'
+'<div><b>285</b><span>hp from the 3.6L Pentastar V6</span></div>'
+'</div>'
+'<p>Every Gladiator is a four-door crew cab with 4x4, the Pentastar V6 and an eight-speed automatic. What changes from trim to trim is the hardware and how far it is meant to go. Our <a href="/jeep-gladiator-towing-payload-tulsa-ok">Gladiator towing and payload guide</a> breaks the ratings down by trim.</p>'

+'<h2 class="s">Which Gladiator for Which Terrain?</h2>'
+'<div class="glx-wrap"><table class="glx-tr"><thead><tr><th>Trim</th><th>Built for</th></tr></thead><tbody>'
+'<tr><td>Sport S</td><td>A capable 4x4 pickup for work, hunting leases and gravel roads.</td></tr>'
+'<tr><td>Willys</td><td>Trail-ready styling and off-road tires at a price below the Rubicon.</td></tr>'
+'<tr><td>Sahara</td><td>Back for 2027 as the comfort-first Gladiator for commuting and road trips. Rated up to 6,000 lbs with the tow package.</td></tr>'
+'<tr><td>Mojave and Mojave X</td><td>Jeep&rsquo;s Desert Rated Gladiators, tuned for speed over sand, washboard and open dirt.</td></tr>'
+'<tr><td>Rubicon and Rubicon X</td><td>Rock crawling. Rock-Trac 4x4 with a 4:1 low range, front and rear lockers and a front sway bar disconnect.</td></tr>'
+'</tbody></table></div>'
+'<p>Desert or rocks? See <a href="/jeep-gladiator-mojave-vs-rubicon-tulsa-ok">Mojave vs. Rubicon</a>. Not sure you need the bed? Read <a href="/jeep-wrangler-vs-gladiator-tulsa-ok">Wrangler vs. Gladiator</a>.</p>'

+'<h2 class="s">Make It Yours</h2>'
+'<div class="glx-two">'
+'<div><h3>From the Factory</h3><p>For 2027 a factory 35-inch tire package is available on the Willys, Rubicon and Rubicon X, and most Gladiators now come with a standard hardtop. Doors come off and the windshield folds down like a Wrangler.</p></div>'
+'<div><h3>From Patriot Customs</h3><p>Want a lift, bigger tires, new wheels or a bed setup? Our Patriot Customs team does the work in-house before you take delivery, so your Gladiator arrives already built the way you want it.</p></div>'
+'</div>'

+'<h2 class="s">Real Price, Wherever You Live</h2>'
+'<p>Each Gladiator shows MSRP, our discount and every rebate on its own line, and our dealer fee is already in the advertised price. You do not need to trade in or finance with us to get it. Our pricing is independently verified: <a href="https://caredge.com/dealer/patriot-chrysler-dodge-jeep-ram--3831004751046276657" target="_blank" rel="noopener">CarEdge</a> certified it with an A grade and a 100/100 transparency score.</p>'
+'<p>Build My Deal adds your home state&rsquo;s tax, title and registration, your trade and your delivery, and almost everything is signed electronically from home.</p>'
+'<div id="ptr-tax-zip"><h3>What Taxes Will You Pay?</h3><p>Enter your home ZIP code to see your state&rsquo;s rules and an estimate of your tax, title and registration.</p></div>'

+'<h2 class="s">Delivered on Our Trailer</h2>'
+'<p>Delivery is included within 100 miles of our Tulsa store, and we deliver to all 50 states. Our own insured driver brings your Gladiator to your driveway and can take your trade back with him. Most deliveries arrive in 2 to 5 days, and a real person on our team quotes Alaska and Hawaii.</p>'
+'<div id="ptr-del-zip"><h3>What Will Delivery Cost?</h3><p>Enter your ZIP code and see your delivery price in seconds. No name, phone number or email.</p></div>'
+'<p>Gladiators from our lot are working and wheeling in <a href="/vehicle-delivery-arkansas">Arkansas</a>, <a href="/vehicle-delivery-texas">Texas</a>, <a href="/vehicle-delivery-kansas">Kansas</a>, <a href="/vehicle-delivery-missouri">Missouri</a>, <a href="/vehicle-delivery-illinois">Illinois</a>, <a href="/vehicle-delivery-colorado">Colorado</a> and <a href="/vehicle-delivery-new-mexico">New Mexico</a>, and our state pages explain how registration works where you live.</p>'
+'<div class="ptr-stx" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(max(200px,calc((100% - 30px) / 4)),1fr));grid-auto-rows:1fr;gap:10px;margin:12px 0 8px"><a href="/vehicle-delivery-arkansas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#eef3fb;color:#0A3161;border:1px solid #c9d6ea;border-radius:12px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Gladiator Delivery to Arkansas</a><a href="/vehicle-delivery-texas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#eef3fb;color:#0A3161;border:1px solid #c9d6ea;border-radius:12px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Gladiator Delivery to Texas</a><a href="/vehicle-delivery-kansas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#eef3fb;color:#0A3161;border:1px solid #c9d6ea;border-radius:12px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Gladiator Delivery to Kansas</a><a href="/vehicle-delivery-missouri" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#eef3fb;color:#0A3161;border:1px solid #c9d6ea;border-radius:12px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Gladiator Delivery to Missouri</a><a href="/vehicle-delivery-colorado" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#eef3fb;color:#0A3161;border:1px solid #c9d6ea;border-radius:12px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Gladiator Delivery to Colorado</a><a href="/vehicle-delivery-new-mexico" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#eef3fb;color:#0A3161;border:1px solid #c9d6ea;border-radius:12px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Gladiator Delivery to New Mexico</a><a href="/vehicle-delivery-illinois" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#eef3fb;color:#0A3161;border:1px solid #c9d6ea;border-radius:12px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Gladiator Delivery to Illinois</a><a href="/delivery-included-okc-metro" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#eef3fb;color:#0A3161;border:1px solid #c9d6ea;border-radius:12px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Included in the OKC Metro</a></div>'

+'<h2 class="s">Gladiator Buyers</h2>'
+'<div class="glx-rv">'
+'<div><p>&ldquo;They both done an excellent job working with us and providing us excellent information and needs as we worked to achieve our goal in purchasing the Jeep Gladiator.&rdquo;</p><span>grumpy8ball &middot; DealerRater</span></div>'
+'<div><p>&ldquo;I appreciate Ryan Snodgrass the salesman who was helpful in me choosing the one I got. Ryan got the deal through for me and I owe him my appreciation.&rdquo;</p><span>pgw.knight, Gladiator owner &middot; DealerRater</span></div>'
+'</div>'

+'<h2 class="s">Gladiator Questions</h2>'
+'<div class="glx-faq">'
+'<div><h3>How much can a 2027 Jeep Gladiator tow?</h3><p>Up to 7,700 pounds when properly equipped. Ratings vary by trim and equipment, and the Sahara is rated up to 6,000 pounds with the tow package.</p></div>'
+'<div><h3>What engine does the Gladiator have?</h3><p>Every 2027 Gladiator uses the 3.6L Pentastar V6 with 285 horsepower and 260 lb-ft of torque, paired with an eight-speed automatic.</p></div>'
+'<div><h3>How big is the Gladiator bed?</h3><p>The steel bed is 5 feet long, 60.3 inches with the tailgate closed.</p></div>'
+'<div><h3>Can you lift my new Gladiator before you deliver it?</h3><p>Yes. Patriot Customs installs lifts, tires and wheels in-house before delivery.</p></div>'
+'<div><h3>Can I buy a Gladiator from Patriot if I live in another state?</h3><p>Yes. The whole deal can be done by phone, text and email, signed electronically and delivered to your door. You pay your home state&rsquo;s tax and register it where you live.</p></div>'
+'</div>'

+'<h2 class="s">Keep Going</h2>'
+'<div class="glx-go">'
+'<a href="/jeep-gladiator-research-hub">Gladiator research hub</a>'
+'<a href="/cars/all-jeep-gladiator-inventory">New and used Gladiators</a>'
+'<a href="/jeep-gladiator-towing-payload-tulsa-ok">Towing and payload</a>'
+'<a href="/jeep-gladiator-mojave-vs-rubicon-tulsa-ok">Mojave vs. Rubicon</a>'
+'<a href="/jeep-wrangler-lift-kit-guide-tulsa-ok">Jeep lift guide</a>'
+'<a href="/jeep-ram-lease-tulsa-ok">Jeep lease guide</a>'
+'<a href="/how-a-remote-car-deal-works">How a remote deal works</a>'
+'<a href="/finance-a-car-remotely">Financing from out of state</a>'
+'</div>'
+'</section>';

function place(){
  if(document.getElementById('gladiator-buyers-guide'))return true;
  var list=document.querySelector('[class*="vehiclesListContent"]');if(!list)return false;
  var cards=list.querySelectorAll('[aria-label="Vehicle Card"]');if(!cards.length)return false;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var box=document.createElement('div');box.innerHTML=H;var sec=box.firstChild;
  var at=cards.length>=24?cards[23]:cards[cards.length-1];
  var n=at;while(n.parentElement&&n.parentElement!==list)n=n.parentElement;
  if(n.nextSibling)list.insertBefore(sec,n.nextSibling);else list.appendChild(sec);
  var h1=document.querySelector('h1');if(h1&&/^PREVIEW/.test(h1.textContent))h1.textContent='New Jeep Gladiator for Sale in Tulsa, OK';
  return true;
}
var tries=0;(function go(){if(place()||++tries>60)return;setTimeout(go,250);})();
})();
