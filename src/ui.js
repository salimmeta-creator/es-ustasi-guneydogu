const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)');
const money=x=>'$'+Math.round(x).toLocaleString('tr-TR');
const clock=h=>`${Math.floor(h/24)+1}. gün ${String(Math.floor(h%24)).padStart(2,'0')}:${String(Math.floor(h*60%60)).padStart(2,'0')}`;
let s=null,fi=0,ri=0,running=false,timer=0,sound=true,ac,msg='',shown=false,saved=null;
const beep=(f,d,type='square',g=.04)=>{if(!sound)return;try{ac??=new AudioContext();ac.resume();const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(g,ac.currentTime);v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}};
const load=()=>{try{const x=JSON.parse(localStorage.es2||'null');if(x){x.m??=0;x.ok??={mw:0,es:0,owr:0};x.off??=0}return x&&FIELDS[x.fi]&&REPS[x.ri]&&!x.over?x:null}catch{return null}};
const save=()=>{try{if(s)localStorage.es2=JSON.stringify(s)}catch{}};
const picks=()=>{let best={};try{best=JSON.parse(localStorage.es2best||'{}')}catch{}
 $('pf').innerHTML=FIELDS.map((f,i)=>tile(FICON[i],i,i===fi,`${f.n} · ${f.lv}`,`<b>Bütçe ${money(f.par)} · plan ${f.days} gün</b><br>${f.d}<br><b>Baraka:</b> ${CAMP[i]}${best[i]?'<br>En iyi derece: '+best[i]+'/3':''}`)).join('');
 $('pr').innerHTML=REPS.map((r,i)=>tile(RICON[i],i,i===ri,r.n,r.d)).join('');
 saved=load();$('resume').hidden=!saved};
$('pf').onclick=e=>{const b=e.target.closest('button');if(b){fi=+b.dataset.i;picks()}};
$('pr').onclick=e=>{const b=e.target.closest('button');if(b){ri=+b.dataset.i;picks()}};
const show=game=>{$('setup').hidden=game;$('game').hidden=!game;$('menu').hidden=!game;if(game)size()};
let rg=0;const FITS={rec:'Önerilen',ok:'Uygun',risk:'Sınırda',no:'Yetersiz'};
const rigPicks=()=>{const F=FIELDS[fi];$('rt').innerHTML=`<b>${F.n}</b> · ${F.lv} · hedef ${F.f.at(-1).to} m · bütçe ${money(F.par)}`;
 $('pk').innerHTML=RIGS.map((r,i)=>{const t=rigFit(fi,i),ok=FIELDS.map((x,j)=>['rec','ok'].includes(rigFit(j,i))?SHORT[j]:0).filter(Boolean).join(', ');
  return tile(RIGC(r,i),i,i===rg,`${r.n} · ${rigType(r)} <em class="fit ${t}">${FITS[t]}</em>`,`<b>${r.hp} HP · ${r.cap} m’ye kadar · ${money(rigRate(fi,i)*24)}/gün</b><br>${r.td?'Geri tarama (backream) var':'Geri tarama yok, yerine kısa manevra'}<br><b>Uygun sahalar:</b> ${ok||'yok'}`,t==='no')}).join('');
 const t=rigFit(fi,rg),r=RIGS[rg];$('rn').textContent={rec:'Bu saha için en dengeli seçim.',ok:rigRate(fi,rg)>FIELDS[fi].rate?'Gücü fazlasıyla yeter, ama kirası bütçeyi zorlar.':'Derinliğe yeter ve ucuz, ama daha yavaş.'+(r.td?'':' Backream yok.'),risk:[r.cap<RIGNEED[fi]?'Derinlikte kapasite sınırına yaklaşır: yavaşlar, vinç arızası çıkabilir.':'',r.td?'':'Kelly kule bu zorlukta riskli: backream yok, tork daha hızlı artar.'].filter(Boolean).join(' '),no:''}[t]};
const page=n=>{$('p1').hidden=n===2;$('p2').hidden=n!==2;scrollTo(0,0)};
$('next').onclick=()=>{rg=RIGREC[fi];rigPicks();page(2)};$('back').onclick=()=>page(1);
$('pk').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){rg=+b.dataset.i;rigPicks()}};
$('spud').onclick=()=>{s=newWell(fi,ri,rg);page(1);anim=null;msg=`Kuyu açıldı. İlk aralık programı: ${progText(prog(s))}. Test yap, sonra sondaja başla.`;note(s,`Kuyuya başlandı: ${FIELDS[fi].n}, ${RIGS[rg].n} (${rigType(RIGS[rg])}).`);show(true);ui();scrollTo(0,0)};
$('resume').onclick=()=>{s=saved;s.tried??=[];s.low??=0;s.holes??=[];s.tgt??=0;s.dir??=null;s.md??=s.d;s.dev??=0;s.extra??=0;s.asks??=0;anim=null;s.cased??=FIELDS[s.fi].sec.reduce((a,x)=>x[0]<=s.d?x[0]:a,0);msg='Kaldığın yerden devam.';show(true);ui()};
const stopDrill=()=>{running=false;clearInterval(timer)};
$('menu').onclick=()=>{stopDrill();save();picks();show(false)};
$('snd').onclick=()=>{sound=!sound;$('snd').textContent=sound?'Ses açık':'Ses kapalı';$('snd').setAttribute('aria-pressed',sound)};
let anim=null;
const play=(k,dur=2.6,c)=>{anim=still.matches?null:{k,c,t:0,dur}};
const budgetCheck=()=>{if(!s||s.over||$('dlg').open||s.cost<=limit(s))return;stopDrill();ui();
 const F=FIELDS[s.fi],drop=[8,12,18][s.ri],need=s.cost-limit(s)+F.par*.1;
 ask('Bütçe aşıldı',`<p>Onaylı bütçe <b>${money(limit(s))}</b>, gerçekleşen <b>${money(s.cost)}</b>.</p><p>Devam etmek için yaklaşık <b>${money(Math.ceil(need/1000)*1000)}</b> ek ödenek istemen gerekiyor. Operatör güveni ${drop} puan düşecek.</p>`,[['Ek ödenek iste',()=>{const r=askExtra(s);msg=`Ek ödenek onaylandı: ${money(r.amount)}. Operatör güveni %${s.trust}.`;beep(300,.3);after()},'go']])};
const askSide=()=>{if(s?.phase!=='collapsed'||$('dlg').open)return;
 if(canRescue(s)){const R=prog(s),low=props(s.a).mw<R.mw[0]-.05;
  ask('Kuyu çöktü: kurtarma',`<p>${Math.round(s.d)} m’de cidar göçtü, dizi altında kaldı. Her yöntemi bir kez deneyebilirsin. Hepsi başarısız olursa sidetrack ya da terk kalır.</p>${low?`<p><b>Ağırlık hâlâ düşük.</b> Önce MW’yi ${R.mw[0]} ppg üstüne çıkarırsan her yöntemin şansı 25 puan artar.</p>`:''}`,
  [...Object.entries(RESC).filter(([k])=>!s.tried.includes(k)).map(([k,x])=>[`${x.n} · ${money(x.c)} + ${x.h} saat · şans %${Math.round(rescP(s,k)*100)}`,()=>{const ok=rescue(s,k);play('resc',3.2,ok);msg=s.log[0].x;beep(ok?660:110,.5,ok?'triangle':'sawtooth',.1);after();if(!ok){const w=s;setTimeout(()=>{if(s===w&&!$('game').hidden)askSide()},anim?3400:0)}}]),['Kurtarmayı bırak',()=>{s.lost=true;setTimeout(askSide,0)}],['Önce çamuru düzelt',()=>{},'go']]);return}
 const c=sideCost(s),st=Math.round(sideFrom(s)),row=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
 ask('Kurtarılamadı: ne yapalım?',`<p>${Math.round(s.d)} m’deki göçük açılamadı, dizi kuyuda kaldı.</p>
 <h3>Sidetrack</h3><table>${row('Kuyuda kalan dizi ve matkap',money(c.bha))}${row('Çimento tapası ve whipstock',money(c.plug))}${row(`Kule kirası (${SIDE.h} saat)`,money(c.rig))}${row('<b>Toplam</b>','<b>'+money(c.total)+'</b>')}</table><p><small>${st} m’den yeni kuyuya sapılır, ${c.redrill} m yeniden kazılır.</small></p>
 <h3>Terk</h3><table>${row('Kapatma tapaları ve kule kirası',money(PNA.c+PNA.h*rateOf(s)))}</table><p><small>Kuyu biter, üretim olmaz. Şimdiye kadarki ${money(s.cost)} geri dönmez.</small></p>`,
 [[`Sidetrack yap · ${money(c.total)}`,()=>{sidetrack(s);play('side',3.5);const R=prog(s);msg=s.log[0].x+(props(s.a).mw<R.mw[0]?` Önce ağırlığı ${R.mw[0]} ppg üstüne çıkar!`:'');after()},'go'],['Kuyuyu terk et',()=>{abandon(s);msg=s.log[0].x;after()}],['Önce kuyuya bak',()=>{}]])};
