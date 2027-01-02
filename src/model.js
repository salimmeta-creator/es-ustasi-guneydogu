//MODEL
const lim=(x,a,b)=>Math.min(b,Math.max(a,x));
const MIN=300,CAP=1000;
// f: ad, alt derinlik, tip, m/saat, gözenek, yıkılma, çatlatma (ppg), boşluklu kaçak bbl/10 m, CO2
const F=(n,to,t,rop,pp,cg,fg,vug=0,co2=0)=>({n,to,t,rop,pp,cg,fg,vug,co2});
const FIELDS=[
{n:'Batman sahası',lv:'Kolay',d:'1500 m. Hızlı ilerleme, az sürpriz.',es:550,mw:9.2,rate:900,par:620000,sec:[[700,12.25],[1500,8.5]],
 f:[F('Şelmo (gevşek kil ve kum)',350,'sand',25,8.4,8.6,12),F('Gercüş (killi kumtaşı)',700,'csand',18,8.6,9,12),F('Germav şeyli',1100,'shale',14,9,9.6,12.5),F('Garzan kireçtaşı (hedef)',1500,'lime',10,9.2,8.8,11.8,1)]},
{n:'Adıyaman sahası',lv:'Orta',d:'2200 m. Boşluklu karbonatlarda çamur kaçağı.',es:600,mw:9.4,rate:1100,par:930000,sec:[[900,12.25],[2200,8.5]],
 f:[F('Gercüş (gevşek killi kumtaşı)',500,'csand',22,8.6,9,12),F('Germav şeyli',1000,'shale',15,9.2,10,12.6),F('Sayındere marnı',1400,'marl',11,9.6,10.1,12.6),F('Karaboğaz (kireçtaşı)',1700,'lime',9,9.6,9.2,11.4,7),F('Derdere / Sabunsuyu (hedef)',2200,'dolo',7,10,9.4,11.6,9)]},
{n:'Diyarbakır sahası',lv:'Zor',d:'2800 m. Yıkıntılı şeyl, gaz ve CO₂.',es:650,mw:9.6,rate:1300,par:1550000,sec:[[1000,17.5],[2100,12.25],[2800,8.5]],
 f:[F('Şelmo / Gercüş (gevşek killi kum)',600,'csand',22,8.8,9.2,12.2),F('Germav şeyli',1300,'shale',14,9.6,10.6,13),F('Mardin grubu karbonatları',1900,'lime',8,9.8,9.4,11.8,8),F('Bedinan (sert killi kumtaşı)',2300,'csand',9,10.6,10,13,0,1),F('Dadaş şeyli (hedef)',2800,'shale',7,11.2,11.8,13.6,0,1)]},
{n:'Şırnak / Gabar sahası',lv:'Uzman',d:'3200 m. Basınçlı zonlar, dar pencere, kick riski.',es:700,mw:9.8,rate:1600,par:2050000,sec:[[900,17.5],[2200,12.25],[3200,8.5]],
 f:[F('Üst kırıntılılar (gevşek kum, kil)',600,'sand',18,9,9.2,12.4),F('Germav şeyli',1200,'shale',12,10,11,13.2),F('Garzan / Raman karbonatları',1700,'lime',8,10.2,9.6,12,9),F('Sayındere / Karaboğaz',2200,'marl',8,11.4,11.2,13.4),F('Mardin grubu',2700,'dolo',6,10.8,10,12.2,10,1),F('Cudi grubu (hedef)',3200,'dolo',6,12.2,11.4,13.4,5,1)]},
{n:'Cizre fay zonu',lv:'Çok zor',d:'3000 m. Kırıklı yapı: kaçak ve kick aynı kuyuda, dar pencere.',es:700,mw:9.8,rate:1800,par:2200000,sec:[[900,17.5],[2000,12.25],[3000,8.5]],
 f:[F('Gevşek alüvyon ve kil',500,'clay',18,9,9.4,11.4,4),F('Germav şeyli (faylı)',1200,'shale',11,10.2,11,12.6),F('Kırıklı karbonatlar',1800,'lime',8,10.6,10.2,12,11),F('Basınçlı marn',2300,'marl',7,11.8,11.6,13.2),F('Kırıklı dolomit (hedef)',3000,'dolo',5,11.9,11.4,13.2,10,1)]},
{n:'Siirt derin HPHT',lv:'HPHT',d:'4500 m. Çok yüksek basınç ve sıcaklık.',es:750,mw:9.6,rate:2200,par:3650000,hot:1.5,sec:[[1000,17.5],[3000,12.25],[4500,8.5]],
 f:[F('Üst kırıntılılar (gevşek)',700,'sand',18,9,9.4,12.6),F('Germav şeyli',1500,'shale',12,10,10.8,13.4),F('Mardin grubu karbonatları',2400,'lime',8,10.8,10.2,13,6),F('Triyas şeyli',3000,'shale',7,11.8,12,14.6),F('Dadaş şeyli (basınçlı)',3700,'shale',6,13.2,13.4,15.6,0,1),F('Derin Bedinan (hedef)',4500,'csand',5,14.2,13.6,16,0,1)]},
{n:'Hakkâri arama kuyusu',lv:'Wildcat',d:'~3000 m. Komşu kuyu yok: basınçlar tahmini, sürprizli. Kuru çıkabilir.',es:700,mw:9.6,rate:1900,par:2150000,wild:true,sec:[[800,17.5],[1900,12.25],[3000,8.5]],
 f:[F('Birim A',500,'csand',18,9,9.4,12.4),F('Birim B',1100,'shale',12,9.8,10.4,13),F('Birim C',1700,'lime',9,10.2,9.8,12.6,3),F('Birim D',2300,'marl',8,10.8,11,13.4),F('Birim E (hedef?)',3000,'dolo',6,11.4,11,13.6,3,1)]}];
const REPS=[{n:'Junior temsilci',d:'Kolay. İşine karışmaz, sorgulamaz.',p:0},{n:'Senior temsilci',d:'Orta. Pahalı ilavelerin nedenini sorar.',p:.4},{n:'Uzman temsilci',d:'Zor. Neredeyse her ilaveyi sorgular.',p:.9}];
const hard=f=>f.rop>=18?'Gevşek':f.rop>=12?'Orta sert':f.rop>=8?'Sert':'Çok sert';
const vol=m=>m.o+m.w+m.lgs+m.bar;
// bir hi-vis pilinin sisteme kattığı lb; ilk pil reolojiyi bozmaz, fazlası bozar
const HV=1000;
const props=m=>{const V=vol(m),mw=(m.o*7+m.w*9.8+m.lgs*21.7+m.bar*35)/V,owr=m.o/(m.o+m.w),wf=m.w/V,sf=m.lgs/V,bf=m.bar/V,P=m.p/V,S=m.s/V,L=m.l/V,G=m.g/V,C=m.c/V;
 const act=.35+.65*Math.min(1,L/3),fP=1-Math.exp(-2.2*P*act/(3+18*wf)),fS=1-Math.exp(-2.2*S/(1.5+8*wf+sf*25+bf*14));
 const es=Math.min(2000,1500*Math.pow(lim((owr-.4)/.6,0,1),1.2)*(.12+.53*fP+.35*fS)*(.55+.45*m.mix));
 const hv=Math.max(0,(m.v||0)-HV)/V*5,yp=lim(3+G*2.2+sf*90+bf*35+wf*25+hv,2,60);
 // thick: barit payı çıkınca normalin üstünde kalan reoloji
 return{V,mw,owr,P,S,L,G,C,es,yp,sf,bf,thick:Math.max(0,yp-bf*35-21)}};
const mud=(V,mw,owr=.8)=>{const l=.04,base=owr*7+(1-owr)*9.8,b=Math.max(0,(mw-(1-l)*base-l*21.7)/(35-base)),liq=V*(1-l-b);
 return{o:liq*owr,w:liq*(1-owr),lgs:V*l,bar:V*b,p:8*V,s:4*V,l:4*V,g:3*V,c:0,v:0,mix:.92}};
