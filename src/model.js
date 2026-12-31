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
const props=m=>{const V=vol(m),mw=(m.o*7+m.w*9.8+m.lgs*21.7+m.bar*35)/V,owr=m.o/(m.o+m.w),wf=m.w/V,sf=m.lgs/V,bf=m.bar/V,P=m.p/V,S=m.s/V,L=m.l/V,G=m.g/V,C=m.c/V;
 const act=.35+.65*Math.min(1,L/3),fP=1-Math.exp(-2.2*P*act/(3+18*wf)),fS=1-Math.exp(-2.2*S/(1.5+8*wf+sf*25+bf*14));
 const es=Math.min(2000,1500*Math.pow(lim((owr-.4)/.6,0,1),1.2)*(.12+.53*fP+.35*fS)*(.55+.45*m.mix));
 const yp=lim(3+G*2.2+sf*90+bf*35+wf*25,2,60);
 return{V,mw,owr,P,S,L,G,C,es,yp,sf}};
const mud=(V,mw,owr=.8)=>{const l=.04,base=owr*7+(1-owr)*9.8,b=Math.max(0,(mw-(1-l)*base-l*21.7)/(35-base)),liq=V*(1-l-b);
 return{o:liq*owr,w:liq*(1-owr),lgs:V*l,bar:V*b,p:8*V,s:4*V,l:4*V,g:3*V,c:0,mix:.92}};
const KEYS=['o','w','lgs','bar','p','s','l','g','c'];
const scale=(m,V)=>{const k=Math.max(0,V)/vol(m);for(const x of KEYS)m[x]*=k};
const blend=(a,b)=>{const va=vol(a),vb=vol(b);a.mix=(a.mix*va+b.mix*vb)/(va+vb);for(const x of KEYS)a[x]+=b[x]};
const cap=d=>d*d/313.8; // bbl/m
const TON=2204.6/1470; // 1 ton barit, bbl
const FLOW={17.5:[700,900,1100],12.25:[550,700,850],8.5:[350,450,550]};
const FN=['Düşük','Normal','Yüksek'];
const STUCK={pack:'Kuyu kesintiyle paketlendi',diff:'Diferansiyel sıkışma: dizi filtre kekine yapıştı',mech:'Mekanik sıkışma: dar kesit / anahtar yuvası'};
// müteahhit filosu: cap = güvenli çalışma derinliği (m), v = ilerleme çarpanı, k = kira çarpanı
const RIGS=[{n:'Kule 1',td:false,st:2,hp:750,cap:2000,v:.85,k:.72},{n:'Kule 2',td:false,st:3,hp:1000,cap:3000,v:.92,k:.88},{n:'Kule 3',td:true,st:2,hp:1000,cap:2600,v:1,k:1},{n:'Kule 4',td:true,st:3,hp:1500,cap:3800,v:1.08,k:1.2},{n:'Kule 5',td:true,st:3,hp:2000,cap:5500,v:1.15,k:1.5}];
const RIGREC=[0,2,3,3,3,4,3],RIGNEED=[1500,2400,3200,3600,3600,4800,3600];
const rigType=r=>`${r.td?'Top drive':'Kelly'} · ${r.st===3?'stand':'double'}`;
// sahaya uygunluk: no = derinliğe yetmez, risk = sınırda, ok, rec = önerilen
const rigFit=(fi,i)=>{const r=RIGS[i];return r.cap<FIELDS[fi].f.at(-1).to?'no':i===RIGREC[fi]?'rec':r.cap<RIGNEED[fi]||(!r.td&&fi>1)?'risk':'ok'};
const rigRate=(fi,i)=>Math.round(FIELDS[fi].rate*RIGS[i].k/RIGS[RIGREC[fi]].k);
const rigIdx=s=>s.rig??RIGREC[s.fi],rigOf=s=>RIGS[rigIdx(s)],rateOf=s=>rigRate(s.fi,rigIdx(s));
const newWell=(fi,ri,rig=RIGREC[fi])=>{const r=programs[fi][0];return{rig,low:0,holes:[],md:0,tgt:newTarget(fi),dir:null,dirB:0,dirDays:0,dev:0,extra:0,asks:0,real:FIELDS[fi].wild?surprise(FIELDS[fi]):null,found:FIELDS[fi].wild?Math.random()<.65:true,m:0,ok:{mw:0,es:0,owr:0},off:0,fi,ri,d:0,t:0,cost:0,parts:{},a:mud(650,(r.mw[0]+r.mw[1])/2,.78),res:null,die:400,brine:120,jobs:[],rop:1,flow:1,drag:0,stuck:null,tries:0,phase:null,cased:0,rate0:0,health:100,trust:70,caving:0,cut:0,gain:0,kick:false,shut:false,gas:false,loss:0,read:null,dirty:false,over:null,ev:{},log:[],fk:-1}};
const form=s=>{const f=FIELDS[s.fi].f;let i=f.findIndex(x=>s.d<x.to);if(i<0)i=f.length-1;return s.real?{...f[i],...s.real[i]}:f[i]};
// arama kuyusu: tahminden sapan gerçek değerler
const surprise=(F,rnd=Math.random)=>F.f.map(f=>{const r=(a,b)=>Math.round((a+rnd()*(b-a))*10)/10;
 const pp=Math.min(f.pp+r(-.3,.9),f.fg-1.2),cg=Math.min(f.cg+r(-.3,.6),f.fg-1.2),karst=(f.t==='lime'||f.t==='dolo'||rnd()<.15)&&rnd()<.55;
 return{pp,cg,vug:karst?r(2,10):0,co2:rnd()<.3?1:0}});
