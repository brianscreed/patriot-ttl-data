/* PTR model page content: New Jeep Grand Wagoneer (Tulsa 141). Built 12/30/2026.
   Written for the full-size luxury SUV buyer: Hurricane power, 10,000-lb towing, the 2027 trim ladder
   (plus the 2026 trims still in stock), regular vs. L, and white-glove delivery to other states.
   Preview first, Brian approves before live. Runs on the preview URL only until approved. */
(function(){
if(window.__ptrModelGW)return;window.__ptrModelGW=1;
if(!/^\/cars\/new-grand-wagoneer-preview\/?$/.test(location.pathname))return;
window.__ptrDelBtn='<a class="b" href="/cars/new-grand-wagoneer">Shop New Grand Wagoneers</a><a class="b b2" href="/cars/new-grand-wagoneer-and-grand-wagoneer-l">Shop Grand Wagoneer &amp; L</a>';
if(/[?&]page=([2-9]|\d\d)/.test(location.search))return;

var CSS='.gwx{font-family:inherit;color:#1c1f24;grid-column:1/-1;width:100%;max-width:1100px;margin:18px auto 28px;box-sizing:border-box}'
+'.gwx *{box-sizing:border-box}'
+'.gwx-hero{background:#15181d;border-radius:14px;padding:38px 26px;margin:8px 0 26px;text-align:center;border-bottom:5px solid #b8975a}'
+'.gwx-hero small{display:block;color:#b8975a;letter-spacing:.18em;text-transform:uppercase;font-size:13px;font-weight:700;margin-bottom:10px}'
+'.gwx-hero h2{color:#fff;margin:0 0 12px;font-size:clamp(28px,5vw,42px);line-height:1.15}'
+'.gwx-hero p{color:#d6d9df;max-width:760px;margin:0 auto 18px;font-size:17px;line-height:1.5}'
+'.gwx-hero a{display:inline-block;margin:6px;padding:12px 22px;border-radius:6px;font-weight:700;text-decoration:none;font-size:16px}'
+'.gwx-hero a.r{background:#D84022;color:#fff}.gwx-hero a.w{background:transparent;color:#fff;border:2px solid #b8975a}'
+'.gwx h2.s{font-size:25px;line-height:1.25;color:#15181d;margin:38px 0 12px;letter-spacing:.01em}'
+'.gwx h2.s:before{content:"";display:inline-block;width:10px;height:22px;background:#b8975a;margin-right:10px;vertical-align:-3px}'
+'.gwx p{font-size:16px;line-height:1.65;margin:8px 0 12px}'
+'.gwx a{color:#C8102E;font-weight:700}'
+'.gwx-pw{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:1px;background:#d9dce2;border:1px solid #d9dce2;border-radius:12px;overflow:hidden;margin:12px 0}'
+'.gwx-pw>div{background:#fff;padding:22px 16px;text-align:center;display:flex;flex-direction:column;justify-content:center}'
+'.gwx-pw b{font-size:40px;line-height:1;color:#15181d}.gwx-pw span{display:block;font-size:14px;color:#5a6070;margin-top:8px;text-transform:uppercase;letter-spacing:.05em}'
+'.gwx-tr{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:12px;margin:12px 0}'
+'.gwx-tr>div{background:#f6f4ef;border-radius:12px;padding:16px 18px;border-top:4px solid #15181d;display:flex;flex-direction:column}'
+'.gwx-tr>div.n{border-top-color:#b8975a}'
+'.gwx-tr h3{margin:0 0 6px;font-size:18px;color:#15181d}.gwx-tr p{font-size:14.5px;line-height:1.5;margin:0}'
+'.gwx-cmp{width:100%;border-collapse:collapse;margin:8px 0;font-size:15.5px}'
+'.gwx-cmp th,.gwx-cmp td{padding:12px;text-align:left;border-bottom:1px solid #e3e5ea}'
+'.gwx-cmp th{color:#5a6070;font-size:13px;text-transform:uppercase;letter-spacing:.05em}.gwx-cmp td:first-child{font-weight:700}'
+'.gwx-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}'
+'.gwx-st{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:10px;margin:12px 0}'
+'.gwx-st a{display:flex;align-items:center;justify-content:center;text-align:center;background:#15181d;color:#fff;border-radius:6px;padding:14px 10px;text-decoration:none;font-size:15px;border-bottom:3px solid #b8975a}'
+'.gwx-faq details{border:1px solid #e3e5ea;border-radius:8px;margin:8px 0;padding:13px 16px;background:#fff}'
+'.gwx-faq summary{cursor:pointer;font-weight:700;font-size:17px;color:#15181d}'
+'.gwx-faq details p{margin:8px 0 0;font-size:15.5px}'
+'.gwx-go{columns:2;column-gap:28px;margin:8px 0;padding-left:20px}.gwx-go li{margin:0 0 8px;font-size:15.5px}'
+'.gwx-rv{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:14px;margin:12px 0}.gwx-rv>div{background:#f6f4ef;border-radius:12px;padding:18px;border-left:4px solid #b8975a}.gwx-rv .st{color:#b8975a;font-size:17px;margin:0 0 6px}.gwx-rv p{font-size:15.5px;margin:0 0 10px;font-style:italic}.gwx-rv span{font-size:13.5px;color:#5a6070}@media(max-width:860px){.gwx-rv{grid-template-columns:1fr}}'
+'@media(max-width:860px){.gwx-tr{grid-template-columns:1fr 1fr}.gwx-st{grid-template-columns:1fr 1fr}}'
+'@media(max-width:640px){.gwx-pw,.gwx-tr{grid-template-columns:1fr}.gwx-go{columns:1}.gwx-hero{padding:28px 18px}}';

var ST=[['arkansas','Arkansas'],['texas','Texas'],['kansas','Kansas'],['missouri','Missouri'],['colorado','Colorado'],['new-mexico','New Mexico'],['illinois','Illinois']];
var stTiles=ST.map(function(s){return '<a href="/vehicle-delivery-'+s[0]+'">Grand Wagoneer Delivery to '+s[1]+'</a>';}).join('')+'<a href="/delivery-included-okc-metro">Included in the OKC Metro</a>';

var H=''
+'<section class="gwx" id="grand-wagoneer-buyers-guide" aria-label="Buying a Jeep Grand Wagoneer from Patriot">'
+'<div class="gwx-hero"><small>Jeep Grand Wagoneer</small><h2>Full-Size Luxury, Delivered</h2>'
+'<p>Seating for up to eight, a twin-turbo six and the strongest tow rating in its class. Choose your Grand Wagoneer, see the real price on the exact SUV, and have it brought to your driveway anywhere in the United States.</p>'
+'<a class="r" href="/prices-are-real">#PricesAreReal</a><a class="w" href="/ship-your-vehicle-to-your-door">#PatriotDelivers</a></div>'

+'<p><strong>The 2027 Jeep Grand Wagoneer</strong> is a full-size, three-row luxury SUV that seats seven or eight, powered by a 3.0L Hurricane twin-turbo inline-six with 420 horsepower and 468 lb-ft of torque, and rated to tow up to 10,000 pounds when properly equipped. It comes in two lengths, the Grand Wagoneer and the 12-inch-longer Grand Wagoneer L, and six trims from the Grand Wagoneer to the Summit Reserve. Patriot Chrysler Dodge Jeep Ram of Tulsa lists every Grand Wagoneer with its real price and delivers to all 50 states.</p>'

+'<h2 class="s">Hurricane Power</h2>'
+'<div class="gwx-pw">'
+'<div><b>420</b><span>Horsepower</span></div>'
+'<div><b>468</b><span>lb-ft of torque</span></div>'
+'<div><b>10,000</b><span>lbs max towing, best in class</span></div>'
+'</div>'
+'<p>No V8 needed. The twin-turbo inline-six pulls a large travel trailer or a loaded horse trailer, and Jeep rates the 10,000-pound maximum as best in its class when properly equipped.</p>'

+'<h2 class="s">The 2027 Lineup</h2>'
+'<div class="gwx-tr">'
+'<div><h3>Grand Wagoneer</h3><p>The full-size Grand Wagoneer with Hurricane power, and the only trim offered with two-wheel drive.</p></div>'
+'<div><h3>Limited</h3><p>The step up in luxury, also offered as the Limited Altitude.</p></div>'
+'<div><h3>Upland</h3><p>The off-road Grand Wagoneer, with air suspension, steel skid plates and tow hooks.</p></div>'
+'<div class="n"><h3>Overland</h3><p>New for 2027: air suspension, 22-inch wheels and more capability and comfort features.</p></div>'
+'<div><h3>Summit</h3><p>Jeep&rsquo;s upper-luxury tier, also offered as the Summit Obsidian.</p></div>'
+'<div><h3>Summit Reserve</h3><p>The flagship Grand Wagoneer, at the top of the lineup.</p></div>'
+'</div>'
+'<p>We also have 2026 models in stock, including the Limited Reserve and Summit Obsidian. For a side-by-side look at both years, see our <a href="/blog/2026-2027-jeep-grand-wagoneer-and-grand-wagoneer-l-trims-tulsa">Grand Wagoneer and Grand Wagoneer L trim guide</a>, and for the two adventure trims, <a href="/blog/grand-wagoneer-upland-vs-overland-owasso-ok">Upland vs. Overland</a>.</p>'

+'<h2 class="s">Grand Wagoneer or Grand Wagoneer L?</h2>'
+'<div class="gwx-wrap"><table class="gwx-cmp"><thead><tr><th></th><th>Grand Wagoneer</th><th>Grand Wagoneer L</th></tr></thead><tbody>'
+'<tr><td>Length</td><td>216.1 in</td><td>228.1 in</td></tr>'
+'<tr><td>Engine</td><td>420-hp Hurricane twin-turbo I6</td><td>420-hp Hurricane twin-turbo I6</td></tr>'
+'<tr><td>Best for</td><td>Fitting a standard garage</td><td>More room behind the third row</td></tr>'
+'</tbody></table></div>'
+'<p>The full breakdown, cargo numbers included, is in <a href="/grand-wagoneer-vs-grand-wagoneer-l-tulsa-ok">Grand Wagoneer vs. Grand Wagoneer L</a>. Shopping a step down in size? See <a href="/jeep-grand-wagoneer-vs-grand-cherokee-l-tulsa-ok">Grand Wagoneer vs. Grand Cherokee L</a>.</p>'

+'<h2 class="s">Transparent Pricing on Every Grand Wagoneer</h2>'
+'<p>On a vehicle at this price, you should see every number. Each Grand Wagoneer lists MSRP, our discount and each rebate on its own line, with our dealer fee already in the price, and you don&rsquo;t have to trade in or finance with us to get it. <a href="https://caredge.com/dealer/patriot-chrysler-dodge-jeep-ram--3831004751046276657" target="_blank" rel="noopener">CarEdge</a> graded our pricing transparency an A, 100 out of 100.</p>'
+'<p>Buying from another state? You pay your home state&rsquo;s tax and register it there, and Build My Deal estimates it from your ZIP code.</p>'
+'<div id="ptr-tax-zip"><h3>What Taxes Will You Pay?</h3><p>Enter your home ZIP code to see your state&rsquo;s rules and an estimate of your tax, title and registration.</p></div>'

+'<h2 class="s">Jeep Grand Wagoneer Delivered Anywhere</h2>'
+'<p>We handle the deal by phone, text and email, you sign electronically, and our own driver brings your Grand Wagoneer to your driveway, usually in 2 to 5 days. Delivery is included within 100 miles of our Tulsa store and across the Oklahoma City metro, and we deliver to all 50 states. A real person on our team quotes Alaska and Hawaii.</p>'
+'<div id="ptr-del-zip"><h3>What Will Delivery Cost?</h3><p>Enter your ZIP code and see your delivery price in seconds. No name, phone number or email.</p></div>'
+'<p>Choose your state for tax, title and registration details:</p>'
+'<div class="gwx-st">'+stTiles+'</div>'
+'<p>See what other out-of-town buyers say on our <a href="/car-delivery-reviews">delivery reviews</a> page.</p>'

+'<h2 class="s">What Buyers Say About Patriot</h2>'
+'<div class="gwx-rv"><div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;Less than 24 hours later the deal was done. All by phone, text, and DocuSign&hellip; I can&rsquo;t recommend these guys highly enough, even if you&rsquo;re out of state.&rdquo;</p><span>Mike Wall &middot; Google review</span></div><div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;I came all the way from Texas and they made it the smoothest car buying process I&rsquo;ve ever been a part of. A+ across the board.&rdquo;</p><span>Khyler P. &middot; Google review</span></div><div><p class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</p><p>&ldquo;Friendly, easy, fair and seamless!! Everyone made the whole experience so easy from Texas!!&rdquo;</p><span>Freda S. &middot; Google review</span></div></div>'

+'<h2 class="s">Grand Wagoneer Questions</h2>'
+'<div class="gwx-faq">'
+'<details><summary>What engine is in the 2027 Grand Wagoneer?</summary><p>A 3.0L Hurricane twin-turbo inline-six with 420 horsepower and 468 lb-ft of torque.</p></details>'
+'<details><summary>How much can a Jeep Grand Wagoneer tow?</summary><p>Up to 10,000 pounds when properly equipped, which Jeep rates as best in class.</p></details>'
+'<details><summary>What is new on the 2027 Grand Wagoneer?</summary><p>The Overland trim is new, with air suspension and 22-inch wheels. The Limited Reserve and 85th Anniversary Edition were dropped, leaving six trims: Grand Wagoneer, Limited, Upland, Overland, Summit and Summit Reserve.</p></details>'
+'<details><summary>How much longer is the Grand Wagoneer L?</summary><p>The Grand Wagoneer L is 228.1 inches long, 12 inches longer than the 216.1-inch Grand Wagoneer, and the extra length goes to cargo space behind the third row.</p></details>'
+'<details><summary>How many people does the Grand Wagoneer seat?</summary><p>Seven or eight, depending on whether the second row has captain&rsquo;s chairs or a bench.</p></details>'
+'<details><summary>Can I buy a Grand Wagoneer from Patriot if I live in another state?</summary><p>Yes. The whole deal can be done by phone, text and email, signed electronically and delivered to your door in any of the 50 states. You pay your home state&rsquo;s tax and register it where you live.</p></details>'
+'</div>'

+'<h2 class="s">Keep Researching</h2>'
+'<ul class="gwx-go">'
+'<li><a href="/jeep-grand-wagoneer-research-hub">Grand Wagoneer research hub</a></li>'
+'<li><a href="/blog/2026-2027-jeep-grand-wagoneer-and-grand-wagoneer-l-trims-tulsa">Trim guide</a></li>'
+'<li><a href="/grand-wagoneer-vs-grand-wagoneer-l-tulsa-ok">Grand Wagoneer vs. L</a></li>'
+'<li><a href="/blog/grand-wagoneer-upland-vs-overland-owasso-ok">Upland vs. Overland</a></li>'
+'<li><a href="/jeep-grand-wagoneer-vs-grand-cherokee-l-tulsa-ok">Grand Wagoneer vs. Grand Cherokee L</a></li>'
+'<li><a href="/car-shipping-faq">Delivery FAQ</a></li>'
+'<li><a href="/finance-a-car-remotely">Financing from out of state</a></li>'
+'<li><a href="/build-my-deal">Build My Deal</a></li>'
+'</ul>'
+'</section>';

function place(){
  if(document.getElementById('grand-wagoneer-buyers-guide'))return true;
  var list=document.querySelector('[class*="vehiclesListContent"]');if(!list)return false;
  var cards=list.querySelectorAll('[aria-label="Vehicle Card"]');if(!cards.length)return false;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var box=document.createElement('div');box.innerHTML=H;var sec=box.firstChild;
  var at=cards.length>=24?cards[23]:cards[cards.length-1];
  var n=at;while(n.parentElement&&n.parentElement!==list)n=n.parentElement;
  if(n.nextSibling)list.insertBefore(sec,n.nextSibling);else list.appendChild(sec);
  var h1=document.querySelector('h1');if(h1&&/^PREVIEW/.test(h1.textContent))h1.textContent='New Grand Wagoneer for Sale in Tulsa, OK';
  return true;
}
var tries=0;(function go(){if(place()||++tries>60)return;setTimeout(go,250);})();
})();