const KEYS=['o','w','lgs','bar','p','s','l','g','c','v'];
const scale=(m,V)=>{const k=Math.max(0,V)/vol(m);for(const x of KEYS)m[x]=(m[x]||0)*k};
const blend=(a,b)=>{const va=vol(a),vb=vol(b);a.mix=(a.mix*va+b.mix*vb)/(va+vb);for(const x of KEYS)a[x]=(a[x]||0)+(b[x]||0)};
const cap=d=>d*d/313.8; // bbl/m
const TON=2204.6/1470; // 1 ton barit, bbl
const FLOW={17.5:[700,900,1100],12.25:[550,700,850],8.5:[350,450,550]};
const FN=['Düşük','Normal','Yüksek'];
const STUCK={pack:'PACK-OFF: kesinti dizinin etrafını tıkadı, dönüş kesildi, SPP fırladı',diff:'Diferansiyel sıkışma: dizi filtre kekine yapıştı',mech:'Mekanik sıkışma: dar kesit / anahtar yuvası'};
// müteahhit filosu: cap = güvenli çalışma derinliği (m), v = ilerleme çarpanı, k = kira çarpanı
const RIGS=[{n:'Kule 1',td:false,st:2,hp:750,psi:2800,cap:2000,v:.85,k:.72},{n:'Kule 2',td:false,st:3,hp:1000,psi:3200,cap:3000,v:.92,k:.88},{n:'Kule 3',td:true,st:2,hp:1000,psi:3500,cap:2600,v:1,k:1},{n:'Kule 4',td:true,st:3,hp:1500,psi:4200,cap:3800,v:1.08,k:1.2},{n:'Kule 5',td:true,st:3,hp:2000,psi:5000,cap:5500,v:1.15,k:1.5}];
const RIGREC=[0,2,3,3,3,4,3],RIGNEED=[1500,2400,3200,3600,3600,4800,3600];
const rigType=r=>`${r.td?'Top drive':'Kelly'} · ${r.st===3?'stand':'double'}`;
// sahaya uygunluk: no = derinliğe yetmez, risk = sınırda, ok, rec = önerilen
const rigFit=(fi,i)=>{const r=RIGS[i];return r.cap<FIELDS[fi].f.at(-1).to?'no':i===RIGREC[fi]?'rec':r.cap<RIGNEED[fi]||(!r.td&&fi>1)?'risk':'ok'};
const rigRate=(fi,i)=>Math.round(FIELDS[fi].rate*RIGS[i].k/RIGS[RIGREC[fi]].k);
const rigIdx=s=>s.rig??RIGREC[s.fi],rigOf=s=>RIGS[rigIdx(s)],rateOf=s=>rigRate(s.fi,rigIdx(s));
const newWell=(fi,ri,rig=RIGREC[fi])=>{const r=programs[fi][0];return{rig,spud:false,bop:false,npt:0,idle:0,tested:false,dayT:0,shutH:0,kph:0,stk:Object.fromEntries(Object.entries(STK).map(([k,x])=>[k,x.start])),low:0,holes:[],md:0,tgt:newTarget(fi),dir:null,dirB:0,dirDays:0,dev:0,extra:0,asks:0,real:FIELDS[fi].wild?surprise(FIELDS[fi]):null,found:FIELDS[fi].wild?Math.random()<.65:true,m:0,ok:{mw:0,es:0,owr:0},off:0,fi,ri,d:0,t:0,cost:0,parts:{},a:mud(650,(r.mw[0]+r.mw[1])/2,.78),res:mud(300,(r.mw[0]+r.mw[1])/2,.78),die:200,brine:100,jobs:[],rop:1,flow:1,drag:0,stuck:null,tries:0,phase:null,cased:0,rate0:0,health:100,trust:70,caving:0,cut:0,gain:0,kick:false,shut:false,gas:false,loss:0,read:null,dirty:false,over:null,ev:{},log:[],fk:-1}};
// casing inene kadar kazılan aralığın formasyonu, çapı ve programı geçerli
const dAt=s=>s.phase==='casing'&&s.d>s.cased?s.d-.01:s.d;
const form=s=>{const f=FIELDS[s.fi].f;let i=f.findIndex(x=>dAt(s)<x.to);if(i<0)i=f.length-1;return s.real?{...f[i],...s.real[i]}:f[i]};
// arama kuyusu: tahminden sapan gerçek değerler
const surprise=(F,rnd=Math.random)=>F.f.map(f=>{const r=(a,b)=>Math.round((a+rnd()*(b-a))*10)/10;
 const pp=Math.min(f.pp+r(-.3,.9),f.fg-1.2),cg=Math.min(f.cg+r(-.3,.6),f.fg-1.2),karst=(f.t==='lime'||f.t==='dolo'||rnd()<.15)&&rnd()<.55;
 return{pp,cg,vug:karst?r(2,10):0,co2:rnd()<.3?1:0}});
const dia=s=>{const c=FIELDS[s.fi].sec;return(c.find(x=>dAt(s)<x[0])||c[c.length-1])[1]};
const ecd=(s,run=true)=>{const p=props(s.a);return p.mw+p.yp*.011+p.thick*.05+(run?[0,.08,.25][s.rop]+[-.1,0,.18][s.flow]+s.cut*.004:0)};
// SPP (psi) = yüzey + matkap + dizi içi + anülüs. Ağırlık, debi, derinlik ve reolojiyle büyür
const TFA={17.5:1.2,12.25:.9,8.5:.5};
const sppOf=(s,p,fl=s.flow,cut=s.cut)=>{const d=dia(s),Q=FLOW[d][fl],ft=(s.md||s.d)*3.281,pv=12+p.sf*150+p.bf*60+p.thick*.9;
 const bitp=p.mw*Q*Q/(12031*TFA[d]**2),pipe=p.mw**.75*(Q*.0223)**1.75*pv**.25/11070*ft,ann=p.yp*ft/(200*(d-5))*(1+p.thick*.06)*(1+(cut/100)**2*2);
 return 150+p.mw*Q*Q/35000+bitp+pipe+ann};
const pumpOn=s=>!!s.spud&&!s.over&&!s.shut&&(!s.phase||s.phase==='casing'||s.phase==='dir');
const spp=s=>{if(!pumpOn(s))return 0;const x=sppOf(s,props(s.a));return Math.round((s.stuck==='pack'?Math.min(rigOf(s).psi,x*1.35+400):x)/10)*10};
// aynı derinlik ve debide sağlıklı çamurla beklenen değer
const sppRef=s=>{const p=props(s.a);return Math.round(sppOf(s,{...p,sf:.045,thick:0,yp:18+p.bf*35},s.flow,0)/10)*10};
// pompa sınırı: emniyet valfi atar, debi bir kademe iner
const pumpCheck=s=>{if(!pumpOn(s)||s.stuck||spp(s)<=rigOf(s).psi||!s.flow)return null;const x=spp(s);s.flow--;const t=`SPP ${x.toLocaleString('tr-TR')} psi: pompa sınırı (${rigOf(s).psi.toLocaleString('tr-TR')} psi) aşıldı, emniyet valfi attı. Debi düşürüldü.`;note(s,t,true);return t};
// reoloji ECD'yi çatlatma sınırının üstüne taşırsa kaçak başlar
const overECD=s=>openHole(s)&&!s.kick&&!s.stuck&&ecd(s,false)+[-.1,0,.18][s.flow]-form(s).fg;
const ecdLoss=(s,h)=>{const o=overECD(s);if(!(o>0))return 0;const x=Math.min((6+o*60)*h,Math.max(0,vol(s.a)-MIN));if(x>0)scale(s.a,vol(s.a)-x);s.loss=Math.max(s.loss,6);return x};
// programdaki MW aralığı: statik ağırlık için
const windowOf=f=>[Math.round((Math.max(f.pp,f.cg)-.1)*10)/10,Math.round((f.fg-.4)*10)/10];
// aralık bazlı çamur programı
const programs=FIELDS.map(F=>{const ends=[...new Set([...F.f.map(x=>x.to),...F.sec.map(x=>x[0])])].sort((a,b)=>a-b);let from=0,prev=0;
 return ends.map(to=>{const f=F.f.find(x=>from<x.to),[a,b]=windowOf(f),lo=Math.round(Math.min(Math.max(a+.1,prev),b-.6)*10)/10;prev=lo;
  const r={from,to,f,hole:F.sec.find(x=>from<x[0])[1],mw:[lo,Math.round((lo+.6)*10)/10],es:F.es+(to<=1000?-50:to<=2200?0:50),owr:to<=1000?[75,80]:to<=2200?[77,82]:[80,85]};from=to;return r})});