const dia=s=>{const c=FIELDS[s.fi].sec;return(c.find(x=>s.d<x[0])||c[c.length-1])[1]};
const ecd=(s,run=true)=>{const p=props(s.a);return p.mw+p.yp*.011+(run?[0,.08,.25][s.rop]+[-.1,0,.18][s.flow]+s.cut*.004:0)};
// programdaki MW aralığı: statik ağırlık için
const windowOf=f=>[Math.round((Math.max(f.pp,f.cg)-.1)*10)/10,Math.round((f.fg-.4)*10)/10];
// aralık bazlı çamur programı
const programs=FIELDS.map(F=>{const ends=[...new Set([...F.f.map(x=>x.to),...F.sec.map(x=>x[0])])].sort((a,b)=>a-b);let from=0,prev=0;
 return ends.map(to=>{const f=F.f.find(x=>from<x.to),[a,b]=windowOf(f),lo=Math.round(Math.min(Math.max(a+.1,prev),b-.6)*10)/10;prev=lo;
  const r={from,to,f,hole:F.sec.find(x=>from<x[0])[1],mw:[lo,Math.round((lo+.6)*10)/10],es:F.es+(to<=1000?-50:to<=2200?0:50),owr:to<=1000?[75,80]:to<=2200?[77,82]:[80,85]};from=to;return r})});
// arama kuyusunda formasyona 40 m girince program ölçümlere göre revize edilir
const revise=(s,r)=>{if(!s.real||s.d<r.from+40)return r;const i=FIELDS[s.fi].f.findIndex(x=>r.from<x.to),x=s.real[i],fg=FIELDS[s.fi].f[i].fg,lo=Math.round(Math.min(Math.max(x.pp,x.cg)+.05,fg-1)*10)/10;return{...r,mw:[lo,Math.round((lo+.6)*10)/10],revised:true}};
const prog=s=>{const P=programs[s.fi];return revise(s,P.find(x=>s.d<x.to)||P[P.length-1])};
const bht=s=>Math.round(25+s.d*.03*(FIELDS[s.fi].hot||1));
const owrTxt=r=>`${r[0]}/${100-r[0]} – ${r[1]}/${100-r[1]}`;
const progText=r=>`MW ${r.mw[0]} – ${r.mw[1]} ppg, ES en az ${r.es} V, OWR ${owrTxt(r.owr)}`;
const inSpec=(p,r)=>({mw:p.mw>=r.mw[0]-.05&&p.mw<=r.mw[1]+.05,es:p.es>=r.es,owr:p.owr*100>=r.owr[0]-.5&&p.owr*100<=r.owr[1]+.5});
const compliance=s=>s.m?Math.round((s.ok.mw+s.ok.es+s.ok.owr)/(3*s.m)*100):100;
// bütçe (AFE): planlanan güne göre kule kirası + casing ve tamamlama + çamur ve malzeme
[10,14,19,25,25,38,23].forEach((d,i)=>FIELDS[i].days=d);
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
 const c=DIRC[mode],more=P.at(-1)[2]-TD,L=TD-F.kop,h=hd-hv+more/60+L/90+6;
 return{cost:Math.ceil((c.setup+hd*c.svc+h*rateOf(s)+more*70+L*22+60000*more/TD)*1.1/5000)*5000,days:h/24,md:Math.round(P.at(-1)[2]),inc:deg(P.at(-1)[3]),x:Math.round(P.at(-1)[1])}};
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
const rescue=(s,k,rnd=Math.random)=>{if(!canRescue(s)||s.tried.includes(k))return null;const x=RESC[k],pr=rescP(s,k);s.tried.push(k);spend(s,'Problem ve arıza',x.c);pass(s,x.h);
 if(rnd()<pr){s.phase=null;s.health=Math.max(35,s.health-15);s.caving=20;s.cut=s.drag=s.low=0;s.flag={};count(s,'rescued');note(s,`${x.n}: göçük temizlendi, dizi kurtuldu. Kuyu açık.`);return true}
 if(s.tried.length>=3)s.lost=true;note(s,`${x.n}: başarısız.${s.lost?' Kurtarma yöntemleri tükendi: sidetrack ya da terk.':''}`,true);return false};