let fallen=0,fallenWell=null;
const after=()=>{if(s.alarm){if(!s.phase){stopDrill();msg=s.alarm;beep(700,.25,'square',.08);setTimeout(()=>beep(700,.25,'square',.08),350)}s.alarm=null}
 if(s.phase==='collapsed'&&(fallenWell!==s||fallen!==s.ev.collapse)){fallenWell=s;fallen=s.ev.collapse;stopDrill();msg=s.log.find(l=>l.x.startsWith('KUYU ÇÖKTÜ'))?.x||msg;play('collapse',4.5);[0,250,500,900].forEach(t=>setTimeout(()=>beep(50+Math.random()*30,.6,'sawtooth',.12),t));const w=s;setTimeout(()=>{if(s===w&&!$('game').hidden){anim=null;ui();askSide()}},anim?4800:0)}
 ui();save();setTimeout(budgetCheck,0);if(s.over){const w=s,ms=anim?anim.dur*1000:0;setTimeout(()=>{if(s===w&&s.over)report()},ms)}};
const askDir=()=>{if(s.phase!=='dir'||$('dlg').open)return;const F=FIELDS[s.fi],e={s:estimate(s,'s'),h:estimate(s,'h')},fs=F.f.filter(x=>x.to>F.kop);
 const x=n=>'×'+n.toLocaleString('tr-TR'),row=k=>`<tr><td><b>${DIRC[k].n}</b><br><small>son açı ${e[k].inc}° · MD ${e[k].md} m</small></td><td>+${money(e[k].cost)}<br><small>+${Math.max(1,Math.round(e[k].days))} gün</small></td><td>${x(gainOf(k,s.tgt))}</td></tr>`;
 ask('Yönlü sondaj yapılsın mı?',`<p>${s.tgt?`${F.wild?'Sismiğe göre hedef':'Petrol'} kuyubaşının <b>${s.tgt} m doğusunda</b>. Dik kuyu hedefi ıskalar.`:`${F.wild?'Sismiğe göre hedef':'Petrol'} <b>kuyunun altında</b>. Yön vermek şart değil, ama üretimi artırır.`} Yön verme bu aralıkta başlar: <b>${F.kop} – ${F.f.at(-1).to} m, ${inch(dia(s))}</b>.</p>
 <table><tr><td></td><td>Ek bütçe</td><td>Üretim</td></tr><tr><td><b>Dik devam</b></td><td>yok</td><td>${x(gainOf(null,s.tgt))}</td></tr>${row('s')}${row('h')}</table>
 <p><small><b>Yön verme zorluğu:</b> ${F.wild?'formasyonlar bilinmiyor, sürprize hazır ol.':fs.map(f=>`${f.n}: ${steerTxt(f.t)}`).join(' · ')}<br>Açı arttıkça kesinti zor taşınır, tork yükselir ve kuyu plandan sapabilir.</small></p>`,
 [['Dik devam et','v'],['Eğimli kaz','s'],['Yatay kaz','h']].map(([t,k])=>[t,()=>{choose(s,k);msg=s.log[0].x;beep(500,.2,'triangle',.08);after()}]).concat([['Sonra karar ver',()=>{},'go']]))};
$('steer').onclick=()=>{if(steer(s)){play('steer',2);msg=s.log[0].x;beep(240,.3,'sine',.1);after()}};
const doThaw=()=>{stopDrill();if(thaw(s)){clearInterval(jobTimer);jobTimer=setInterval(jobTick,1000);msg=`Makinist hatları açıyor, ${THAW.sec} saniye sürer.`;beep(320,.15,'square',.07);setTimeout(()=>beep(420,.15,'square',.07),220)}after()};
$('cbtn').onclick=()=>s.frozen&&!$('done').querySelector('.ready')?doThaw():$('done').querySelector('button')?.click();
$('done').onclick=e=>{if(!e.target.closest('button'))return;stopDrill();if(s.phase==='dir'){askDir();return}if(s.phase==='collapsed'){askSide();return}
 if(s.phase==='casing'){const from=s.cased,err=runCasing(s);if(err){msg=err;ui();return}play('casing',4,from);msg=s.log[0].x;if(s.phase==='dir'){const w=s;setTimeout(()=>{if(s===w&&!$('game').hidden)askDir()},anim?4100:0)}}
 else if(perforate(s)){play('perf',3.5);msg=s.log[0].x;beep(90,.6,'sawtooth',.1)}
 else if(produce(s)){play('prod',5);msg=s.log[0].x}
 after()};
const tick=()=>{if($('dlg').open)return;const e=step(s);beep(60+Math.random()*20,.08,'sawtooth',.015);if(e){msg=e;stopDrill();beep(s.kick?880:520,s.kick?.8:.25,'square',.08)}if(s.over)stopDrill();after()};
$('drill').onclick=()=>{if(running)stopDrill();else{running=true;msg='Sondaj sürüyor…';timer=setInterval(tick,650);tick()}ui()};
const RT=['Yavaş ilerleme: kuyu daha uzun açık kalır. Barit çökebilir (MW düşer), sıcaklık emülgatörü yorar. MW ve ES’i izle.','Normal ilerleme: programı düzenli testle takip et.','Hızlı ilerleme: kesinti ve ince katı artar, secondary ve kireç tükenir, ECD yükselir. Debi, YP, santrifüj ve ES’i izle.'];
$('rop').onclick=()=>{s.rop=(s.rop+1)%3;msg=RT[s.rop];note(s,msg);ui()};
$('flow').onclick=()=>{s.flow=(s.flow+1)%3;msg=`Debi ${FN[s.flow].toLowerCase()}: ${FLOW[dia(s)][s.flow]} gpm.`+(s.flow===2?' Temizlik artar, ECD yükselir.':s.flow===0?' ECD düşer, kesinti birikebilir.':'');ui()};
$('ream').onclick=()=>{if(ream(s)){play('ream',3.5);msg=s.log[0].x;beep(140,.5,'sawtooth');after()}};
$('test').onclick=()=>{test(s);play('test',2.2);msg=s.log[0].x;beep(900,.1,'sine',.06);after()};
const ask=(title,body,buttons)=>{$('dt').textContent=title;$('db').innerHTML=body;$('dr').replaceChildren(...buttons.map(([t,fn,c])=>{const b=document.createElement('button');b.textContent=t;if(c)b.className=c;b.onclick=()=>{$('dlg').close();fn?.()};return b}));if(!$('dlg').open)$('dlg').showModal()};
$('dlg').addEventListener('cancel',e=>e.preventDefault());
const doTreat=k=>{treat(s,k);play(k,k==='sh'||k==='cen'?3:2.2);msg=A[k].n+': uygulandı.'+(k==='bar'?' Barit ES\'i düşürür; testle kontrol et.':'');beep(190,.12,'sine',.12);after()};
$('shear').onclick=()=>{if(can(s,'sh'))doTreat('sh')};
$('add').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k||!can(s,k))return;
 const R=why(s,k),p=REPS[s.ri].p*(s.ri===1&&!['bar','p','s','g','c','cen'].includes(k)?0:1);
 if(!R||Math.random()>=p){doTreat(k);return}
 const opts=R.map(r=>[r,Math.random()]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
 ask(REPS[s.ri].n+' soruyor',`<p>“${A[k].n} eklemek istiyorsun. Gerekçen ne?”</p>`,[...opts.map(([t,ok])=>[t,()=>{if(ok){s.trust=Math.min(100,s.trust+4);note(s,'Temsilci onayladı: '+A[k].n+'.');doTreat(k)}else{s.trust=Math.max(0,s.trust-10);spend(s,'Problem ve arıza',1500);pass(s,.5);msg='Temsilci ikna olmadı. İlave yapılmadı, 30 dakika kaybettin.';note(s,msg,true);after()}}]),['Vazgeç, ekleme',null,'go']])};
