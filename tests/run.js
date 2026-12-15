var fs=require('fs'),path=require('path'),R=JSON.parse(fs.readFileSync(path.join(__dirname,'../rules/OK.json'))),T=JSON.parse(fs.readFileSync(path.join(__dirname,'OK.json'))),calc=require('../engine/ok.js'),bad=0;
T.cases.forEach(function(c){var r=calc(R,c.deal),ok=Math.abs(r.total-c.expect)<0.01;if(!ok)bad++;console.log((ok?'PASS':'FAIL'),c.zip,c.city,r.total,'expect',c.expect,JSON.stringify(r));});
process.exit(bad?1:0);