const collapse=(s,why)=>{s.tried=[];s.lost=false;s.phase='collapsed';s.stuck=null;s.tries=0;s.gas=false;s.loss=0;s.low=0;s.caving=100;count(s,'collapse');s.trust=Math.max(0,s.trust-15);note(s,`KUYU ÇÖKTÜ: ${why} Dizi göçük altında kaldı, önce kurtarmayı dene.`,true)};
const mdAt=(s,d)=>{if(!s.dir||d<=FIELDS[s.fi].kop)return d;const P=track(s.fi,s.dir,s.tgt);return(P.find(p=>p[0]>=d-1e-6)||P.at(-1))[2]};
// sidetrack: göçüğün üstünden, en fazla 250 m yukarıdan ve son casing altından yeni kuyu
const sideFrom=s=>Math.max(s.cased,Math.floor((s.d-250)/10)*10);
const SIDE={plug:90000,h:40},PNA={c:75000,h:48};
const sideCost=s=>{const F=FIELDS[s.fi],bha=s.dir?180000:120000,m=mdAt(s,s.d)-mdAt(s,sideFrom(s));return{bha,plug:SIDE.plug,rig:SIDE.h*rateOf(s),redrill:Math.round(m),total:bha+SIDE.plug+SIDE.h*rateOf(s)}};
const sidetrack=s=>{if(s.phase!=='collapsed')return false;const c=sideCost(s),st=sideFrom(s);spend(s,'Sidetrack',c.bha+c.plug);pass(s,SIDE.h);
 s.holes.push({from:st,to:s.d});s.d=st;s.md=mdAt(s,st);s.phase=null;s.health=70;s.caving=s.cut=s.drag=s.low=0;s.dev=0;s.flag={};s.read=null;
 note(s,`Sidetrack: çimento tapası atıldı, whipstock ile ${Math.round(st)} m’den yeni kuyuya sapıldı. ${c.redrill} m yeniden kazılacak.`);return true};
const abandon=s=>{if(s.phase!=='collapsed')return false;spend(s,'Terk (P&A)',PNA.c);pass(s,PNA.h);s.phase=null;s.health=0;s.over='abandoned';note(s,'Kuyu çimento tapalarıyla kapatılıp terk edildi.',true);return true};
// hava: sahaya göre günlük sıra; don gününde hatlar donar, çamur yapımı ve aktarımı durur
const CLIM=[['acik','yagmur','don','firtina','toz','kar','bulut'],['acik','kar','don','yagmur','firtina','sis','bulut'],['acik','toz','firtina','don','yagmur','kar','bulut'],['bulut','kar','don','firtina','sis','yagmur'],['toz','acik','firtina','don','yagmur','bulut','kar'],['acik','firtina','don','toz','yagmur','kar','bulut'],['kar','don','firtina','bulut','sis','don','yagmur']];
const hourOf=t=>(8+t)%24,dayOf=t=>Math.floor((8+t)/24),wxOf=(s,t)=>{const L=CLIM[s.fi];return L[dayOf(t)%L.length]};
const THAW={c:7500,h:3,sec:5};
const frost=s=>{const h=hourOf(s.t),d=dayOf(s.t);if(s.frozen||s.over||s.kick||s.stuck||s.phase||s.frostDay===d||wxOf(s,s.t)!=='don'||(h>=11&&h<17))return;
 s.frozen=true;s.frostDay=d;s.ev.don=(s.ev.don||0)+1;s.alarm='DON: Hatlar dondu! Çamur yapımı, ilave ve aktarım durdu. Hatları açmak için makinisti çağır.';note(s,s.alarm,true)};