// arama kuyusunda formasyona 40 m girince program ölçümlere göre revize edilir
const revise=(s,r)=>{if(!s.real||s.d<r.from+40)return r;const i=FIELDS[s.fi].f.findIndex(x=>r.from<x.to),x=s.real[i],fg=FIELDS[s.fi].f[i].fg,lo=Math.round(Math.min(Math.max(x.pp,x.cg)+.05,fg-1)*10)/10;return{...r,mw:[lo,Math.round((lo+.6)*10)/10],revised:true}};
const prog=s=>{const P=programs[s.fi];return revise(s,P.find(x=>dAt(s)<x.to)||P[P.length-1])};
const bht=s=>Math.round(25+s.d*.03*(FIELDS[s.fi].hot||1));
const owrTxt=r=>`${r[0]}/${100-r[0]} – ${r[1]}/${100-r[1]}`;
const progText=r=>`MW ${r.mw[0]} – ${r.mw[1]} ppg, ES en az ${r.es} V, OWR ${owrTxt(r.owr)}`;
const inSpec=(p,r)=>({mw:p.mw>=r.mw[0]-.05&&p.mw<=r.mw[1]+.05,es:p.es>=r.es,owr:p.owr*100>=r.owr[0]-.5&&p.owr*100<=r.owr[1]+.5});
const compliance=s=>s.m?Math.round((s.ok.mw+s.ok.es+s.ok.owr)/(3*s.m)*100):100;
// bütçe (AFE): planlanan güne göre kule kirası + casing ve tamamlama + çamur ve malzeme
// gerçek zaman: 1 gün 60 sn; PACE: bağlantı, manevra ve ölçüm dahil net ilerlemeye çeviren bölen
const HSEC=2.5,PACE=[3.7,3.2,3,2.6,2.6,2.2,2.8],OLDDAYS=[10,14,19,25,25,38,23];
[30,37,47,57,57,75,55].forEach((d,i)=>{const F=FIELDS[i];F.days=d;F.par=Math.round((F.par+(d-OLDDAYS[i])*24*F.rate)*(i?1.07:1.12)/10000)*10000});
const ropNet=(s,f=form(s))=>f.rop/PACE[s.fi];
// NPT: üretken olmayan her saat ek maliyet
const NPTC=2000;
const passN=(s,h)=>{if(s.over)return;s.npt=(s.npt||0)+h;spend(s,'NPT',h*NPTC);pass(s,h)};
const isIdle=s=>!!s.spud&&!s.over&&!['casing','dir','perf','prod'].includes(s.phase);
// kule dururken akan saat: tamamlanan her saat NPT yazılır
const idle=(s,h)=>{if(isIdle(s)){s.npt=(s.npt||0)+h;s.idle=(s.idle||0)+h;while(s.idle>=1){s.idle-=1;spend(s,'NPT',NPTC)}}pass(s,h);if(s.spud&&!s.phase)ecdLoss(s,h)};
// kimyasal stokları: u kullanım başına, max saha kapasitesi, pack kamyonet / kamyon / tır
const STK={bar:{n:'Barit',b:'ton',u:5,start:60,max:150,pack:[5,15,30],c:300},p:{n:'Primary emülgatör',b:'varil',u:1,start:12,max:60,pack:[4,16,40],c:900},s:{n:'Secondary emülgatör',b:'varil',u:1,start:12,max:60,pack:[4,16,40],c:1000},l:{n:'Kireç',b:'çuval',u:20,start:200,max:1000,pack:[60,300,800],c:12},g:{n:'Organofilik kil',b:'çuval',u:20,start:120,max:800,pack:[40,200,600],c:80},c:{n:'LCM',b:'çuval',u:40,start:160,max:1000,pack:[80,320,800],c:45}};
const VEH=[{n:'Kamyonet',c:250},{n:'Kamyon',c:600},{n:'Tır',c:1200}];
const buyCost=(k,v)=>STK[k].pack[v]*STK[k].c+VEH[v].c;
const buy=(s,k,v)=>{const x=STK[k];if(s.over||s.jobs.some(j=>j.k==='c_'+k)||s.stk[k]+x.pack[v]>x.max)return false;spend(s,'Kimyasal ve ekipman',buyCost(k,v));s.jobs.push({k:'c_'+k,left:5,v});return true};
// tank taşması: çevre kazası, İSG tutanağı, ceza
const SPILL={c:5000,brine:1000,h:4},fineOf=n=>n==='Brine tankı'?SPILL.brine:SPILL.c,cleanOf=n=>n==='Brine tankı'?1:SPILL.h;
const spill=(s,name,ex)=>{count(s,'spill');s.spilled={name,ex:Math.round(ex)};s.trust=Math.max(0,s.trust-10);spend(s,'Çevre cezası',fineOf(name));note(s,`ÇEVRE KAZASI: ${name} taştı, ${Math.round(ex)} bbl sahaya döküldü. İSG uzmanı sondajı durdurdu, tutanak tuttu. Ceza $${fineOf(name)/1000}.000, temizlik ${cleanOf(name)} saat.`,true);passN(s,cleanOf(name))};
const overA=s=>{const x=vol(s.a)-CAP;if(x>0){scale(s.a,CAP);spill(s,'Aktif tank',x)}};
// spud: bütün tanklar yarıdan fazla dolu olmalı
const tanksOf=s=>[['Aktif tank',vol(s.a),CAP],['Yedek tank',s.res?vol(s.res):0,CAP],['Dizel tankı',s.die,600],['Brine tankı',s.brine,250]];
const spud=s=>{const low=tanksOf(s).filter(x=>x[1]<=x[2]/2);if(low.length)return low;s.spud=true;s.t0=s.t;s.tested=!!s.read;s.dayT=dayOf(s.t);note(s,'Companyman spud verdi: bütün tanklar hazır, sondaj başlayabilir.');return[]};
// BOP: ilk casingden sonra takılabilir
const BOP={c:5000,h:4};
const canBop=s=>!s.bop&&s.cased>0&&!s.kick&&!s.over&&s.phase!=='collapsed'&&s.phase!=='perf'&&s.phase!=='prod';
const setBop=s=>{if(!canBop(s))return false;s.bop=true;spend(s,'BOP',BOP.c);pass(s,BOP.h);note(s,'BOP takıldı ve test edildi. Geliş olursa kuyu kapatılabilir.');return true};
// YÖNLÜ SONDAJ: s.d düşey derinlik (TVD), s.md ölçülen derinlik (MD)
// kop: yönün verildiği casing derinliği, off: hedefin kuyubaşına yatay uzaklığı (m), null: arama kuyusu
[[700,0],[900,450],[2100,350],[2200,0],[2000,500],[3000,0],[1900,null]].forEach(([kop,off],i)=>{FIELDS[i].kop=kop;FIELDS[i].off=off});
const newTarget=fi=>{const o=FIELDS[fi].off;return o===null?(Math.random()<.5?450:0):o};
const TDof=fi=>FIELDS[fi].f.at(-1).to;
// formasyona göre yön verme zorluğu
const STEER={marl:.4,lime:.6,csand:.9,sand:1.1,clay:1.2,dolo:1.2,shale:1.5};
const steerTxt=t=>STEER[t]<.7?'kolay':STEER[t]<1.15?'orta':'zor';
const DIRC={s:{n:'Eğimli kuyu',setup:50000,svc:220},h:{n:'Yatay kuyu',setup:110000,svc:400}};
const tracks={};
// [TVD, yatay uzaklık, MD, açı(rad)]
const track=(fi,mode,tgt)=>tracks[fi+mode+tgt]??=(()=>{const kop=FIELDS[fi].kop,TD=TDof(fi),H=TD-kop;
 const run=th=>{let d=kop,x=0,md=kop;const P=[[d,0,md,0]];
  while(TD-d>1e-6){const u=(d-kop)/H,a=mode==='h'?Math.asin(Math.min(.9999,u)):th*Math.min(1,u/.35),c=Math.max(.08,Math.cos(a)),dv=Math.min(5*c,TD-d);d+=dv;md+=dv/c;x+=dv/c*Math.sin(a);P.push([d,x,md,a])}return P};
 if(mode==='h')return run(0);if(!tgt)return run(35*Math.PI/180);
 let lo=0,hi=1.3;for(let i=0;i<30;i++){const m=(lo+hi)/2;run(m).at(-1)[1]<tgt?lo=m:hi=m}return run(hi)})();
const place=(s,d=s.d)=>{if(!s.dir||d<=FIELDS[s.fi].kop)return{x:0,inc:0};const P=track(s.fi,s.dir,s.tgt),i=Math.max(1,P.findIndex(p=>p[0]>=d-1e-6)),a=P[i-1],b=P[i],k=lim((d-a[0])/(b[0]-a[0]||1),0,1);
 return{x:a[1]+(b[1]-a[1])*k,inc:a[3]+(b[3]-a[3])*k}};
const deg=r=>Math.round(r*180/Math.PI);
const estimate=(s,mode)=>{const F=FIELDS[s.fi],P=track(s.fi,mode,s.tgt),TD=TDof(s.fi);let hd=0,hv=0;
 for(let i=1;i<P.length;i++){const f=F.f.find(x=>P[i-1][0]<x.to-1e-6)||F.f.at(-1),dv=P[i][0]-P[i-1][0];hv+=dv/f.rop;hd+=(P[i][2]-P[i-1][2])/(f.rop*(1-.25*Math.sin(P[i][3])*Math.min(1,STEER[f.t])))}
 const c=DIRC[mode],more=P.at(-1)[2]-TD,L=TD-F.kop,h=(hd-hv)*PACE[s.fi]+more/60+L/90+6;
 return{cost:Math.ceil((c.setup+hd*PACE[s.fi]*c.svc/2+h*rateOf(s)+more*70+L*22+60000*more/TD)*1.1/5000)*5000,days:h/24,md:Math.round(P.at(-1)[2]),inc:deg(P.at(-1)[3]),x:Math.round(P.at(-1)[1])}};
