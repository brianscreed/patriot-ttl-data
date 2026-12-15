// node tests/run.js  — checks every tests/<ST>.json case against engine/ttl.js + rules + zips
var fs = require('fs'), path = require('path'), E = require('../engine/ttl.js'), bad = 0, n = 0;
fs.readdirSync(__dirname).filter(function (f) { return /^[A-Z]{2}\.json$/.test(f); }).forEach(function (f) {
  var st = f.slice(0, 2), T = JSON.parse(fs.readFileSync(path.join(__dirname, f)));
  var R = JSON.parse(fs.readFileSync(path.join(__dirname, '../rules', st + '.json')));
  var Z = fs.existsSync(path.join(__dirname, '../zips', st + '.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, '../zips', st + '.json'))).zips : null;
  T.cases.forEach(function (c) {
    var opt = null;
    if (Z) { var os = Z[c.zip] || []; opt = c.option ? os.filter(function (o) { return o.n === c.option; })[0] : os[0]; }
    var r = E.calc(R, opt, c.deal), ok = Math.abs(r.total - c.expect) < 0.01; n++;
    if (!ok) bad++;
    console.log((ok ? 'PASS ' : 'FAIL ') + st + ' ' + c.zip + ' ' + (opt ? opt.n : c.city || '') + ' ' + r.total + (ok ? '' : ' expect ' + c.expect + ' ' + JSON.stringify(r.lines)));
  });
});
console.log(n + ' cases, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
