/* PTR model page content: New Jeep Grand Cherokee (Tulsa 141). Built 12/29/2026.
   Written for the family SUV shopper: which of the trims, which engine, two rows or three,
   and how to buy one from out of state. Preview first, Brian approves before live. */
(function(){
if(window.__ptrModelGC)return;window.__ptrModelGC=1;
if(!/^\/cars\/new-grand-cherokees(-preview)?\/?$/.test(location.pathname))return;
window.__ptrDelBtn='<a class="b" href="/cars/new-grand-cherokees">Shop New Grand Cherokees</a><a class="b b2" href="/cars/all-jeep-grand-cherokee-inventory">Shop New &amp; Used Grand Cherokees</a>';
if(/[?&]page=([2-9]|\d\d)/.test(location.search))return;

var CSS='.gcx{font-family:inherit;color:#20252b;grid-column:1/-1;width:100%;max-width:1100px;margin:18px auto 28px;box-sizing:border-box}'
+'.gcx *{box-sizing:border-box}'
+'.gcx-hero{background:#0A3161;border-radius:12px;padding:34px 22px;margin:8px 0 26px;text-align:center}'
+'.gcx-hero h2{color:#fff;margin:0 0 12px;font-size:clamp(28px,5vw,42px);line-height:1.15}'
+'.gcx-hero p{color:#e8ecf4;max-width:760px;margin:0 auto 18px;font-size:17px;line-height:1.5}'
+'.gcx-hero a{display:inline-block;margin:6px;padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none;font-size:16px}'
+'.gcx-hero a.r{background:#D84022;color:#fff}.gcx-hero a.w{background:#fff;color:#0A3161}'
+'.gcx h2.s{font-size:24px;line-height:1.25;color:#0A3161;margin:34px 0 10px;padding:0 0 8px;border-bottom:3px solid #C8102E}'
+'.gcx p{font-size:16px;line-height:1.62;margin:8px 0 12px}'
+'.gcx a{color:#C8102E;font-weight:700}'
+'.gcx-tr{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(260px,calc((100% - 36px) / 3)),1fr));grid-auto-rows:1fr;gap:18px;margin:10px 0}'
+'.gcx-tr>div{background:#f3f5f8;border-radius:12px;padding:18px;border-top:6px solid #0A3161}'
+'.gcx-tr>div:nth-child(2){border-top-color:#5b6b3a}.gcx-tr>div:nth-child(3){border-top-color:#C8102E}'
+'.gcx-tr h3{margin:0 0 4px;font-size:19px;color:#0A3161}'
+'.gcx-tr .t{font-size:14px;font-weight:700;color:#5a6573;margin:0 0 8px;text-transform:uppercase;letter-spacing:.03em}'
+'.gcx-tr p{font-size:15px;margin:0 0 8px}'
+'.gcx-en{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:10px 0}'
+'.gcx-en>div{border:2px solid #d6dde8;border-radius:12px;padding:16px 18px}'
+'.gcx-en h3{margin:0 0 10px;font-size:18px;color:#0A3161}'
+'.gcx-bar{font-size:14px;margin:6px 0}.gcx-bar i{display:block;height:12px;border-radius:6px;background:#0A3161;margin-top:3px}'
+'.gcx-en>div:last-child .gcx-bar i{background:#C8102E}'
+'.gcx-en p{font-size:15px;margin:10px 0 0}'
+'.gcx-rw{width:100%;border-collapse:collapse;margin:8px 0;font-size:15px}'
+'.gcx-rw th,.gcx-rw td{padding:11px 12px;border-bottom:1px solid #d6dde8;text-align:left;vertical-align:top}'
+'.gcx-rw th{background:#0A3161;color:#fff;font-size:15px}.gcx-rw td:first-child{font-weight:700;color:#0A3161;width:28%}'
+'.gcx-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}'
+'.gcx-ck{list-style:none;margin:10px 0;padding:0;columns:2;column-gap:28px}'
+'.gcx-ck li{break-inside:avoid;position:relative;padding:0 0 12px 30px;font-size:15.5px;line-height:1.5}'
+'.gcx-ck li:before{content:"\\2713";position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;background:#C8102E;color:#fff;font-size:13px;font-weight:800;text-align:center;line-height:22px}'
+'.gcx-rv{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(260px,calc((100% - 36px) / 3)),1fr));grid-auto-rows:1fr;gap:18px;margin:10px 0}'
+'.gcx-rv>div{background:#fff;border:1px solid #d6dde8;border-radius:12px;padding:18px}'
+'.gcx-rv p{font-size:15.5px;font-style:italic;margin:0 0 10px}.gcx-rv span{font-size:13.5px;color:#5a6573}'
+'.gcx-faq details{border-bottom:1px solid #d6dde8;padding:12px 2px}'
+'.gcx-faq summary{cursor:pointer;font-weight:700;font-size:17px;color:#0A3161}'
+'.gcx-faq details p{margin:8px 0 0;font-size:15.5px}'
+'.gcx-go{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(220px,calc((100% - 36px) / 4)),1fr));grid-auto-rows:1fr;gap:12px;margin:8px 0}'
+'.gcx-go a{display:flex;align-items:center;border:2px solid #0A3161;border-radius:10px;padding:14px;color:#0A3161;text-decoration:none;font-size:15px}'
+'@media(max-width:760px){.gcx-en{grid-template-columns:1fr}.gcx-ck{columns:1}.gcx-hero{padding:26px 16px}}';

var H=''
+'<section class="gcx" id="grand-cherokee-buyers-guide" aria-label="Buying a Jeep Grand Cherokee from Patriot">'
+'<div class="gcx-hero"><h2>Ten Trims, Two Engines, One Real Price</h2>'
+'<p>The 2027 Grand Cherokee comes in more versions than any year before it. Find the one that fits your family, see the real price on the exact SUV, and have it delivered to your driveway anywhere in the United States.</p>'
+'<a class="r" href="/prices-are-real">#PricesAreReal</a><a class="w" href="/ship-your-vehicle-to-your-door">#PatriotDelivers</a></div>'

+'<h2 class="s">Which Grand Cherokee Fits You?</h2>'
+'<p>For 2027 Jeep added the Laredo Upland and brought back the Trailhawk and Overland, so the lineup now runs from the Laredo to the Summit. Most shoppers land in one of three groups.</p>'
+'<div class="gcx-tr">'
+'<div><h3>Everyday Driver</h3><div class="t">Laredo &middot; Laredo X &middot; Laredo Altitude</div><p>The value end of the lineup. The Laredo and Laredo X use the 3.6L Pentastar V6, and a 10.1-inch touchscreen is now standard on both. The Laredo Altitude steps up to the Hurricane 4 Turbo and adds blacked-out styling.</p></div>'
+'<div><h3>Off the Pavement</h3><div class="t">Laredo Upland &middot; Trailhawk</div><p>The Upland adds 18-inch wheels on all-terrain tires and dark trim at a lower price than the Trailhawk. The Trail Rated Trailhawk has 11.4 inches of ground clearance and a 30.3-degree departure angle, best in its class.</p></div>'
+'<div><h3>Comfort and Luxury</h3><div class="t">Limited &middot; Limited Altitude &middot; Limited Reserve &middot; Overland &middot; Summit</div><p>Leather, 20-inch wheels and more standard tech as you climb. The returning Overland has Nappa leather with heated and ventilated front seats and heated rear seats, and the Summit tops the lineup.</p></div>'
+'</div>'
+'<p>Want the trim-by-trim details? Compare the <a href="/jeep-grand-cherokee-laredo-vs-limited-tulsa-ok">Laredo and Limited</a> or see every trim in our <a href="/jeep-grand-cherokee-research-hub">Grand Cherokee research hub</a>.</p>'

+'<h2 class="s">Pentastar V6 or Hurricane 4 Turbo?</h2>'
+'<div class="gcx-en">'
+'<div><h3>3.6L Pentastar V6</h3>'
+'<div class="gcx-bar">293 horsepower<i style="width:90%"></i></div>'
+'<div class="gcx-bar">260 lb-ft of torque<i style="width:78%"></i></div>'
+'<div class="gcx-bar">Up to 6,200 lbs towing<i style="width:100%"></i></div>'
+'<p>Standard on the Laredo and Laredo X. A proven engine Stellantis has used since 2011, and the less expensive way into a Grand Cherokee.</p></div>'
+'<div><h3>2.0L Hurricane 4 Turbo</h3>'
+'<div class="gcx-bar">324 horsepower<i style="width:100%"></i></div>'
+'<div class="gcx-bar">332 lb-ft of torque<i style="width:100%"></i></div>'
+'<div class="gcx-bar">Up to 6,200 lbs towing<i style="width:100%"></i></div>'
+'<p>Standard from the Laredo Altitude up. It makes 31 more horsepower and 72 more lb-ft than the V6, and you feel the extra torque pulling away from a light or merging onto the highway.</p></div>'
+'</div>'
+'<p>Either engine tows up to 6,200 pounds when properly equipped, the most in its class, so a boat or camper does not decide this for you. Our <a href="/jeep-grand-cherokee-towing-guide-tulsa-ok">Grand Cherokee towing guide</a> covers hitches and trailer weights. The 4xe plug-in hybrid is no longer sold new.</p>'

+'<h2 class="s">Two Rows or Three?</h2>'
+'<div class="gcx-wrap"><table class="gcx-rw"><thead><tr><th></th><th>Grand Cherokee</th><th>Grand Cherokee L</th></tr></thead><tbody>'
+'<tr><td>Seats</td><td>5</td><td>6 or 7</td></tr>'
+'<tr><td>Size</td><td>Easier to park and garage</td><td>More than 11 inches longer</td></tr>'
+'<tr><td>Cargo behind the last row</td><td>A full cargo area behind row two</td><td>About 17 cubic feet behind the third row</td></tr>'
+'<tr><td>Engines</td><td>V6 or Hurricane 4 Turbo</td><td>V6 or Hurricane 4 Turbo</td></tr>'
+'<tr><td>Shop it</td><td><a href="/cars/new-grand-cherokees">New Grand Cherokees</a></td><td><a href="/cars/new-grand-cherokee-l">New Grand Cherokee L</a></td></tr>'
+'</tbody></table></div>'
+'<p>If car seats are part of the decision, see how they fit in our <a href="/jeep-grand-cherokee-l-car-seats-third-row-tulsa-ok">Grand Cherokee L third-row guide</a>, or read the full <a href="/jeep-grand-cherokee-vs-grand-cherokee-l-tulsa-ok">Grand Cherokee vs. Grand Cherokee L</a> comparison.</p>'

+'<h2 class="s">Buying a Family SUV From Another State</h2>'
+'<p>You should know exactly what you are getting before anyone signs anything. Here is what you get from us first.</p>'
+'<ul class="gcx-ck">'
+'<li>A live video walkaround of the exact Grand Cherokee, inside and out, with the window sticker.</li>'
+'<li>The real price, with MSRP, our discount and each rebate on its own line and our dealer fee already included.</li>'
+'<li>Your total from Build My Deal with your home state&rsquo;s tax, title and registration, not Oklahoma&rsquo;s.</li>'
+'<li>A value for your trade from photos and a short video.</li>'
+'<li>Financing from our lenders or your own bank or credit union, with no need to finance with us to get our price.</li>'
+'<li>Paperwork you sign electronically from home.</li>'
+'</ul>'
+'<p>Our pricing is independently verified: <a href="https://caredge.com/dealer/patriot-chrysler-dodge-jeep-ram--3831004751046276657" target="_blank" rel="noopener">CarEdge</a> certified it with an A grade and a 100/100 transparency score.</p>'
+'<div id="ptr-tax-zip"><h3>What Taxes Will You Pay?</h3><p>Enter your home ZIP code to see your state&rsquo;s rules and an estimate of your tax, title and registration.</p></div>'

+'<h2 class="s">Delivered to Your Driveway</h2>'
+'<p>Delivery is included within 100 miles of our Tulsa store, and we deliver to all 50 states. Our own insured driver brings your Grand Cherokee on our trailer, walks you through it in your driveway and can take your trade back with him. Most deliveries arrive in 2 to 5 days, and a real person on our team quotes Alaska and Hawaii.</p>'
+'<div id="ptr-del-zip"><h3>What Will Delivery Cost?</h3><p>Enter your ZIP code and see your delivery price in seconds. No name, phone number or email.</p></div>'
+'<p>Grand Cherokees from our lot go home with families in <a href="/vehicle-delivery-arkansas">Arkansas</a>, <a href="/vehicle-delivery-texas">Texas</a>, <a href="/vehicle-delivery-kansas">Kansas</a>, <a href="/vehicle-delivery-missouri">Missouri</a>, <a href="/vehicle-delivery-new-mexico">New Mexico</a>, <a href="/vehicle-delivery-colorado">Colorado</a> and <a href="/vehicle-delivery-illinois">Illinois</a>, and our state pages explain how registration works where you live.</p>'
+'<div class="ptr-stx" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(max(200px,calc((100% - 30px) / 4)),1fr));grid-auto-rows:1fr;gap:10px;margin:12px 0 8px"><a href="/vehicle-delivery-arkansas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#f3f5f8;color:#0A3161;border-left:5px solid #C8102E;border-radius:6px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Grand Cherokee Delivery to Arkansas</a><a href="/vehicle-delivery-texas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#f3f5f8;color:#0A3161;border-left:5px solid #C8102E;border-radius:6px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Grand Cherokee Delivery to Texas</a><a href="/vehicle-delivery-kansas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#f3f5f8;color:#0A3161;border-left:5px solid #C8102E;border-radius:6px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Grand Cherokee Delivery to Kansas</a><a href="/vehicle-delivery-missouri" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#f3f5f8;color:#0A3161;border-left:5px solid #C8102E;border-radius:6px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Grand Cherokee Delivery to Missouri</a><a href="/vehicle-delivery-colorado" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#f3f5f8;color:#0A3161;border-left:5px solid #C8102E;border-radius:6px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Grand Cherokee Delivery to Colorado</a><a href="/vehicle-delivery-new-mexico" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#f3f5f8;color:#0A3161;border-left:5px solid #C8102E;border-radius:6px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Grand Cherokee Delivery to New Mexico</a><a href="/vehicle-delivery-illinois" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#f3f5f8;color:#0A3161;border-left:5px solid #C8102E;border-radius:6px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Grand Cherokee Delivery to Illinois</a><a href="/delivery-included-okc-metro" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#f3f5f8;color:#0A3161;border-left:5px solid #C8102E;border-radius:6px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Included in the OKC Metro</a></div>'

+'<h2 class="s">What Our Customers Say</h2>'
+'<div class="gcx-rv">'
+'<div><p>&ldquo;My daughter and I drove into your Dealership to buy a Jeep Grand Cherokee. I was expecting to be immediately jumped on and put into a pressure cooker! Just the opposite happened.&rdquo;</p><span>Bruce &middot; DealerRater</span></div>'
+'<div><p>&ldquo;Austin worked with me and got my payment affordable and in a new Grand Cherokee. Highly recommend.&rdquo;</p><span>felicia.vnn &middot; DealerRater</span></div>'
+'<div><p>&ldquo;Super easy, no hassle, friendly staff, and just a pleasant experience. I came from 9 hours away and they got me in and out within a couple of hours.&rdquo;</p><span>dustinwithsam &middot; DealerRater</span></div>'
+'</div>'

+'<h2 class="s">Grand Cherokee Questions</h2>'
+'<div class="gcx-faq">'
+'<details><summary>What is new on the 2027 Jeep Grand Cherokee?</summary><p>Three trims: the new Laredo Upland and the returning Trailhawk and Overland. The Laredo and Laredo X also get a 10.1-inch touchscreen as standard, and there are new colors including High Gloss Black and Sting Gray.</p></details>'
+'<details><summary>Which Grand Cherokee trims have the Hurricane 4 Turbo?</summary><p>Every trim from the Laredo Altitude up, including the Trailhawk, Overland and Summit. The Laredo and Laredo X use the 3.6L Pentastar V6.</p></details>'
+'<details><summary>Does the Grand Cherokee come with 4x4?</summary><p>Yes. Jeep offers three 4x4 systems on the Grand Cherokee, and the Trailhawk is Trail Rated with 11.4 inches of ground clearance.</p></details>'
+'<details><summary>Can I buy a Grand Cherokee from Patriot if I live in another state?</summary><p>Yes. You can do the whole deal by phone, text and email, sign electronically and have it delivered to your door. You pay your home state&rsquo;s tax and register it where you live.</p></details>'
+'<details><summary>Is there a Grand Cherokee with a third row?</summary><p>Yes, the Grand Cherokee L. It is more than 11 inches longer and seats six or seven. See our <a href="/cars/new-grand-cherokee-l">new Grand Cherokee L inventory</a>.</p></details>'
+'</div>'

+'<h2 class="s">Keep Shopping</h2>'
+'<div class="gcx-go">'
+'<a href="/jeep-grand-cherokee-research-hub">Grand Cherokee research hub</a>'
+'<a href="/cars/all-jeep-grand-cherokee-inventory">New and used Grand Cherokees</a>'
+'<a href="/jeep-cherokee-vs-grand-cherokee-tulsa-ok">Cherokee vs. Grand Cherokee</a>'
+'<a href="/dodge-durango-vs-jeep-grand-cherokee-l-tulsa-ok">Durango vs. Grand Cherokee L</a>'
+'<a href="/jeep-grand-cherokee-air-suspension-repair-tulsa-ok">Grand Cherokee air suspension</a>'
+'<a href="/jeep-ram-lease-tulsa-ok">Jeep lease guide</a>'
+'<a href="/how-a-remote-car-deal-works">How a remote deal works</a>'
+'<a href="/finance-a-car-remotely">Financing from out of state</a>'
+'</div>'
+'</section>';

function place(){
  if(document.getElementById('grand-cherokee-buyers-guide'))return true;
  var list=document.querySelector('[class*="vehiclesListContent"]');if(!list)return false;
  var cards=list.querySelectorAll('[aria-label="Vehicle Card"]');if(!cards.length)return false;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var box=document.createElement('div');box.innerHTML=H;var sec=box.firstChild;
  var at=cards.length>=24?cards[23]:cards[cards.length-1];
  var n=at;while(n.parentElement&&n.parentElement!==list)n=n.parentElement;
  if(n.nextSibling)list.insertBefore(sec,n.nextSibling);else list.appendChild(sec);
  var h1=document.querySelector('h1');if(h1&&/^PREVIEW/.test(h1.textContent))h1.textContent='New Jeep Grand Cherokee for Sale in Tulsa, OK';
  return true;
}
var tries=0;(function go(){if(place()||++tries>60)return;setTimeout(go,250);})();
})();