const planned=s=>FIELDS[s.fi].par+(s.dirB||0);
const planDays=s=>FIELDS[s.fi].days+(s.dirDays||0);
const gainOf=(mode,tgt)=>mode==='h'?2.2:mode==='s'?(tgt?1.2:1.35):tgt?.15:1;
const choose=(s,mode)=>{if(s.phase!=='dir')return false;s.phase=null;s.dev=0;
 if(mode==='v'){s.dir=null;note(s,'Kuyuya dik devam ediliyor.'+(s.tgt?' Hedef yana kaçık olduğu için ıskalanabilir.':''));return true}
 const e=estimate(s,mode),c=DIRC[mode];s.dir=mode;s.dirB=e.cost;s.dirDays=Math.round(e.days);spend(s,'Yönlü sondaj',c.setup);pass(s,4);
 note(s,`${c.n} başladı (KOP ${FIELDS[s.fi].kop} m): son açı ${e.inc}°, ${e.x} m yatay uzaklık. Onaylı bütçe $${e.cost.toLocaleString('tr-TR')} arttı.`);return true};
const canSteer=s=>!!s.dir&&!s.kick&&!s.stuck&&!s.over&&!s.phase&&s.dev>0;
const steer=s=>{if(!canSteer(s))return false;s.dev=0;s.drag=Math.min(95,s.drag+8*STEER[form(s).t]);spend(s,'Yönlü sondaj',5000);pass(s,2);note(s,'Yön düzeltildi: kuyu yeniden planlanan hatta. Keskin dönüş torku biraz artırdı.');return true};
const devGain=s=>!s.dir?1:s.dev>60?.5:s.dev>40?.8:1;
const missed=s=>s.found&&s.tgt>0&&!s.dir;
const limit=s=>planned(s)+(s.extra||0);
// ek ödenek: aşan tutar + %10 pay; operatör güveni düşer
const askExtra=s=>{const F=FIELDS[s.fi],amount=Math.ceil((s.cost-limit(s)+F.par*.1)/1000)*1000,drop=[8,12,18][s.ri];
 s.extra=(s.extra||0)+amount;s.asks=(s.asks||0)+1;s.trust=Math.max(0,s.trust-drop);note(s,`Bütçe aşıldı: $${amount.toLocaleString('tr-TR')} ek ödenek alındı. Operatör güveni ${drop} puan düştü.`,true);return{amount,drop}};
const spend=(s,what,c)=>{s.cost+=c;s.parts[what]=(s.parts[what]||0)+c};
const note=(s,t,r=false)=>{s.log.unshift({d:Math.round(s.d),t:s.t,x:t,r});s.log.length=Math.min(60,s.log.length)};
const count=(s,k)=>{s.ev[k]=(s.ev[k]||0)+1};
// açık kuyuda MW programın altında 6 saat kalırsa kuyu çöker; 3 saatte bir uyarı
const LOWMAX=6,LOWWARN=3;
const openHole=s=>s.d>s.cased&&(!s.phase||s.phase==='casing');
// önce kurtarma: her yöntem bir kez denenir; ağırlık programdaysa ve YP yeterliyse şans artar
const RESC={pill:{n:'Ağır pill bas, sirküle et',h:8,c:18000,p:.3},wash:{n:'Göçüğü tara (washover)',h:14,c:40000,p:.4},jar:{n:'Jar ile diziyi çek',h:6,c:12000,p:.15}};
const rescP=(s,k)=>{const p=props(s.a);return Math.min(.85,RESC[k].p+(p.mw>=prog(s).mw[0]-.05?.25:0)+(p.yp>=16?.1:0))};
const canRescue=s=>s.phase==='collapsed'&&!s.lost&&(s.tried||[]).length<3;
const rescue=(s,k,rnd=Math.random)=>{if(!canRescue(s)||s.tried.includes(k))return null;const x=RESC[k],pr=rescP(s,k);s.tried.push(k);spend(s,'Problem ve arıza',x.c);passN(s,x.h);
 if(rnd()<pr){s.phase=s.d>s.cased&&secNow(s)?'casing':null;s.reamAll=false;s.prep=s.phase?{need:true,sh:0,rm:0}:null;s.health=Math.max(35,s.health-15);s.caving=20;s.cut=s.drag=s.low=0;s.flag={};count(s,'rescued');note(s,`${x.n}: göçük temizlendi, dizi kurtuldu. Kuyu açık.`);return true}
 if(s.tried.length>=3)s.lost=true;note(s,`${x.n}: başarısız.${s.lost?' Kurtarma yöntemleri tükendi: sidetrack ya da terk.':''}`,true);return false};
const collapse=(s,why)=>{s.tried=[];s.lost=false;s.phase='collapsed';s.stuck=null;s.tries=0;s.gas=false;s.loss=0;s.low=0;s.caving=100;count(s,'collapse');s.trust=Math.max(0,s.trust-15);note(s,`KUYU ÇÖKTÜ: ${why} Dizi göçük altında kaldı, önce kurtarmayı dene.`,true)};
const mdAt=(s,d)=>{if(!s.dir||d<=FIELDS[s.fi].kop)return d;const P=track(s.fi,s.dir,s.tgt);return(P.find(p=>p[0]>=d-1e-6)||P.at(-1))[2]};
// sidetrack: göçüğün üstünden, en fazla 250 m yukarıdan ve son casing altından yeni kuyu
const sideFrom=s=>Math.max(s.cased,Math.floor((s.d-250)/10)*10);
const SIDE={plug:90000,h:40},PNA={c:75000,h:48};
const sideCost=s=>{const F=FIELDS[s.fi],bha=s.dir?180000:120000,m=mdAt(s,s.d)-mdAt(s,sideFrom(s));return{bha,plug:SIDE.plug,rig:SIDE.h*(rateOf(s)+NPTC),redrill:Math.round(m),total:bha+SIDE.plug+SIDE.h*(rateOf(s)+NPTC)}};
const sidetrack=s=>{if(s.phase!=='collapsed')return false;const c=sideCost(s),st=sideFrom(s);spend(s,'Sidetrack',c.bha+c.plug);passN(s,SIDE.h);
 s.holes.push({from:st,to:s.d});s.d=st;s.md=mdAt(s,st);s.phase=null;s.reamAll=false;s.health=70;s.caving=s.cut=s.drag=s.low=0;s.dev=0;s.flag={};s.read=null;
 note(s,`Sidetrack: çimento tapası atıldı, whipstock ile ${Math.round(st)} m’den yeni kuyuya sapıldı. ${c.redrill} m yeniden kazılacak.`);return true};
const abandon=s=>{if(s.phase!=='collapsed')return false;spend(s,'Terk (P&A)',PNA.c);pass(s,PNA.h);s.phase=null;s.health=0;s.over='abandoned';note(s,'Kuyu çimento tapalarıyla kapatılıp terk edildi.',true);return true};
// hava: sahaya göre günlük sıra; don gününde hatlar donar, çamur yapımı ve aktarımı durur
const CLIM=[['acik','yagmur','don','acik','firtina','bulut','toz','kar','acik','bulut','acik','yagmur'],['acik','kar','bulut','don','acik','yagmur','firtina','sis','acik','bulut','toz'],['acik','toz','firtina','acik','don','yagmur','kar','bulut','acik','yagmur','acik'],['bulut','kar','don','acik','firtina','sis','yagmur','acik','bulut','kar'],['toz','acik','firtina','don','yagmur','bulut','acik','kar','acik','toz'],['acik','firtina','bulut','don','acik','toz','yagmur','kar','acik','bulut','firtina','acik'],['kar','don','acik','firtina','bulut','sis','acik','don','kar','yagmur','bulut','acik']];
const hourOf=t=>(8+t)%24,dayOf=t=>Math.floor((8+t)/24),wxOf=(s,t)=>{const L=CLIM[s.fi];return L[dayOf(t)%L.length]};
const THAW={c:7500,h:3,sec:5};
const frost=s=>{const h=hourOf(s.t),d=dayOf(s.t);if(s.frozen||s.over||s.kick||s.stuck||s.phase||s.frostDay===d||wxOf(s,s.t)!=='don'||(h>=11&&h<17))return;
 s.frozen=true;s.frostDay=d;s.ev.don=(s.ev.don||0)+1;s.alarm='DON: Hatlar dondu! Çamur yapımı, ilave ve aktarım durdu. Hatları açmak için makinisti çağır.';note(s,s.alarm,true)};