const thaw=s=>{if(!s.frozen||s.over||(s.kick&&!s.shut)||s.jobs.some(j=>j.k==='thaw'))return false;spend(s,'Problem ve arıza',THAW.c);s.jobs.push({k:'thaw',left:THAW.sec});note(s,'Makinist ekibi buhar jeneratörüyle donan hatları açıyor.');return true};
const pass=(s,h)=>{if(s.over)return;s.t+=h;spend(s,'Kule kirası',h*rateOf(s));frost(s);
 if(openHole(s)&&!s.kick){if(props(s.a).mw<prog(s).mw[0]-.05){const old=s.low||0;s.low=old+h;
  // tek bir uzun işlem uyarı vermeden kuyuyu çökertmesin
  if(s.low>=LOWMAX&&old<LOWWARN)s.low=LOWMAX-.5;
  if(s.low>=LOWMAX)collapse(s,`çamur ağırlığı ${LOWMAX} saat programın altında kaldı.`);
  else if(Math.floor(s.low/LOWWARN)>Math.floor(old/LOWWARN)){s.alarm=`UYARI: Çamur ağırlığı ${s.low.toFixed(1)} saattir programın altında (MW ${props(s.a).mw.toFixed(2)}, istenen en az ${prog(s).mw[0]}). ${(LOWMAX-s.low).toFixed(1)} saat içinde barit ekle, yoksa kuyu çöker!`;note(s,s.alarm,true)}}else s.low=0}
 if(s.kick&&!s.shut){s.gain+=h*30;if(s.gain>60){s.over='blowout';note(s,'Kuyu kontrolden çıktı!',true)}}};
// hazırlık ve siparişler: 1 oyun saati = 10 gerçek saniye
const wait=(s,sec)=>{let done=false;s.jobs=s.jobs.filter(j=>{if(j.k==='mix'&&s.frozen)return true;j.left=(j.left??10)-sec;if(j.left>0)return true;done=true;
  if(j.k==='die'){s.die=Math.min(600,s.die+300);note(s,'Dizel tankeri geldi: +300 bbl.')}
  if(j.k==='brine'){s.brine=Math.min(250,s.brine+100);note(s,'Brine geldi: +100 bbl.')}
  if(j.k==='thaw'){s.frozen=false;pass(s,THAW.h);note(s,`Hatlar açıldı, çamur sistemi yeniden aktif. ${THAW.h} saat kaybedildi.`)}
  if(j.k==='mix'){if(s.res)blend(s.res,j.m);else s.res=j.m;note(s,'Yedek çamur hazır. Aktife aktarabilirsin.')}return false});return done};
const A={
 bar:{n:'Barit',q:'+5 ton',c:1500,h:.5,f:m=>{m.bar+=5*TON}},
 o:{n:'Dizel',q:'+20 bbl (tanktan)',c:0,h:.25,die:20,f:m=>{m.o+=20}},
 w:{n:'CaCl₂ brine',q:'+10 bbl (tanktan)',c:0,h:.25,brine:10,f:m=>{m.w+=10}},
 p:{n:'Primary emülgatör',q:'+1 varil',c:900,h:.25,f:m=>{m.p+=440}},
 s:{n:'Secondary emülgatör',q:'+1 varil',c:1000,h:.25,f:m=>{m.s+=440}},
 l:{n:'Kireç',q:'+20 çuval',c:240,h:.25,f:m=>{m.l+=1000}},
 g:{n:'Organofilik kil',q:'+20 çuval (reoloji)',c:1600,h:.5,f:m=>{m.g+=1000}},
 c:{n:'LCM (kaçak tıkacı)',q:'+40 çuval',c:1800,h:.5,f:m=>{m.c+=2000}},
 cen:{n:'Santrifüj',q:'İnce katıyı at, 10 bbl kayıp',c:600,h:1,f:m=>{m.lgs*=.65;m.c*=.6;scale(m,vol(m)-10)}},
 sh:{n:'Shear / sirkülasyon',q:'Karıştır, kuyuyu temizle',c:0,h:1,f:m=>{m.mix=1-(1-m.mix)*.25}}};
