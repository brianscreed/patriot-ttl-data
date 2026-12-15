// Reference calculator for rules/OK.json (used by tests; same math goes into tag 11399).
// d = {price (after rebates), trade, isNew, modelYear, regYear, financed, fuel:'gas'|'ev'|'phev', gvwr, firstOkReg}
function okTTL(R, d) {
  var p = Math.max(0, d.price), tr = Math.max(0, d.trade || 0), x = {};
  var ex = R.taxes[0], st = R.taxes[1];
  x.excise = Math.round(d.isNew ? p * ex.new.rate / 100 : (p <= ex.used.flat_upto ? ex.used.flat : ex.used.flat + (p - ex.used.flat_upto) * ex.used.rate_above / 100));
  x.sales = Math.round(Math.max(0, p - tr) * st.rate) / 100;
  var age = d.isNew ? 1 : Math.max(1, (d.regYear || new Date().getFullYear()) - d.modelYear);
  var f = {}; R.fees.forEach(function (z) { f[z.id] = z; });
  x.registration = f.registration.by_age_years.find(function (b) { return age <= b[0]; })[1];
  x.title = f.title.amount; x.insurance = f.insurance.amount;
  x.tire = (d.isNew || d.firstOkReg) ? Math.round(f.tire.per_tire * f.tire.tires * 100) / 100 : 0;
  x.lien = d.financed ? f.lien.amount : 0;
  x.ev = 0; if (d.fuel === 'ev' || d.fuel === 'phev') { var t = f.ev.by_gvwr[d.fuel]; x.ev = (d.gvwr || 0) < 6000 ? t[0][1] : t[1][1]; }
  x.total = Math.round(Object.keys(x).reduce(function (s, k) { return s + x[k]; }, 0) * 100) / 100;
  return x;
}
if (typeof module !== 'undefined') module.exports = okTTL;
