/* PTR model page content: New Chrysler Pacifica (Tulsa 141). Built 12/30/2026.
   Written for the minivan family: Stow 'n Go by trim, seating 7 or 8, AWD, cargo, towing, what changed
   for 2027, and how out-of-state families get one delivered. Preview first, Brian approves before live.
   Runs on the preview URL only until approved. */
(function(){
if(window.__ptrModelPF)return;window.__ptrModelPF=1;
if(!/^\/cars\/pacifica-preview\/?$/.test(location.pathname))return;
window.__ptrDelBtn='<a class="b" href="/cars/pacifica">Shop New Pacificas</a><a class="b b2" href="/cars/all-chrysler-pacifica-inventory">Shop New &amp; Used Pacificas</a>';
if(/[?&]page=([2-9]|\d\d)/.test(location.search))return;

var CSS='.pfx{font-family:inherit;color:#20252b;grid-column:1/-1;width:100%;max-width:1100px;margin:18px auto 28px;box-sizing:border-box}'
+'.pfx *{box-sizing:border-box}'
+'.pfx-hero{background:linear-gradient(135deg,#0A3161 0%,#1d4a85 100%);border-radius:16px;padding:32px 24px;margin:8px 0 26px;text-align:left}'
+'.pfx-hero h2{color:#fff;margin:0 0 10px;font-size:clamp(28px,5vw,40px);line-height:1.15}'
+'.pfx-hero p{color:#e8ecf4;max-width:780px;margin:0 0 16px;font-size:17px;line-height:1.5}'
+'.pfx-hero a{display:inline-block;margin:6px 10px 0 0;padding:12px 22px;border-radius:30px;font-weight:700;text-decoration:none;font-size:16px}'
+'.pfx-hero a.r{background:#D84022;color:#fff}.pfx-hero a.w{background:#fff;color:#0A3161}'
+'.pfx h2.s{font-size:25px;line-height:1.25;color:#0A3161;margin:36px 0 10px}'
+'.pfx h2.s:after{content:"";display:block;width:70px;height:4px;background:#C8102E;border-radius:2px;margin-top:8px}'
+'.pfx p{font-size:16px;line-height:1.62;margin:8px 0 12px}'
+'.pfx a{color:#C8102E;font-weight:700}'
+'.pfx-sg{width:100%;border-collapse:separate;border-spacing:0;margin:8px 0;font-size:15px;border:1px solid #d6dde8;border-radius:12px;overflow:hidden}'
+'.pfx-sg th,.pfx-sg td{padding:11px 12px;text-align:center;border-bottom:1px solid #e3e8f0}'
+'.pfx-sg th{background:#f3f5f8;color:#0A3161}.pfx-sg td:first-child,.pfx-sg th:first-child{text-align:left;font-weight:700;color:#0A3161}'
+'.pfx-sg .y{color:#1a7f37;font-weight:800}.pfx-sg .n{color:#8a94a3}'
+'.pfx-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}'
+'.pfx-cg{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:14px;margin:12px 0}'
+'.pfx-cg>div{border-radius:14px;padding:20px;text-align:center;display:flex;flex-direction:column;justify-content:center;background:#eef3fb}'
+'.pfx-cg>div:nth-child(2){background:#dfe8f6}.pfx-cg>div:nth-child(3){background:#0A3161}.pfx-cg>div:nth-child(3) b,.pfx-cg>div:nth-child(3) span{color:#fff}'
+'.pfx-cg b{font-size:38px;line-height:1;color:#0A3161}.pfx-cg span{display:block;font-size:14.5px;margin-top:8px;color:#20252b}'
+'.pfx-ls{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:12px;margin:12px 0}'
+'.pfx-ls>div{border:1px solid #d6dde8;border-left:5px solid #C8102E;border-radius:10px;padding:14px 16px;background:#fff}'
+'.pfx-ls b{display:block;color:#0A3161;font-size:16.5px;margin-bottom:4px}.pfx-ls span{font-size:14.5px;line-height:1.45}'
+'.pfx-st{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:10px;margin:12px 0}'
+'.pfx-st a{display:flex;align-items:center;justify-content:center;text-align:center;background:#f3f5f8;border-radius:30px;padding:13px 10px;text-decoration:none;color:#0A3161;font-size:15px;border:2px solid transparent}'
+'.pfx-faq details{background:#f3f5f8;border-radius:12px;margin:8px 0;padding:12px 16px}'
+'.pfx-faq summary{cursor:pointer;font-weight:700;font-size:17px;color:#0A3161}'
+'.pfx-faq details p{margin:8px 0 0;font-size:15.5px}'
+'.pfx-go{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0;padding:0;list-style:none}'
+'.pfx-go a{display:block;padding:10px 12px;border-radius:8px;background:#fff;border:1px solid #d6dde8;text-decoration:none;font-size:14.5px;height:100%}'
+'.pfx-rv{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:14px;margin:12px 0}.pfx-rv>div{background:#eef3fb;border-radius:14px;padding:18px}.pfx-rv .st{color:#f5a623;font-size:17px;margin:0 0 6px}.pfx-rv p{font-size:15.5px;margin:0 0 10px}.pfx-rv span{font-size:13.5px;color:#5a6573}@media(max-width:860px){.pfx-rv{grid-template-columns:1fr}}'
+'@media(max-width:860px){.pfx-st,.pfx-go{grid-template-columns:1fr 1fr}}'
+'@media(max-width:640px){.pfx-cg,.pfx-ls{grid-template-columns:1fr}.pfx-hero{padding:26px 18px}}';

var ST=[['arkansas','Arkansas'],['texas','Texas'],['kansas','Kansas'],['missouri','Missouri'],['colorado','Colorado'],['new-mexico','New Mexico'],['illinois','Illinois']];
var stTiles=ST.map(function(s){return '<a href="/vehicle-delivery-'+s[0]+'">Pacifica Delivery to '+s[1]+'</a>';}).join('')+'<a href="/delivery-included-okc-metro">Included in the OKC Metro</a>';
var Y='<span class="y">&#10003;</span>',N='<span class="n">&mdash;</span>';

var H=''
+'<section class="pfx" id="pacifica-buyers-guide" aria-label="Buying a Chrysler Pacifica from Patriot">'
+'<div class="pfx-hero"><h2>The Minivan Where Every Seat Disappears</h2>'
+'<p>Fold the second and third rows into the floor, load a couch, then put the seats back for Sunday. Pick your Pacifica, see the real price on the exact van, and have it delivered to your driveway anywhere in the United States.</p>'
+'<a class="r" href="/prices-are-real">#PricesAreReal</a><a class="w" href="/ship-your-vehicle-to-your-door">#PatriotDelivers</a></div>'

+'<p><strong>The 2027 Chrysler Pacifica</strong> is a minivan that seats seven or eight, with a 287-horsepower 3.6L Pentastar V6, a nine-speed automatic, available all-wheel drive, up to 3,600 pounds of towing and up to 140.5 cubic feet of cargo space. It is the only minivan with Stow &rsquo;n Go seats that fold flat into the floor in both the second and third rows. It comes in four trims: LX, Select, Limited and Pinnacle. Patriot Chrysler Dodge Jeep Ram of Tulsa lists every Pacifica with its real price and delivers to all 50 states.</p>'

+'<h2 class="s">Stow &rsquo;n Go, Seating and AWD by Trim</h2>'
+'<p>This is the chart most families need, because not every Pacifica folds the same way.</p>'
+'<div class="pfx-wrap"><table class="pfx-sg"><thead><tr><th>Trim</th><th>2nd-row Stow &rsquo;n Go</th><th>3rd-row Stow &rsquo;n Go</th><th>All-wheel drive</th><th>8 seats</th></tr></thead><tbody>'
+'<tr><td>LX</td><td>'+Y+'</td><td>'+Y+'</td><td>'+N+'</td><td>'+N+'</td></tr>'
+'<tr><td>Select</td><td>'+Y+'</td><td>'+Y+'</td><td>Available</td><td>Available (FWD)</td></tr>'
+'<tr><td>Limited</td><td>'+Y+'</td><td>'+Y+'</td><td>Available</td><td>'+N+'</td></tr>'
+'<tr><td>Pinnacle</td><td>Removable captain&rsquo;s chairs</td><td>Power-folding</td><td>Available</td><td>'+N+'</td></tr>'
+'</tbody></table></div>'
+'<p>On the Pinnacle, the floor bins that would hold the second-row seats become covered storage instead. Car seats and boosters? See our <a href="/chrysler-pacifica-car-seats-seating-guide-tulsa-ok">Pacifica car seat guide</a>, and for snow and gravel roads, <a href="/chrysler-pacifica-awd-vs-fwd-tulsa-ok">Pacifica AWD vs. FWD</a>.</p>'

+'<h2 class="s">Room for Everything</h2>'
+'<div class="pfx-cg">'
+'<div><b>32.3</b><span>cu ft behind the third row, with everyone seated</span></div>'
+'<div><b>87.5</b><span>cu ft with the third row folded</span></div>'
+'<div><b>140.5</b><span>cu ft behind the front seats, with both rows down</span></div>'
+'</div>'
+'<p>Properly equipped with the Trailer Tow Group, the Pacifica tows up to 3,600 pounds, enough for a pop-up camper or a small boat.</p>'

+'<h2 class="s">What Changed for 2027</h2>'
+'<div class="pfx-ls">'
+'<div><b>A New Face</b><span>Select, Limited and Pinnacle get a new front end with vertical LED headlamps, an illuminated grille and a new Chrysler badge.</span></div>'
+'<div><b>LX Replaces Voyager</b><span>The value model is now the Pacifica LX, front-wheel drive only, keeping the former Voyager&rsquo;s look.</span></div>'
+'<div><b>More Camera Views</b><span>Safety Sphere adds cameras, including blind-spot views that come on with the turn signal.</span></div>'
+'<div><b>Gas V6 Only</b><span>The plug-in hybrid is gone. Every 2027 Pacifica uses the 3.6L V6.</span></div>'
+'</div>'
+'<p>Choosing between the two most popular trims? Read <a href="/blog/pacifica-select-family-tech-vs-limited-owasso-ok">Pacifica Select vs. Limited</a> and our <a href="/blog/2027-chrysler-pacifica-trims-tulsa">2027 Pacifica trim guide</a>. Still deciding between a van and a three-row SUV? See <a href="/chrysler-pacifica-vs-dodge-durango-tulsa-ok">Pacifica vs. Durango</a>.</p>'

+'<h2 class="s">One Honest Price</h2>'
+'<p>Every Pacifica on this page shows MSRP, our discount and each rebate line by line, with our dealer fee already included. Trading in and financing with us are optional, not a condition of the price. <a href="https://caredge.com/dealer/patriot-chrysler-dodge-jeep-ram--3831004751046276657" target="_blank" rel="noopener">CarEdge</a> independently certified our pricing with an A grade and a 100/100 transparency score.</p>'
+'<p>Families outside Oklahoma pay their own state&rsquo;s tax and register the van at home. Build My Deal shows the estimate before you call.</p>'
+'<div id="ptr-tax-zip"><h3>What Taxes Will You Pay?</h3><p>Enter your home ZIP code to see your state&rsquo;s rules and an estimate of your tax, title and registration.</p></div>'

+'<h2 class="s">Chrysler Pacifica Delivered to Your Driveway</h2>'
+'<p>Nobody wants to haul three kids to a dealership for a Saturday. Do the deal by phone, text and email, sign electronically, and our driver brings the van home, usually in 2 to 5 days. Delivery is included within 100 miles of our Tulsa store and across the Oklahoma City metro, and we deliver to all 50 states, with Alaska and Hawaii quoted by a real person on our team.</p>'
+'<div id="ptr-del-zip"><h3>What Will Delivery Cost?</h3><p>Enter your ZIP code and see your delivery price in seconds. No name, phone number or email.</p></div>'
+'<p>Pick your state for local tax, title and registration details:</p>'
+'<div class="pfx-st">'+stTiles+'</div>'
+'<p>Read what other families say on our <a href="/car-delivery-reviews">delivery reviews</a> page.</p>'

+'<h2 class="s">Families Who Bought From Patriot</h2>'
+'<div class="pfx-rv"><div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;Excellent experience start to finish. Patriot CDJR of Tulsa made my long distance buy (from Florida) effortless.&rdquo;</p><span>warrenallmon7 &middot; DealerRater</span></div><div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;I have never done an out of state purchase like this fully remote and he was there every step of the way.&rdquo;</p><span>wduck74 &middot; DealerRater</span></div><div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;This was the absolute best car buying experience that I have ever had. It was definitely worth the drive from Texas.&rdquo;</p><span>Patrick H. &middot; Google review</span></div></div>'

+'<h2 class="s">Pacifica Questions</h2>'
+'<div class="pfx-faq">'
+'<details><summary>Which 2027 Pacifica trims have second-row Stow &rsquo;n Go?</summary><p>The LX, Select and Limited. The Pinnacle uses removable second-row captain&rsquo;s chairs instead, with a power-folding third row.</p></details>'
+'<details><summary>Does the 2027 Pacifica come with all-wheel drive?</summary><p>All-wheel drive is available on the Select, Limited and Pinnacle. The LX is front-wheel drive only.</p></details>'
+'<details><summary>Can I get a Pacifica that seats eight?</summary><p>Yes. Eight-passenger seating is available on the front-wheel-drive Select. Other configurations seat seven.</p></details>'
+'<details><summary>Is there still a Pacifica Plug-In Hybrid?</summary><p>Not for 2027. Every 2027 Pacifica uses the 287-horsepower 3.6L Pentastar V6 with a nine-speed automatic.</p></details>'
+'<details><summary>How much can a Chrysler Pacifica tow?</summary><p>Up to 3,600 pounds when properly equipped with the Trailer Tow Group.</p></details>'
+'<details><summary>What gas mileage does the 2027 Pacifica get?</summary><p>The EPA rates front-wheel-drive models at 19 city, 28 highway and 22 combined, and all-wheel-drive models at 17 city, 25 highway and 20 combined.</p></details>'
+'<details><summary>Can I buy a Pacifica from Patriot if I live in another state?</summary><p>Yes. The whole deal can be done by phone, text and email, signed electronically and delivered to your door in any of the 50 states. You pay your home state&rsquo;s tax and register it where you live.</p></details>'
+'</div>'

+'<h2 class="s">Keep Researching</h2>'
+'<ul class="pfx-go">'
+'<li><a href="/chrysler-pacifica-research-hub">Pacifica research hub</a></li>'
+'<li><a href="/blog/2027-chrysler-pacifica-trims-tulsa">2027 trim guide</a></li>'
+'<li><a href="/chrysler-pacifica-car-seats-seating-guide-tulsa-ok">Car seat guide</a></li>'
+'<li><a href="/chrysler-pacifica-awd-vs-fwd-tulsa-ok">AWD vs. FWD</a></li>'
+'<li><a href="/chrysler-pacifica-vs-dodge-durango-tulsa-ok">Pacifica vs. Durango</a></li>'
+'<li><a href="/car-shipping-faq">Delivery FAQ</a></li>'
+'<li><a href="/how-a-remote-car-deal-works">How a remote deal works</a></li>'
+'<li><a href="/build-my-deal">Build My Deal</a></li>'
+'</ul>'
+'</section>';

function place(){
  if(document.getElementById('pacifica-buyers-guide'))return true;
  var list=document.querySelector('[class*="vehiclesListContent"]');if(!list)return false;
  var cards=list.querySelectorAll('[aria-label="Vehicle Card"]');if(!cards.length)return false;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var box=document.createElement('div');box.innerHTML=H;var sec=box.firstChild;
  var at=cards.length>=24?cards[23]:cards[cards.length-1];
  var n=at;while(n.parentElement&&n.parentElement!==list)n=n.parentElement;
  if(n.nextSibling)list.insertBefore(sec,n.nextSibling);else list.appendChild(sec);
  var h1=document.querySelector('h1');if(h1&&/^PREVIEW/.test(h1.textContent))h1.textContent='New Chrysler Pacifica for Sale in Tulsa, OK';
  return true;
}
var tries=0;(function go(){if(place()||++tries>60)return;setTimeout(go,250);})();
})();
