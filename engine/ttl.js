/* Patriot TT&L estimate engine. Same code runs in node (tests) and in the browser (tag 11399).
   calc(R, opt, d) -> {lines:{...}, total}
   R   = rules/<ST>.json
   opt = the shopper's ZIP option from zips/<ST>.json (null for states without local data)
   d   = {price: selling price AFTER rebates, rebate: rebates already deducted, trade, isNew, modelYear, regYear,
          financed, fuel:'gas'|'hybrid'|'phev'|'ev', body:'car'|'truck', weight (curb lb), gvwr, msrp, hp (MO taxable hp),
          firstReg (used vehicle first registered in this state), months (KS registration months, default 12) } */
(function (root) {
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  var yr = function (d) { return d.regYear || new Date().getFullYear(); };
  var M = {};

  M.ok = function (R, o, d) {
    var p = d.price, x = {}, ex = R.taxes[0], f = {};
    R.fees.forEach(function (z) { f[z.id] = z; });
    x.excise = Math.round(d.isNew ? p * ex.new.rate / 100 : (p <= ex.used.flat_upto ? ex.used.flat : ex.used.flat + (p - ex.used.flat_upto) * ex.used.rate_above / 100));
    x.sales = r2(Math.max(0, p - (d.trade || 0)) * R.taxes[1].rate / 100);
    var age = d.isNew ? 1 : Math.max(1, yr(d) - d.modelYear);
    x.registration = f.registration.by_age_years.filter(function (b) { return age <= b[0]; })[0][1];
    x.title = f.title.amount; x.insurance = f.insurance.amount;
    x.tire = (d.isNew || d.firstReg) ? r2(f.tire.per_tire * f.tire.tires) : 0;
    x.lien = d.financed ? f.lien.amount : 0;
    if (d.fuel === 'ev' || d.fuel === 'phev') { var t = f.ev.by_gvwr[d.fuel]; x.ev = (d.gvwr || 0) < 6000 ? t[0][1] : t[1][1]; }
    return x;
  };

  M.tx = function (R, o, d) {
    var x = {}, c = o && o.c, g = R.registration;
    x.tax = r2(Math.max(0, d.price - (d.trade || 0)) * R.tax.rate / 100);
    x.title = c && R.title.tier33.indexOf(c) >= 0 ? 33 : R.title.default;
    x.registration = r2(((d.gvwr || 0) > 6000 && d.body === 'truck' ? g.gt6000_le10000 : g.le6000) + g.texassure);
    x.local = c != null && R.county_local_fee[c] != null ? R.county_local_fee[c] : 10;
    x.processing = g.processing;
    x.inspection = d.isNew ? g.inspection_new : g.inspection_used;
    if (d.fuel === 'ev') x.ev = d.isNew ? g.ev_new : g.ev_used;
    return x;
  };

  M.ks = function (R, o, d) {
    var x = {}, P = R.property_tax, g = R.registration, mo = (d.months || g.months) / 12;
    var local = o ? (o.cr + o.pr) : 0;
    x.tax = r2(Math.max(0, d.price - (d.trade || 0)) * (R.tax.state_rate + local) / 100);
    if (d.msrp) {
      var v = d.msrp * 0.85, mid;
      if (v > 22000) mid = 2000 * (Math.ceil((v - 22000) / 2000) + 20) - 19000;
      else mid = (P.classes.filter(function (c) { return v <= c[2]; })[0] || P.classes[P.classes.length - 1])[1];
      var age = Math.max(0, yr(d) - d.modelYear);
      var levy = o && P.levy[o.c] != null ? P.levy[o.c] : 0.12;
      x.property = r2(Math.max(P.minimum, mid * Math.pow(1 - P.depr_per_year, age) * P.assessment * levy) * mo);
    }
    var base = d.body === 'truck' ? (d.fuel === 'ev' ? g.ev_truck : (d.fuel === 'phev' || d.fuel === 'hybrid') ? g.hybrid_phev_truck : g.truck_12m)
      : d.fuel === 'ev' ? g.ev_car : d.fuel === 'phev' ? g.phev_car : d.fuel === 'hybrid' ? g.hybrid_car : ((d.weight || 4000) > 4500 ? g.car_gt4500 : g.car_le4500);
    x.registration = r2(base * mo);
    var s = g.surcharges; x.fees = r2(s.highway_patrol + s.law_enforcement_training + s.modernization + s.county_service + s.transaction + s.plate);
    x.title = g.title; if (d.financed) x.lien = g.lien;
    return x;
  };

  M.mo = function (R, o, d) {
    var x = {}, f = R.fees;
    x.tax = r2(Math.max(0, d.price - (d.trade || 0)) * (R.tax.state_rate + (o ? o.r : 0)) / 100);
    x.title = r2(f.title + f.title_processing);
    var reg;
    if (d.body === 'truck') reg = f.truck_weight[f.truck_weight.default];
    else if (d.fuel === 'ev') reg = f.hp_table[0][1];
    else { var hp = d.hp || 34.3; reg = f.hp_table.filter(function (h) { return hp <= h[0]; })[0][1]; }
    x.registration = r2(reg + f.registration_processing);
    return x;
  };

  M.ar = function (R, o, d) {
    var x = {}, T = R.tax, f = R.fees;
    var gross = d.price + (d.rebate || 0), base = Math.max(0, gross - (d.trade || 0));
    var tex = o && /texarkana/i.test(o.n);
    var st = T.state_rate;
    if (!d.isNew) st = gross < T.used_tiers.under ? 0 : gross < T.used_tiers.reduced_below ? T.used_tiers.reduced_rate : st;
    if (tex && st === T.state_rate) st = T.texarkana_state_rate;
    x.state = r2(base * st / 100);
    x.local = o ? r2(Math.min(base, T.local_cap_base) * (o.cr + o.pr) / 100) : 0;
    var w = d.weight || 4000, rg = f.registration;
    x.registration = r2((d.body === 'truck' ? rg.truck_half_3qtr_1ton : w <= 3000 ? rg.car_le3000 : w <= 4500 ? rg.car_3001_4500 : rg.car_gt4500) + f.decal + f.postage);
    x.title = f.title; if (d.financed) x.lien = f.lien;
    if (f[d.fuel]) x.ev = f[d.fuel];
    return x;
  };

  M.nm = function (R, o, d) {
    var x = {}, f = R.fees;
    x.tax = r2(Math.max(0, d.price - (d.trade || 0)) * R.tax.rate / 100);
    var old = !d.isNew && (yr(d) - d.modelYear) >= 5, i = old ? 1 : 0, w = d.weight || 4000, reg;
    if (d.body === 'truck') { var g = d.gvwr || 7000, row = f.truck.filter(function (t) { return g <= t[0]; })[0] || f.truck[f.truck.length - 1]; reg = row[1 + i]; }
    else reg = (w <= 2000 ? f.passenger.le2000 : w <= 3000 ? f.passenger['2001_3000'] : f.passenger.gt3000)[i];
    var p = f.per_registration; x.registration = r2(reg + p.admin + p.mfra + p.beautification + p.tire);
    x.title = r2(f.title.transaction + f.title.admin);
    return x;
  };

  M.co = function (R, o, d) {
    var x = {}, f = R.fees, truck = d.body === 'truck';
    x.tax = r2(Math.max(0, d.price - (d.trade || 0)) * (o ? o.r : R.tax.state_rate) / 100);
    if (d.msrp) {
      var yos = Math.max(1, yr(d) - d.modelYear + 1); if (d.isNew) yos = 1;
      var rate = f.sot_rates[Math.min(yos, f.sot_rates.length) - 1];
      x.ownership = Math.round(d.msrp * (truck ? f.sot_value.light_truck : f.sot_value.passenger) * rate);
    }
    var w = d.weight || (truck ? 5200 : 3800), base;
    if (truck) { if (w > 4500) base = f.base_truck.over + f.base_truck.per100 * (w - 4500) / 100; else { var t = f.base_truck.table, i2 = 0; while (i2 < t.length - 2 && w > t[i2 + 1][0]) i2++; base = t[i2][1] + (t[i2 + 1][1] - t[i2][1]) * (w - t[i2][0]) / (t[i2 + 1][0] - t[i2][0]); } }
    else base = w <= 2000 ? 6 : w <= 4500 ? 6 + 0.2 * (w - 2000) / 100 : 12.5 + 0.6 * (w - 4500) / 100;
    var band = w <= 2000 ? 0 : w <= 5000 ? 1 : 2;
    x.registration = r2(base + f.road_safety[band] + f.bridge_safety[band] + f.fixed + f.plates + (o && o.e ? f.emissions_area : 0));
    if (d.fuel === 'ev' || d.fuel === 'phev') x.ev = r2(f.plugin_fee + f.road_usage[d.fuel]);
    x.title = f.title;
    return x;
  };

  function calc(R, opt, d) {
    var lines = M[R.method || 'ok'](R, opt, d), total = 0;
    for (var k in lines) total += lines[k] || 0;
    return { lines: lines, total: r2(total) };
  }
  var api = { calc: calc, methods: M };
  if (typeof module !== 'undefined') module.exports = api; else root.PatriotTTL = api;
})(this);