$('tact').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;
 const ok={die:()=>order(s,'die'),brine:()=>order(s,'brine'),mix:()=>prepare(s),tr:()=>transfer(s)}[k]();if(ok&&s.phase!=='collapsed'&&(k==='mix'||k==='tr'))play(k,3);
 msg=ok?{die:'Dizel siparişi verildi, 30 saniyede gelir.',brine:'Brine siparişi verildi, 20 saniyede gelir.',mix:'150 bbl yedek çamur hazırlanıyor, 15 saniye sürer.',tr:'Yedek çamur aktife aktarıldı.'}[k]:s.frozen&&(k==='mix'||k==='tr')?'Hatlar donuk: önce makinist hatları açmalı.':k==='mix'?'Hazırlanamıyor: dizel/brine yetersiz, yedek tank dolu ya da hazırlık sürüyor.':k==='tr'?'Aktarılamıyor: yedek çamur yok ya da aktif tank dolu.':'Sipariş zaten yolda.';after()};
$('emer').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k==='thaw'){doThaw();return}if(FIX[k]){if(!fix(s,k)){msg='Spot pill için tankta 30 bbl dizel gerekli.'}else{play(k,3);msg=s.log[0].x;beep(s.stuck?120:700,.4,'sawtooth')}}else if(k==='shut'){shutIn(s);play('shut',1.5);msg=`Kuyu kapalı. MW en az ${killMW(s)} ppg olunca "Kuyuyu öldür"e bas.`}else if(k==='kill'){const ok=kill(s);if(ok)play('kill',4);msg=ok?'Kuyu kontrol altında.':`Önce MW'yi ${killMW(s)} ppg'ye çıkar.`}else return;after()};
const gauge=(n,v,cls='')=>`<div class="s ${cls}"><b>${v}</b>${n}</div>`;
const jobText=j=>j.k==='mix'&&s.frozen?'hat dondu, bekliyor':`${j.k==='mix'?'hazırlanıyor':j.k==='thaw'?'makinist çalışıyor':'yolda'} · ${Math.ceil(j.left??10)} sn`;
// geri sayım; sondaj durmuşsa beklerken kule saati de işler
const jobTick=()=>{if(!s||s.over||(s.phase==='collapsed'&&!s.jobs.some(j=>j.k==='thaw'))||!s.jobs.length||document.hidden||$('game').hidden||$('dlg').open)return;
 const kicked=s.kick;if(!running&&!s.jobs.some(j=>j.k==='thaw'))pass(s,.1);const done=wait(s,1);
 if(done)msg=s.log[0].x;
 budgetBar();setTimeout(budgetCheck,0);
 if(done||s.alarm||s.phase==='collapsed'||s.over||kicked!==s.kick){if(done)beep(660,.2,'triangle',.08);after();return}
 for(const j of s.jobs){const e=document.querySelector(`[data-job="${j.k}"]`);if(e)e.textContent=jobText(j)}};let jobTimer=setInterval(jobTick,1000);
const budgetBar=()=>{const F=FIELDS[s.fi],L=limit(s),B=planned(s),over=s.cost>B,left=L-s.cost;
 $('budget').innerHTML=`<div class="${over?'over':''}"><div class="bb"><div>Bütçe (AFE)<br><b>${money(B)}</b>${s.extra?`<br>+ ${money(s.extra)} ek`:''}</div><div>Gerçekleşen<br><b>${money(s.cost)}</b><br>%${Math.round(s.cost/B*100)}</div><div class="left">${left<0?'Aşım':'Kalan'}<br><b>${money(Math.abs(left))}</b></div><div>Süre: plan / gerçek<br><b>${planDays(s)} / ${(s.t/24).toFixed(1)} gün</b></div></div><div class="bar"><i style="width:${lim(s.cost/L*100,0,100)}%"></i></div></div>`};