const can=(s,k)=>{const a=A[k];return!s.over&&(!s.frozen||k==='sh')&&(!a.die||s.die>=a.die)&&(!a.brine||s.brine>=a.brine)&&(k==='sh'||k==='cen'||vol(s.a)+25<=CAP)};
const treat=(s,k)=>{const a=A[k];if(!can(s,k))return false;a.f(s.a);if(a.die)s.die-=a.die;if(a.brine)s.brine-=a.brine;
 if(k!=='sh'&&k!=='cen')s.a.mix=Math.max(.4,s.a.mix-(k==='bar'?.08:.05));
 if(k==='sh'){const q=[.6,1,1.5][s.flow];s.cut=Math.max(0,s.cut-35*q);s.caving=Math.max(0,s.caving-20*q)}
 if(a.c)spend(s,'Kimyasal ve ekipman',a.c);pass(s,a.h);return true};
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
const test=s=>{const p=props(s.a);pass(s,.25);s.read={es:Math.round(p.es*(.985+Math.random()*.03)),owr:p.owr,yp:p.yp,d:s.d,t:s.t};s.dirty=false;note(s,`Çamur testi: ES ${s.read.es} V, OWR ${Math.round(p.owr*100)}/${100-Math.round(p.owr*100)}, YP ${Math.round(p.yp)}, MW ${p.mw.toFixed(1)}.`)};
const order=(s,k)=>{if(s.jobs.some(j=>j.k===k))return false;const die=k==='die';spend(s,die?'Dizel':'Brine',die?300*140:6000);s.jobs.push({k,left:die?30:20});pass(s,.1);return true};
const MIXV=150;
const prepare=s=>{if(s.frozen||s.jobs.some(j=>j.k==='mix')||(s.res&&vol(s.res)>CAP-MIXV))return false;
 const r=prog(s),m=mud(MIXV,lim(props(s.a).mw,r.mw[0],r.mw[1]),(r.owr[0]+r.owr[1])/200);if(s.die<m.o||s.brine<m.w)return false;
 s.die-=m.o;s.brine-=m.w;spend(s,'Kimyasal ve ekipman',3200+m.bar/TON*300);s.jobs.push({k:'mix',left:15,m});pass(s,.1);return true};
const transfer=s=>{if(s.frozen||!s.res||vol(s.a)+25>CAP)return false;const v=Math.min(100,vol(s.res),CAP-vol(s.a)),part=structuredClone(s.res);scale(part,v);blend(s.a,part);scale(s.res,vol(s.res)-v);if(vol(s.res)<1)s.res=null;pass(s,.25);return true};
const shutIn=s=>{s.shut=true;pass(s,.5);note(s,'BOP kapatıldı. Kuyu güvende; şimdi ağırlığı yükselt ve kuyuyu öldür.')};
// geri tarama: dar kesiti açar
const ream=s=>{if(s.over||s.kick||s.stuck||s.phase==='perf'||s.phase==='prod'||s.phase==='collapsed')return false;if(!rigOf(s).td){s.drag*=.35;s.cut=Math.max(0,s.cut-10);pass(s,5);note(s,'Kısa manevra yapıldı: dizi yukarı çekilip indirildi, sürtünme azaldı. Kelly kulede geri tarama yok.');return true}s.drag=0;s.cut=Math.max(0,s.cut-15);pass(s,2);note(s,'Geri tarama yapıldı: tork ve sürtünme normale döndü.');return true};
const FIX={jar:{n:'Jar ile vur',h:3,c:6000,good:'mech'},circ:{n:'Debiyi artır, sirküle et',h:4,c:3000,good:'pack'},pill:{n:'Dizel spot pill',h:6,c:9000,good:'diff',die:30}};
const freeUp=s=>{s.stuck=null;s.tries=0;s.drag=20;s.cut=Math.min(s.cut,25);s.caving=Math.min(s.caving,25)};
const fix=(s,k,rnd=Math.random)=>{const x=FIX[k];if(!s.stuck||s.over||(x.die&&s.die<x.die))return false;
 if(x.die){s.die-=x.die;s.a.o+=x.die*.3}if(k==='circ')s.flow=2;
 const good=x.good===s.stuck,over=props(s.a).mw-form(s).pp,pr=good?(s.stuck==='diff'&&over>1.8?.45:.8)*(rigOf(s).td?1:.8):.12;
 spend(s,'Problem ve arıza',x.c);pass(s,x.h);s.tries++;
 if(rnd()<pr){note(s,x.n+': dizi kurtuldu.');freeUp(s)}
 else if(s.tries>=4){count(s,'fish');spend(s,'Problem ve arıza',120000);pass(s,36);s.health=Math.max(1,s.health-15);note(s,'Dizi kurtarılamadı: kesilip balık avlandı, yan kuyu açıldı.',true);freeUp(s)}
 else note(s,x.n+': sonuç yok, dizi hâlâ sıkışık.',true);return true};