const thaw=s=>{if(!s.frozen||s.over||(s.kick&&s.bop&&!s.shut)||s.jobs.some(j=>j.k==='thaw'))return false;spend(s,'Problem ve arıza',THAW.c);s.jobs.push({k:'thaw',left:THAW.sec});note(s,'Makinist ekibi buhar jeneratörüyle donan hatları açıyor.');return true};
// spud'a kadar saat ve kira işlemez; yalnız siparişler yazılır
const pass=(s,h)=>{if(s.over||!s.spud)return;s.t+=h;spend(s,'Kule kirası',h*rateOf(s));frost(s);
 if(openHole(s)&&!s.kick){if(props(s.a).mw<prog(s).mw[0]-.05){const old=s.low||0;s.low=old+h;
  // tek bir uzun işlem uyarı vermeden kuyuyu çökertmesin
  if(s.low>=LOWMAX&&old<LOWWARN)s.low=LOWMAX-.5;
  if(s.low>=LOWMAX)collapse(s,`çamur ağırlığı ${LOWMAX} saat programın altında kaldı.`);
  else if(Math.floor(s.low/LOWWARN)>Math.floor(old/LOWWARN)){s.alarm=`UYARI: Çamur ağırlığı ${s.low.toFixed(1)} saattir programın altında (MW ${props(s.a).mw.toFixed(2)}, istenen en az ${prog(s).mw[0]}). ${(LOWMAX-s.low).toFixed(1)} saat içinde barit ekle, yoksa kuyu çöker!`;note(s,s.alarm,true)}}else s.low=0}
 // ağırlık düşükken geliş (kick) riski
 if(s.low>0&&!s.kick&&!s.over&&!s.phase&&!s.stuck&&Math.random()<lim(.015+(prog(s).mw[0]-props(s.a).mw)*.06,0,.12)*Math.min(h,6)){s.kick=true;s.gain=15;count(s,'kick');s.health-=8;s.alarm=kickTxt(s);note(s,s.alarm,true)}
 else if(s.kick&&!s.shut){const d=killMW(s)-props(s.a).mw,g=d<=0?0:h*(6+d*12);s.gain+=g;s.a.o+=g*.4;s.a.w+=g*.3;if(s.gain>90){s.over='blowout';s.kick=true;note(s,'BLOWOUT! Kuyu kontrolden çıktı, akış kule masasından fışkırıyor.',true)}}
 else if(s.shut){s.shutH+=h;if(!s.kph)s.health=Math.max(1,s.health-.15*h)}
 // günde en az bir çamur testi
 const day=dayOf(s.t);if(s.spud&&day>s.dayT){if(!s.tested&&h<12&&!s.over){s.trust=Math.max(0,s.trust-5);count(s,'notest');note(s,'Companyman: dün hiç çamur testi yapılmadı! Güven 5 puan düştü.',true);s.nag=true}s.dayT=day;s.tested=false}};
const kickTxt=s=>`KICK! Tank seviyesi yükseliyor, formasyon kuyuya akıyor. ${s.bop?'Kuyuyu BOP ile hemen kapat!':`BOP yok: çamur ağırlığını hemen en az ${killMW(s)} ppg yap!`}`;
// hazırlık ve siparişler: 1 oyun saati = 10 gerçek saniye
const wait=(s,sec)=>{let done=false;s.jobs=s.jobs.filter(j=>{if(j.k==='mix'&&s.frozen)return true;j.left=(j.left??10)-sec;if(j.left>0)return true;done=true;
  if(j.k==='die'){const x=s.die+300-600;s.die=Math.min(600,s.die+300);note(s,'Dizel tankeri geldi: +300 bbl.');if(x>0)spill(s,'Dizel tankı',x)}
  if(j.k.startsWith('c_')){const k=j.k.slice(2),x=STK[k];s.stk[k]=Math.min(x.max,s.stk[k]+x.pack[j.v]);note(s,`${VEH[j.v].n} geldi: +${x.pack[j.v]} ${x.b} ${x.n}.`)}
  if(j.k==='brine'){const x=s.brine+100-250;s.brine=Math.min(250,s.brine+100);note(s,'Brine geldi: +100 bbl.');if(x>0)spill(s,'Brine tankı',x)}
  if(j.k==='thaw'){s.frozen=false;passN(s,THAW.h);note(s,`Hatlar açıldı, çamur sistemi yeniden aktif. ${THAW.h} saat kaybedildi.`)}
  if(j.k==='mix'){if(s.res)blend(s.res,j.m);else s.res=j.m;note(s,'Yedek çamur hazır. Aktife aktarabilirsin.');const x=vol(s.res)-CAP;if(x>0){scale(s.res,CAP);spill(s,'Yedek tank',x)}}return false});return done};
const A={
 bar:{n:'Barit',q:'+5 ton',c:1500,h:.5,f:m=>{m.bar+=5*TON}},
 o:{n:'Dizel',q:'+20 bbl (tanktan)',c:0,h:.25,die:20,f:m=>{m.o+=20;m.v=(m.v||0)*.92}},
 w:{n:'CaCl₂ brine',q:'+10 bbl (tanktan)',c:0,h:.25,brine:10,f:m=>{m.w+=10}},
 p:{n:'Primary emülgatör',q:'+1 varil',c:900,h:.25,f:m=>{m.p+=440}},
 s:{n:'Secondary emülgatör',q:'+1 varil',c:1000,h:.25,f:m=>{m.s+=440}},
 l:{n:'Kireç',q:'+20 çuval',c:240,h:.25,f:m=>{m.l+=1000}},
 g:{n:'Organofilik kil',q:'+20 çuval (reoloji)',c:1600,h:.5,f:m=>{m.g+=1000}},
 c:{n:'LCM (kaçak tıkacı)',q:'+40 çuval',c:1800,h:.5,f:m=>{m.c+=2000}},
 cen:{n:'Santrifüj',q:'İnce katıyı at, 10 bbl kayıp',c:600,h:1,f:m=>{m.lgs*=.65;m.c*=.6;m.bar*=.985;m.v=(m.v||0)*.7;scale(m,vol(m)-10)}},
 sh:{n:'Shear / sirkülasyon',q:'Karıştır, kuyuyu temizle',c:0,h:1,f:m=>{m.mix=1-(1-m.mix)*.25}},
 hv:{n:'Hi-vis pili',q:'Kesintiyi süpür · 20 çuval kil',c:800,h:.5,f:m=>{m.v=(m.v||0)+HV}}};
const can=(s,k)=>{const a=A[k];return!s.over&&(k!=='hv'||(s.stk.g>=20&&pumpOn(s)&&!s.kick&&!s.stuck))&&(!s.frozen||k==='sh')&&(!a.die||s.die>=a.die)&&(!a.brine||s.brine>=a.brine)&&(!STK[k]||s.stk[k]>=STK[k].u)};
// casing öncesi kuyu hazırlığı: bölüm sonunda tork, kesinti ya da yıkıntı varsa en az 2 sirkülasyon ve 2 geri tarama
const PREP=2,prepOf=s=>s.prep??={need:s.cut>10||s.drag>25||s.caving>10,sh:0,rm:0};
const prepLeft=s=>{if(s.phase!=='casing')return null;const p=prepOf(s);return p.need&&(p.sh<PREP||p.rm<PREP)?{sh:Math.max(0,PREP-p.sh),rm:Math.max(0,PREP-p.rm)}:null};
const prepName=s=>rigOf(s).td?'geri tarama':'kısa manevra',prepCount=s=>{const p=prepOf(s);return`sirkülasyon ${Math.min(p.sh,PREP)}/${PREP}, ${prepName(s)} ${Math.min(p.rm,PREP)}/${PREP}`};
// hazırlık tamam ama elekte hâlâ malzeme var: boru oturma riski
const casingRisk=s=>{const x=Math.max(s.cut,s.caving);return x>10?Math.min(.6,.1+x*.015):0};
// casing oturursa boru sökülür, kuyu baştan sona taranır, sonra casing yeniden denenir
const SEAT={c:20000,h:12},reamAllH=s=>Math.ceil((4+(s.md||s.d)/200)*(rigOf(s).td?1:1.4));
const reamAll=s=>{if(!s.reamAll||s.phase!=='casing'||s.over||s.kick||s.stuck)return false;const h=reamAllH(s);s.reamAll=false;passN(s,h);s.drag=5;s.cut=Math.min(s.cut,5);s.caving=Math.min(s.caving,5);note(s,`Kuyu baştan sona tarandı (${h} saat), dipte sirküle edildi. Casing yeniden denenebilir.`);return true};
const treat=(s,k)=>{const a=A[k];if(!can(s,k))return false;if(k==='sh'&&s.phase==='casing')prepOf(s).sh++;a.f(s.a);if(a.die)s.die-=a.die;if(a.brine)s.brine-=a.brine;
 if(k!=='sh'&&k!=='cen'&&k!=='hv')s.a.mix=Math.max(.4,s.a.mix-(k==='bar'?.08:.05));
 if(k==='sh'){const q=[.6,1,1.5][s.flow];s.cut=Math.max(0,s.cut-35*q);s.caving=Math.max(0,s.caving-20*q)}
 if(k==='hv'){s.stk.g-=20;s.cut=Math.max(0,s.cut-45*[.7,1,1.2][s.flow]);s.caving=Math.max(0,s.caving-25);s.drag=Math.max(0,s.drag-8);hvNote(s)}
 if(STK[k])s.stk[k]-=STK[k].u;else if(a.c)spend(s,'Kimyasal ve ekipman',a.c);overA(s);pass(s,a.h);if(overECD(s)>0){if(ecdLoss(s,a.h)&&!s.flag?.hvloss){(s.flag??={}).hvloss=true;note(s,`Kaçak başladı: ECD ${ecd(s).toFixed(2)} ppg, formasyonun çatlatma sınırı ${form(s).fg} ppg. Reoloji çok yüksek.`,true);s.alarm=s.log[0].x}}else{if(s.flag)delete s.flag.hvloss;if(s.loss&&!form(s).vug)s.loss=0}return true};
