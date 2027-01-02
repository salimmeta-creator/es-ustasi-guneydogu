// tam akış: spud, zaman hızı, NPT, BOP, geliş, öldürme, taşma, sipariş
const{chromium}=require('playwright'),O=require('os').tmpdir()+'/a-';
(async()=>{const b=await chromium.launch();await Promise.all([['desk',1100,900],['phone',390,844]].map(async([n,w,h])=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.4}),e=[];p.on('pageerror',x=>e.push(x.message));p.setDefaultTimeout(6000);
const L=(...a)=>console.log(n,...a),cv=async f=>{await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(60);const q=await(await p.$('#cv')).boundingBox();await p.screenshot({path:O+n+'-'+f+'.png',clip:{x:q.x,y:q.y,width:q.width,height:n==='desk'?250:170}})},ev=(f,a)=>p.evaluate(f,a),msg=()=>p.textContent('#msg');
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#atla');await ev(()=>{Math.random=()=>.5});await p.click('#next');await p.click('#spud');
await p.click('#drill');L(await msg());await p.screenshot({path:O+n+'-0.png',fullPage:true});
await p.click('#tact [data-k=die]');await p.click('#tact [data-k=brine]');await p.click('#tact [data-k=mix]');await p.click('#chem [data-buy="bar:2"]');await p.click('#chem [data-buy="p:0"]');await p.click('#chem [data-buy="c:1"]');await p.waitForTimeout(3600);await cv(1);
await p.waitForTimeout(2200);L('stok',await ev(()=>JSON.stringify(s.stk)));await ev(()=>{wait(s,40);ui()});await p.click('#drill');L(await msg());
const t0=await ev(()=>s.t);await p.click('#drill');await p.waitForTimeout(5000);L('5 sn =',((await ev(()=>s.t))-t0).toFixed(2),'saat, derinlik',(await ev(()=>s.d)).toFixed(1));
await p.click('#drill');const c0=await ev(()=>s.parts.NPT||0);await p.waitForTimeout(5300);L('5,3 sn duruş NPT',await ev(()=>s.parts.NPT)-c0,await p.textContent('#wait'));
// kaçak: sondaj durmaz
await ev(()=>{s.d=1150;s.cased=700;s.phase=null;s.a=mud(700,10,.8);form(s).vug=9;running=true});await p.waitForTimeout(700);L('kaçakta sondaj',await ev(()=>[running,s.loss>4].join()));await ev(()=>{form(s).vug=1});
// düşük ES
await ev(()=>{s.a.p*=.05;s.a.s*=.05;s.flag={}});await p.waitForTimeout(700);L('ES',await ev(()=>Math.round(props(s.a).es)),await msg());
// ilk casing ve BOP
await ev(()=>{stopDrill();s.a=mud(700,9.4,.79);s.d=700;s.cased=0;s.cut=s.drag=0;s.phase='casing';ui()});await p.click('#done button');await p.waitForTimeout(4600);L('pencere',await p.textContent('#dt'));await p.screenshot({path:O+n+'-bop.png'});await p.click('#dr button:nth-child(1)');await p.waitForTimeout(700);await cv('b0');await p.waitForTimeout(700);await cv('b1');await p.waitForTimeout(2000);L(await p.textContent('#dt'),await ev(()=>s.bop));await p.click('#dr button:nth-child(1)');
// BOP ile geliş
await ev(()=>{s.a=mud(700,9.2,.79);s.kick=true;s.gain=20;s.spud=true;after()});const v0=await ev(()=>vol(s.a));await p.waitForTimeout(1500);L('tank artışı',((await ev(()=>vol(s.a)))-v0).toFixed(1));await cv(2);await p.click('#emer [data-k=shut]');L(await msg());await p.waitForTimeout(3000);await ev(()=>scrollTo(0,0));await p.screenshot({path:O+n+'-kapali.png'});
await p.click('#emer [data-k=d1]');L(await msg());await ev(()=>{while(props(s.a).mw<killMW(s))treat(s,'bar');ui()});await p.click('#emer [data-k=d2]');L(await msg(),await ev(()=>s.kick));
// taşma
await ev(()=>{anim=null;s.a=mud(990,9.9,.79);ui()});await p.click('#add [data-k=o]');await p.waitForTimeout(2600);await cv(3);await p.waitForTimeout(2200);await cv(4);await p.waitForTimeout(2200);L(await p.textContent('#dt'));await p.click('#dr button');
await ev(()=>{anim=null;const o=s.parts['Çevre cezası'];spill(s,'Brine tankı',95);s.brine=250;window.fark=s.parts['Çevre cezası']-o;after()});L('brine cezası',await ev(()=>fark));await p.waitForTimeout(5300);await cv('br');await p.waitForTimeout(1500);L((await p.textContent('#db')).slice(0,140));await p.click('#dr button');
// kelly manevra
await ev(()=>{s.a=mud(700,9.9,.79);s.drag=60;ui()});await p.click('#ream');await p.waitForTimeout(700);await cv(5);await p.waitForTimeout(700);await cv(6);
// BOP yok: blowout
await ev(()=>{anim=null;s.bop=false;s.a=mud(700,9,.79);s.kick=true;s.shut=false;s.gain=88;after()});await p.waitForTimeout(300);await cv(7);await p.waitForFunction(()=>s.over,null,{timeout:6000});await p.waitForTimeout(3200);await cv(8);await p.waitForTimeout(3200);L(await p.textContent('#dt'),(await p.textContent('#db')).slice(0,60));L('hata',e)})).catch(x=>console.log(x.message.slice(0,500)));await b.close()})();
