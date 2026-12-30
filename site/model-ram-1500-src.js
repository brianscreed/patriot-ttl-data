/* PTR model page content: New Ram 1500 (Tulsa 141). Built 12/29/2026.
   Puts the Ram 1500 buyer guide under the first page of trucks on the collection page.
   Approved by Brian 12/29/2026; live on /cars/new-ram-1500-trucks. */
(function(){
if(window.__ptrModel1500)return;window.__ptrModel1500=1;
var PATHS=/^\/cars\/new-ram-1500-trucks(-preview)?\/?$/;
if(!PATHS.test(location.pathname))return;
window.__ptrDelBtn='<a class="b" href="/cars/new-ram-1500-trucks">Shop New Ram 1500s</a><a class="b b2" href="/cars/used-ram-1500">Shop Used Ram 1500s</a>';
if(/[?&]page=([2-9]|\d\d)/.test(location.search))return;

var CSS='.p15{font-family:inherit;color:#1d2733;grid-column:1/-1;width:100%;box-sizing:border-box;margin:18px auto 26px;max-width:1100px}'
+'.p15 *{box-sizing:border-box}'
+'.p15-band{background:#0A3161;border-radius:12px;padding:34px 22px;margin:8px 0 22px;text-align:center}'
+'.p15-band h2{color:#fff;margin:0 0 12px;font-size:clamp(28px,5vw,42px);line-height:1.15}'
+'.p15-band p{color:#e8ecf4;max-width:760px;margin:0 auto 18px;font-size:17px;line-height:1.5}'
+'.p15-band a{display:inline-block;margin:6px;padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none;font-size:16px}'
+'.p15-band a.r{background:#D84022;color:#fff}.p15-band a.w{background:#fff;color:#0A3161}'
+'.p15 h2{font-size:24px;line-height:1.25;color:#0A3161;margin:28px 0 10px}'
+'.p15 h3{font-size:18px;line-height:1.3;color:#0A3161;margin:0 0 6px}'
+'.p15 p{font-size:16px;line-height:1.6;margin:0 0 12px}'
+'.p15 a{color:#C8102E;font-weight:700}'
+'.p15-eng{width:100%;border-collapse:collapse;font-size:15px;margin:6px 0 8px}'
+'.p15-eng th,.p15-eng td{border-bottom:1px solid #dde3ee;padding:9px 8px;text-align:left;vertical-align:top}'
+'.p15-eng th{background:#f3f6fa;color:#0A3161;font-weight:800}'
+'.p15-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}'
+'.p15-steps{counter-reset:s;list-style:none;padding:0;margin:4px 0 8px}'
+'.p15-steps li{counter-increment:s;position:relative;padding:0 0 12px 44px;font-size:16px;line-height:1.55}'
+'.p15-steps li:before{content:counter(s);position:absolute;left:0;top:0;width:30px;height:30px;border-radius:50%;background:#C8102E;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:15px}'
+'.p15-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(260px,calc((100% - 16px) / 2)),1fr));grid-auto-rows:1fr;gap:16px;margin:6px 0 10px}'
+'.p15-grid>div{background:#f6f8fb;border-left:5px solid #C8102E;border-radius:10px;padding:16px 18px}'
+'.p15-grid p{font-size:15px;margin:0}'
+'.p15-rv{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(260px,calc((100% - 16px) / 2)),1fr));grid-auto-rows:1fr;gap:16px;margin:6px 0 10px}'
+'.p15-rv>div{background:#fff;border:1px solid #dde3ee;border-radius:12px;padding:16px 18px}'
+'.p15-rv .st{color:#f5a623;font-size:18px;margin:0 0 6px}'
+'.p15-rv .who{font-size:14px;color:#5a6573;margin:8px 0 0}'
+'.p15-ce{display:flex;gap:16px;align-items:center;background:#f6f8fb;border-radius:12px;padding:16px 18px;margin:6px 0 10px}'
+'.p15-ce img{height:72px;width:auto;flex:0 0 auto}'
+'.p15-ce p{margin:0}'
+'.p15-faq details{border-bottom:1px solid #dde3ee;padding:12px 2px}'
+'.p15-faq summary{cursor:pointer;font-weight:800;color:#0A3161;font-size:17px;list-style:none}'
+'.p15-faq summary::-webkit-details-marker{display:none}'
+'.p15-faq summary:after{content:"+";float:right;color:#C8102E;font-size:22px;line-height:1}'
+'.p15-faq details[open] summary:after{content:"\\2212"}'
+'.p15-faq details p{margin:8px 0 0}'
+'.p15-links{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}'
+'.p15-links a{display:inline-block;border:1px solid #cfd8e5;border-radius:20px;padding:8px 14px;font-size:14px;color:#0A3161;text-decoration:none;background:#fff}'
+'.p15-cta{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0 4px}'
+'.p15-cta a{display:inline-block;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:800;font-size:15px;min-height:44px}'
+'.p15-cta .r{background:#C8102E;color:#fff}.p15-cta .w{background:#fff;color:#0A3161;border:2px solid #0A3161}'
+'@media(max-width:620px){.p15-band{padding:26px 16px}.p15 h2{font-size:21px}.p15-ce{flex-direction:column;align-items:flex-start}}';

var H=''
+'<section class="p15" id="ram-1500-buyers-guide" aria-label="Buying a Ram 1500 from Patriot">'
+'<div class="p15-band"><h2>Real Prices. Your Deal. Delivered Nationwide.</h2>'
+'<p>Patriot has sold thousands of vehicles to buyers in all 50 states and multiple countries. Here is how buying a Ram 1500 from us works without leaving home.</p>'
+'<a class="r" href="/prices-are-real">#PricesAreReal</a><a class="w" href="/ship-your-vehicle-to-your-door">#PatriotDelivers</a></div>'

+'<h2>Why Buy Your Ram 1500 From Patriot?</h2>'
+'<p>Half-ton trucks are some of the most shopped vehicles in America, and plenty of dealers price them the same way: a low number online that grows once you are in the chair. We post the price we will actually sell the truck for. Each one shows MSRP, our discount and every rebate as its own line, and our dealer fee is already in the advertised price. You do not have to trade in, you do not have to finance with us, and nobody is going to bolt on paint protection or nitrogen in the tires to make the deal work.</p>'
+'<p>You also get a bigger pick than one local lot carries. Our three stores share inventory, so the right cab, bed, engine and color is usually here even when your dealer back home has to &ldquo;locate one.&rdquo;</p>'

+'<h2>Which Ram 1500 Engine Fits How You Use It?</h2>'
+'<p>For 2027 Ram offers seven engine versions in the 1500. These are the five you will see most often, using Ram&rsquo;s published numbers for a properly equipped truck. The Rumble Bee family adds HEMI V8 options of its own.</p>'
+'<div class="p15-wrap"><table class="p15-eng"><thead><tr><th>Engine</th><th>Power</th><th>Max towing</th><th>Who it fits</th></tr></thead><tbody>'
+'<tr><td>3.6L Pentastar V6 with eTorque</td><td>305 hp</td><td>8,100 lbs</td><td>Work trucks and daily drivers. Highest payload in the lineup, up to 2,340 lbs.</td></tr>'
+'<tr><td>5.7L HEMI V8</td><td>395 hp, 410 lb-ft</td><td>11,470 lbs</td><td>Buyers who want the V8 sound and a proven engine for boats and campers.</td></tr>'
+'<tr><td>3.0L Hurricane twin-turbo I6</td><td>420 hp, 469 lb-ft</td><td>11,530 lbs</td><td>The heaviest towing in the half-ton lineup, with better highway mileage than the HEMI.</td></tr>'
+'<tr><td>3.0L Hurricane High-Output</td><td>More than any Silverado 1500, Sierra 1500 or Tundra</td><td>Varies by trim</td><td>Top trims and the RHO, for people who want the quickest truck in the lot.</td></tr>'
+'<tr><td>Supercharged 6.2L HEMI V8</td><td>777 hp</td><td>8,100 lbs (TRX SRT)</td><td>The TRX SRT and Rumble Bee SRT. Not a work truck. A toy you can haul a dirt bike with.</td></tr>'
+'</tbody></table></div>'
+'<p>Still choosing a trim? Tradesman and Express are honest work trucks, Big Horn and Warlock are where most families land, Rebel is the off-road pick, and Laramie, Limited, Longhorn and Tungsten move into leather and big screens. Our <a href="/ram-1500-research-hub">Ram 1500 research hub</a> goes trim by trim, and we answer the most common questions in <a href="/ram-1500-tradesman-vs-express-vs-big-horn-tulsa-ok">Tradesman vs. Express vs. Big Horn</a>, <a href="/ram-1500-warlock-vs-big-horn-tulsa-ok">Warlock vs. Big Horn</a>, <a href="/ram-1500-rho-vs-trx-tulsa-ok">RHO vs. TRX</a> and <a href="/ram-1500-5-7-vs-6-4-bed-tulsa-ok">5&rsquo;7&rdquo; vs. 6&rsquo;4&rdquo; bed</a>.</p>'

+'<h2>How #PricesAreReal Works on a Ram 1500</h2>'
+'<div class="p15-grid">'
+'<div><h3>The price is the price</h3><p>MSRP, our discount and each rebate are listed on the truck. The dealer fee is already included. What you see is what we sell it for.</p></div>'
+'<div><h3>No strings attached</h3><p>No required trade-in, no required dealer financing and no mandatory add-ons. Pay cash, use your own bank or credit union, or let us shop over 50 lenders for you.</p></div>'
+'<div><h3>Rebates, said plainly</h3><p>Most Ram rebates are national. A few depend on where you live or what you qualify for, so we confirm yours before you sign anything.</p></div>'
+'<div><h3>Independently verified</h3><p><a href="https://caredge.com/dealer/patriot-chrysler-dodge-jeep-ram--3831004751046276657" target="_blank" rel="noopener">CarEdge</a>, an independent car-buying service, has certified our pricing with an A grade and a 100/100 transparency score. <a href="https://caredge.com/dealer/patriot-chrysler-dodge-jeep-ram--3831004751046276657" target="_blank" rel="noopener">See our CarEdge profile</a>.</p></div>'
+'</div>'
+'<p>See the whole policy on our <a href="/prices-are-real">#PricesAreReal page</a>.</p>'

+'<h2>Buy a Ram 1500 Online, Start to Finish</h2>'
+'<ol class="p15-steps">'
+'<li><strong>Pick your truck.</strong> Ask for a live video walkaround or FaceTime and we will show you the exact truck, window sticker and all.</li>'
+'<li><strong>Build your deal.</strong> Patriot Build My Deal on every truck figures your estimated out-the-door price with your home state&rsquo;s taxes, title and registration, your trade, your payment and your delivery cost. You enter your contact info once.</li>'
+'<li><strong>Trade from home.</strong> Send photos and a short video of your current vehicle and we will give you a number. Our driver loads it on the trailer when he drops off your Ram, running or not.</li>'
+'<li><strong>Sign from your couch.</strong> Almost everything is signed electronically before the truck leaves our lot, and a real person on our team answers every question. Not a bot, not AI.</li>'
+'<li><strong>We bring it to you.</strong> Your Ram 1500 rides to your driveway on our own trailer, behind a Ram 3500 dually.</li>'
+'</ol>'
+'<div class="p15-cta"><a class="r" href="/build-my-deal">See How Build My Deal Works</a><a class="w" href="/how-a-remote-car-deal-works">How a Remote Deal Works</a></div>'

+'<h2>How Ram 1500 Delivery Works and What It Costs</h2>'
+'<p>We do not hand your truck to a broker. Our own insured drivers haul one vehicle at a time on an open steel car hauler, straight to your address. Most deliveries arrive in 2 to 5 days, depending on distance and weather. Delivery is included within 100 miles of our Tulsa store. Farther than that, the price depends on the distance and how fast you need it, and you can see your exact number for your ZIP code before you ever talk to us. We deliver in all 50 states, and a real person on our team quotes Alaska and Hawaii.</p>'
+'<div id="ptr-del-zip"><h3>What Will Delivery Cost?</h3><p>Enter your home ZIP code and see your delivery price in seconds. No name, no phone number, no email.</p></div>'
+'<p>Live in one of the states we deliver to most? See our delivery pages for <a href="/vehicle-delivery-texas">Texas</a>, <a href="/vehicle-delivery-kansas">Kansas</a>, <a href="/vehicle-delivery-arkansas">Arkansas</a>, <a href="/vehicle-delivery-missouri">Missouri</a>, <a href="/vehicle-delivery-illinois">Illinois</a>, <a href="/vehicle-delivery-colorado">Colorado</a> and <a href="/vehicle-delivery-new-mexico">New Mexico</a>.</p>'
+'<div class="ptr-stx" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(max(200px,calc((100% - 30px) / 4)),1fr));grid-auto-rows:1fr;gap:10px;margin:12px 0 8px"><a href="/vehicle-delivery-arkansas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#0A3161;color:#fff;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Ram 1500 Delivery to Arkansas</a><a href="/vehicle-delivery-texas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#0A3161;color:#fff;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Ram 1500 Delivery to Texas</a><a href="/vehicle-delivery-kansas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#0A3161;color:#fff;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Ram 1500 Delivery to Kansas</a><a href="/vehicle-delivery-missouri" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#0A3161;color:#fff;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Ram 1500 Delivery to Missouri</a><a href="/vehicle-delivery-colorado" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#0A3161;color:#fff;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Ram 1500 Delivery to Colorado</a><a href="/vehicle-delivery-new-mexico" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#0A3161;color:#fff;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Ram 1500 Delivery to New Mexico</a><a href="/vehicle-delivery-illinois" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#0A3161;color:#fff;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Ram 1500 Delivery to Illinois</a><a href="/delivery-included-okc-metro" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#0A3161;color:#fff;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Included in the OKC Metro</a></div>'

+'<h2>You Pay Your Home State&rsquo;s Tax, Not Oklahoma&rsquo;s</h2>'
+'<p>If you live outside Oklahoma, you pay sales tax, title and registration where you live, the same as if you bought from a dealer down the street. Build My Deal estimates it from your ZIP code, so the number you see already reflects your state.</p>'
+'<div id="ptr-tax-zip"><h3>What Taxes Will You Pay?</h3><p>Enter your home ZIP code to see your state&rsquo;s rules and an estimate of your tax, title and registration.</p></div>'

+'<h2>Want It Leveled or Lifted Before It Ships?</h2>'
+'<p>Patriot Customs, our in-house shop, can level or lift your Ram 1500 and add wheels and tires before it leaves. The work is done and aligned by our own technicians, so the truck shows up finished. See <a href="/cars/customs">lifted trucks in stock</a> or our <a href="/lifted-trucks-shipped-to-your-door">lifted truck delivery page</a>.</p>'

+'<h2>From Truck Buyers Outside Oklahoma</h2>'
+'<div class="p15-rv">'
+'<div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;I was in the market for a Ram Rebel and being from Texas I shopped vehicles at all of the local dealerships and even went to Houston&hellip; The price was better than every dealership I went to.&rdquo;</p><p class="who">Kent H., Texas &middot; Google review</p></div>'
+'<div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;Outstanding text-only purchase and then they delivered and picked up my trade in 250 miles away. Effortless. Friendly. Great deal.&rdquo;</p><p class="who">trodger &middot; DealerRater review</p></div>'
+'<div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;I bought my truck from them from Texas because no one had the features that I wanted locally&hellip; they also delivered my truck and took my trade in without having to leave my house.&rdquo;</p><p class="who">Mahmoud A., Texas &middot; Google review</p></div>'
+'<div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;We are from Louisiana. We saw the truck online, called, put down a deposit and flew in&hellip; Once we got to the dealership, the truck was waiting in the front door.&rdquo;</p><p class="who">Kasey, Louisiana &middot; DealerRater review</p></div>'
+'</div>'
+'<p>Read more on our <a href="/car-delivery-reviews">delivery reviews page</a>.</p>'

+'<h2>Ram 1500 Questions We Hear Most</h2>'
+'<div class="p15-faq">'
+'<details><summary>Can I buy a Ram 1500 from you if I live in another state?</summary><p>Yes. You can do the whole deal by phone, text and email, sign electronically and have the truck delivered by our own driver. You never have to come to Tulsa.</p></details>'
+'<details><summary>Does the advertised price include your dealer fee?</summary><p>Yes. Every advertised price already includes our dealer fee. You do not need to trade in or finance with us to get it, and there are no mandatory add-ons.</p></details>'
+'<details><summary>Which Ram 1500 tows the most?</summary><p>A properly equipped Ram 1500 with the 3.0L Hurricane twin-turbo tows up to 11,530 pounds, and the 5.7L HEMI V8 tows up to 11,470. Tell us what you pull and we will find a truck with the right axle ratio and tow package.</p></details>'
+'<details><summary>How long does Ram 1500 delivery take?</summary><p>Most deliveries arrive in 2 to 5 days after your paperwork is signed. Distance and weather can add time, and we keep you updated the whole way.</p></details>'
+'<details><summary>Can I trade in my truck without bringing it to Tulsa?</summary><p>Yes. Send photos and a short video and we will give you a number. Our driver picks up your trade when he delivers your Ram 1500, whether it runs or not.</p></details>'
+'<details><summary>Will I be charged Oklahoma sales tax?</summary><p>No. If you register the truck in another state, you pay that state&rsquo;s tax, title and registration. Build My Deal estimates it from your ZIP code.</p></details>'
+'</div>'

+'<h2>Keep Shopping</h2>'
+'<div class="p15-links"><a href="/cars/all-ram-1500-inventory">New &amp; Used Ram 1500</a><a href="/cars/used-ram-1500">Used Ram 1500</a><a href="/cars/new-ram-1500-rho-trx">Ram 1500 RHO &amp; TRX</a><a href="/cars/new-ram-1500-warlock-and-big-horn">Warlock &amp; Big Horn</a><a href="/cars/new-2500s">New Ram 2500</a><a href="/finance-a-car-remotely">Finance From Out of State</a><a href="/ship-your-vehicle-to-your-door">Patriot Delivers</a></div>'
+'</section>';

function place(){
  if(document.getElementById('ram-1500-buyers-guide'))return true;
  var list=document.querySelector('[class*="vehiclesListContent"]');
  if(!list)return false;
  var cards=list.querySelectorAll('[aria-label="Vehicle Card"]');
  if(!cards.length)return false;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var box=document.createElement('div');box.innerHTML=H;var sec=box.firstChild;
  var at=cards.length>=24?cards[23]:cards[cards.length-1];
  /* the card element may be wrapped; insert after its direct child of the list */
  var n=at;while(n.parentElement&&n.parentElement!==list)n=n.parentElement;
  if(n.nextSibling)list.insertBefore(sec,n.nextSibling);else list.appendChild(sec);
  var h1=document.querySelector('h1');if(h1&&/^PREVIEW/.test(h1.textContent))h1.textContent='New Ram 1500 for Sale in Tulsa, OK';
  document.dispatchEvent(new CustomEvent('ptr:content-added'));
  return true;
}
var tries=0;(function go(){if(place()||++tries>60)return;setTimeout(go,250);})();
})();
