// Snapshot of the tax module from Motive tag 11399 (PATRIOT BUILD MY DEAL), 12/14/2026. Reference only; the live tag is the source of truth.
/* ===== Taxes =====
   OK: 3.25% excise (used: $20 on first $1,500 + 3.25% of the rest) + 1.25% sales tax, both on the price BEFORE trade (68 O.S. 2104; OAC 710:65-19-215).
   KS: 6.5% state + local, on price AFTER trade (KDOR Pub. KS-1526). MO: 4.225% state + local, on price AFTER trade (MO DOR). */
var KS={coffeyville:9.5,independence:9.5,chanute:9.5,pittsburg:10,parsons:11.25},KSAVG=8.65;
var MO={joplin:8.725,'webb city':8.725,carthage:8.35,neosho:8.85,springfield:8.1},MOAVG=8.33;
var SN={OK:'Oklahoma',KS:'Kansas',MO:'Missouri',AR:'Arkansas',TX:'Texas'};
/* ===== Estimated TT&L for every state (12/13/2026). [rate %, trade rule: 1=full credit, 0=none, 'n'=new only, number=credit cap $, flat title/reg fees] ===== */
var ST50={AL:[4.5,1,45],AK:[0,0,100],AZ:[8.54,1,520],CA:[9.03,0,250],CO:[7.89,1,250],CT:[6.35,1,255],DE:[5.25,1,40],DC:[7,0,100],FL:[6,1,375],GA:[7,1,40],HI:[4.5,0,250],ID:[6.03,1,70],IL:[8.98,1,320],IN:[7,1,150],IA:[5,1,150],KY:[6,1,30],LA:[10.13,1,140],ME:[5.5,1,100],MD:[6.5,1,150],MA:[6.25,1,135],MI:[6,12000,200],MN:[6.875,1,300],MS:[5,1,50],MT:[0,0,250],NE:[6.98,1,100],NV:[8.24,1,400],NH:[0,0,300],NJ:[6.625,1,275],NM:[4,1,60],NY:[8.54,1,215],NC:[3,1,115],ND:[5,1,100],OH:[7.29,'n',65],OR:[0,0,300],PA:[6.34,1,120],RI:[7,1,100],SC:[5,1,55],SD:[4,1,60],TN:[7,1,45],TX:[6.25,1,120],UT:[7.42,1,150],VT:[6,1,100],VA:[4.15,0,55],WA:[9.87,1,250],WV:[6,1,60],WI:[5.72,1,165],WY:[5.39,1,60]};
function tax50(st,price,trade,isNew){var r=ST50[st];if(!r)return null;var rule=r[1],cr=rule===1?trade:rule==='n'?(isNew?trade:0):typeof rule==='number'?Math.min(trade,rule):0,base=Math.max(0,price-cr),amt;
  if(st==='CT'&&price>50000)amt=base*.0775;
  else if(st==='FL')amt=base*.06+Math.min(base,5000)*.01;
  else if(st==='SC')amt=Math.min(500,base*.05);
  else if(st==='TN')amt=base*.07+88;
  else if(st==='VA')amt=Math.max(75,base*.0415);
  else if(st==='OR')amt=isNew?price*.005:0;
  else amt=base*r[0]/100;
  if(st==='CA')amt+=price*.0065;
  return amt+r[2];}
function taxAR(price,trade){var base=Math.max(0,price-trade);if(price<4000)return 35;if(price<=10000)return base*.035+35;return base*.065+Math.min(base,2500)*.0298+35;}
function okReg(y){var a=new Date().getFullYear()-(+y||0)+1;return a<=4?96:a<=8?86:a<=12?46:a<=16?26:16;}
function taxes(price,trade,isNew,year){
  if(!D.zip||!D.st)return null;var st=D.st,c=String(D.city||'').trim().toLowerCase();
  if(st==='OK'){var ex=isNew?price*.0325:(price<=1500?20:20+(price-1500)*.0325);return {amt:ex+price*.0125+okReg(year)+11,ok:1};}
  if(st==='KS'||st==='MO'){var T=st==='KS'?KS:MO,r=T[c];if(r==null)r=st==='KS'?KSAVG:MOAVG;return {amt:Math.max(0,price-trade)*r/100+(st==='MO'?8.5:0),ok:1,rate:r};}
  if(st==='AR')return {amt:taxAR(price,trade),ok:1,est:1};
  var a50=tax50(st,price,trade,isNew);if(a50!=null)return {amt:a50,ok:1,est:1};
  return {amt:0,ok:0};
}