const hvNote=s=>{const p=props(s.a);note(s,(s.a.v||0)<=HV*1.05?'Hi-vis pili basıldı: kesinti süpürülüyor.':`Hi-vis pili basıldı, önceki pil hâlâ sistemde: reoloji arttı, SPP ${spp(s).toLocaleString('tr-TR')} psi.`,p.thick>3)};
// temsilci: her gerekçe [metin, doğru mu]
const why=(s,k)=>{const p=props(s.a),f=form(s),F=FIELDS[s.fi],w=prog(s).mw,o=prog(s).owr,r=s.read;
 const es=r?r.es:p.es,need=prog(s).es;
 return({bar:[['MW programın altında veya alt sınıra yakın',p.mw<w[0]+.3],['ES değerini yükseltmek için',false],['Kaçağı durdurmak için',false]],
 o:[['OWR veya ES düşük',p.owr*100<o[1]-1||es<need+80],['MW ya da reoloji yüksek, inceltmek için',p.mw>w[1]-.2||p.yp>25],['Aktif tank seviyesi azaldı',p.V<450]],
 w:[['OWR programın üstünde',p.owr*100>o[1]-.5],['ES yükseltmek için',false],['Barit yerine ağırlık artırmak için',false]],
 p:[['ES düşük veya düşme eğiliminde',es<need+150],['Çamuru ağırlaştırmak için',false],['Sıcaklık ve seyrelme emülgatörü tüketti',p.P<7]],
 s:[['Barit ve ince katı ıslatma ihtiyacını artırdı',p.S<4.5||es<need+120],['Kaçağı durdurmak için',false],['Reolojiyi yükseltmek için',false]],
 l:[['Kireç fazlalığı azaldı',p.L<3.5],['CO₂ girişi var',!!f.co2],['OWR yükseltmek için',false]],
 g:[['YP düşük, kesinti taşınmıyor',p.yp<17||s.cut>25],['ES yükseltmek için',false],['Kuyu basıncını dengelemek için',false]],
 c:[['Kaçak var veya kaçak zonundayız',s.loss>0||f.vug>0],['Yıkıntıyı durdurmak için',false],['OWR düzeltmek için',false]],
 cen:[['İnce katı birikti',p.sf>.05],['MW veya reoloji fazla yüksek',p.mw>w[1]-.2||p.yp>28],['Tank seviyesini artırmak için',false]]})[k]};
const test=s=>{const p=props(s.a);pass(s,.25);s.tested=true;s.read={es:Math.round(p.es*(.985+Math.random()*.03)),owr:p.owr,yp:p.yp,d:s.d,t:s.t};s.dirty=false;note(s,`Çamur testi: ES ${s.read.es} V, OWR ${Math.round(p.owr*100)}/${100-Math.round(p.owr*100)}, YP ${Math.round(p.yp)}, MW ${p.mw.toFixed(1)}.`)};
const order=(s,k)=>{if(s.jobs.some(j=>j.k===k))return false;const die=k==='die';spend(s,die?'Dizel':'Brine',die?300*140:6000);s.jobs.push({k,left:die?30:20});return true};
const MIXV=250;
// hazırlık için stoktan düşülecek kimyasal
const mixNeed=s=>{const r=prog(s),m=mud(MIXV,r.mw[0]+.15,(r.owr[0]+r.owr[1])/200);return{m,o:m.o,w:m.w,bar:m.bar/TON,p:m.p/440,s:m.s/440,l:m.l/50,g:m.g/50}};
const mixLack=s=>{const n=mixNeed(s),L=[];if(s.die<n.o)L.push('dizel');if(s.brine<n.w)L.push('brine');for(const k in STK)if(n[k]>s.stk[k])L.push(STK[k].n.toLowerCase());return L};
const prepare=s=>{if(s.frozen||s.over||s.jobs.some(j=>j.k==='mix')||mixLack(s).length)return false;
 const n=mixNeed(s);s.die-=n.o;s.brine-=n.w;for(const k in STK)if(n[k])s.stk[k]-=n[k];spend(s,'Kimyasal ve ekipman',1500);s.jobs.push({k:'mix',left:15,m:n.m});return true};
const transfer=s=>{if(s.frozen||!s.res)return false;const v=Math.min(100,vol(s.res)),part=structuredClone(s.res);scale(part,v);blend(s.a,part);scale(s.res,vol(s.res)-v);if(vol(s.res)<1)s.res=null;overA(s);pass(s,.25);if(!(overECD(s)>0)&&s.loss&&!form(s).vug)s.loss=0;return true};
const shutIn=s=>{if(!s.kick||s.shut||!s.bop)return false;s.shut=true;s.shutH=0;s.kph=0;passN(s,.5);note(s,`BOP kapatıldı, kuyu emniyette. ${pressTxt(s)}`);return true};
// geri tarama: dar kesiti açar
const ream=s=>{if(s.over||s.kick||s.stuck||s.phase==='perf'||s.phase==='prod'||s.phase==='collapsed')return false;if(s.phase==='casing')prepOf(s).rm++;if(!rigOf(s).td){s.drag*=.35;s.cut=Math.max(0,s.cut-10);pass(s,5);note(s,'Kısa manevra yapıldı: dizi yukarı çekilip indirildi, sürtünme azaldı. Kelly kulede geri tarama yok.');return true}s.drag=0;s.cut=Math.max(0,s.cut-15);pass(s,2);note(s,'Geri tarama yapıldı: tork ve sürtünme normale döndü.');return true};
const FIX={jar:{n:'Jar ile vur',h:3,c:6000,good:'mech'},circ:{n:'Debiyi artır, sirküle et',h:4,c:3000,good:'pack'},pill:{n:'Dizel spot pill',h:6,c:9000,good:'diff',die:30},hv:{n:'Hi-vis pili',h:3,c:2500,good:'pack',g:20}};
const freeUp=s=>{s.stuck=null;s.tries=0;s.drag=20;s.cut=Math.min(s.cut,25);s.caving=Math.min(s.caving,25)};
const fix=(s,k,rnd=Math.random)=>{const x=FIX[k];if(!s.stuck||s.over||(x.die&&s.die<x.die)||(x.g&&s.stk.g<x.g))return false;if(x.g){s.stk.g-=x.g;s.a.v=(s.a.v||0)+HV}
 if(x.die){s.die-=x.die;s.a.o+=x.die*.3}if(k==='circ')s.flow=2;
 const good=x.good===s.stuck,over=props(s.a).mw-form(s).pp,pr=good?(s.stuck==='diff'&&over>1.8?.45:.8)*(rigOf(s).td?1:.8):.12;
 spend(s,'Problem ve arıza',x.c);passN(s,x.h);s.tries++;
 if(rnd()<pr){note(s,x.n+': dizi kurtuldu.');freeUp(s)}
 else if(s.tries>=4){count(s,'fish');spend(s,'Problem ve arıza',120000);passN(s,36);s.health=Math.max(1,s.health-15);note(s,'Dizi kurtarılamadı: kesilip Fishing yapıldı, yan kuyu açıldı.',true);freeUp(s)}
 else note(s,x.n+': sonuç yok, dizi hâlâ sıkışık.',true);return true};
