// hi-vis ve pack-off arayüz akışı: butonlar, SPP göstergesi, mühendisin sözleri
const{chromium}=require('playwright'),O=require('os').tmpdir()+'/hv-';
(async()=>{const b=await chromium.launch();await Promise.all([['desk',1440,900],['phone',430,932],['land',932,430]].map(async([n,w,h])=>{const p=await b.newPage({viewport:{width:w,height:h}}),e=[];p.on('pageerror',x=>e.push(x.message));p.setDefaultTimeout(6000);
const shot=f=>p.screenshot({path:O+n+'-'+f+'.png'}),spp=()=>p.evaluate(()=>[...document.querySelectorAll('#stats .s')].find(x=>x.textContent.includes('SPP')).innerText.replace(/\n/g,' '));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#atla');await p.evaluate(()=>{Math.random=()=>.5});await p.click('#next');await p.click('#spud');
await p.evaluate(()=>{s.fi=3;s.rig=3;s.spud=true;s.t=10;s.tested=true;s.dayT=0;s.d=s.md=2600;s.cased=2200;s.bop=true;s.stk.g=400;s.a=mud(700,11.5,.815);s.res=mud(300,11.2,.82);s.cost=0;s.extra=9e6;ui()});console.log(n,'önce',await spp());
for(let i=1;i<4;i++){await p.click('#hivis');await p.waitForTimeout(900);console.log(n,i+'. pil',await spp(),'|',await p.textContent('#msg'),'|',await p.evaluate(()=>said?.t));if(i===2)await shot(1)}
await p.evaluate(()=>{said=null;scrollTo(0,0)});await p.waitForTimeout(1500);await shot(2);
await p.click('#flow');await p.click('#flow');await p.waitForTimeout(300);console.log(n,'debi',await spp(),'|',await p.evaluate(()=>said?.t));
for(const[q,k]of[['#add [data-k=o]','dizel'],['#add [data-k=cen]','santrifüj'],['#tact [data-k=tr]','yeni çamur']]){await p.click(q);if(await p.$('#dlg[open]')){await p.click('#dr button');await p.waitForTimeout(100)}console.log(n,k,await spp(),'|',await p.evaluate(()=>said?.t))}
await p.evaluate(()=>{said=anim=null;s.a=mud(700,11.5,.815);s.cut=62;s.rop=2;s.flow=0;s.loss=0;step(s,()=>.5,.2);after()});await p.waitForTimeout(1000);await p.evaluate(()=>scrollTo(0,0));await shot(3);console.log(n,'pack-off',await p.evaluate(()=>s.stuck),await spp(),await p.textContent('#emer'),await p.isEnabled('#hivis'));
await p.click('#hivis');await p.waitForTimeout(700);console.log(n,'çözüm',await p.evaluate(()=>s.stuck),await p.textContent('#msg'));await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(200);await shot(4);console.log(n,'hata',e)})).catch(x=>console.log('DÜŞTÜ',x.message.slice(0,400)));await b.close()})();
