/* PTR model page content: New Jeep Cherokee (Tulsa 141). Built 12/30/2026.
   Written for the Cherokee shopper: a hybrid that is still a Jeep. Range and mpg, the seven-trim lineup,
   Trailhawk hardware, cargo, and how out-of-state buyers get one delivered. Preview first, Brian approves
   before live. Runs on the preview URL only until approved. */
(function(){
if(window.__ptrModelCH)return;window.__ptrModelCH=1;
if(!/^\/cars\/new-jeep-cherokee-preview\/?$/.test(location.pathname))return;
window.__ptrDelBtn='<a class="b" href="/cars/new-jeep-cherokee">Shop New Cherokees</a><a class="b b2" href="/cars/new-jeep">Shop All New Jeeps</a>';
if(/[?&]page=([2-9]|\d\d)/.test(location.search))return;

var L=function(h,t){return '<a href="'+h+'">'+t+'</a>';};
var CSS='.chx{font-family:inherit;color:#20252b;grid-column:1/-1;width:100%;max-width:1100px;margin:18px auto 28px;box-sizing:border-box}'
+'.chx *{box-sizing:border-box}'
+'.chx-hero{display:grid;grid-template-columns:1.3fr 1fr;gap:0;border-radius:14px;overflow:hidden;margin:8px 0 26px}'
+'.chx-hero>div:first-child{background:#0A3161;padding:30px 26px}.chx-hero>div:last-child{background:#C8102E;padding:30px 22px;display:flex;flex-direction:column;justify-content:center;text-align:center}'
+'.chx-hero h2{color:#fff;margin:0 0 10px;font-size:clamp(26px,4.4vw,38px);line-height:1.15}'
+'.chx-hero p{color:#e8ecf4;margin:0 0 14px;font-size:16.5px;line-height:1.5}'
+'.chx-hero b.big{display:block;color:#fff;font-size:58px;line-height:1}.chx-hero span{display:block;color:#ffe3dc;font-size:15px;margin:6px 0 0}'
+'.chx-hero a{display:inline-block;margin:6px 8px 0 0;padding:11px 20px;border-radius:8px;font-weight:700;text-decoration:none;font-size:15.5px;background:#fff;color:#0A3161}'
+'.chx h2.s{font-size:25px;line-height:1.25;color:#0A3161;margin:36px 0 10px;padding-left:14px;border-left:6px solid #C8102E}'
+'.chx p{font-size:16px;line-height:1.62;margin:8px 0 12px}'
+'.chx a{color:#C8102E;font-weight:700}'
+'.chx-fx{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:12px;margin:12px 0}'
+'.chx-fx>div{border:2px solid #d6dde8;border-radius:12px;padding:16px;display:flex;flex-direction:column;background:#fff}'
+'.chx-fx b{font-size:30px;line-height:1;color:#C8102E}.chx-fx small{display:block;font-size:12.5px;color:#5a6573;text-transform:uppercase;letter-spacing:.04em;margin:4px 0 8px}.chx-fx p{font-size:14.5px;margin:0}'
+'.chx-tb{width:100%;border-collapse:collapse;margin:8px 0;font-size:15px}'
+'.chx-tb th,.chx-tb td{padding:11px 12px;text-align:left;border-bottom:1px solid #d6dde8;vertical-align:top}'
+'.chx-tb th{background:#0A3161;color:#fff}.chx-tb tr:nth-child(even) td{background:#f6f8fb}.chx-tb td:first-child{font-weight:700;color:#0A3161;white-space:nowrap}'
+'.chx-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}'
+'.chx-th{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:12px;margin:12px 0}'
+'.chx-th>div{background:#20252b;color:#e8ecf4;border-radius:12px;padding:16px;display:flex;flex-direction:column}'
+'.chx-th b{font-size:26px;color:#fff;line-height:1.1}.chx-th span{font-size:14px;margin-top:6px;line-height:1.4}'
+'.chx-st{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:10px;margin:12px 0}'
+'.chx-st a{display:flex;align-items:center;justify-content:center;text-align:center;border:2px solid #0A3161;border-radius:10px;padding:14px 10px;text-decoration:none;color:#0A3161;font-size:15px;background:#fff}'
+'.chx-faq details{border-bottom:1px solid #d6dde8;padding:12px 4px}'
+'.chx-faq summary{cursor:pointer;font-weight:700;font-size:17px;color:#0A3161}'
+'.chx-faq details p{margin:8px 0 0;font-size:15.5px}'
+'.chx-go{columns:2;column-gap:28px;margin:8px 0;padding-left:20px}.chx-go li{margin:0 0 8px;font-size:15.5px}'
+'.chx-rv{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:14px;margin:12px 0}.chx-rv>div{border:2px solid #d6dde8;border-top:5px solid #0A3161;border-radius:12px;padding:16px 18px;background:#fff}.chx-rv .st{color:#f5a623;font-size:17px;margin:0 0 6px}.chx-rv p{font-size:15.5px;margin:0 0 10px}.chx-rv span{font-size:13.5px;color:#5a6573}@media(max-width:860px){.chx-rv{grid-template-columns:1fr}}'
+'@media(max-width:860px){.chx-fx,.chx-st{grid-template-columns:1fr 1fr}.chx-th{grid-template-columns:1fr 1fr}}'
+'@media(max-width:640px){.chx-hero{grid-template-columns:1fr}.chx-th{grid-template-columns:1fr}.chx-go{columns:1}}';

var ST=[['arkansas','Arkansas'],['texas','Texas'],['kansas','Kansas'],['missouri','Missouri'],['colorado','Colorado'],['new-mexico','New Mexico'],['illinois','Illinois']];
var stTiles=ST.map(function(s){return '<a href="/vehicle-delivery-'+s[0]+'">Cherokee Delivery to '+s[1]+'</a>';}).join('')+'<a href="/delivery-included-okc-metro">Included in the OKC Metro</a>';

var H=''
+'<section class="chx" id="cherokee-buyers-guide" aria-label="Buying a Jeep Cherokee from Patriot">'
+'<div class="chx-hero"><div><h2>A Hybrid That&rsquo;s Still a Jeep</h2>'
+'<p>The Cherokee is back with a turbo hybrid, standard 4x4 and room for real gear. Pick the trim you want, see the real price on the exact SUV, and have it delivered to your driveway anywhere in the United States.</p>'
+'<a href="/prices-are-real">#PricesAreReal</a><a href="/ship-your-vehicle-to-your-door">#PatriotDelivers</a></div>'
+'<div><b class="big">500+</b><span>miles of total driving range on a tank, per Jeep (non-Trailhawk models)</span></div></div>'

+'<p><strong>The 2027 Jeep Cherokee</strong> is a two-row, five-seat SUV with a 1.6L turbocharged hybrid making 210 combined horsepower, standard 4x4, up to 3,500 pounds of towing and 68.3 cubic feet of cargo space. Jeep rates it at up to 37 mpg combined. It comes in seven trims, from the Cherokee and Laredo to the Overland and the Trail Rated Trailhawk. Patriot Chrysler Dodge Jeep Ram of Tulsa lists every Cherokee with its real price and delivers to all 50 states.</p>'

+'<h2 class="s">The Cherokee at a Glance</h2>'
+'<div class="chx-fx">'
+'<div><b>37</b><small>mpg combined</small><p>Up to 39 city and 35 highway, Jeep&rsquo;s estimate for non-Trailhawk models. No plugging in.</p></div>'
+'<div><b>210</b><small>combined horsepower</small><p>1.6L turbo four-cylinder plus electric motors, with 230 lb-ft of torque.</p></div>'
+'<div><b>3,500</b><small>lbs of towing</small><p>When properly equipped, enough for a small camper or a bass boat.</p></div>'
+'<div><b>68.3</b><small>cu ft of cargo</small><p>With the rear seat folded, and 33.6 cu ft behind it.</p></div>'
+'</div>'
+'<p>Every trim has standard 4x4, a 10.25-inch digital cluster and a 12.3-inch touchscreen. Trying to decide between this and a bigger Jeep? See <a href="/jeep-cherokee-vs-grand-cherokee-tulsa-ok">Cherokee vs. Grand Cherokee</a>, or go smaller with <a href="/jeep-cherokee-vs-compass-tulsa-ok">Cherokee vs. Compass</a>.</p>'

+'<h2 class="s">Seven Trims for 2027</h2>'
+'<div class="chx-wrap"><table class="chx-tb"><thead><tr><th>Trim</th><th>What it adds</th></tr></thead><tbody>'
+'<tr><td>Cherokee</td><td>The hybrid powertrain, standard 4x4 and the big screens at the lowest price.</td></tr>'
+'<tr><td>Laredo</td><td>Heated front seats and an 8-way power driver&rsquo;s seat.</td></tr>'
+'<tr><td>Laredo Altitude</td><td>New for 2027: 18-inch gloss black wheels, gloss black trim and leatherette seats with suede inserts.</td></tr>'
+'<tr><td>Limited</td><td>Leatherette seats, heated front seats and a power liftgate.</td></tr>'
+'<tr><td>Limited Altitude</td><td>New for 2027: the Limited with 18-inch gloss black wheels, gloss black accents and a black roof.</td></tr>'
+'<tr><td>Overland</td><td>The top comfort trim, on 20-inch aluminum wheels.</td></tr>'
+'<tr><td>Trailhawk</td><td>New for 2027: the Trail Rated Cherokee, with the hardware below.</td></tr>'
+'</tbody></table></div>'
+'<p>Comparing the core trims? Read <a href="/blog/jeep-cherokee-laredo-vs-limited-vs-overland-owasso-ok">Laredo vs. Limited vs. Overland</a> and our <a href="/blog/2026-2027-jeep-cherokee-trims-tulsa">2026 and 2027 Cherokee trim guide</a>.</p>'

+'<h2 class="s">Trailhawk: Built for the Dirt</h2>'
+'<p>The Trailhawk swaps the standard 4x4 system for Jeep Active Drive II, with a two-speed transfer case, a 37.5:1 crawl ratio and an electronically locking rear axle. It sits on a 1-inch lift with skid plates, red recovery hooks and all-terrain tires.</p>'
+'<div class="chx-th">'
+'<div><b>9.0&Prime;</b><span>ground clearance</span></div>'
+'<div><b>28.8&deg; / 31.8&deg;</b><span>approach and departure angles</span></div>'
+'<div><b>24&Prime;</b><span>water fording depth</span></div>'
+'</div>'
+'<p>Jeep rates the Trailhawk at 31 mpg combined. It needs its trailering package to reach the 3,500-pound tow rating.</p>'

+'<h2 class="s">The Price on the Screen Is the Price</h2>'
+'<p>Every Cherokee here shows MSRP, our discount and each rebate on its own line, and our dealer fee is already inside the number. You don&rsquo;t need to trade in or finance with us to get it, and <a href="https://caredge.com/dealer/patriot-chrysler-dodge-jeep-ram--3831004751046276657" target="_blank" rel="noopener">CarEdge</a> graded our pricing transparency an A with a perfect 100 out of 100.</p>'
+'<p>Live outside Oklahoma? You pay your own state&rsquo;s tax and register it at home. Build My Deal estimates it from your ZIP code.</p>'
+'<div id="ptr-tax-zip"><h3>What Taxes Will You Pay?</h3><p>Enter your home ZIP code to see your state&rsquo;s rules and an estimate of your tax, title and registration.</p></div>'

+'<h2 class="s">Jeep Cherokee Delivered to Your Door</h2>'
+'<p>Buy your Cherokee by phone, text and email, sign electronically, and one of our drivers brings it to your driveway, usually in 2 to 5 days. Delivery is included within 100 miles of our Tulsa store and across the Oklahoma City metro, and we deliver to all 50 states. A real person on our team quotes Alaska and Hawaii.</p>'
+'<div id="ptr-del-zip"><h3>What Will Delivery Cost?</h3><p>Enter your ZIP code and see your delivery price in seconds. No name, phone number or email.</p></div>'
+'<p>Each state page explains taxes, title and registration where you live:</p>'
+'<div class="chx-st">'+stTiles+'</div>'
+'<p>See what other buyers say on our <a href="/car-delivery-reviews">delivery reviews</a> page, or read <a href="/how-a-remote-car-deal-works">how a remote deal works</a>.</p>'

+'<h2 class="s">What Buyers Say About Patriot</h2>'
+'<div class="chx-rv"><div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;Thank you Tyjun Brown for being very patient and helpful in locating our brand new Jeep Cherokee.&rdquo;</p><span>joeallendoty57 &middot; DealerRater</span></div><div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;I live in Wichita, KS so I had to do all of my negotiating over the phone to make the process at the dealer quick and easy. The staff were all outstanding&hellip;&rdquo;</p><span>Kyle K. &middot; Google review</span></div><div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;Worked with Micah by phone to arrange this purchase (we live in Missouri) before coming to the dealership. I must say Micah made this a seamless transaction.&rdquo;</p><span>Dwayne H. &middot; Google review</span></div></div>'

+'<h2 class="s">Cherokee Questions</h2>'
+'<div class="chx-faq">'
+'<details><summary>Is the 2027 Jeep Cherokee a hybrid?</summary><p>Yes. Every 2027 Cherokee uses a 1.6L turbocharged four-cylinder hybrid with 210 combined horsepower. It charges itself, so there is nothing to plug in.</p></details>'
+'<details><summary>What gas mileage does the 2027 Cherokee get?</summary><p>Jeep estimates up to 39 mpg city, 35 highway and 37 combined on non-Trailhawk models, with more than 500 miles of total range. The Trailhawk is rated at 31 mpg combined.</p></details>'
+'<details><summary>Is the Jeep Cherokee four-wheel drive?</summary><p>Yes. 4x4 is standard on every trim. Most use Jeep Active Drive I, and the Trailhawk uses Active Drive II with a two-speed transfer case and a locking rear axle.</p></details>'
+'<details><summary>How much can the 2027 Cherokee tow?</summary><p>Up to 3,500 pounds when properly equipped.</p></details>'
+'<details><summary>How much cargo space does the Cherokee have?</summary><p>33.6 cubic feet behind the rear seat and 68.3 cubic feet with it folded.</p></details>'
+'<details><summary>Can I buy a Cherokee from Patriot if I live in another state?</summary><p>Yes. The whole deal can be done by phone, text and email, signed electronically and delivered to your door in any of the 50 states. You pay your home state&rsquo;s tax and register it where you live.</p></details>'
+'</div>'

+'<h2 class="s">Keep Researching</h2>'
+'<ul class="chx-go">'
+'<li>'+L('/2027-jeep-cherokee-owasso-ok','2027 Jeep Cherokee overview')+'</li>'
+'<li>'+L('/blog/2026-2027-jeep-cherokee-trims-tulsa','Cherokee trim guide')+'</li>'
+'<li>'+L('/jeep-cherokee-vs-grand-cherokee-tulsa-ok','Cherokee vs. Grand Cherokee')+'</li>'
+'<li>'+L('/jeep-cherokee-vs-compass-tulsa-ok','Cherokee vs. Compass')+'</li>'
+'<li>'+L('/car-shipping-faq','Delivery FAQ')+'</li>'
+'<li>'+L('/finance-a-car-remotely','Financing from out of state')+'</li>'
+'<li>'+L('/jeep-ram-lease-tulsa-ok','Lease guide')+'</li>'
+'<li>'+L('/build-my-deal','Build My Deal')+'</li>'
+'</ul>'
+'</section>';

function place(){
  if(document.getElementById('cherokee-buyers-guide'))return true;
  var list=document.querySelector('[class*="vehiclesListContent"]');if(!list)return false;
  var cards=list.querySelectorAll('[aria-label="Vehicle Card"]');if(!cards.length)return false;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var box=document.createElement('div');box.innerHTML=H;var sec=box.firstChild;
  var at=cards.length>=24?cards[23]:cards[cards.length-1];
  var n=at;while(n.parentElement&&n.parentElement!==list)n=n.parentElement;
  if(n.nextSibling)list.insertBefore(sec,n.nextSibling);else list.appendChild(sec);
  var h1=document.querySelector('h1');if(h1&&/^PREVIEW/.test(h1.textContent))h1.textContent='New 2027 Jeep Cherokee for Sale in Tulsa, OK';
  return true;
}
var tries=0;(function go(){if(place()||++tries>60)return;setTimeout(go,250);})();
})();