const killMW=s=>Math.round(Math.max(form(s).pp+.15,prog(s).mw[0])*10)/10;
// SIDPP ve öldürme ağırlığı: KMW = MW + SIDPP / (0,052 x TVD ft)
const sidpp=s=>Math.max(0,Math.round(.052*s.d*3.281*(killMW(s)-props(s.a).mw)/10)*10);
const pressTxt=s=>`SIDPP ${sidpp(s)} psi, SICP ${sidpp(s)+Math.round(s.gain*3/10)*10} psi, öldürme ağırlığı ${killMW(s)} ppg.`;
const KILL={d1:{n:'Driller’s 1. tur',d:'Gelişi mevcut çamurla dışarı at',h:4,c:4000,w:false},d2:{n:'Driller’s 2. tur',d:'Öldürme çamurunu bas',h:3,c:4000,w:true},ww:{n:'Wait & Weight',d:'Tek turda ağır çamurla öldür',h:5,c:6000,w:true},bull:{n:'Bullheading',d:'Gelişi formasyona geri bas, kuyu yıpranır',h:2,c:6000,w:true},dyn:{n:'Kuyuyu sustur',d:'BOP yok: ağır çamuru yüksek debiyle bas',h:6,c:8000,w:true}};
const killSet=s=>!s.kick||s.over?[]:!s.shut?(s.bop?[]:['dyn']):s.kph?['d2']:['d1','ww','bull'];
const canKill=(s,k)=>killSet(s).includes(k)&&(!KILL[k].w||props(s.a).mw>=killMW(s)-.001);
const kill=(s,k=s.kph?'d2':s.shut?'ww':'dyn',rnd=Math.random)=>{if(!canKill(s,k))return false;const x=KILL[k];spend(s,'Kuyu kontrolü',x.c);
 if(k==='d1'){s.kph=1;s.gain=0;passN(s,x.h);note(s,`Driller’s 1. tur tamam: geliş dışarı atıldı. Şimdi ağırlığı ${killMW(s)} ppg yap, 2. turu bas.`);return true}
 if(k==='ww'&&rnd()<.1){passN(s,x.h);note(s,'Wait & Weight: dönüşte hâlâ gaz var, tur tekrarlanmalı.',true);return true}
 if(k==='bull'){s.health=Math.max(1,s.health-12);scale(s.a,Math.max(MIN,vol(s.a)-60))}
 s.kick=s.shut=s.gas=false;s.gain=0;s.kph=0;s.low=0;passN(s,x.h);note(s,`${x.n}: kuyu kontrol altında, basınçlar sıfır. Sondaja devam edebilirsin.`);return true};
// hrs verilirse o kadar saat, verilmezse 10 m ilerle. Dönüş: durdurması gereken olay metni ya da null
const step=(s,rnd=Math.random,hrs=0)=>{if(s.over||s.kick||s.stuck||s.phase||!s.spud)return null;s.idle=0;const F=FIELDS[s.fi];
 if(vol(s.a)<=MIN){count(s,'air');return'Aktif tank 300 bbl altında: pompa hava yapar! Tanka çamur, dizel veya brine ekle.'}
 const f=form(s),dd=dia(s),next=Math.min(f.to,F.sec.find(x=>s.d<x[0])?.[0]??f.to),inc=place(s).inc,sn=Math.sin(inc),co=Math.max(.08,Math.cos(inc)),tough=s.dir?STEER[f.t]:0;
 const rg=rigOf(s),strain=s.d>rg.cap*.85,p0=props(s.a),R0=prog(s),weakES=p0.es<250,heavy=p0.mw>R0.mw[1]+.05;
 const speed=ropNet(s,f)*rg.v*(strain?.8:1)*(weakES?.55:1)*(heavy?.85:1)*[.65,1,1.4][s.rop]*(1-.25*sn*Math.min(1,tough));
 const dv=Math.min((hrs?speed*hrs:10)*co,next-s.d),dm=dv/co,q=dm/10,h=dm/speed,hc=h/PACE[s.fi];let stop=null;if(s.dir)spend(s,'Yönlü sondaj',h*DIRC[s.dir].svc/2);
 const stopOn=(k,t)=>{if(!s.flag?.[k]){(s.flag??={})[k]=true;stop=t;note(s,t,true)}},clear=k=>{if(s.flag)delete s.flag[k]};
 pass(s,h);if(s.over)return null;if(s.phase||s.kick)return s.log[0].x;
 const before=props(s.a),E=ecd(s);
 // hacim, kesinti, sıcaklık
 let used=cap(dd)*dm*(s.flow===2&&f.rop>=18?1.7:1.45),loss=0;
 if(f.vug)loss+=f.vug*dm/10*Math.max(0,1-before.C/5);
 if(E>f.fg)loss+=(E-f.fg)*90*dm/10*Math.max(.15,1-before.C/7);
 s.loss=loss/q;used+=loss;s.a.lgs+=cap(dd)*dm*[.03,.045,.08][s.rop];s.a.c*=Math.pow(.9,q);s.a.v=(s.a.v||0)*Math.pow(.985,q);scale(s.a,before.V-used);
 const heat=Math.max(0,(s.d/1000)-.8)*hc*.006*(F.hot||1);s.a.p*=1-heat-.003*q;s.a.s*=1-heat-.003*q;s.a.g*=1-heat;s.a.l*=1-(f.co2?.012:.002)*hc;s.a.mix=1-(1-s.a.mix)*Math.pow(.85,hc);
 // hız senaryosu: hızlıda taze kesinti emülgatör ve kireç tüketir; yavaşta sıcaklık ve barit çökmesi
 if(s.rop===2){const k=dm/10;s.a.s*=1-.006*k;s.a.p*=1-.003*k;s.a.l*=1-.004*k;s.a.lgs+=cap(dd)*dm*.025}
 if(s.rop===0){s.a.bar*=1-.0035*hc;s.a.p*=1-.002*hc;s.a.s*=1-.002*hc;s.a.mix=Math.max(.5,s.a.mix-.012*hc)}
 const p=props(s.a);
 if(p.sf>.075)stopOn('lgs',(s.rop===2?'Hızlı ilerleme: ':'')+'ince katı birikti, ES düşüp reoloji yükseliyor. Santrifüj çalıştır.');else if(p.sf<.065)clear('lgs');
 // program uyumu
 const R=prog(s),in_=inSpec(p,R);s.m+=dm;for(const x in in_)if(in_[x])s.ok[x]+=dm;
 if(in_.mw&&in_.owr)clear('spec');else{s.off+=dm;if(s.off>=100){s.off=0;s.trust=Math.max(0,s.trust-Math.round(REPS[s.ri].p*5))}
  stopOn('spec',`Program dışı: ${[in_.mw?'':'MW',in_.owr?'':'OWR'].filter(Boolean).join(' ve ')}. İstenen: ${progText(R)}.${p.mw<R.mw[0]?` Ağırlık ${LOWMAX} saat içinde düzelmezse kuyu çöker!`:''}`)}
 if(s.loss>4){s.ev.loss=(s.ev.loss||0)+q;s.health-=Math.min(1.2,s.loss/25)*q;stopOn('loss',`Çamur kaçağı: 10 metrede ${Math.round(s.loss)} bbl. Sondaj sürerken LCM ekle ya da ağırlığı/reolojiyi düşür.`)}else clear('loss');
 // gaz ve kick
 if(E<f.pp){s.gas=true;const g=(f.pp-E)*22*q+2*q;s.gain+=g;s.a.o+=g*.4;s.a.w+=g*.25;stopOn('gas','Gaz emaresi: bağlantı gazı yükseldi, tank hacmi artıyor. Ağırlığı artır!');
  if(s.gain>14){s.kick=true;count(s,'kick');s.health-=12;note(s,kickTxt(s),true);return kickTxt(s)}}
 else{s.gas=E<f.pp+.2;s.gain=Math.max(0,s.gain-3*q);clear('gas')}
 // yıkıntı
 const weak=Math.max(0,f.cg-E),wet=(f.t==='shale'||f.t==='clay'||f.t==='csand'||f.t==='marl')?Math.max(0,(F.es-p.es)/F.es):0;
 if(weak>0||wet>0){s.caving=Math.min(100,s.caving+(weak*22+wet*30)*dm/10);s.health-=(weak*1.6+wet*3)*dm/10;s.a.lgs+=(weak+wet)*.8*q;
  if(s.caving>25)stopOn('cave',weak>0?'Yıkıntı (caving): elekten iri parçalar geliyor. Ağırlık yetersiz.':'Yıkıntı: ES düşük, şeyl su ile ıslanıyor.')}
 else{s.caving=Math.max(0,s.caving-6*dm/10);if(s.caving<10)clear('cave')}
 if(p.es<R.es){s.health-=.15*q;s.ev.lowes=(s.ev.lowes||0)+q;stopOn('es','ES sınırın altına düştü. Test yap ve emülsiyonu toparla.')}else clear('es');
 // program dışı çamurun sonuçları
 const shaly=f.t==='shale'||f.t==='clay'||f.t==='csand'||f.t==='marl',o100=p.owr*100;let extraDrag=0;
 if(p.es<250){extraDrag+=5;s.health-=.5*q;s.ev.es250=(s.ev.es250||0)+q;stopOn('es250','ES 250 V altında: emülsiyon bozuluyor. Kuyu daralıyor, dizi yapışıyor, ilerleme yavaşladı!')}else if(p.es>300)clear('es250');
 if(o100<R.owr[0]-2){extraDrag+=shaly?2:.5;if(shaly)s.caving=Math.min(100,s.caving+3*q);stopOn('owrlo','OWR düşük: serbest su şeyli şişiriyor, tork ve yıkıntı artıyor. Dizel ekle.')}else clear('owrlo');
 if(o100>R.owr[1]+2){s.cut=Math.min(100,s.cut+3*q);s.a.bar*=1-.002*q;stopOn('owrhi','OWR yüksek: çamur inceldi, kesinti ve barit çöküyor. Brine ekle.')}else clear('owrhi');
 if(heavy)stopOn('mwhi','Ağırlık programın üstünde: ilerleme yavaşladı, kaçak ve yapışma riski arttı.');else clear('mwhi');
 // kuyu temizliği
 // temizlik = debi + YP, kesinti üretimi = ilerleme hızı + çap
 const clean=[-3,1,4][s.flow]+(p.yp-16)*.35-[-1,0,2.5][s.rop]-(dd>15?1.5:dd>10?.5:0)-(sn*1.6+Math.sin(2*inc)*.8);
 s.cut=lim(s.cut-clean*1.6*dm/10,0,100);
 if(s.flow===2&&f.rop>=18){s.health-=.08*dm/10}
 // hızlı ilerleme + düşük debi: kesinti dizinin etrafında toplanır, pack-off yapar
 const choke=s.rop===2&&s.flow===0;if(choke){s.cut=Math.min(100,s.cut+3*q);if(s.cut>18)stopOn('choke','Pack-off riski: hızlı ilerliyorsun ama debi düşük, kesinti yukarı çıkmıyor. Debiyi artır, sirküle et ya da hi-vis bas.')}else clear('choke');
 const pc=pumpCheck(s);if(pc)stop=pc;
 if(props(s.a).thick>6)stopOn('thick',`Reoloji yükseldi, SPP ${spp(s).toLocaleString('tr-TR')} psi (normali ${sppRef(s).toLocaleString('tr-TR')}). ECD çatlatma sınırına yaklaşıyor.`);else if(props(s.a).thick<3)clear('thick');
 if(s.cut>35)stopOn('cut','Kesinti kuyuda birikiyor. Debiyi ya da YP’yi artır, sirkülasyon yap.');else if(s.cut<20)clear('cut');
 // mekanik ve diferansiyel sıkışma
 const tight={shale:2.2,clay:1.6,csand:1,marl:1.4,lime:1.2,dolo:1.8,sand:.5}[f.t];
 s.drag=Math.min(100,s.drag+(tight*(.5+rnd())+s.cut/25+(s.rop===2?1:0)+sn*tough*1.3+extraDrag)*(rg.td?1:1.3)*dm/10);
 if(s.drag>65)stopOn('drag','Tork ve sürtünme yükseliyor: kuyu daralıyor. '+(rg.td?'Geri tarama yap.':'Kısa manevra yap.'));else if(s.drag<40)clear('drag');
 if(s.dir){s.dev=Math.min(100,s.dev+tough*(.4+rnd())*(s.rop===2?2:1.4)*dm/10);
  if(s.dev>40)stopOn('dev',`Kuyu planlanan hattan sapıyor (${f.n}). Yönü düzelt, yoksa hedefi ıskalarsın.`);else clear('dev')}
 if(strain){stopOn('strain',`${rg.n} kapasite sınırında (${rg.cap} m): ilerleme yavaşladı, vinç arızası olabilir.`);if(rnd()<.05*dm/10){count(s,'rig');spend(s,'Problem ve arıza',15000);passN(s,4);stop='KULE ARIZASI: Vinç yükü kaldıramadı. Tamir 4 saat sürdü.';note(s,stop,true);if(s.over)return null;if(s.phase)return s.log[0].x}}
 const over=props(s.a).mw-f.pp,diff=(f.t==='sand'||f.t==='csand'||f.t==='lime'||f.t==='dolo')&&over>1.7&&rnd()<(over-1.7)*.04*dm/10;
 const kind=s.cut>=80||s.caving>=80||(choke&&s.cut>38&&(s.cut>=60||rnd()<(s.cut-38)*.012*q))?'pack':s.drag>=100?'mech':diff||(p.es<250&&rnd()<.03*q)?'diff':null;
 if(kind){count(s,'stuck');s.stuck=kind;s.health-=6;stop=STUCK[kind]+'. Kurtarma yöntemini seç.';note(s,stop,true)}
 s.d=next-s.d-dv<1e-6?next:s.d+dv;s.md+=dm;
 if(s.health<=0){s.health=0;collapse(s,'kuyu cidarı dayanamadı.');return s.log[0].x}
 const sec=F.sec.findIndex(x=>x[0]===s.d);
 if(sec>=0){s.phase='casing';s.prep=null;stop=`${s.d} m: ${inch(F.sec[sec][1])} bölüm bitti. `+(prepOf(s).need?`Kuyuda ${[s.drag>25&&'tork/sürtünme',s.cut>10&&'kesinti',s.caving>10&&'yıkıntı'].filter(Boolean).join(', ')} var: casing öncesi en az ${PREP} sirkülasyon ve ${PREP} ${prepName(s)} yap.`:`Kuyu temiz, ${CSG[F.sec[sec][1]]} casing indirilebilir.`);note(s,stop)}
 else if(!s.stuck&&s.real&&!R.revised&&prog(s).revised){const N=prog(s);stop=`Kuyu verisi geldi, program revize edildi: ${progText(N)}.`;note(s,stop)}
 else if(!s.stuck&&s.d>=R.to){const n=form(s);s.flag={};stop=`Yeni formasyon: ${n.n}. Program: ${progText(prog(s))}.`;note(s,stop+` Buraya kadar maliyet $${Math.round(s.cost).toLocaleString('tr-TR')}.`)}
 return stop};