const killMW=s=>Math.round((form(s).pp+.15)*10)/10;
const kill=s=>{if(!s.shut||props(s.a).mw<killMW(s)-.001)return false;s.kick=s.shut=s.gas=false;s.gain=0;spend(s,'Problem ve arıza',8000);pass(s,6);note(s,'Kuyu öldürüldü. Sondaja devam edebilirsin.');return true};
// 10 m ilerle. Dönüş: durdurması gereken olay metni ya da null
const step=(s,rnd=Math.random)=>{if(s.over||s.kick||s.stuck||s.phase)return null;const F=FIELDS[s.fi];
 if(vol(s.a)<=MIN){count(s,'air');return'Aktif tank 300 bbl altında: pompa hava yapar! Tanka çamur, dizel veya brine ekle.'}
 const f=form(s),dd=dia(s),next=Math.min(f.to,F.sec.find(x=>s.d<x[0])?.[0]??f.to),inc=place(s).inc,sn=Math.sin(inc),co=Math.max(.08,Math.cos(inc)),dv=Math.min(10*co,next-s.d),dm=dv/co,tough=s.dir?STEER[f.t]:0;
 const rg=rigOf(s),strain=s.d>rg.cap*.85,h=dm/(f.rop*rg.v*(strain?.8:1)*[.65,1,1.4][s.rop]*(1-.25*sn*Math.min(1,tough)));let stop=null;if(s.dir)spend(s,'Yönlü sondaj',h*DIRC[s.dir].svc);
 const stopOn=(k,t)=>{if(!s.flag?.[k]){(s.flag??={})[k]=true;stop=t;note(s,t,true)}},clear=k=>{if(s.flag)delete s.flag[k]};
 pass(s,h);if(s.over)return null;if(s.phase)return s.log[0].x;
 const before=props(s.a),E=ecd(s);
 // hacim, kesinti, sıcaklık
 let used=cap(dd)*dm*(s.flow===2&&f.rop>=18?1.7:1.45),loss=0;
 if(f.vug)loss+=f.vug*dm/10*Math.max(0,1-before.C/5);
 if(E>f.fg)loss+=(E-f.fg)*90*dm/10*Math.max(.15,1-before.C/7);
 s.loss=loss;used+=loss;s.a.lgs+=cap(dd)*dm*[.03,.045,.08][s.rop];s.a.c*=.9;scale(s.a,before.V-used);
 const heat=Math.max(0,(s.d/1000)-.8)*h*.006*(F.hot||1);s.a.p*=1-heat-.003;s.a.s*=1-heat-.003;s.a.g*=1-heat;s.a.l*=1-(f.co2?.012:.002)*h;s.a.mix=1-(1-s.a.mix)*Math.pow(.85,h);
 // hız senaryosu: hızlıda taze kesinti emülgatör ve kireç tüketir; yavaşta sıcaklık ve barit çökmesi
 if(s.rop===2){const k=dm/10;s.a.s*=1-.006*k;s.a.p*=1-.003*k;s.a.l*=1-.004*k;s.a.lgs+=cap(dd)*dm*.025}
 if(s.rop===0){s.a.bar*=1-.0035*h;s.a.p*=1-.002*h;s.a.s*=1-.002*h;s.a.mix=Math.max(.5,s.a.mix-.012*h)}
 const p=props(s.a);
 if(p.sf>.075)stopOn('lgs',(s.rop===2?'Hızlı ilerleme: ':'')+'ince katı birikti, ES düşüp reoloji yükseliyor. Santrifüj çalıştır.');else if(p.sf<.065)clear('lgs');
 // program uyumu
 const R=prog(s),in_=inSpec(p,R);s.m+=dm;for(const x in in_)if(in_[x])s.ok[x]+=dm;
 if(in_.mw&&in_.owr)clear('spec');else{s.off+=dm;if(s.off>=100){s.off=0;s.trust=Math.max(0,s.trust-Math.round(REPS[s.ri].p*5))}
  stopOn('spec',`Program dışı: ${[in_.mw?'':'MW',in_.owr?'':'OWR'].filter(Boolean).join(' ve ')}. İstenen: ${progText(R)}.${p.mw<R.mw[0]?` Ağırlık ${LOWMAX} saat içinde düzelmezse kuyu çöker!`:''}`)}
 if(loss>4){count(s,'loss');s.health-=Math.min(1.2,loss/25);stopOn('loss',`Çamur kaçağı: 10 metrede ${Math.round(loss)} bbl. LCM ekle ya da ağırlığı/reolojiyi düşür.`)}else clear('loss');
 // gaz ve kick
 if(E<f.pp){s.gas=true;const g=(f.pp-E)*22*dm/10+2;s.gain+=g;s.a.w+=g*.25;stopOn('gas','Gaz emaresi: bağlantı gazı yükseldi, tank hacmi artıyor. Ağırlığı artır!');
  if(s.gain>14){s.kick=true;count(s,'kick');s.health-=12;note(s,'KICK! Formasyon kuyuya giriyor. Hemen kuyuyu kapat.',true);return'KICK! Hemen kuyuyu kapat.'}}
 else{s.gas=E<f.pp+.2;s.gain=Math.max(0,s.gain-3);clear('gas')}
 // yıkıntı
 const weak=Math.max(0,f.cg-E),wet=(f.t==='shale'||f.t==='clay'||f.t==='csand'||f.t==='marl')?Math.max(0,(F.es-p.es)/F.es):0;
 if(weak>0||wet>0){s.caving=Math.min(100,s.caving+(weak*22+wet*30)*dm/10);s.health-=(weak*1.6+wet*3)*dm/10;s.a.lgs+=(weak+wet)*.8;
  if(s.caving>25)stopOn('cave',weak>0?'Yıkıntı (caving): elekten iri parçalar geliyor. Ağırlık yetersiz.':'Yıkıntı: ES düşük, şeyl su ile ıslanıyor.')}
 else{s.caving=Math.max(0,s.caving-6*dm/10);if(s.caving<10)clear('cave')}
 if(p.es<R.es){s.health-=.15*dm/10;count(s,'lowes');stopOn('es','ES sınırın altına düştü. Test yap ve emülsiyonu toparla.')}else clear('es');
 // kuyu temizliği
 // temizlik = debi + YP, kesinti üretimi = ilerleme hızı + çap
 const clean=[-3,1,4][s.flow]+(p.yp-16)*.35-[-1,0,2.5][s.rop]-(dd>15?1.5:dd>10?.5:0)-(sn*1.6+Math.sin(2*inc)*.8);
 s.cut=lim(s.cut-clean*1.6*dm/10,0,100);
 if(s.flow===2&&f.rop>=18){s.health-=.08*dm/10}
 if(s.cut>35)stopOn('cut','Kesinti kuyuda birikiyor. Debiyi ya da YP’yi artır, sirkülasyon yap.');else if(s.cut<20)clear('cut');
 // mekanik ve diferansiyel sıkışma
 const tight={shale:2.2,clay:1.6,csand:1,marl:1.4,lime:1.2,dolo:1.8,sand:.5}[f.t];
 s.drag=Math.min(100,s.drag+(tight*(.5+rnd())+s.cut/25+(s.rop===2?1:0)+sn*tough*1.3)*(rg.td?1:1.3)*dm/10);
 if(s.drag>65)stopOn('drag','Tork ve sürtünme yükseliyor: kuyu daralıyor. '+(rg.td?'Geri tarama yap.':'Kısa manevra yap.'));else if(s.drag<40)clear('drag');
 if(s.dir){s.dev=Math.min(100,s.dev+tough*(.4+rnd())*(s.rop===2?2:1.4)*dm/10);
  if(s.dev>40)stopOn('dev',`Kuyu planlanan hattan sapıyor (${f.n}). Yönü düzelt, yoksa hedefi ıskalarsın.`);else clear('dev')}
 if(strain){stopOn('strain',`${rg.n} kapasite sınırında (${rg.cap} m): ilerleme yavaşladı, vinç arızası olabilir.`);if(rnd()<.05*dm/10){count(s,'rig');spend(s,'Problem ve arıza',15000);pass(s,4);stop='KULE ARIZASI: Vinç yükü kaldıramadı. Tamir 4 saat sürdü.';note(s,stop,true);if(s.over)return null;if(s.phase)return s.log[0].x}}
 const over=props(s.a).mw-f.pp,diff=(f.t==='sand'||f.t==='csand'||f.t==='lime'||f.t==='dolo')&&over>1.7&&rnd()<(over-1.7)*.04*dm/10;
 const kind=s.cut>=80||s.caving>=80?'pack':s.drag>=100?'mech':diff?'diff':null;
 if(kind){count(s,'stuck');s.stuck=kind;s.health-=6;stop=STUCK[kind]+'. Kurtarma yöntemini seç.';note(s,stop,true)}
 s.d=next-s.d-dv<1e-6?next:s.d+dv;s.md+=dm;
 if(s.health<=0){s.health=0;collapse(s,'kuyu cidarı dayanamadı.');return s.log[0].x}
 const sec=F.sec.findIndex(x=>x[0]===s.d);
 if(sec>=0){s.phase='casing';stop=`${s.d} m: ${inch(F.sec[sec][1])} bölüm bitti. Kuyuyu temizle ve ${CSG[F.sec[sec][1]]} casing indir.`;note(s,stop)}
 else if(!s.stuck&&s.real&&!R.revised&&prog(s).revised){const N=prog(s);stop=`Kuyu verisi geldi, program revize edildi: ${progText(N)}.`;note(s,stop)}
 else if(!s.stuck&&s.d>=R.to){const n=form(s);s.flag={};stop=`Yeni formasyon: ${n.n}. Program: ${progText(prog(s))}.`;note(s,stop+` Buraya kadar maliyet $${Math.round(s.cost).toLocaleString('tr-TR')}.`)}
 return stop};