const ui=()=>{budgetBar();const p=props(s.a),f=form(s),F=FIELDS[s.fi],R=prog(s),w=R.mw,r=s.read,old=!r||s.t-r.t>2||s.d-r.d>60;
 $('title').textContent=`${F.n} · ${Math.round(s.d)} / ${F.f.at(-1).to} m`+(s.dir?` · MD ${Math.round(s.md)} m`:'');
 $('test').disabled=!!s.over;$('shear').disabled=!can(s,'sh');$('steer').hidden=!s.dir;$('steer').disabled=!canSteer(s);
 const nx=F.f[F.f.findIndex(x=>x.to===f.to)+1];
 $('form').innerHTML=`<b>${f.n}</b> · ${hard(f)}, ${f.rop} m/sa · ${inch(dia(s))} · aralık ${R.from} – ${R.to} m · dip ${bht(s)} °C${F.wild?R.revised?' · program revize':' · tahmini program':''}<br><small>Hedef: ${s.tgt?s.tgt+' m doğuda':'kuyunun altında'}${F.wild?' (tahmini)':''} · ${s.dir?`${DIRC[s.dir].n}, açı ${deg(place(s).inc)}°, yatay ${Math.round(place(s).x)} m`:s.d<F.kop||s.phase==='dir'?`yön seçimi ${F.kop} m’de`:'dik kuyu'}</small>${nx?`<br><small>Sıradaki (${f.to} m): ${nx.n}</small>`:''}`;
 const chk=(n,want,have,ok,stale)=>`<tr><td>${n}</td><td><b>${want}</b></td><td style="color:${ok===null?'#777':ok?'#0a7a3d':'#c40f27'};font-weight:700">${have}${ok===null?'':ok?' ✓':' ✗'}${stale?' (eski)':''}</td></tr>`;
 const got=r?{es:r.es,owr:r.owr,mw:p.mw}:p,ck=inSpec(got,R);
 $('prog').innerHTML=`<h3>Çamur programı${F.wild?R.revised?' (revize)':' (tahmin)':''} · ${R.from} – ${R.to} m · ${inch(R.hole)}</h3><table class="pg"><tr><td></td><td>İstenen</td><td>Mevcut</td></tr>${chk('MW, ppg',w[0]+' – '+w[1],p.mw.toFixed(2),inSpec(p,R).mw)}${chk('ES, V','en az '+R.es,r?r.es:'test yap',r?ck.es:null,r&&old)}${chk('OWR',owrTxt(R.owr),r?`${Math.round(r.owr*100)}/${100-Math.round(r.owr*100)}`:'test yap',r?ck.owr:null,r&&old)}</table><p><small>Program uyumu: %${compliance(s)}</small></p>`;
 $('all').innerHTML=`<table class="pg"><tr><td>Aralık</td><td>MW</td><td>ES ≥</td><td>OWR</td></tr>${programs[s.fi].map(x=>revise(s,x)).map(x=>`<tr${x.from===R.from?' style="background:#ffe9d9;font-weight:700"':''}><td>${x.from}–${x.to} m<br><small>${inch(x.hole)}</small></td><td>${x.mw[0]}–${x.mw[1]}</td><td>${x.es}</td><td>${owrTxt(x.owr)}</td></tr>`).join('')}</table>`;
 $('drill').textContent=running?'Durdur':'Sondaja başla';$('drill').disabled=s.kick||!!s.stuck||!!s.over||!!s.phase||s.jobs.some(j=>j.k==='thaw');
 const ready=s.phase&&!s.over&&!s.kick&&!s.stuck,sec=FIELDS[s.fi].sec.find(x=>s.cased<x[0]),name=sec?CSG[sec[1]]:'';
 const dn=s.phase==='collapsed'?canRescue(s)?['Kuyuyu kurtar','Kuyu çöktü · 3 yöntem']:['Sidetrack ya da terk','Kurtarılamadı, karar ver']:s.phase==='dir'?['Kuyu yönünü seç','Dik, eğimli ya da yatay']:s.phase==='perf'?['Perforasyon yap','Üretim zonunu del · $60.000']:s.phase==='prod'?['Üretime al','Kuyuyu tamamla · $45.000']:sec?[`${name} casing indir`,ready?'Koruma borusu + çimento':`${sec[0]} m’de açılır · ${Math.max(0,Math.round(sec[0]-s.d))} m kaldı`]:null;
 $('done').innerHTML=dn&&!s.over?`<button ${ready?'class="ready"':'disabled'}>${dn[0]}<small>${dn[1]}</small></button>`:'';
 $('cbtn').hidden=!ready||anim?.k==='collapse';const lft=s.phase==='perf'||s.phase==='prod';$('cbtn').style.left=lft?'8px':'auto';$('cbtn').style.right=lft?'auto':'8px';$('cbtn').textContent=ready?(s.phase==='dir'||s.phase==='collapsed'?'↪ ':'⬇ ')+dn[0]:'';const thawing=s.jobs.some(j=>j.k==='thaw'),cold=s.frozen&&!s.over&&!(s.kick&&!s.shut);if(!ready&&cold&&!thawing){$('cbtn').hidden=false;$('cbtn').textContent='❄ Makinist çağır, hatları aç'}
 $('flow').innerHTML=`Debi: ${FN[s.flow]}<small>${FLOW[dia(s)][s.flow]} gpm · değiştir</small>`;$('ream').innerHTML=rigOf(s).td?'Geri tarama<small>Tork düşür · 2 saat</small>':'Kısa manevra<small>Backream yok · 5 saat</small>';$('ream').disabled=s.kick||!!s.stuck||!!s.over||s.phase==='perf'||s.phase==='prod'||s.phase==='collapsed';
 $('rop').innerHTML=`İlerleme: ${['Yavaş','Normal','Hızlı'][s.rop]}<small>değiştir</small>`;
 $('emer').innerHTML=(cold?`<button class="alarm" data-k="thaw" ${thawing?'disabled':''}>Donan hatları aç<small>${thawing?`<span data-job="thaw">${jobText(s.jobs.find(j=>j.k==='thaw'))}</span>`:`Makinist · ${THAW.h} saat · ${money(THAW.c)}`}</small></button>`:'')+(s.kick?(s.shut?`<button class="alarm" data-k="kill">Kuyuyu öldür<small>MW ≥ ${killMW(s)} ppg · 6 saat</small></button>`:'<button class="alarm" data-k="shut">KUYUYU KAPAT</button>'):s.stuck?Object.entries(FIX).map(([k,x])=>`<button class="alarm" data-k="${k}">${x.n}<small>${x.h} saat · ${money(x.c)}</small></button>`).join('')+`<p style="grid-column:1/-1;margin:0"><b>${STUCK[s.stuck]}</b> · deneme ${s.tries}/4</p>`:'');
 $('msg').textContent=msg;
 $('stats').innerHTML=gauge('MW, ppg',p.mw.toFixed(2),p.mw<w[0]||p.mw>w[1]?'bad':'ok')+gauge('ECD, ppg',ecd(s).toFixed(2),ecd(s)>f.fg||ecd(s)<f.pp?'bad':'')+gauge('ES, V (test)',r?r.es:'?',(r&&r.es<F.es?'bad':'')+(old?' old':''))+gauge('OWR (test)',r?`${Math.round(r.owr*100)}/${100-Math.round(r.owr*100)}`:'?',old?'old':'')+gauge('YP (test)',r?Math.round(r.yp):'?',(r&&r.yp<14?'bad':'')+(old?' old':''))+gauge('Kesinti birikimi',Math.round(s.cut)+'%',s.cut>35?'bad':'')+gauge('Tork / sürtünme',Math.round(s.drag)+'%',s.drag>65?'bad':'')+(s.dir?gauge('Plandan sapma',Math.round(s.dev)+'%',s.dev>40?'bad':''):'')+(s.low>0?gauge('Düşük ağırlık süresi',`${s.low.toFixed(1)}/${LOWMAX} sa`,'bad'):'')+gauge('Kuyu sağlığı',Math.round(s.health)+'%',s.health<60?'bad':'')+gauge('Operatör güveni',s.trust+'%',s.trust<40?'bad':'')+gauge('Maliyet',money(s.cost),s.cost>limit(s)?'bad':'')+gauge(clock(s.t+8),Math.round(s.t)+' sa');
 $('add').innerHTML=Object.entries(A).filter(([k])=>k!=='sh').map(([k,a])=>`<button data-k="${k}" ${can(s,k)?'':'disabled'}>${a.n}<small>${a.q}${a.c?' · '+money(a.c):''}</small></button>`).join('');
 const bar=(n,v,max,label,min)=>`<div class="tk">${n}<span><i style="width:${lim(v/max*100,0,100)}%"></i>${min?`<em style="left:${min/max*100}%"></em>`:''}</span>${label}</div>`,rv=s.res?vol(s.res):0;
 $('tanks').innerHTML=bar('Aktif tank',p.V,CAP,Math.round(p.V)+' bbl',MIN)+bar('Yedek çamur',rv,CAP,Math.round(rv)+' bbl'+(s.res?` · ${props(s.res).mw.toFixed(1)} ppg`:''))+bar('Dizel',s.die,600,Math.round(s.die)+' bbl')+bar('Brine',s.brine,250,Math.round(s.brine)+' bbl');
 const busy=k=>{const j=s.jobs.find(x=>x.k===k);return j?`<span data-job="${k}">${jobText(j)}</span>`:null},off=s.over?'disabled':'';
 $('tact').innerHTML=`<button data-k="mix" ${off}>Yedek çamur hazırla<small>${busy('mix')||(s.frozen?'hat dondu':'150 bbl · dizel + brine')}</small></button><button data-k="tr" ${off}>Aktife aktar<small>${s.frozen?'hat dondu':'100 bbl yedek çamur'}</small></button><button data-k="die" ${off}>Dizel sipariş et<small>${busy('die')||'+300 bbl · $42.000'}</small></button><button data-k="brine" ${off}>Brine sipariş et<small>${busy('brine')||'+100 bbl · $6.000'}</small></button>`;
 $('log').innerHTML=s.log.map(l=>`<p class="${l.r?'r':''}">${l.d} m · ${clock(l.t+8)} — ${l.x}</p>`).join('');if(still.matches)draw(0)};
const report=()=>{if($('dlg').open&&shown)return;shown=true;stopDrill();const F=FIELDS[s.fi],n=stars(s),td=s.over==='td';
 try{const b=JSON.parse(localStorage.es2best||'{}');b[s.fi]=Math.max(b[s.fi]||0,n);localStorage.es2best=JSON.stringify(b);localStorage.removeItem('es2')}catch{}
 const e=s.ev,verdict=!td?(s.over==='blowout'?'Kuyu kontrolü kaybedildi.':s.over==='abandoned'?'Kuyu çöktü, tapalanıp terk edildi.':'Kuyu çöktü ve terk edildi.'):s.health>=90?'Çok sağlıklı bir kuyu: cidar temiz, muhafaza sorunsuz.':s.health>=75?'Sağlıklı kuyu, küçük sorunlarla tamamlandı.':s.health>=45?'Sorunlu kuyu: cidarda genişleme var, çimento kalitesi şüpheli.':'Ağır hasarlı kuyu: tamamlama öncesi onarım gerekir.';
 const row=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
 ask(td?'Kuyu sonu raporu '+'★'.repeat(n)+'☆'.repeat(3-n):'Kuyu kaybedildi',`<p><b>${verdict}</b></p><table>${row('Saha / temsilci',F.n+' / '+REPS[s.ri].n)}${row('Kule',rigOf(s).n+', '+rigType(rigOf(s)))}${row('Derinlik',Math.round(s.d)+' m'+(s.dir?` (MD ${Math.round(s.md)} m)`:''))+row('Kuyu tipi',s.dir?`${DIRC[s.dir].n}, ${deg(place(s).inc)}°`:'Dik'+(td&&missed(s)?', hedef ıskalandı':''))+(td?row('İlk üretim',s.found?s.rate0+' bbl/gün':'Kuru kuyu'):'')}${row('Süre',(s.t/24).toFixed(1)+' gün')}${row('Kuyu sağlığı',Math.round(s.health)+'%')+row('Çamur programı uyumu','%'+compliance(s))}${row('Operatör güveni',s.trust+'%')+row('Ek ödenek talebi',(s.asks||0)+' kez')}${row('Çökme / kurtarma / sidetrack',(e.collapse||0)+' / '+(e.rescued||0)+' / '+(s.holes||[]).length)+row('Kick / sıkışma / balık',(e.kick||0)+' / '+(e.stuck||0)+' / '+(e.fish||0))}${row('Kaçaklı / düşük ES’li aralık',(e.loss||0)*10+' m / '+(e.lowes||0)*10+' m')}</table><h3>Maliyet dökümü</h3><table>${Object.entries(s.parts).map(([k,v])=>row(k,money(v))).join('')}${row('<b>Toplam kuyu maliyeti</b>','<b>'+money(s.cost)+'</b>')}${row('Metre maliyeti',money(s.cost/Math.max(1,s.d))+' /m')}${row('Bütçe (AFE)',money(planned(s)))}${s.extra?row('Ek ödenek',money(s.extra)):''}${row(s.cost>planned(s)?'Bütçe aşımı':'Bütçeden tasarruf',money(Math.abs(s.cost-planned(s))))}${row('Plan / gerçek süre',planDays(s)+' / '+(s.t/24).toFixed(1)+' gün')}</table><p><small>Yıldızlar: hedef derinlik, kuyu sağlığı en az %75 ile program uyumu en az %70 ve hedefi tutturmak, bütçe içinde kalmak.</small></p>`,[['Yeni kuyu',()=>{shown=false;s=null;picks();show(false)},'go'],['Kuyuyu incele',()=>{shown=false}]]);
 [520,660,880].forEach((f,i)=>setTimeout(()=>beep(td?f:100,.3,'triangle',.1),i*150))};