// kuyu tamamlama
const secNow=s=>FIELDS[s.fi].sec.find(x=>x[0]===s.d);
const runCasing=(s,rnd=Math.random)=>{if(s.phase!=='casing'||s.kick||s.stuck)return'Şu an casing indirilemez.';
 if(s.reamAll)return'Boru söküldü: casingden önce kuyu baştan sona taranmalı.';
 if(prepLeft(s))return`Kuyu casinge hazır değil: ${prepCount(s)}.`;
 if(s.cut>25)return'Kuyuda kesinti var, boru oturur. Önce sirkülasyonla temizle.';
 if(s.drag>50)return'Sürtünme yüksek, boru takılır. Önce '+(rigOf(s).td?'geri tarama':'kısa manevra')+' yap.';
 if(rnd()<casingRisk(s)){count(s,'csgstuck');s.reamAll=true;spend(s,'Problem ve arıza',SEAT.c);s.npt=(s.npt||0)+SEAT.h;pass(s,SEAT.h);s.health=Math.max(1,s.health-5);const t=`Casing yarı yolda oturdu: kuyuda kalan malzeme boruyu durdurdu. Boru söküldü, ${SEAT.h} saat ve $20.000 gitti. Şimdi kuyuyu baştan sona tara.`;note(s,t,true);return t}
 const d=secNow(s)[1],last=s.d>=FIELDS[s.fi].f.at(-1).to;spend(s,'Muhafaza borusu ve çimento',d*6000*Math.max(1,(s.md||s.d)/s.d));s.cased=s.d;pass(s,last?52:48);s.flag={};s.drag=s.cut=s.caving=0;s.prep=null;s.reamAll=false;s.gas=false;s.gain=0;s.loss=0;
 s.phase=last?'perf':s.d===FIELDS[s.fi].kop?'dir':null;const nx=FIELDS[s.fi].sec.find(x=>x[0]>s.d);
 note(s,last?CSG[d]+' üretim casing’i indirildi ve çimentolandı. Sırada perforasyon.':`${CSG[d]} casing indirildi ve çimentolandı. Yeni çap ${inch(nx[1])}. Yeni program: ${progText(prog(s))}.`);return null};
const perforate=s=>{if(s.phase!=='perf')return false;spend(s,'Perforasyon',60000);pass(s,24);s.phase='prod';note(s,'Üretim zonu perfore edildi: petrol kuyuya giriyor.');return true};
const produce=s=>{if(s.phase!=='prod')return false;spend(s,'Üretime alma',45000);pass(s,48);s.rate0=s.found?Math.round((150+s.health*7)*(s.real?1.6:1)*gainOf(s.dir,s.tgt)*devGain(s)):0;s.phase=null;s.over='td';note(s,s.found?`Kuyu üretime alındı: ${s.rate0} bbl/gün petrol.${missed(s)?' Dik kuyu yana kaçık hedefi ıskaladı, üretim düşük.':''}`:'Test sonucu: KURU KUYU. Üretilebilir petrol yok; kuyu kapatıldı.');return true};
const pass_end=(s,h)=>{s.t+=h;spend(s,'Kule kirası',h*rateOf(s))};
const CSG={17.5:'13⅜"',12.25:'9⅝"',8.5:'7"'};
const inch=d=>({17.5:'17½"',12.25:'12¼"',8.5:'8½"'})[d];
const stars=s=>s.over!=='td'?0:1+(s.health>=75&&compliance(s)>=70&&!missed(s))+(s.cost<=planned(s));
//END
