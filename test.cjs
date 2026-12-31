// Run the same pure function used by the single-file page.
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const calculate = require('node:vm').runInNewContext(html.split('<script id="math">')[1].split('</script>')[0]+';calculate');
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-7, x+' vs '+y);
const v={rpm:28800,ratio:30,mass:127,reserve:0,k:.55,rho:1.2,length:260,width:55,angle:80,aspect:5,cz:.8,gearEff:75};
const calc=(s,data={},mode='rpm',aero='cz',pm='none')=>calculate({...v,...data},s,mode,aero,pm);
for(const s of ['angle','width','length','both']){
 const {goal,f,cases}=calc(s);
 near(goal,1.24587);near(f,16);
 const {length,width,angle}=cases[0];
 near(calc('check',{length,width,angle}).cases[0].result,127);
 if(s==='both')near(length/width,5);
}
near(calc('angle',{lift:127,testHz:16,testAngle:80},'rpm','test').cases[0].angle,80);
near(calc('check',{torque:.02},'rpm','cz','torque').crank,.45);
near(calc('check',{watts:24},'rpm','cz','watts').power,18);
const kv=calc('check',{volts:10,kv:3600,load:80,amps:3,motorEff:80},'kv','range','amps');
near(kv.f,16);near(kv.power,18);assert.equal(kv.cases.length,3);
near(calc('check',{hz:32},'hz').cases[0].force,4*kv.cases[1].force);
near(calc('width',{reserve:30}).cases[0].width,1.3*calc('width').cases[0].width);
console.log('Wingbeat calculation tests passed.');
