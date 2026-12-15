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

  // ---------- Group 3 ----------
  var net = function (d) { return Math.max(0, d.price - (d.trade || 0)); };           // price after rebates, minus trade
  var age0 = function (d) { return d.isNew ? 0 : Math.max(0, yr(d) - d.modelYear); };   // model years old (new = 0)

  M.ia = function (R, o, d) {
    var x = {}, f = R.fees, g = f.registration, a = age0(d);
    x.tax = r2(net(d) * R.tax.rate / 100);
    if (a >= g.flat_age) x.registration = g.flat;
    else {
      var vp = (d.msrp || d.price) * g.value_pct / 100 * (a > g.half_after ? 0.5 : a > g.three_qtr_after ? 0.75 : 1);
      x.registration = r2(Math.max(a > g.three_qtr_after ? g.min_older : 0, vp + g.per_100lb * Math.ceil((d.weight || 4000) / 100)));
    }
    if (f[d.fuel]) x.ev = f[d.fuel];
    x.title = f.title; if (d.financed) x.lien = f.lien;
    return x;
  };

  M.ne = function (R, o, d) {
    var x = {}, f = R.fees, v = d.msrp || d.price, yrs = d.isNew ? 1 : Math.max(1, yr(d) - d.modelYear + 1);
    x.state = r2(net(d) * R.tax.state_rate / 100);                // NE estimator rounds state and local separately
    if (o && o.r) x.local = r2(net(d) * o.r / 100);
    var bt = v < 4000 ? 25 : v < 6000 ? 35 : v < 8000 ? 45 : v < 10000 ? 60 : Math.min(1900, 100 + 40 * Math.floor((v - 10000) / 2000));
    x.mv_tax = r2(bt * (f.mv_tax_age[Math.min(yrs, f.mv_tax_age.length) - 1]));
    var bf = v < 20000 ? 5 : v < 40000 ? 20 : 30;
    x.mv_fee = r2(bf * (yrs <= 5 ? 1 : yrs <= 10 ? 0.7 : 0.35));
    x.registration = f.registration; x.plates = f.plates;
    if (o && o.w) x.wheel = o.w;
    x.title = f.title; if (d.financed) x.lien = f.lien;
    return x;
  };

  M.tn = function (R, o, d) {
    var x = {}, T = R.tax, f = R.fees, base = Math.max(0, d.price + (d.rebate || 0) - (d.trade || 0));   // TN taxes rebates
    var cap = o && T.local_cap_exceptions[o.c] ? T.local_cap_exceptions[o.c] : T.local_cap;
    x.state = r2(base * T.state_rate / 100);
    x.local = r2(Math.min(base, cap) * (o ? o.r : T.default_local) / 100);
    x.single_article = r2(Math.max(0, Math.min(base, T.single_article_to) - T.single_article_from) * T.single_article_rate / 100);
    x.registration = f.registration;
    var w = o && R.wheel_tax[o.c]; if (w) x.wheel = w;
    x.title = f.title; if (d.financed) x.lien = f.lien;
    return x;
  };

  M.ky = function (R, o, d) {
    var x = {}, f = R.fees;
    x.tax = r2(Math.max(0, d.price) * R.tax.rate / 100);        // usage tax on total consideration: no trade credit on out-of-state/new purchases
    x.registration = f.registration; x.title = r2(f.title + f.clerk); x.inspection = f.inspection;
    if (d.financed) x.lien = f.lien;
    return x;
  };

  M.il = function (R, o, d) {
    var x = {}, T = R.tax, f = R.fees, base = Math.max(0, d.price + (d.rebate || 0) - Math.min(d.trade || 0, T.trade_cap));
    x.state = r2(base * T.state_rate / 100);
    if (o && o.cook) x.cook = r2(base * T.cook_rate / 100);
    if (o && o.chi) x.chicago = r2(base * T.chicago_rate / 100);
    x.title = f.title; x.registration = d.fuel === 'ev' ? f.registration_ev : f.registration;
    return x;
  };

  M.la = function (R, o, d) {
    var x = {}, T = R.tax, f = R.fees, b = net(d);
    x.state = r2(b * T.state_rate / 100);
    x.local = r2(b * (o ? o.r : 0) / 100);
    if (d.body === 'truck') x.plate = (d.gvwr || 7000) <= 6000 ? f.plate_truck_le6000 : f.plate_truck_6001_10000;
    else x.plate = 2 * Math.max(10, Math.floor(d.price / 1000 + 0.5));
    x.title = f.title; x.handling = f.handling;
    if (d.financed) x.lien = f.lien;
    if (f.road_usage[d.fuel]) x.road_usage = f.road_usage[d.fuel];
    return x;
  };

  M.ms = function (R, o, d) {
    var x = {}, T = R.tax, f = R.fees, A = R.ad_valorem, a = age0(d);
    x.tax = r2(net(d) * T.rate / 100);
    var tv = a >= A.depreciation.length ? A.min_true_value : (d.msrp || d.price) * (1 - A.depreciation[a] / 100);
    var av = Math.max(A.min_assessed, tv * A.assessment_ratio), mills = o ? o.m : A.default_mills;
    x.ad_valorem = r2(Math.max(0, av * mills / 1000 - av * A.tag_credit_pct / 100));
    x.registration = f.registration; x.privilege = d.body === 'truck' ? f.privilege_truck : f.privilege_car;
    x.title = f.title;
    return x;
  };

  M.ut = function (R, o, d) {
    var x = {}, T = R.tax, f = R.fees, a = Math.max(0, yr(d) - d.modelYear);
    x.tax = r2(net(d) * (T.state_rate + (o ? o.r : T.default_local)) / 100);
    x.uniform_fee = (f.uniform_by_age.filter(function (b) { return a <= b[0]; })[0] || f.uniform_by_age[f.uniform_by_age.length - 1])[1];
    x.registration = r2(f.registration + f.additional_registration + f.state_fees);
    var ap = o && d.fuel !== 'ev' && f.air_pollution[o.c]; if (ap) x.air_pollution = ap;
    var cf = o && f.corridor[o.c]; if (cf) x.corridor = cf;
    if (f.alt_fuel[d.fuel]) x.alt_fuel = f.alt_fuel[d.fuel];
    x.title = f.title;
    return x;
  };

  M.wy = function (R, o, d) {
    var x = {}, f = R.fees, yos = d.isNew ? 1 : Math.max(1, yr(d) - d.modelYear + 1);
    x.tax = r2(net(d) * (R.tax.state_rate + (o ? o.r : 0)) / 100);
    x.county_fee = r2(Math.max(f.county_min, (d.msrp || d.price) * f.county_pct / 100 * f.year_of_service[Math.min(yos, f.year_of_service.length) - 1] / 100));
    x.state_fee = d.body === 'truck' ? f.state_truck : f.state_car;
    x.title = f.title;
    return x;
  };

  M.az = function (R, o, d) {
    var x = {}, T = R.tax, f = R.fees, b = net(d);
    x.state = r2(b * T.state_rate / 100);
    if (o && o.r) x.city = r2(o.t ? Math.min(b, o.t) * o.r / 100 + Math.max(0, b - o.t) * o.r2 / 100 : b * o.r / 100);
    var a = d.isNew ? 0 : Math.max(0, yr(d) - d.modelYear);
    x.vlt = r2(Math.max(f.vlt_min, (d.msrp || d.price) * f.vlt_assessed_pct / 100 * Math.pow(1 - f.vlt_depr / 100, a) * (a ? f.vlt_rate_used : f.vlt_rate_new) / 100));
    x.registration = r2(f.registration + f.air_quality);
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
