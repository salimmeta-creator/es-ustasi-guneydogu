const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();await Promise.all([['desk',1100,900,6],['phone',390,844,0]].map(async([n,w,h,f])=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:n==='desk'?1.2:1.6}),e=[];p.on('pageerror',x=>e.push(x.message));p.setDefaultTimeout(6000);
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.click(`#pf button:nth-child(${f+1})`);await p.click('#next');await p.click('#spud');
await p.evaluate(()=>{prepare(s);while(wxOf(s,s.t)!=='don')s.t+=1;s.jobs.find(j=>j.k==='mix').left=3;s.d=100;s.t+=1;ui()});await p.click('#drill');await p.waitForTimeout(900);
const st=()=>p.evaluate(()=>JSON.stringify({don:s.frozen,t:+s.t.toFixed(1),cost:Math.round(s.cost),run:running,jobs:s.jobs.map(j=>j.k+j.left),bar:can(s,'bar'),yedek:!!s.res,crew:crew.m,cb:$('cbtn').hidden?'-':$('cbtn').textContent,msg}));
console.log(n,await st());await p.waitForTimeout(900);await p.screenshot({path:require('os').tmpdir()+'/'+`d-${n}-0.png`});
await p.click('#tact [data-k=mix]');console.log(n,await p.textContent('#msg'));if(n==='desk')await p.click('#cbtn');else await p.click('#emer [data-k=thaw]');const t0=Date.now();await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(2600);await p.screenshot({path:require('os').tmpdir()+'/'+`d-${n}-1.png`});
await p.waitForFunction(()=>!s.frozen,null,{timeout:8000});console.log(n,'tamir sn',(Date.now()-t0)/1000,await st());await p.waitForTimeout(3300);console.log(n,await st(),e)}));await b.close()})();