// Sahne
const cv=$('cv');let g=cv.getContext('2d'),W=0,H=0,t0=0,T=0,view=0;
const ROCK={sand:'#d9b36c',csand:'#bd9265',clay:'#a8744f',shale:'#6d5f66',lime:'#c9c2ae',marl:'#9b9a7c',dolo:'#b79f8f'};
const size=()=>{const r=cv.getBoundingClientRect(),p=Math.min(2,devicePixelRatio||1);if(!r.width)return;W=r.width;H=r.height;cv.width=W*p;cv.height=H*p;g.setTransform(p,0,0,p,0,0);draw(0)};
const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const txt=(t,x,y,c='#1f0f09',a='left',b=600)=>{g.font=`${b} 12px Barlow,sans-serif`;g.textAlign=a;g.fillStyle=c;g.fillText(t,x,y)};
let rot=0,flow=0;
const line=(pts,c,w=2)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const poly=(pts,c,edge)=>{g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();if(edge){g.strokeStyle=edge;g.lineWidth=1;g.stroke()}};
// yakın plan PDC matkap (yandan, dönen kanatlar)
const bit=(x,y,R,rock,turning,pumping,inc=0)=>{g.save();g.beginPath();g.arc(x,y,R,0,7);g.clip();rect(x-R,y-R,2*R,2*R,'#4a2813');
 const u=R/60;g.translate(x,y);g.scale(u,u);g.rotate(-inc);
 rect(-90,34,180,90,rock);for(let i=0;i<9;i++)line([[-52+i*13,40+i%3*5],[-45+i*13,44+i%3*5]],'#0004',2);
 rect(-11,-62,22,30,'#aeb6bc');for(let i=0;i<6;i++){const k=((i/6+rot*.16)%1)*30;line([[-11,-62+k],[11,-56+k]],'#6b747b',2)}
 rect(-20,-34,40,9,'#7c858c');rect(-24,-26,48,14,'#c3cacf');
 poly([[-30,-12],[30,-12],[34,6],[22,26],[0,33],[-22,26],[-34,6]],'#3d474e','#161b1f');
 const blades=[...Array(6)].map((_,k)=>rot+k*Math.PI/3).sort((a,b)=>Math.cos(a)-Math.cos(b));
 for(const th of blades){const c=Math.cos(th);if(c<-.15)continue;const sx=Math.sin(th),w=3+9*Math.max(0,c),pt=(rx,ry)=>[rx*sx,ry];
  const path=[pt(31,-12),pt(36,4),pt(30,19),pt(18,29),pt(5,34)];
  poly([...path.map(([a,b])=>[a-w/2,b]),...[...path].reverse().map(([a,b])=>[a+w/2,b])],c>.5?'#d9a21b':'#9c7413','#3a2a05');
  for(const[a,b]of path){dot(a+w/2*(sx<0?-1:1)*.6,b,3.6,'#15181b');dot(a+w/2*(sx<0?-1:1)*.6-1,b-1,1.3,'#dfe8ee')}}
 if(pumping)for(let i=0;i<14;i++){const k=(flow*1.6+i/14)%1,side=i%2?1:-1;dot(side*(8+k*46),30+Math.sin(k*3)*6-k*k*55,3.5*(1-k)+1,'#e59a50')}
 if(turning)for(let i=0;i<10;i++){const k=(T*2.3+i/10)%1,side=i%2?1:-1;rect(side*(16+k*38),32-k*34-(i%3)*4,5-k*3,4-k*2,rock)}
 g.restore();g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(x,y,R,0,7);g.stroke();
 txt(inc>.02?`Matkap açısı ${deg(inc)}°`:turning?'PDC matkap · dönüyor':'PDC matkap',x,y+R+13,'#fff','center',700)};
// dizel ve brine tankerleri: geri sayımla yaklaşır, boşaltır, döner
const RIG={die:{n:'DİZEL',c:'#e3b341',dur:30,side:-1,lane:0},brine:{n:'BRINE',c:'#4fd0ea',dur:20,side:1,lane:24}};
let trucks={},truckWell=null;
const truck=(x,y,c,dir,label)=>{g.save();g.translate(x,y);
 g.save();g.scale(dir,1);rect(-32,-8,62,3,'#222');rect(14,-22,15,15,'#d3122a');rect(21,-19,6,6,'#cdeeff');
 g.fillStyle=c;g.strokeStyle='#1f0f09';g.lineWidth=1.5;g.beginPath();g.roundRect(-33,-23,44,15,7);g.fill();g.stroke();
 for(const a of[-24,-11,21]){dot(a,-3,4.5,'#111');const r=x*.22*dir;dot(a+Math.cos(r)*2,-3+Math.sin(r)*2,1.2,'#ddd')}g.restore();
 txt(label,-11*dir,-12,'#1f0f09','center',700);g.restore()};
const tankers=(dt,sy,lx,th2)=>{if(truckWell!==s){trucks={};truckWell=s}
 for(const[k,r]of Object.entries(RIG)){const j=s.jobs.find(x=>x.k===k),stop=lx+(k==='die'?18:62),off=r.side<0?-45:W+45;
  let t=trucks[k];if(!j&&!t)continue;t??=trucks[k]={x:off};
  const q=j?Math.min(1,(1-j.left/r.dur)/.7+.12):0,target=j?off+(stop-off)*q:off;
  if(still.matches||!dt)t.x=target;else if(j)t.x+=(target-t.x)*Math.min(1,dt*2.5);else t.x+=r.side*W*.45*dt;
  if(!j&&(still.matches||(t.x-off)*r.side>=0)){delete trucks[k];continue}
  const y=sy+r.lane;if(r.lane)rect(0,y-1,W,3,'#4b2f1b');
  // tanka boşaltma hortumu
  if(j&&Math.abs(t.x-stop)<6){const pts=[[t.x,y-22],[t.x,sy-th2*.8-16],[stop,sy-th2*.8-16],[stop,sy-th2*.8+4]];line(pts,'#333',5);g.setLineDash([6,6]);g.lineDashOffset=-T*40;line(pts,r.c,3);g.setLineDash([])}
  truck(t.x,y,r.c,j?-r.side:r.side,r.n)}};
