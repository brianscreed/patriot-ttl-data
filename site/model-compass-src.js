/* PTR model page content: New Jeep Compass (Tulsa 141). Built 12/30/2026.
   Written for the Compass shopper: a first new Jeep, a commuter, a student's car. Standard 4x4,
   the 2027 standard-equipment story, the trim ladder, real numbers, Trailhawk. Preview first,
   Approved by Brian and live 12/30/2026. */
(function(){
if(window.__ptrModelCP)return;window.__ptrModelCP=1;
if(!/^\/cars\/new-compass(-preview)?\/?$/.test(location.pathname))return;
window.__ptrDelBtn='<a class="b" href="/cars/new-compass">Shop New Compass SUVs</a><a class="b b2" href="/cars/new-jeep">Shop All New Jeeps</a>';
if(/[?&]page=([2-9]|\d\d)/.test(location.search))return;

var CSS='.cpx{font-family:inherit;color:#20252b;grid-column:1/-1;width:100%;max-width:1100px;margin:18px auto 28px;box-sizing:border-box}'
+'.cpx *{box-sizing:border-box}'
+'.cpx-hero{border:3px solid #0A3161;border-radius:14px;padding:30px 22px;margin:8px 0 26px;text-align:center;background:#fff}'
+'.cpx-hero h2{color:#0A3161;margin:0 0 10px;font-size:clamp(28px,5vw,40px);line-height:1.15}'
+'.cpx-hero p{max-width:760px;margin:0 auto 16px;font-size:17px;line-height:1.5}'
+'.cpx-hero a{display:inline-block;margin:6px;padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none;font-size:16px}'
+'.cpx-hero a.r{background:#D84022;color:#fff}.cpx-hero a.w{background:#0A3161;color:#fff}'
+'.cpx h2.s{font-size:25px;line-height:1.25;color:#0A3161;margin:36px 0 10px;padding:0 0 8px;border-bottom:4px solid #C8102E}'
+'.cpx p{font-size:16px;line-height:1.62;margin:8px 0 12px}'
+'.cpx a{color:#C8102E;font-weight:700}'
+'.cpx-ch{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:12px;margin:12px 0}'
+'.cpx-ch>div{display:flex;gap:12px;align-items:flex-start;background:#f3f5f8;border-radius:10px;padding:14px 16px}'
+'.cpx-ch i{flex:0 0 30px;height:30px;border-radius:50%;background:#0A3161;color:#fff;font-style:normal;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:15px}'
+'.cpx-ch b{display:block;font-size:16px;color:#0A3161;margin:2px 0 3px}.cpx-ch span{font-size:14.5px;line-height:1.45}'
+'.cpx-tr{display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:1fr;gap:10px;margin:12px 0}'
+'.cpx-tr>div{border:1px solid #d6dde8;border-top:6px solid #0A3161;border-radius:10px;padding:14px;display:flex;flex-direction:column;background:#fff}'
+'.cpx-tr>div.th{border-top-color:#C8102E}'
+'.cpx-tr h3{margin:0 0 4px;font-size:17px;color:#0A3161}.cpx-tr small{display:block;font-size:12.5px;color:#5a6573;text-transform:uppercase;letter-spacing:.04em;margin:0 0 8px}'
+'.cpx-tr p{font-size:14px;line-height:1.45;margin:0}'
+'.cpx-nb{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:0;margin:12px 0;background:#0A3161;border-radius:12px;overflow:hidden}'
+'.cpx-nb>div{padding:18px 14px;text-align:center;border-right:1px solid rgba(255,255,255,.18);display:flex;flex-direction:column;justify-content:center}'
+'.cpx-nb>div:last-child{border-right:0}'
+'.cpx-nb b{display:block;font-size:32px;line-height:1;color:#fff}.cpx-nb span{display:block;font-size:13.5px;color:#d5dcea;margin-top:6px;line-height:1.35}'
+'.cpx-th{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;margin:10px 0;border-left:6px solid #C8102E;background:#fff7f6;border-radius:0 12px 12px 0;padding:18px 20px}'
+'.cpx-th ul{margin:0;padding-left:20px}.cpx-th li{margin:0 0 8px;font-size:15.5px;line-height:1.45}'
+'.cpx-rv{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(260px,calc((100% - 36px) / 3)),1fr));grid-auto-rows:1fr;gap:18px;margin:10px 0}'
+'.cpx-rv>div{background:#f3f5f8;border-radius:12px;padding:18px;border-left:5px solid #f5a623}'
+'.cpx-rv .st{color:#f5a623;font-size:17px;margin:0 0 6px}.cpx-rv p{font-size:15.5px;margin:0 0 10px}.cpx-rv span{font-size:13.5px;color:#5a6573}'
+'.cpx-faq details{border:1px solid #d6dde8;border-radius:10px;margin:8px 0;padding:12px 16px;background:#fff}'
+'.cpx-faq summary{cursor:pointer;font-weight:700;font-size:17px;color:#0A3161}'
+'.cpx-faq details p{margin:8px 0 0;font-size:15.5px}'
+'.cpx-go{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;padding:0;list-style:none}.cpx-go li{margin:0}'
+'.cpx-go a{display:inline-block;padding:8px 14px;border:2px solid #0A3161;border-radius:20px;color:#0A3161;text-decoration:none;font-size:14.5px}'
+'@media(max-width:980px){.cpx-tr{grid-template-columns:repeat(3,1fr)}}'
+'@media(max-width:860px){.cpx-ch{grid-template-columns:1fr 1fr}.cpx-nb{grid-template-columns:1fr 1fr}.cpx-nb>div:nth-child(2){border-right:0}.cpx-nb>div:nth-child(-n+2){border-bottom:1px solid rgba(255,255,255,.18)}}'
+'@media(max-width:640px){.cpx-ch,.cpx-tr,.cpx-th{grid-template-columns:1fr}.cpx-hero{padding:24px 16px}}';

var H=''
+'<section class="cpx" id="compass-buyers-guide" aria-label="Buying a Jeep Compass from Patriot">'
+'<div class="cpx-hero"><h2>Every Compass Is a 4x4</h2>'
+'<p>The Compass is the most affordable way into a new Jeep, and for 2027 every one comes with four-wheel drive, a turbo engine and adaptive cruise control. Find the trim you want, see the real price on the exact SUV, and drive it home or have us bring it to you.</p>'
+'<a class="r" href="/prices-are-real">#PricesAreReal</a><a class="w" href="/ship-your-vehicle-to-your-door">#PatriotDelivers</a></div>'

+'<p><strong>The 2027 Jeep Compass</strong> is Jeep&rsquo;s compact SUV: five seats, standard 4x4, a 200-horsepower 2.0L turbo four-cylinder with an eight-speed automatic, up to 2,000 pounds of towing and 59.8 cubic feet of cargo space. It comes in five trims, Latitude, Latitude Altitude, Limited, Limited Altitude and the Trail Rated Trailhawk. At Patriot Chrysler Dodge Jeep Ram of Tulsa, every Compass is listed with its real price, and we deliver to all 50 states.</p>'
+'<h2 class="s">What Comes on Every 2027 Compass</h2>'
+'<p>There is no front-wheel-drive Compass and no base engine to step up from. Whether you buy a Latitude or a Limited Altitude, you get the same powertrain and 4x4 system.</p>'
+'<div class="cpx-ch">'
+'<div><i>1</i><div><b>2.0L Turbo, 200 hp</b><span>With 221 lb-ft of torque, shared by every trim.</span></div></div>'
+'<div><i>2</i><div><b>Eight-Speed Automatic</b><span>A conventional automatic with eight gears, not a CVT.</span></div></div>'
+'<div><i>3</i><div><b>Jeep Active Drive 4x4</b><span>Standard on all five trims.</span></div></div>'
+'<div><i>4</i><div><b>Selec-Terrain</b><span>Auto, Snow, Sand and Mud modes for ice storms, gravel roads and muddy lots.</span></div></div>'
+'<div><i>5</i><div><b>Adaptive Cruise Control</b><span>New as standard equipment for 2027, so highway commutes are easier on every trim.</span></div></div>'
+'<div><i>6</i><div><b>Up to 2,000 lbs of Towing</b><span>Enough for a small utility trailer or a pair of jet skis, when properly equipped.</span></div></div>'
+'</div>'

+'<h2 class="s">Five Trims, One Ladder</h2>'
+'<p>Each step up adds equipment, not a different engine. Here is what changes as you climb.</p>'
+'<div class="cpx-tr">'
+'<div><h3>Latitude</h3><small>Where most buyers start</small><p>8.4-inch touchscreen, 17-inch wheels, heated front seats and steering wheel, remote start and passive entry.</p></div>'
+'<div><h3>Latitude Altitude</h3><small>The blacked-out look</small><p>Gloss black 18-inch wheels, with an available Convenience Group for a power driver&rsquo;s seat, dual-zone climate and a hands-free liftgate.</p></div>'
+'<div><h3>Limited</h3><small>The comfort step</small><p>10.1-inch touchscreen, 10.25-inch digital cluster, leatherette seats, 8-way power driver&rsquo;s seat, dual-zone climate, hands-free liftgate and, new for 2027, wireless charging.</p></div>'
+'<div><h3>Limited Altitude</h3><small>Limited with style</small><p>Everything on the Limited plus 19-inch Satin Granite Crystal wheels and its own exterior look.</p></div>'
+'<div class="th"><h3>Trailhawk</h3><small>Trail Rated</small><p>The off-road Compass: Active Drive Low, Rock mode, hill descent control and Falken WildPeak all-terrain tires.</p></div>'
+'</div>'
+'<p>Torn between the two most popular trims? Our <a href="/jeep-compass-latitude-vs-limited-tulsa-ok">Compass Latitude vs. Limited</a> comparison lays it out, and our <a href="/blog/2026-2027-jeep-compass-trims-tulsa">2026 and 2027 Compass trim guide</a> covers both model years.</p>'

+'<h2 class="s">The Numbers</h2>'
+'<div class="cpx-nb">'
+'<div><b>59.8</b><span>cu ft of cargo with the rear seat folded (27.2 behind it)</span></div>'
+'<div><b>24</b><span>mpg combined, EPA estimate (21 city, 29 highway)</span></div>'
+'<div><b>8.1&Prime;</b><span>ground clearance, 8.6&Prime; on Trailhawk</span></div>'
+'<div><b>173.4&Prime;</b><span>long, easy to park downtown or in a campus garage</span></div>'
+'</div>'
+'<p>Your actual mileage will vary. Wondering how it sizes up against its bigger sibling? See <a href="/jeep-cherokee-vs-compass-tulsa-ok">Cherokee vs. Compass</a>.</p>'

+'<h2 class="s">Trailhawk: The Compass That Goes Off Road</h2>'
+'<div class="cpx-th"><div><p>The Trailhawk carries Jeep&rsquo;s Trail Rated badge, which means it was tested for traction, ground clearance, maneuverability, articulation and water fording. If your weekends include dirt roads, creek crossings or a trip to the Ozarks, this is the Compass to look at.</p></div>'
+'<ul><li><strong>Active Drive Low</strong> with a 20:1 crawl ratio for steep, slow terrain</li>'
+'<li><strong>Rock mode</strong>, available only on the Trailhawk</li>'
+'<li><strong>30.4&deg; approach angle</strong>, nearly double the 16.1&deg; on other trims</li>'
+'<li><strong>Hill descent control</strong> to hold a steady crawl downhill</li></ul></div>'

+'<h2 class="s">Real Prices, No Strings</h2>'
+'<p>Every Compass on this page lists MSRP, our discount and each rebate on separate lines, with our dealer fee already included in the price you see. You don&rsquo;t have to trade in a vehicle or use our financing to get that price. <a href="https://caredge.com/dealer/patriot-chrysler-dodge-jeep-ram--3831004751046276657" target="_blank" rel="noopener">CarEdge</a> independently graded our pricing transparency an A, with a perfect 100 out of 100.</p>'
+'<p>Use Build My Deal on any Compass to add your tax, title and registration, a trade-in and delivery, and see your payment before you ever call.</p>'
+'<div id="ptr-tax-zip"><h3>What Taxes Will You Pay?</h3><p>Enter your home ZIP code to see your state&rsquo;s rules and an estimate of your tax, title and registration.</p></div>'

+'<h2 class="s">Pick It Up or Have It Delivered</h2>'
+'<p>Delivery is included within 100 miles of our Tulsa store and across the Oklahoma City metro, so a Compass for a commuter in Edmond or a student in Stillwater can show up in the driveway. Farther away, we deliver to all 50 states, usually in 2 to 5 days, and a real person on our team quotes Alaska and Hawaii.</p>'
+'<div id="ptr-del-zip"><h3>What Will Delivery Cost?</h3><p>Enter your ZIP code and see your delivery price in seconds. No name, phone number or email.</p></div>'
+'<p>Buying from out of state? Our pages for <a href="/vehicle-delivery-arkansas">Arkansas</a>, <a href="/vehicle-delivery-texas">Texas</a>, <a href="/vehicle-delivery-kansas">Kansas</a>, <a href="/vehicle-delivery-missouri">Missouri</a>, <a href="/vehicle-delivery-colorado">Colorado</a>, <a href="/vehicle-delivery-new-mexico">New Mexico</a> and <a href="/vehicle-delivery-illinois">Illinois</a> explain taxes and registration where you live.</p>'
+'<div class="ptr-stx" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(max(200px,calc((100% - 30px) / 4)),1fr));grid-auto-rows:1fr;gap:10px;margin:12px 0 8px"><a href="/vehicle-delivery-arkansas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#0A3161;border:2px solid #0A3161;border-top:5px solid #C8102E;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Compass Delivery to Arkansas</a><a href="/vehicle-delivery-texas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#0A3161;border:2px solid #0A3161;border-top:5px solid #C8102E;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Compass Delivery to Texas</a><a href="/vehicle-delivery-kansas" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#0A3161;border:2px solid #0A3161;border-top:5px solid #C8102E;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Compass Delivery to Kansas</a><a href="/vehicle-delivery-missouri" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#0A3161;border:2px solid #0A3161;border-top:5px solid #C8102E;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Compass Delivery to Missouri</a><a href="/vehicle-delivery-colorado" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#0A3161;border:2px solid #0A3161;border-top:5px solid #C8102E;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Compass Delivery to Colorado</a><a href="/vehicle-delivery-new-mexico" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#0A3161;border:2px solid #0A3161;border-top:5px solid #C8102E;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Compass Delivery to New Mexico</a><a href="/vehicle-delivery-illinois" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#0A3161;border:2px solid #0A3161;border-top:5px solid #C8102E;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Compass Delivery to Illinois</a><a href="/delivery-included-okc-metro" style="display:flex;align-items:center;justify-content:center;text-align:center;background:#fff;color:#0A3161;border:2px solid #0A3161;border-top:5px solid #C8102E;border-radius:8px;padding:13px 10px;font-weight:700;text-decoration:none;font-size:15px">Included in the OKC Metro</a></div>'

+'<h2 class="s">Compass Buyers on Patriot</h2>'
+'<div class="cpx-rv">'
+'<div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;Very nice place, great selection love my 2027 Jeep Compass just beautiful. Jeff and Sergio were fantastic.&rdquo;</p><span>nicholas77gr &middot; DealerRater</span></div>'
+'<div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;Yaru and Dustin Woods really went above and beyond to get me into a 2026 Jeep Compass!! They really showed professionalism, caring and compassion&hellip;&rdquo;</p><span>lorraine samuel &middot; DealerRater</span></div>'
+'<div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;We purchased a Jeep Compass and was very pleased the way it was handled.&rdquo;</p><span>tulsaconnect46 &middot; DealerRater</span></div>'
+'</div>'

+'<h2 class="s">Compass Questions</h2>'
+'<div class="cpx-faq">'
+'<details><summary>Is every 2027 Jeep Compass four-wheel drive?</summary><p>Yes. All five trims come standard with Jeep Active Drive 4x4. There is no front-wheel-drive version.</p></details>'
+'<details><summary>What engine does the 2027 Compass have?</summary><p>Every Compass uses a 2.0L turbocharged four-cylinder with 200 horsepower and 221 lb-ft of torque, paired with an eight-speed automatic.</p></details>'
+'<details><summary>Does the Compass have a CVT?</summary><p>No. It uses a conventional eight-speed automatic transmission.</p></details>'
+'<details><summary>How much can a Jeep Compass tow?</summary><p>Up to 2,000 pounds when properly equipped.</p></details>'
+'<details><summary>What is new on the 2027 Compass?</summary><p>Adaptive cruise control is now standard on every trim, and the Limited, Limited Altitude and Trailhawk add standard wireless phone charging and second-row USB ports.</p></details>'
+'<details><summary>How many people does the Jeep Compass seat?</summary><p>Five, in two rows. If you need a third row, look at the <a href="/cars/new-durango">Dodge Durango</a> or Jeep Grand Cherokee L.</p></details>'
+'<details><summary>What gas mileage does the 2027 Compass get?</summary><p>The EPA estimate is 21 mpg city, 29 highway and 24 combined. Your actual mileage will vary.</p></details>'
+'<details><summary>Can I buy a Compass from Patriot if I live outside Tulsa?</summary><p>Yes. Delivery is included within 100 miles of our Tulsa store and across the Oklahoma City metro, and we deliver to all 50 states. The deal can be done by phone, text and email and signed electronically. You pay your home state&rsquo;s tax and register it where you live.</p></details>'
+'<details><summary>Which Compass is best off road?</summary><p>The Trailhawk. It is the only Trail Rated Compass, with Active Drive Low, Rock mode, hill descent control and a 30.4-degree approach angle.</p></details>'
+'</div>'

+'<h2 class="s">Keep Researching</h2>'
+'<ul class="cpx-go">'
+'<li><a href="/jeep-compass-research-hub">Compass research hub</a></li>'
+'<li><a href="/jeep-compass-latitude-vs-limited-tulsa-ok">Latitude vs. Limited</a></li>'
+'<li><a href="/blog/2026-vs-2027-jeep-compass-latitude-owasso-ok">2026 vs. 2027 Latitude</a></li>'
+'<li><a href="/jeep-cherokee-vs-compass-tulsa-ok">Cherokee vs. Compass</a></li>'
+'<li><a href="/blog/used-jeep-compass-tulsa">Used Compass guide</a></li>'
+'<li><a href="/jeep-ram-lease-tulsa-ok">Lease guide</a></li>'
+'<li><a href="/how-a-remote-car-deal-works">How a remote deal works</a></li>'
+'<li><a href="/build-my-deal">Build My Deal</a></li>'
+'</ul>'
+'</section>';

function place(){
  if(document.getElementById('compass-buyers-guide'))return true;
  var list=document.querySelector('[class*="vehiclesListContent"]');if(!list)return false;
  var cards=list.querySelectorAll('[aria-label="Vehicle Card"]');if(!cards.length)return false;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var box=document.createElement('div');box.innerHTML=H;var sec=box.firstChild;
  var at=cards.length>=24?cards[23]:cards[cards.length-1];
  var n=at;while(n.parentElement&&n.parentElement!==list)n=n.parentElement;
  if(n.nextSibling)list.insertBefore(sec,n.nextSibling);else list.appendChild(sec);
  var h1=document.querySelector('h1');if(h1&&/^PREVIEW/.test(h1.textContent))h1.textContent='New Jeep Compass for Sale in Tulsa, OK';
  return true;
}
var tries=0;(function go(){if(place()||++tries>60)return;setTimeout(go,250);})();
})();
