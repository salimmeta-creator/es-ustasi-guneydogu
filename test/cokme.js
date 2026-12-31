const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),e=[];
await Promise.all([['desk',{width:1200,height:850},0,null],['phone',{width:390,height:844},1,'s']].map(async([n,v,fi,dir])=>{const p=await b.newPage({viewport:v});p.setDefaultTimeout(5000);p.on('pageerror',x=>e.push(n+': '+x.stack));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.click(`#pf [data-i="${fi}"]`);await p.click('#next');await p.click('#spud');
// casing altında, ağırlık programın 0,3 ppg altında, 24 saate az kala
await p.evaluate(dir=>{const F=FIELDS[s.fi];s.cased=F.kop;s.dir=dir;s.d=F.kop+(dir?800:330);s.md=mdAt(s,s.d);s.a=mud(800,prog(s).mw[0]-.25);s.low=11;s.cost=1000;ui()},dir);
await p.click('#drill');let i=0;while(i++<60&&!await p.evaluate(()=>s.phase==='collapsed')){await p.waitForTimeout(150);await p.evaluate(()=>{if(!running&&!s.phase&&!$('dlg').open){s.stuck=null;$('drill').click()}})}
console.log(n,await p.evaluate(()=>s.phase+' '+s.t.toFixed(1)+' | '+s.log.slice(0,3).map(l=>l.x).join(' || ')));
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(1300);await p.screenshot({path:require('os').tmpdir()+'/'+n+'k0.png'});await p.waitForTimeout(4200);await p.screenshot({path:require('os').tmpdir()+'/'+n+'k1.png'});
await p.click('#dr button:nth-child(5)');for(const k of[0,1]){await p.click('#cbtn');await p.evaluate(()=>{Math.random=()=>.99});await p.click('#dr button:nth-child(1)');if(!k){await p.waitForTimeout(1200);await p.screenshot({path:require('os').tmpdir()+'/'+n+'r1.png'});await p.waitForTimeout(2500)}else await p.waitForTimeout(3700);await p.click('#dr button:last-child')}
await p.click('#cbtn');await p.click('#dr button:nth-child(1)');await p.waitForTimeout(3700);console.log(n,'3 başarısız:',await p.evaluate(()=>$('dt').textContent+' '+s.lost));
if(n==='desk'){await p.click('#dr button:nth-child(1)');}else{await p.click('#dr button:nth-child(3)');await p.click('#cbtn');await p.click('#dr button:nth-child(1)')}
await p.evaluate(()=>{let j=0;while(j++<14&&!s.phase){s.a=mud(800,prog(s).mw[0]+.3);s.cut=s.drag=s.caving=0;s.stuck=null;step(s)}s.gas=false;ui();scrollTo(0,0)});await p.waitForTimeout(600);await p.screenshot({path:require('os').tmpdir()+'/'+n+'k2.png'});
await p.evaluate(()=>{collapse(s,'deneme.');after()});await p.waitForTimeout(5000);await p.evaluate(()=>{Math.random=()=>0});await p.click('#dr button:nth-child(1)');await p.waitForTimeout(500);console.log(n,'başarılı kurtarma:',await p.evaluate(()=>s.phase+' '+s.log[0].x));await p.waitForTimeout(3000);await p.evaluate(()=>{collapse(s,'deneme 2.');after()});await p.waitForTimeout(5000);await p.click('#dr button:nth-child(4)');await p.waitForTimeout(200);await p.click('#dr button:nth-child(2)');await p.waitForTimeout(700);await p.screenshot({path:require('os').tmpdir()+'/'+n+'k3.png'});
console.log(n,(await p.$eval('#dlg',d=>d.innerText)).replace(/\s+/g,' ').slice(0,420));await p.close()}));console.log(e);await b.close()})();