let crewDraw2;const draw=dt=>{if(!W||!s||$('game').hidden)return;T+=dt;const F=FIELDS[s.fi],TD=F.f.at(-1).to,p=props(s.a),small=H<400;g.save();if(anim?.k==='collapse'&&anim.t<2.6)g.translate(Math.sin(T*47)*3,Math.cos(T*39)*2);
 if(anim){anim.t+=dt;if(anim.t>=anim.dur)anim=null}
 const ak=anim?.k,k=anim?anim.t/anim.dur:0;
 const done=s.over==='td'||s.phase==='prod',producing=s.over==='td';
 const turning=!still.matches&&(running||(ak==='ream'&&rigOf(s).td));
 // sondaj dursa da pompa açık: sirkülasyon sürer
 const pumping=!still.matches&&s.phase!=='collapsed'&&!s.shut&&!s.over&&s.phase!=='perf'&&s.phase!=='prod'&&ak!=='casing';
 rot+=dt*(turning?7:0);flow+=dt*(pumping?[.5,.9,1.5][s.flow]*(ak==='sh'||ak==='circ'?2.2:1):0);
 const sy=small?118:190,bot=H-(small?14:26),Y=d=>sy+d/TD*(bot-sy),cx=W*.42;
 const base=sy-(small?44:70)*.8-17;sky(sy,dt);campNight(s.fi,sy,base,cx);crewDraw2=()=>crewDraw(dt,sy,base,cx,small);let top=0;
 F.f.forEach((f,i)=>{const a=Y(top),b=i===F.f.length-1?H:Y(f.to);
  if(F.wild&&s.d<=top&&i){rect(0,a,W,b-a+1,i%2?'#4d4550':'#575058');txt('? bilinmiyor',W-6,a+14,'#fff','right');txt(i<F.f.length-1?f.to+' m':'',5,b-3,'#fff');top=f.to;return}rect(0,a,W,b-a+1,ROCK[f.t]);
  g.strokeStyle='#0003';g.lineWidth=1;
  for(let y=a+7,r=0;y<b-3;y+=11,r++)for(let x=(r%2)*14+6;x<W;x+=28){g.beginPath();if(f.t==='sand'){g.arc(x,y,1.5,0,7)}else if(f.t==='csand'){g.arc(x,y,1.5,0,7);g.moveTo(x+6,y+4);g.lineTo(x+16,y+4)}else if(f.t==='lime'||f.t==='dolo'){g.rect(x-9,y-4,18,8);if(f.t==='dolo'){g.moveTo(x-3,y+4);g.lineTo(x+3,y-4)}}else{g.moveTo(x-7,y);g.lineTo(x+7,y)}g.stroke()}
  if(f.vug)for(let j=0;j<14;j++)dot((j*73+31)%W,a+((j*41)%Math.max(1,b-a-6))+3,2.5,'#3a2a1c');
  if(b-a>15){rect(W-Math.min(W*.46,190),a+2,Math.min(W*.46,190)-2,15,'#fffc');txt(f.n.length>30&&W<420?f.n.slice(0,26)+'…':f.n,W-6,a+14,'#1f0f09','right')}
  if(i<F.f.length-1)txt(f.to+' m',5,b-3);top=f.to});
 // petrol rezervuarı: kuyunun altında ya da yana kaçık
 const tgt=s.tgt||0,ry=Y(TD*.985),rcx=cx+(tgt?W*.28:W*.08),rrx=tgt?W*.17:W*.24,rry=Math.max(small?7:11,(bot-sy)*.03);
 const hidden=F.wild&&s.over!=='td'&&s.phase!=='prod',dry=F.wild&&!s.found&&!hidden;
 g.beginPath();g.ellipse(rcx,ry,rrx,rry,0,0,7);if(hidden||dry){g.setLineDash([5,4]);g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke();g.setLineDash([])}else{g.fillStyle='#140b08';g.fill();for(let i=0;i<9;i++)dot(rcx-rrx*.8+i*rrx*.2,ry+Math.sin(T*2+i)*2,1.8,'#6b4a12')}
 txt(hidden?'PETROL ?':dry?'KURU':'PETROL',rcx+rrx*.45,ry+4,hidden||dry?'#fff':'#ffd98a','center',700);
 // kuyu yolu: düşey ya da kıvrılan çizgi
 const wOf=d=>({17.5:30,12.25:22,8.5:15})[d],holes=s.holes||[],OFF=n=>!n?0:n%2?-26-10*(n-1):24+10*(n-2),shift=(n,d)=>{if(!n)return 0;const st=holes[n-1].from;if(d<=st)return shift(n-1,d);const q=Math.min(1,(Y(d)-Y(st))/30),a=shift(n-1,st);return a+(OFF(n)-a)*q*q*(3-2*q)},
 dirX=s.dir?track(s.fi,s.dir,tgt).at(-1)[1]:1,dirPx=s.dir==='h'?rcx-cx+rrx*.6:tgt?rcx-cx:W*.17,
 mkPath=(to,gen=holes.length)=>{const ds=[0,to];if(s.dir&&to>F.kop){ds.push(F.kop);const P=track(s.fi,s.dir,tgt),n=Math.max(1,Math.floor(P.length/60));for(let i=n;i<P.length;i+=n)if(P[i][0]<to)ds.push(P[i][0])}
   for(let i=0;i<gen;i++)for(let j=0;j<=6;j++){const d=holes[i].from+j*5/(bot-sy)*TD;if(d<to)ds.push(d)}
   const pts=[...new Set(ds)].sort((a,b)=>a-b).map(d=>[cx+place(s,d).x/dirX*dirPx+shift(gen,d),Y(d),d]);if(pts.length<2)pts.push([cx,sy+.5,.001]);
   const cum=[0];for(let i=1;i<pts.length;i++)cum[i]=cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
   const L=cum.at(-1),at=l=>{let i=1;while(i<pts.length-1&&cum[i]<l)i++;const a=pts[i-1],b=pts[i],q=cum[i]-cum[i-1]||1,k=(l-cum[i-1])/q,tx=(b[0]-a[0])/q,ty=(b[1]-a[1])/q;return{x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,tx,ty}};
   const side=(l,o)=>{const p=at(l);return[p.x+p.ty*o,p.y-p.tx*o]};
   const lenAt=d=>{for(let i=1;i<pts.length;i++)if(d<=pts[i][2]+1e-6)return cum[i-1]+(cum[i]-cum[i-1])*(d-pts[i-1][2])/(pts[i][2]-pts[i-1][2]||1);return L};
   const seg=(a,b)=>{const r=[at(a)].map(p=>[p.x,p.y]);for(let i=1;i<pts.length;i++)if(cum[i]>a&&cum[i]<b)r.push([pts[i][0],pts[i][1]]);const e=at(b);r.push([e.x,e.y]);return r};
   return{L,at,side,lenAt,seg}};
 const path=mkPath(s.d),Lt=path.L,on=(l,o,r,c)=>{const q=path.side(l,o);dot(q[0],q[1],r,c)};
 g.lineJoin='round';
 // planlanan yol ve yön verme noktası
 if(s.dir&&!done){const plan=mkPath(TD);g.setLineDash([6,5]);line(plan.seg(Math.min(plan.L,plan.lenAt(s.d)+6),plan.L),'#fff',2);g.setLineDash([]);
  const ky=Y(F.kop);line([[cx-22,ky],[cx-10,ky]],'#fff',2);txt('KOP',cx-25,ky+4,'#fff','right',700)}
 // çöken eski kuyular: göçük dolgusu ve çimento tapası
 holes.forEach((h,i)=>{const old=mkPath(h.to,i),a=old.lenAt(h.from),w=wOf((F.sec.find(x=>h.to<=x[0])||F.sec.at(-1))[1]);if(old.L-a<2)return;line(old.seg(a,old.L),'#3b2418',w);
  for(let l=a+14,j=0;l<old.L;l+=5,j++){const q=old.side(l,((j*37)%10-5)/10*(w-5));dot(q[0],q[1],2.5+j%3,j%2?'#8b7a6c':'#5f5149')}
  line(old.seg(a+2,Math.min(old.L,a+14)),'#b9b9b9',w);const e=old.at(old.L);line([[e.x-7,e.y-7],[e.x+7,e.y+7]],'#d3122a',3);line([[e.x+7,e.y-7],[e.x-7,e.y+7]],'#d3122a',3)});
 let from=0;
 F.sec.forEach(([to,d])=>{const w=wOf(d);if(s.d>from){const Lb=path.lenAt(Math.min(to,s.d));line(path.seg(path.lenAt(from),Lb),'#5a2f16',w);
   const running2=ak==='casing'&&anim.c<to&&to<=s.cased;
   if(to<=s.cased){const end=running2?Lb*Math.min(1,k/.65):Lb;
    if(!running2||k>.65)line(path.seg(running2?end-end*(k-.65)/.35:0,end),'#8d8d8d',w+8);
    if(end>1){line(path.seg(0,end),'#f4f4f4',w+2);line(path.seg(0,end),'#5a2f16',w-4)}
    for(let l=end-30;l>0;l-=30)for(const o of[-1,1])line([path.side(l,o*(w/2-2)),path.side(l,o*(w/2+3))],'#555',2);
    for(const o of[-1,1])poly([path.side(end,o*(w/2+1)),path.side(end,o*(w/2+8)),path.side(Math.max(0,end-8),o*(w/2+1))],'#333');
    const e=path.at(end);
    if(running2&&k<.65){line([[cx,sy-70+k*40],[cx-w/2,sy]],'#333',1.5);line([[cx,sy-70+k*40],[cx+w/2,sy]],'#333',1.5);txt(CSG[d]+' CASING İNİYOR',e.x+w/2+12,Math.max(sy+28,e.y),'#fff','left',700)}
    else if(running2)txt('ÇİMENTO',path.at(end/2).x+w/2+12,path.at(end/2).y,'#fff','left',700)}}
  from=to});
 const f=form(s),w=wOf(dia(s)),B=path.at(Lt),dy=B.y,inc=place(s).inc;
 if(s.caving>10)for(let i=0;i<s.caving/6;i++){const l=Lt-((i*23)%Math.min(90,Lt)),o=i%2?1:-1,q=path.side(l,o*(w/2+2));g.fillStyle=ROCK[f.t];g.strokeStyle='#1f0f09';g.lineWidth=1;g.beginPath();g.arc(q[0],q[1],5,0,7);g.fill();g.stroke();const r=path.side(Math.max(0,l-30+(T*40+i*31)%60),o*(w/2-4));rect(r[0]-2,r[1]-2,5,4,ROCK[f.t])}
 // dizi ve matkap
 const casingRun=ak==='casing'&&k<.65,strung=!done&&!casingRun;
 const shake=ak==='resc'?Math.sin(anim.t*24)*4:ak==='jar'?Math.sin(anim.t*28)*5*(1-k):0,lift=ak==='ream'?Math.sin(anim.t*5)*(rigOf(s).td?12:26):0,Lb=Math.max(1,Lt-Math.abs(lift)+shake),bp=path.at(Lb),bd=bp.y;
 if(strung){rect(cx-2.5,sy-60,5,60,'#cfd4d8');line(path.seg(0,Math.max(1,Lb-6)),'#cfd4d8',5);
  for(let l=8;l<Lb-10;l+=26){line([path.side(l+shake,-3.5),path.side(l+shake,3.5)],'#8b949b',4);if(turning){const o=(rot*4+l)%10;line([path.side(l+8+o,-2.5),path.side(l+4+o,2.5)],'#495057',1.5)}}
  g.save();g.translate(bp.x,bp.y-2);g.rotate(Math.atan2(-bp.tx,bp.ty));const bw=w/2-1;poly([[-4,-10],[4,-10],[bw,-4],[bw-1,1],[0,6],[-bw+1,1],[-bw,-4]],'#48545c','#111');for(let i=0;i<4;i++){const th=rot+i*Math.PI/2;if(Math.cos(th)>0)line([[bw*Math.sin(th),-5],[bw*.45*Math.sin(th),5]],'#ffd23e',2.5)}g.restore();
  // yönlü motor: bükük gövde ve yön oku
  if(s.dir&&Lt>30){line(path.seg(Math.max(0,Lb-26),Lb-9),'#0a9bc4',7);if(running){const q=6+Math.sin(T*6)*4,x=bp.x+bp.tx*(12+q),y=bp.y+bp.ty*(12+q),n=[bp.ty,-bp.tx];poly([[x+bp.tx*9,y+bp.ty*9],[x+n[0]*5,y+n[1]*5],[x-n[0]*5,y-n[1]*5]],'#ffd23e','#1f0f09')}}
  if(ak==='ream')for(let i=0;i<12;i++){const l=Lb-10-((i*17+anim.t*90)%Math.min(120,Lt)),o=i%2?1:-1;if(l>0)line([path.side(l,o*(w/2-2)),path.side(l-4,o*(w/2+4+i%3*2))],'#ffe27a',2)}}
 // çökme: cidar parçaları düşer, kuyu dipten yukarı dolar
 if(s.phase==='collapsed'||s.over==='abandoned'||(ak==='resc'&&anim.c)){const clr=ak==='resc'&&anim.c?1-k:1;const kk=ak==='collapse'?k:1,openL=Lt-path.lenAt(s.cased),fill=Math.min(openL,Math.max(26,openL*.75))*Math.min(1,kk*1.25)*clr,n=Math.ceil(fill/4);
  line(path.seg(Math.max(0,Lt-fill),Lt),ROCK[f.t],w+8);
  for(let i=0;i<n;i++)for(let j=-1;j<2;j++){const q=path.side(Math.max(0,Lt-i*4-(j+1)),j*(w/3)+(i*13%5-2));dot(q[0],q[1],3+(i+j+1)%3,(i+j)%2?'#4a3a33':'#85746a')}
  if(ak==='collapse'&&kk<.85)for(let i=0;i<34;i++){const r1=i*.618%1,r2=i*.382%1,z=(anim.t*(.8+r1*.6)+i*.271)%1,o=i%2?1:-1,l=Math.max(Lt-openL+4,Lt-fill-(1-z*z)*Math.max(24,(openL-fill)*(.4+r2*.6))+r1*10),out=(w/2+4+r1*16)*(1-z)+w/3*r2*z,q=path.side(Math.max(2,l),o*out);poly([[q[0]-5,q[1]-3],[q[0]+3,q[1]-5],[q[0]+6,q[1]+3],[q[0]-2,q[1]+5]],i%3?ROCK[f.t]:'#4a3a33','#1f0f09')}
  if(ak==='resc')for(let i=0;i<16;i++){const z=(anim.t*.9+i/16)%1,q=path.side(Math.max(2,Lt-z*(fill+50)),(i%2?1:-1)*(w/2-4));dot(q[0],q[1],3,'#ffd23e')}
  txt(ak==='resc'?'KURTARMA':s.over?'TERK EDİLDİ':'KUYU ÇÖKTÜ',B.x+w/2+14,Math.max(sy+34,dy-Math.max(12,fill/2)),'#fff','left',700)
  if(s.over){line(path.seg(4,Math.min(Lt,26)),'#c9c9c9',w-2)}}
 // akış: dizi içinden aşağı, anülüsten yukarı
 if(strung&&!s.over&&Lt>6){const slug=ak==='pill'?'#ffd23e':ak==='kill'?'#2b1208':null;
  for(let i=0,n=Math.ceil(Lt/22);i<n;i++){const o=(i*22+flow*70)%Lt,h=s.cut>30;on(o,0,1.6,'#8a4a1d');on(Lt-o,w/2-3,2,'#e59a50');on(Lt-(o+11)%Lt,-(w/2-3),h?3.5:2,h?'#2a160c':'#e59a50')}
  if(slug){const q=k*2;if(q<1)line(path.seg(Math.max(0,Lt*q-20),Math.min(Lt,Lt*q+6)),slug,6);else{const a=Lt*(2-q);for(const o of[-1,1])line([0,7,14,21,28].map(z=>path.side(Math.min(Lt,a+z),o*(w/2-4))),slug,4)}}}
 if(s.cut>30&&!done)for(let i=0;i<s.cut/8;i++)on(Math.max(0,Lt-9-(i*7)%40),(i%2?1:-1)*(w/2-4),3,'#2a160c');
 if(s.gas||s.kick)for(let i=0;i<(s.kick?28:10);i++)on(Lt-((T*(s.kick?110:55)+i*Lt/11)%Lt),(i%2?1:-1)*(w/2-4),2+i%3,'#fff');
 if(s.loss>3)for(let i=0;i<16;i++){const q=(T*.7+i/16)%1;on(Math.max(0,Lt-10-(i*5)%35),(i%2?1:-1)*(w/2+q*55),3*(1-q)+1,'#a9551f')}
 // perforasyon ve üretim
 if(done){const shot=ak==='perf',N=s.dir==='h'?9:5,gap=s.dir==='h'?rrx*.12:4,hw=w/2;
  for(let i=0;i<N;i++){const l=Lt-3-i*gap,st=i*.5/N;for(const o of[-1,1]){const e=o*(hw+10+(i%2)*5);
    if(!shot||k>st+.15)line([path.side(l,o*hw),path.side(l,e)],'#f08a1c',2);
    if(shot&&k>st+.1&&k<st+.4){on(l,e,7,'#ffd23e');on(l,e,3,'#fff')}}}
  if(shot)txt('PERFORASYON',B.x-24,ry-rry-10,'#fff','right',700);
  else{line(path.seg(0,Math.max(1,Lt-4)),'#6f7a81',6);rect(cx-3,sy-20,6,20,'#6f7a81');
   if(!dry&&!missed(s))for(let i=0;i<14;i++){const q=(T*.5+i/14)%1;on(Lt-3-(i%N)*gap,(i%2?1:-1)*(hw+(1-q)*24),2.3,'#000')}
   if(producing&&!dry)for(let l=Lt-(T*70)%18;l>4;l-=18)line(path.seg(Math.max(0,l-8),l),'#000',3);
   if(missed(s)&&producing)txt('HEDEF ISKALANDI',B.x+w/2+14,B.y-rry-14,'#fff','left',700)}}
 // kule ya da üretim ağacı
 if(producing){rect(cx-7,sy-44,14,40,'#1c7c4a');for(const y of[sy-44,sy-30,sy-16]){rect(cx-14,y,28,6,'#155f39');dot(cx+18,y+3,5,'#d3122a');dot(cx-18,y+3,5,'#d3122a')}
  line([[cx+14,sy-27],[cx+52,sy-27],[cx+52,sy-18]],'#555',4)}
 else{const bx=cx,rig=rigOf(s),th=mastH(sy);g.strokeStyle=STEEL;g.lineWidth=2.5;g.beginPath();g.moveTo(bx-34,sy-8);g.lineTo(bx-9,sy-th);g.lineTo(bx+9,sy-th);g.lineTo(bx+34,sy-8);
  for(let i=0;i<4;i++){const a=i/4,b=(i+1)/4,xa=34-25*a,xb=34-25*b,ya=sy-8-(th-8)*a,yb=sy-8-(th-8)*b;g.moveTo(bx-xa,ya);g.lineTo(bx+xb,yb);g.moveTo(bx+xa,ya);g.lineTo(bx-xb,yb)}g.stroke();
  const hook=sy-th+14+(running&&!still.matches?(T*18*rig.v)%(th-45):18+lift+shake);hoist(bx,sy,th,hook,rig,turning);rect(bx-40,sy-9,80,9,RIGCOL[rigIdx(s)])}
 rect(0,sy,cx-20,3,'#4b2f1b');rect(cx+20,sy,W,3,'#4b2f1b');
 // BOP
 if(!producing){const shut=s.shut;rect(cx-12,sy+3,24,14,'#2f3b44');const gap=shut?0:ak==='shut'?7*(1-k):6;rect(cx-16,sy+6,16-gap,8,shut?'#d3122a':'#8b949b');rect(cx+gap,sy+6,16-gap,8,shut?'#d3122a':'#8b949b')}
 // tanklar
 const tank=(x,wd,hh,v,max,c,n,min)=>{rect(x,sy-hh,wd,hh,'#eee');const l=hh*lim(v/max,0,1);rect(x,sy-l,wd,l,c);if(pumping&&l>4&&!s.frozen){const pts=[];for(let i=0;i<=wd;i+=6)pts.push([x+i,sy-l+Math.sin(i*.3+flow*9)*1.4]);line(pts,'#fff8',1.5)}g.strokeStyle='#1f0f09';g.lineWidth=2;g.strokeRect(x,sy-hh,wd,hh);if(min){const y=sy-hh*min/max;g.setLineDash([4,3]);line([[x,y],[x+wd,y]],'#d3122a');g.setLineDash([])}txt(n,x+wd/2,sy-hh-4,x<cx&&s.fi===6&&DARK<.7?'#1f0f09':SKYINK,'center')};
 const th2=small?44:70,ax=cx+46,aw=Math.min(90,W-ax-52),rx=ax+aw+8,lx=Math.max(4,cx-46-84);
 tank(ax,aw,th2,p.V,CAP,'#94501f',`Aktif ${Math.round(p.V)}`,MIN);tank(rx,38,th2*.8,s.res?vol(s.res):0,CAP,'#b56b30','Yedek');
 tank(lx,36,th2*.8,s.die,600,'#e3b341','Dizel');tank(lx+44,36,th2*.8,s.brine,250,'#4fd0ea','Brine');
 lines(dt,sy,lx,ax,aw,rx,th2,small);
 // tuş animasyonları
 if(anim){const mx=ax+aw/2,my=sy-th2;
  const powder={bar:'#eee6da',l:'#fff',g:'#7d9a62',c:'#c9a15a'}[ak],drum={p:'#ffd23e',s:'#ff6fa3'}[ak];
  if(powder||drum){const ty=my-30;g.save();g.translate(mx+22,ty);g.rotate(-Math.min(1,k*4)*1.9);rect(-9,-13,18,26,powder||drum);g.strokeStyle='#1f0f09';g.lineWidth=2;g.strokeRect(-9,-13,18,26);g.restore();
   for(let i=0;i<18;i++){const q=(anim.t*1.6+i/18)%1;if(k>.18)dot(mx+12-q*14+(powder?i%5*2-4:0),ty+q*(sy-12-ty),powder?2:3,powder||drum)}
   txt(A[ak].n+' ekleniyor',mx,Math.max(12,ty-22),SKYINK,'center',700)}
  if(ak==='o'||ak==='w'){const c=ak==='o'?'#e3b341':'#4fd0ea',x0=ak==='o'?lx+18:lx+62,y0=sy-th2*.8;const pts=[[x0,y0],[x0,my-30],[mx,my-30],[mx,sy-10]];line(pts,'#555',6);g.setLineDash([9,8]);g.lineDashOffset=-anim.t*60;line(pts,c,3.5);g.setLineDash([])}
  if(ak==='sh'){const y=sy-14;line([[mx,my-12],[mx,y]],'#555',3);const sp=Math.cos(anim.t*14)*aw*.3;line([[mx-sp,y],[mx+sp,y]],'#ddd',5);for(let i=0;i<8;i++)dot(mx+Math.cos(anim.t*9+i)*aw*.32,y+Math.sin(anim.t*9+i)*7,2,'#ffd9b0')}
  if(ak==='cen'){const x=mx,y=my-20;rect(x-22,y-10,44,20,'#aeb6bc');g.save();g.beginPath();g.rect(x-20,y-8,40,16);g.clip();for(let i=-30;i<30;i+=8){const o=(anim.t*60)%8;line([[x+i+o,y-8],[x+i+o+8,y+8]],'#495057',3)}g.restore();for(let i=0;i<8;i++){const q=(anim.t*1.5+i/8)%1;dot(x+24+q*14,y+q*30,2.5,'#6b4a35')}txt('Santrifüj',x,y-15,SKYINK,'center',700)}
  if(ak==='test'){const x=mx,y=my-24+Math.sin(Math.min(1,k*2)*1.57)*14;rect(x-9,y-22,18,26,'#ffd23e');rect(x-6,y-18,12,8,'#b9cdb0');line([[x-4,y+4],[x-4,y+24]],'#555',3);line([[x+4,y+4],[x+4,y+24]],'#555',3);if(k>.55){line([[x-4,y+20],[x-1,y+17],[x+1,y+23],[x+4,y+20]],'#fff',2);txt((s.read?.es??'')+' V',x+20,y-6,SKYINK,'left',700)}}
  if(ak==='mix'){const x=rx+19,y=sy-12;line([[x,sy-th2*.8-12],[x,y]],'#555',3);const sp=Math.cos(anim.t*12)*13;line([[x-sp,y],[x+sp,y]],'#eee',4)}
  if(ak==='tr'){const pts=[[rx+10,sy-8],[rx+10,my-18],[mx,my-18],[mx,sy-12]];line(pts,'#555',7);g.setLineDash([10,8]);g.lineDashOffset=-anim.t*70;line(pts,'#e59a50',4);g.setLineDash([])}
}
 rigLights(cx,sy);weather(sy);skyClock();crewDraw2();
 tankers(dt,sy,lx,th2);
 // uyarılar
 if(s.kick){g.fillStyle=`rgba(211,18,42,${.13+.12*Math.sin(T*9)})`;g.fillRect(0,0,W,H);txt(s.shut?'KUYU KAPALI':'KICK!',cx,sy+34,'#fff','center',700)}
 else if(s.stuck){g.strokeStyle='#d3122a';g.lineWidth=4;g.beginPath();g.arc(B.x,dy-14*Math.cos(inc),w/2+6+2*Math.sin(T*10),0,7);g.stroke();txt('SIKIŞTI',B.x-w/2-12,dy-14,'#fff','right',700)}
 else if(s.drag>65)txt('TORK ↑',B.x-w/2-12,dy-14,'#fff','right',700);
 else if(ak==='side')txt('SIDETRACK',B.x+w/2+14,dy+4,'#fff','left',700);
 else if(s.phase==='collapsed'||s.over);
 else if(s.caving>25)txt('YIKINTI',B.x-w/2-12,dy-14,'#fff','right',700);else if(s.gas)txt('GAZ',B.x-w/2-12,dy-14,'#fff','right',700);
 if(ak==='ream')txt(rigOf(s).td?'GERİ TARAMA ↻':'KISA MANEVRA ↕',B.x+w/2+12,Math.max(sy+32,bd-18),'#fff','left',700);
 if(ak==='jar')txt('JAR!',B.x+w/2+12,bd-18,'#fff','left',700);
 if(s.loss>3)txt('KAÇAK',B.x+40,dy+12,'#fff','left',700);
 if(!done){txt(s.dir?`${Math.round(s.d)} m · ${deg(inc)}°`:Math.round(s.d)+' m',B.x-w/2-8,Math.max(sy+28,dy+(inc>.5?22:4)),inc>.5?'#fff':'#1f0f09','right',700)}
 // matkap yakın plan
 if(strung&&!s.over&&s.phase!=='perf'&&s.phase!=='collapsed'){const R=small?32:64;bit(Math.max(R+14,66),H-R-(small?18:24),R,ROCK[f.t],turning,pumping,inc)}g.restore()};
const loop=n=>{const dt=Math.min(.05,(n-t0)/1000);t0=n;if(!still.matches)draw(dt);requestAnimationFrame(loop)};
new ResizeObserver(size).observe(cv);requestAnimationFrame(loop);
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden){if(running){stopDrill();ui()}save()}});
picks();$('menu').hidden=true;
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
</script></body></html>