// kuyu tamamlama
const secNow=s=>FIELDS[s.fi].sec.find(x=>x[0]===s.d);
const runCasing=s=>{if(s.phase!=='casing'||s.kick||s.stuck)return'Şu an casing indirilemez.';
 if(s.cut>25)return'Kuyuda kesinti var, boru oturur. Önce sirkülasyonla temizle.';
 if(s.drag>50)return'Sürtünme yüksek, boru takılır. Önce '+(rigOf(s).td?'geri tarama':'kısa manevra')+' yap.';
 const d=secNow(s)[1],last=s.d>=FIELDS[s.fi].f.at(-1).to;spend(s,'Muhafaza borusu ve çimento',d*6000*Math.max(1,(s.md||s.d)/s.d));s.cased=s.d;pass(s,last?24:20);s.flag={};s.drag=s.cut=s.caving=0;s.gas=false;s.gain=0;s.loss=0;
 s.phase=last?'perf':s.d===FIELDS[s.fi].kop?'dir':null;const nx=FIELDS[s.fi].sec.find(x=>x[0]>s.d);
 note(s,last?CSG[d]+' üretim casing’i indirildi ve çimentolandı. Sırada perforasyon.':`${CSG[d]} casing indirildi ve çimentolandı. Yeni çap ${inch(nx[1])}. Yeni program: ${progText(prog(s))}.`);return null};
