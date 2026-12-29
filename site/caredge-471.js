/* CarEdge Certified footer badge - image only, not clickable (12/29/2026) */
(function(){if(window.__ptrCE)return;window.__ptrCE=1;
var SRC='https://caredge.com/dti-api/badge/patriot-hyundai--ok-bartlesville/image?format=pill&variant=light';
function add(){var f=document.querySelector('footer');if(!f||document.getElementById('ptr-ce-foot'))return;var cap=f.querySelector('[class*="CaptchaNotice-module"]');
var d=document.createElement('div');d.id='ptr-ce-foot';d.style.cssText='text-align:center;padding:14px 12px 4px';
d.innerHTML='<img src="'+SRC+'" alt="CarEdge Certified for pricing transparency: Patriot Hyundai" width="200" height="46" loading="lazy" decoding="async" style="width:200px;height:46px;display:inline-block">';
if(cap&&cap.parentNode)cap.parentNode.insertBefore(d,cap);else f.appendChild(d);}
var n=0,t=setInterval(function(){add();if(++n>40)clearInterval(t);},1500);
if(window.ptrReg)window.ptrReg(add);
})();