const perforate=s=>{if(s.phase!=='perf')return false;spend(s,'Perforasyon',60000);pass(s,12);s.phase='prod';note(s,'Üretim zonu perfore edildi: petrol kuyuya giriyor.');return true};
const produce=s=>{if(s.phase!=='prod')return false;spend(s,'Üretime alma',45000);pass(s,24);s.rate0=s.found?Math.round((150+s.health*7)*(s.real?1.6:1)*gainOf(s.dir,s.tgt)*devGain(s)):0;s.phase=null;s.over='td';note(s,s.found?`Kuyu üretime alındı: ${s.rate0} bbl/gün petrol.${missed(s)?' Dik kuyu yana kaçık hedefi ıskaladı, üretim düşük.':''}`:'Test sonucu: KURU KUYU. Üretilebilir petrol yok; kuyu kapatıldı.');return true};
const pass_end=(s,h)=>{s.t+=h;spend(s,'Kule kirası',h*rateOf(s))};
const CSG={17.5:'13⅜"',12.25:'9⅝"',8.5:'7"'};
const inch=d=>({17.5:'17½"',12.25:'12¼"',8.5:'8½"'})[d];
const stars=s=>s.over!=='td'?0:1+(s.health>=75&&compliance(s)>=70&&!missed(s))+(s.cost<=planned(s));
//END
