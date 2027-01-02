// Gökyüzü: gece-gündüz ve hava, kuyu saatine (s.t) bağlı. Yalnız görsel, modeli etkilemez.
let tv=0,envWell=null,DARK=0,GLOW=[],SKYINK='#1f0f09',STEEL='#1f0f09';
const WX={acik:'Açık',bulut:'Bulutlu',yagmur:'Yağmur',firtina:'Fırtına',toz:'Toz fırtınası',sis:'Sis',kar:'Kar',don:'Don'};
const mixc=(a,b,k)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k))+')';
const smooth=(x,a,b)=>{const q=lim((x-a)/(b-a),0,1);return q*q*(3-2*q)};
const cloud=(x,y,k,c)=>{g.fillStyle=c;g.beginPath();for(const[a,b,r]of[[0,0,13],[15,-6,16],[32,-1,13],[16,5,14]]){g.moveTo(x+a*k+r*k,y+b*k);g.arc(x+a*k,y+b*k,r*k,0,7)}g.fill()};
const sky=(sy,dt)=>{if(envWell!==s){envWell=s;tv=s.t;crewReset()}tv=still.matches?s.t:tv+(s.t-tv)*Math.min(1,dt*2.5);
 const h=hourOf(tv),wx=wxOf(s,tv),v=smooth(h,0,1.5)*(1-smooth(h,22.5,24)),grey=({acik:0,bulut:.45,yagmur:.6,firtina:.8,toz:.75,sis:.55,kar:.45,don:.35})[wx]*v;
 DARK=1-smooth(h,5,7.5)+smooth(h,18,20.5);const dusk=Math.max(0,1-Math.abs(h-6.3)/1.6,1-Math.abs(h-19)/1.7);
 const top=mixc('#8fcdf0','#101c40',DARK),low=mixc('#c4e6f5','#2b3f70',DARK),q=g.createLinearGradient(0,0,0,sy);q.addColorStop(0,top);q.addColorStop(1,low);g.fillStyle=q;g.fillRect(0,0,W,sy);
 if(dusk>0){const o=g.createLinearGradient(0,0,0,sy);o.addColorStop(0,'rgba(255,150,80,0)');o.addColorStop(1,`rgba(255,140,60,${.75*dusk*(1-grey*.6)})`);g.fillStyle=o;g.fillRect(0,0,W,sy)}
 if(DARK>.3)for(let i=0;i<38;i++){g.globalAlpha=(DARK-.3)*(1-grey)*(.65+.35*Math.sin(T*1.3+i));dot((i*97.3)%W,(i*53.7)%(sy*.75),i%5?1:1.6,'#fff')}g.globalAlpha=1;
 // güneş 6-19, ay 19-6
 const arc=(u,c,r)=>{const x=W*(.06+.88*u),y=sy*.82-Math.sin(u*Math.PI)*sy*.68;g.globalAlpha=1-grey*.75;dot(x,y,r*1.7,c+'33');dot(x,y,r,c);g.globalAlpha=1;return[x,y,r]};
 const R=H<400?9:15;if(h>5.5&&h<19.5)arc((h-5.5)/14,'#ffd84a',R);else{const[x,y,r]=arc(((h+4.5)%24)/10,'#f2f0dc',R*.85);dot(x-r*.3,y-r*.2,r*.2,'#cfccb4');dot(x+r*.3,y+r*.3,r*.14,'#cfccb4')}
 if(grey){g.fillStyle=wx==='toz'?`rgba(214,160,90,${grey})`:wx==='kar'||wx==='sis'||wx==='don'?`rgba(${DARK>.5?'70,82,110':'214,224,232'},${grey})`:`rgba(${DARK>.5?'32,40,62':'122,138,152'},${grey})`;g.fillRect(0,0,W,sy)}
 const n=wx==='acik'?2:wx==='toz'?0:wx==='don'?1:6,k=H<400?.65:1.1,cc=mixc(wx==='yagmur'||wx==='firtina'?'#8a97a5':'#ffffff','#3a4664',DARK*.85);
 for(let i=0;i<n;i++){g.globalAlpha=wx==='acik'?.75:.95*v;cloud((i*W/n*1.07+T*(6+i%3*3))%(W+80)-60,sy*(.1+(i*37%20)/100),k*(.8+i%3*.2),cc)}g.globalAlpha=1;
 if(s.fi===1)nemrut(sy,W*.42,wx,v,dusk);
 // etiket rengi: arkadaki gökyüzü koyuysa beyaz
 const night=DARK>.5||(wx==='firtina'&&DARK>.3);SKYINK=night?'#ffffff':'#1f0f09';STEEL=mixc('#1f0f09','#b9c6d6',DARK)};
// Adıyaman: arkada Nemrut Dağı. Tümülüs konisi, doğu terasında başsız oturan heykeller ve önlerinde yere düşmüş dev başlar
const HEADS=[
 // aslan
 [[-9,0],[-9,-5],[-6,-11],[-7,-17],[-4,-22],[1,-24],[6,-21],[9,-17],[8,-14],[5,-13],[6,-7],[9,-2],[9,0]],
 // Antiokhos: dilimli sivri başlık
 [[-7,0],[-8,-7],[-7,-14],[-9,-16],[-9,-25],[-6,-22],[-4,-28],[-1.5,-24],[0,-31],[1.5,-24],[4,-28],[6,-22],[9,-25],[9,-16],[7,-14],[8,-7],[6,0]],
 // Tykhe: meyve sepetli başlık
 [[-7,0],[-9,-5],[-8,-13],[-6,-19],[-7,-25],[-3,-27],[0,-26],[3,-28],[7,-25],[6,-19],[8,-13],[9,-5],[7,0]],
 // Zeus: sakallı, konik külah
 [[-6,0],[-9,-5],[-8,-14],[-7,-18],[-4,-28],[1,-33],[4,-30],[7,-18],[8,-14],[9,-5],[5,1],[0,3]],
 // Herakles: sakallı, geriye kıvrık külah
 [[-5,0],[-9,-5],[-8,-14],[-7,-18],[-5,-25],[-1,-30],[5,-30],[3,-26],[7,-18],[8,-14],[9,-5],[5,0],[0,2]],
 // kartal
 [[-8,0],[-9,-10],[-6,-17],[-6,-23],[-2,-27],[3,-27],[6,-24],[11,-21],[9,-18],[5,-19],[7,-13],[9,-7],[8,0]]];
const nemrut=(sy,cx,wx,v,dusk)=>{const u=Math.min(sy/190,(W-cx-50)/226),x0=cx+46,mid=x0+97*u,ty=sy*(H<400?.5:.49),top=sy*.13,warm=dusk*.3,ch=(c,i)=>parseInt(c.substr(i,2),16),tint=(a,b)=>'rgb('+[1,3,5].map((i,j)=>Math.round((ch(a,i)*(1-DARK)+ch(b,i)*DARK)*(1-warm)+[255,140,70][j]*warm))+')';
 const fog=wx==='sis'?.45*v:wx==='toz'?.35*v:0,snow=wx==='kar'||wx==='don';g.save();g.globalAlpha=1-fog;
 const shape=(c,pts)=>{g.fillStyle=c;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))p.length>2?g.quadraticCurveTo(...p):g.lineTo(...p);g.closePath();g.fill()};
 // uzak sıradağ
 shape(tint('#b9c3d6','#25335c'),[[0,sy],[0,sy*.62],[W*.1,sy*.44,W*.2,sy*.56],[W*.3,sy*.4,W*.42,sy*.58],[W*.8,sy*.5,W*.88,sy*.5],[W*.95,sy*.4,W,sy*.48],[W,sy]]);
 // ana kütle ve tümülüs konisi
 const body=g.createLinearGradient(0,top,0,sy);body.addColorStop(0,tint('#a69bb0','#202c52'));body.addColorStop(1,tint('#c3b3b4','#1a2443'));
 const edge=[[mid-70*u,ty-6*u],[mid-54*u,ty-15*u],[mid-6*u,top+3*u],[mid,top-1*u,mid+6*u,top+3*u],[mid+54*u,ty-15*u],[mid+72*u,ty-6*u]];
 shape(body,[[0,sy],[0,sy*.8],[cx*.55,sy*.72,mid-118*u,ty+5*u],...edge,[mid+125*u,ty+2*u],[W*.97,sy*.66,W,sy*.7],[W,sy]]);
 // koninin gölgeli yüzü
 shape(tint('#8f849e','#182244'),[[mid,top],[mid+6*u,top+3*u],[mid+54*u,ty-15*u],[mid+72*u,ty-6*u],[mid+20*u,ty-6*u],[mid+14*u,(top+ty)/2]]);
 if(snow)shape(tint('#f6f9fc','#8fa0c6'),[[mid-6*u,top+3*u],[mid,top-1*u,mid+6*u,top+3*u],[mid+27*u,(top+ty-15*u)/2],[mid+15*u,(top+ty-15*u)/2-3*u],[mid+6*u,(top+ty-15*u)/2+4*u],[mid-5*u,(top+ty-15*u)/2-4*u],[mid-15*u,(top+ty-15*u)/2+3*u],[mid-26*u,(top+ty-15*u)/2]]);
 // teras, tahtlarında başsız heykeller
 const st=tint('#8d819e','#162040'),sd=tint('#776b8a','#101831'),hd=tint('#5f5473','#0b1229'),hl=tint('#9d92ab','#25325a');
 shape(st,[[x0-10*u,ty+7*u],[x0-3*u,ty-3*u],[x0+196*u,ty-3*u],[x0+206*u,ty+7*u]]);
 for(let i=0;i<5;i++){const x=x0+(33+i*33)*u,y=ty-4*u,p=(a,b)=>[x+a*u,y+b*u];shape(st,[p(-12,0),p(-11,-22),p(-8,-23),p(-8,-29),p(-6,-34),p(-2.5,-36),p(2.5,-36),p(6,-34),p(8,-29),p(8,-23),p(11,-22),p(12,0)]);
  shape(sd,[p(-2,-35),p(2,-35),p(1,-23),p(-1,-23)]);if(snow)line([p(-6,-34),p(-2.5,-36),p(2.5,-36),p(6,-34)],hl,1.6)}
 // dev başlar
 HEADS.forEach((P,i)=>{const x=x0+(12+i*36)*u,k=u*(i%5?1.02:.9),y=ty+8*u;shape(hd,P.map(([a,b])=>[x+a*k,y+b*k]));
  if(i>0&&i<5){for(const o of[-3.2,3.2])line([[x+(o-1.6)*k,y-12*k],[x+(o+1.6)*k,y-12*k]],hl,Math.max(.8,1.5*k));line([[x,y-11*k],[x,y-7*k]],hl,Math.max(.7,1.2*k));line([[x-2.4*k,y-4.4*k],[x+2.4*k,y-4.4*k]],hl,Math.max(.7,1.1*k))}else dot(x+3*k,y-(i?23:18)*k,Math.max(.7,1.1*k),hl)});
 g.restore()};
// ön plandaki yağış ve kamp ışıkları
const weather=sy=>{const h=hourOf(tv),wx=wxOf(s,tv),v=smooth(h,0,1.5)*(1-smooth(h,22.5,24));if(v<=0)return;g.save();g.beginPath();g.rect(0,0,W,sy);g.clip();
 if(wx==='yagmur'||wx==='firtina'){const n=wx==='firtina'?90:55,sl=wx==='firtina'?7:3;g.strokeStyle=DARK>.5?'#a9c6e8':'#3f6f9c';g.globalAlpha=.6*v;g.lineWidth=1.2;g.beginPath();for(let i=0;i<n;i++){const y=(i*61.7+T*330)%(sy+20)-10,x=(i*83.1-y*sl/11+W*2)%W;g.moveTo(x,y);g.lineTo(x-sl,y+11)}g.stroke();
  if(wx==='firtina'){const z=(T%5.5);if(z<.35&&!still.matches){const x=W*(.55+.4*((Math.floor(T/5.5)*.37)%1)),a=1-z/.35;g.globalAlpha=.22*a*v;rect(0,0,W,sy,'#fff');g.globalAlpha=a*v;const p=[[x,0]];for(let i=1;i<6;i++)p.push([x+((i*7919)%23-11),i*sy*.12]);line(p,'#fff7b0',2.5)}}}
 if(wx==='kar'){g.globalAlpha=.9*v;for(let i=0;i<60;i++){const y=(i*47.3+T*(22+i%4*6))%sy;dot((i*71.9+Math.sin(T+i)*9+W)%W,y,1.2+i%3*.5,'#fff')}}
 if(wx==='don')for(let i=0;i<26;i++){const x=(i*67.7+T*4)%W,y=(i*43.1+T*6)%sy,z=.5+.5*Math.sin(T*3+i*1.7),r=2.6*z;g.globalAlpha=.9*v*z;line([[x-r,y],[x+r,y]],'#fff',1);line([[x,y-r],[x,y+r]],'#fff',1)}
 if(wx==='toz'){g.globalAlpha=.55*v;for(let i=0;i<34;i++){const x=(i*59.3+T*(130+i%5*25))%(W+60)-40,y=(i*37.7)%sy;line([[x,y],[x+16+i%4*8,y+Math.sin(T*2+i)*2]],i%2?'#b9803c':'#e2b777',1.6)}g.globalAlpha=.2*v;rect(0,0,W,sy,'#c98f4a')}
 if(wx==='sis')for(let i=0;i<4;i++){g.globalAlpha=.3*v;const x=Math.sin(T*.15+i*2)*40;g.fillStyle='#eef3f6';g.beginPath();g.ellipse(W*(.2+i*.22)+x,sy*(.55+i%2*.22),W*.3,sy*.11,0,0,7);g.fill()}
 g.restore()};
const skyClock=()=>{const h=Math.floor(hourOf(tv)),t=s.over==='td'?(FIELDS[s.fi].wild&&!s.found?'KURU KUYU':`ÜRETİM ${s.rate0} bbl/gün`)+` · Gün ${dayOf(tv)+1}`:`Gün ${dayOf(tv)+1} · ${String(h).padStart(2,'0')}:00 · ${WX[wxOf(s,tv)]}`;txt(t,W-7,14,SKYINK,'right',700)};
// tepe ve baraka ayrı katmanda çizilir, gece karartılır, pencereler yanar
const layer=document.createElement('canvas');
const campNight=(fi,sy,base,cx)=>{GLOW=[];if(DARK<.02){camp(fi,sy,base,cx);return}
 const p=cv.width/W,G=g;layer.width=Math.ceil(cx*p);layer.height=Math.ceil(sy*p);g=layer.getContext('2d');g.scale(p,p);g.lineJoin='round';camp(fi,sy,base,cx);g.globalCompositeOperation='source-atop';rect(0,0,cx,sy,`rgba(14,22,52,${.6*DARK})`);g=G;g.drawImage(layer,0,0,cx,sy);
 // pencere ışıkları
 for(const[m,x,y,w,h,c]of GLOW){g.save();g.transform(m.a/p,m.b/p,m.c/p,m.d/p,m.e/p,m.f/p);g.globalAlpha=.62*DARK;rect(x,y,w,h,c);g.globalAlpha=.16*DARK;dot(x+w/2,y+h/2,w*.95,c);g.restore()}g.globalAlpha=1};
// kule ışıkları
const rigLights=(cx,sy)=>{if(DARK<.3)return;const th=mastH(sy);for(const[x,y]of[[-9,th],[9,th],[-21,th*.52],[21,th*.52],[-32,12],[32,12]]){g.globalAlpha=.28*DARK;dot(cx+x,sy-y,8,'#ffe9a0');g.globalAlpha=DARK;dot(cx+x,sy-y,2,'#fff6cf')}
 g.globalAlpha=.10*DARK;g.fillStyle='#ffe9a0';for(const o of[-1,1]){g.beginPath();g.moveTo(cx+o*21,sy-th*.52);g.lineTo(cx+o*20,sy);g.lineTo(cx+o*(W*.3),sy);g.closePath();g.fill()}g.globalAlpha=1};

// ---- kamp ekibi: companyman (c) ve fluids engineer (f) ----
const TALK={
 drill:[[['c',['Güzel gidiyor, eline sağlık.','İlerleme nasıl, bir sıkıntı var mı?','Her metre para. Niye daha hızlı değiliz?']],['f','Elek başındayım, dönüşü takip ediyorum.']],
  [['f','Çamur testini alıp değerlere bakacağım.'],['c',['Sen nasıl dersen öyle.','Değerleri bana da yaz.','Raporu görmeden inanmam.']]],
  [['f','Reolojiyi koruyalım, kuyu temiz kalsın.'],['c',['Tamam, sana güveniyorum.','Debiyle de desteklesek mi?','İlave istersen gerekçesini getir.']]],
  [['c','Çay koydum, gel iki dakika konuşalım.'],['f','Geliyorum, numuneyi bırakayım.']],
  [['c',['Bütçemiz rahat, devam.','Bütçeyi de gözden kaçırmayalım.','Yine mi malzeme siparişi verdin?']],['f','Gerekmeyen ilaveyi yapmıyorum, merak etme.']]],
 stuck:[[['c',['Takım sıkıştı! Ne yapıyoruz?','Takım sıkıştı! Son metrelerde ne oldu?','Takım sıkıştı! Bunun hesabını kim verecek?']],['f','Önce belirtilere bakalım, sonra yöntem seçelim.']],
  [['c','Jar mı vuralım, sirkülasyon mu?'],['f','Dönüş var mı, tork ne diyor? Ona göre karar.']],
  [['c',['Kule bekliyor, hadi bir yol bulalım.','Her saat kule kirası yazıyor!','Senin çamurun yüzünden oldu bu!']],['f','Tartışmayı bırakalım, diziyi kurtaralım!']]],
 spud:[[['c','Bütün tanklar yarıyı geçsin, spud vereyim.'],['f','Dizel, brine ve yedek çamuru tamamlıyorum.']],[['c','Kimyasal stokları tamam mı?'],['f','Sahayı kontrol ediyorum, eksikleri sipariş ederim.']]],
 spill:[[['c','Tank taştı, bütün saha battı!'],['f','Pompaları durdurdum, temizliğe başlıyoruz.']]],
 blow:[[['c','Blowout! Herkes sahadan uzaklaşsın!'],['f','Kuyu kontrolden çıktı, tahliye edin!']]],
 nobop:[[['c','Kuyu akıyor ve BOP yok!'],['f','Barit basıyoruz, ağırlığı yükselteceğiz!']],[['c','Tank seviyesi durmadan yükseliyor!'],['f','Öldürme ağırlığına çıkmamız lazım!']]],
 kick:[[['c','Akış var! Kuyu kick yapıyor!'],['f','Kuyuyu hemen kapatalım!']],[['c','Tank seviyesi yükseliyor, çabuk!'],['f','Barit hazır, ekibi topluyorum.']]],
 shut:[[['c','Kuyu kapalı. Basınçlar ne diyor?'],['f','Öldürme ağırlığını hesaplıyorum.']],[['c',['Sakin olalım, hallederiz.','Hesabı bir daha kontrol et.','Yanlış hesapla bir daha uğraşmam!']],['f','Rakamlar elimde, ağır çamuru hazırlıyoruz.']]],
 loss:[[['c','Tank düşüyor, çamur nereye gidiyor?'],['f','Formasyona kaçıyor, önlem alıyorum.']],[['c',['Dizel yetecek mi bize?','Kaçan çamurun maliyeti ne kadar?','Varil varil para kaybediyoruz!']],['f','Kaçağı keselim, sonra hacmi tamamlarız.']]],
 frost:[[['c','Hatlar dondu, çamur basamıyoruz!'],['f','Makinisti çağıralım, buharla açsın.']],[['c',['Bu soğukta çalışmak zor iş.','Ne kadar sürer bu tamirat?','Hat ısıtması neden yoktu?']],['f','Hat açılmadan ilave yapamayız.']]],
 thaw:[[['c','Usta işe koyuldu, az kaldı.'],['f','Hat açılınca çamura devam ederiz.']]],
 low:[[['c','Çamur ağırlığı programın altında!'],['f','Barit basalım, yoksa kuyu üstümüze gelir.']],[['c',['Vaktimiz var mı?','Kaç saatimiz kaldı?','Bunu nasıl gözden kaçırdın?']],['f','Süre işliyor, hemen müdahale etmeliyiz.']]],
 cav:[[['c','Elekte iri parçalar var, kuyu dökülüyor!'],['f','Cidar yıkılıyor, çamura bakıyorum.']]],
 pack:[[['c','Dönüş kesildi, SPP fırladı! Ne oluyor?'],['f','Pack-off! Kesinti diziyi sardı. Güçlü sirkülasyon ya da hi-vis açar.']],[['f','Hızlı gidip az debi verince kesinti yukarı çıkamadı.'],['c','Önce dolaşımı geri alın!']]],
 clean:[[['f','Debi bu hıza yetmiyor, kesinti dipte kalıyor.'],['f','Böyle giderse pack-off olur. Sirkülasyon ya da hi-vis düşünelim.']],[['c','Elekte kesinti azaldı, nereye gidiyor?'],['f','Kuyuda birikiyor. Debiyi artırabilir ya da yavaşlayabiliriz.']]],
 rheo:[[['c','SPP neden bu kadar yükseldi?'],['f','Reoloji arttı. Debiyi düşürsek SPP iner ama temizlik zayıflar.']],[['f','Yeni çamur verirsek reoloji düşer, ağırlık da iner.'],['f','Dizel de inceltir ama OWR yükselir.']],[['f','Santrifüj ince katıyı alır, biraz barit de gider.'],['c','Karar senin, hangisini yapıyoruz?']]],
 rloss:[[['c','Kaçak var! Tank seviyesi düşüyor!'],['f','ECD formasyonu çatlattı, çamur çok kalın. Hi-vis basmayı keselim.']],[['f','SPP ve ECD inmeli: debi, yeni çamur, dizel, santrifüj.'],['c','Her birinin bedeli var, iyi seç.']]],
 prep:[[['f','Kuyu casinge hazır değil, tork ve kesinti var.'],['f','En az 2 sirkülasyon, 2 kez de diziyi çekip tarayalım.']],[['c','Casing ekibi bekliyor, ne zaman ineriz?'],['f','Kuyu temizlenmeden inersek boru yarı yolda oturur.']]],
 rall:[[['f','Boru söküldü, kuyu bu haliyle casing almaz.'],['f','Baştan sona reaming yapıp casingi yeniden deneyelim.']],[['c','20.000 dolar gitti, bir daha olmasın!'],['f','Kuyuyu baştan sona tarayınca boru rahat iner.']]],
 doubt:[[['f','Elekte hâlâ malzeme var, kuyu temizliğinden emin değilim.'],['f','Bir tur daha sirkülasyon ya da hi-vis düşünelim.']],[['c','Yeterince temizlemedik mi?'],['f','Şüpheliyim. Boru oturursa 12 saat kaybederiz.']]],
 drag:[[['c','Tork yükseliyor, dizi zor dönüyor.'],['f','Kuyu daralıyor olabilir, diziyi çalıştıralım.']]],
 coll:[[['c',['Kuyu çöktü! Ne yapacağız?','Kuyu çöktü! Kurtarma planın ne?','Kuyu çöktü! Sana kaç kere söyledim!']],['f','Vakit kaybetmeyelim, kurtarmaya geçelim.']],[['c','Dizi göçüğün altında kaldı!'],['f','Ekibi topla, yöntemi seçiyoruz.']]],
 win:[[['c','Hedefteyiz, tebrikler ekip!'],['f','Ellerinize sağlık, çaylar benden.']]],
 end:[[['c','Bu kuyu bizden gitti...'],['f','Çıkan dersleri rapora yazacağım.']]],idle:[null]};
const moodOf=s=>anim?.k==='spill'?'spill':s.over?(s.over==='td'?'win':s.over==='blowout'?'blow':'end'):s.phase==='collapsed'?'coll':s.kick?(s.shut?'shut':s.bop?'kick':'nobop'):s.stuck?(s.stuck==='pack'?'pack':'stuck'):s.frozen?(s.jobs.some(j=>j.k==='thaw')?'thaw':'frost'):s.low>0?'low':s.phase==='casing'&&s.reamAll?'rall':s.phase==='casing'&&prepLeft(s)?'prep':s.phase==='casing'&&casingRisk(s)?'doubt':s.loss>3?(props(s.a).thick>3?'rloss':'loss'):s.caving>25?'cav':s.drag>65?'drag':s.spud&&!s.phase&&props(s.a).thick>3?'rheo':s.cut>30||(running&&s.rop===2&&s.flow===0)?'clean':!s.spud?'spud':running?'drill':'idle';
const ALERT=new Set(['spill','blow','nobop','frost','thaw','stuck','kick','shut','loss','low','cav','drag','coll','pack','clean','rheo','rloss','prep','doubt','rall']);
let crew={m:'',t:0,n:0},said=null;const crewReset=()=>{crew={m:'',t:0,n:0};said=null};
// mühendisin yapılan işlemin sonucunu söylediği tek seferlik söz
const say=t=>{said={t,end:T+8}};
const DOOR=[40,18,68,45,40,56,68],RHAT=['#46b83f','#ffffff','#d3122a'];
// küçük insan figürü: x ayak ortası, taban y=0, d yön, w yürüme fazı (null = duruyor), up kol sallama
const man=(x,o)=>{const{d=1,w=null,up=0,hat='#ffd23e',coat='#2f6fa8',a=1,cup}=o;if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,0);g.scale(d,1);
 const l=w===null?1.5:Math.sin(w)*6,b=w===null?0:Math.abs(Math.cos(w))*1.5;g.translate(0,-b);
 g.lineCap='round';line([[0,-13],[-l,b]],'#26313a',4);line([[0,-13],[l,b]],'#26313a',4);
 box(-5.5,-26,11,15,coat,3);rect(-5,-19,10,2.4,'#ffe34d');
 const sw=w===null?0:Math.sin(w)*5;line([[-4,-23],[-6-sw*.4,-14]],coat,3.4);
 if(up)line([[4,-23],[11,-26-Math.sin(up)*6]],coat,3.4);else if(cup){line([[4,-23],[10,-19]],coat,3.4);box(9,-22,4,4,'#fff',1,INK)}else line([[4,-23],[6+sw*.6,-14]],coat,3.4);
 dot(0,-31,5.6,INK);dot(0,-31,4.6,'#f3c19b');dot(2.4,-31,.9,INK);g.fillStyle=hat;g.strokeStyle=INK;g.lineWidth=1.2;g.beginPath();g.arc(0,-33,5.4,Math.PI,0);g.closePath();g.fill();g.stroke();line([[-6,-33],[8,-33]],INK,1.6);g.lineCap='butt';g.restore()};
const wrap=(t,w)=>{const L=[''];for(const x of t.split(' ')){const q=(L.at(-1)+' '+x).trim();if(g.measureText(q).width>w&&L.at(-1))L.push(x);else L[L.length-1]=q}return L};
const bubble=(who,t,cx,small,hot)=>{const x=cx+(small?26:30),w=W-x-6;g.font='600 12px Barlow,sans-serif';const L=wrap(t,w-16),y=!small?24:L.length>1?3:20,h=L.length*14+21,c=who==='c'?RHAT[s.ri]:'#ffd23e';
 g.globalAlpha=.97;g.fillStyle='#fff';g.strokeStyle=hot?'#d3122a':INK;g.lineWidth=2;g.beginPath();g.roundRect(x,y,w,h,9);g.fill();g.stroke();g.globalAlpha=1;dot(x+12,y+11,5,INK);dot(x+12,y+11,4,c);
 txt(who==='c'?'Companyman':'Fluids engineer',x+21,y+15,hot?'#b00d22':'#005c78','left',700);L.forEach((q,i)=>txt(q,x+8,y+29+i*14))};
const crewDraw=(dt,sy,base,cx,small)=>{const r=cx-40,k=Math.min((r-6)/156,(base-3)/94),m=moodOf(s),hot=ALERT.has(m),C=crew;
 if(C.m!==m){C.m=m;C.t=0;C.n=(C.n+1)%60}const len=hot?8.6:m==='idle'?14:15;C.t+=dt;if(C.t>=len){C.t-=len;C.n++}
 const t=still.matches?(hot?2:4):C.t,door=DOOR[s.fi],hat=RHAT[s.ri],talk=TALK[m],pair=talk[C.n%talk.length];
 g.save();g.translate(Math.max(3,(r-156*k)/2),base);g.scale(k*1.12,k*1.12);const E=139,cs=92,fs=118,mv=(a,b,q)=>a+(b-a)*lim(q,0,1);
 if(hot){// telaş: tepe lambası, koşan ekip, el kol hareketleri
  const bl=.5+.5*Math.sin(T*6),lx=door,ly=-52;g.globalAlpha=.25*bl;dot(lx,ly,16,'#ff2a1a');g.globalAlpha=1;box(lx-3.5,ly-3,7,6,bl>.5?'#ff3b2a':'#8a1a12',2);
  if(!still.matches)for(let i=0;i<3;i++){const z=(T*(.17+i*.02)+i*.37)%1,out=z<.5,q=out?z*2:2-z*2,x=2+q*(E-2),a=Math.min(1,Math.min(q,1-q)*9);man(x,{d:out?1:-1,w:T*15+i*2,hat:['#ff9c3c','#8fd0ef','#ff9c3c'][i],coat:['#b0451c','#54606a','#b0451c'][i],a});g.globalAlpha=.4*a;for(let j=1;j<4;j++)dot(x-(out?1:-1)*(6+j*4),-1-j,1+j*.7,'#e8d7bd');g.globalAlpha=1}
  const inn=C.n>0&&t<.7&&!still.matches,cx2=inn?mv(door,cs,t/.7):cs,l=t<4.2?0:1,sh=Math.sin(T*22)*.8,cT=pair[l][0]==='c';
  // f arada barakaya koşup rapor alır
  const go=t>7.4?mv(fs,door,(t-7.4)/1.1):t<.9?mv(door,fs,t/.9):fs,fw=t>7.4||t<.9;
  man(cx2+(cT?sh:0),{d:1,w:inn?T*14:null,up:cT?T*13:0,hat,coat:'#f4f4f4'});man(go+(cT?0:sh),{d:fw&&t<.9?1:-1,w:fw&&!still.matches?T*14:null,up:cT||fw?0:T*13,hat:'#ffd23e',coat:'#e8641b',a:t>8.3?0:1});
  g.font='700 15px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillStyle='#d3122a';g.strokeStyle='#fff';g.lineWidth=3;const e=m==='coll'||m==='kick'?'!!':'!';if(Math.sin(T*8)>-.4){const x=cT?cx2:go;g.strokeText(e,x,-43);g.fillText(e,x,-43)}
 }else{// sakin: kapıdan çıkar, konuşur, döner
  const cw=t<2||(t>11&&t<13),fw=(t>.6&&t<2.4)||(t>11&&t<12.6),cX=t<2?mv(door,cs,t/2):mv(cs,door,(t-11)/2),fX=t<2.4?mv(E,fs,(t-.6)/1.8):mv(fs,E,(t-11)/1.6),speak=pair&&t>2.5&&t<10.5?pair[t<6.5?0:1][0]:'',mvv=!still.matches;
  man(cX,{d:t>11?-1:1,w:cw&&mvv?T*8:null,cup:!cw,up:speak==='c'?T*4:0,hat,coat:'#f4f4f4',a:t>12.6?(13-t)/.4:Math.min(1,t/.4)});
  man(fX,{d:t>11?1:-1,w:fw&&mvv?T*8:null,up:speak==='f'?T*4:0,hat:'#ffd23e',coat:'#e8641b',a:t<.6?0:t>12.2?(12.6-t)/.4:Math.min(1,(t-.6)/.4)})}
 g.restore();
 if(said&&T<said.end){if(!(small&&anim&&A[anim.k]&&anim.k!=='hv'))bubble('f',said.t,cx,small,false);return}
 if(pair&&!(small&&anim&&A[anim.k])){const l=hot?(t<4.2?0:1):t>2.5&&t<6.5?0:t>=6.5&&t<10.5?1:-1;if(l>=0){const[w,x]=pair[l];bubble(w,Array.isArray(x)?x[s.ri]:x,cx,small,hot)}}};
// donan hatlar ve makinist: tamir ilerledikçe buz çözülür
let tp=0;
const lines=(dt,sy,lx,ax,aw,rx,th2,small,rw=38)=>{const j=s.jobs.find(x=>x.k==='thaw'),want=j?1-j.left/THAW.sec:0;tp=!j?0:still.matches?want:Math.min(1,want+.2,Math.max(tp,want)+dt/THAW.sec);
 const y=sy-6,x1=rx+rw+6;line([[lx,y],[lx+80,y]],INK,6);line([[lx,y],[lx+80,y]],'#8b949b',3.4);line([[ax-4,y],[x1,y]],INK,6);line([[ax-4,y],[x1,y]],'#8b949b',3.4);
 for(const x of[lx+18,lx+62,ax+aw*.3,ax+aw*.7,rx+rw/2])box(x-3,y-5,6,10,'#c0392b',1);
 if(!s.frozen)return;const fx=x1-(x1-ax+4)*tp,ice=(a,b)=>{if(b-a<2)return;line([[a,y],[b,y]],'#eafaff',9);line([[a,y-1],[b,y-1]],'#9fdcf7',4);for(let x=a+3,i=0;x<b-2;x+=7,i++)poly([[x-2.5,y+3],[x+2.5,y+3],[x,y+8+i%3*3]],'#d8f4ff')};
 ice(ax-4,fx);ice(lx,lx+80*(1-tp));
 const tops=[[lx,36,th2*.8],[lx+44,36,th2*.8],[ax,aw,th2],[rx,rw,th2*.8]];g.globalAlpha=1-tp*.8;for(const[x,w,h]of tops){line([[x-2,sy-h],[x+w+2,sy-h]],'#fff',4);for(let i=0;i<w-3;i+=8)poly([[x+i,sy-h+1],[x+i+6,sy-h+1],[x+i+3,sy-h+7+i%5*2]],'#e6f8ff')}g.globalAlpha=1;
 const by=sy-th2*.62,tx=!j?ax+aw/2:fx>ax+aw*.5?ax+22:ax+aw-20;g.font='700 12px Barlow,sans-serif';const t=j?`%${Math.round(tp*100)}`:'HATLAR DONDU',w=g.measureText(t).width+12;box(tx-w/2,by-10,w,18,'#fff',5,'#0a7ea8');txt(t,tx,by+3,'#005c78','center',700);
 if(j){// makinist: buhar hortumu, anahtar, alet çantası
  const k=small?.95:1.25,x=Math.max(ax+4,fx+9*k),a=still.matches?0:Math.sin(T*16);
  for(let i=0;i<9;i++){const q=((still.matches?.4:T*1.4)+i/9)%1;g.globalAlpha=.75*(1-q);dot(fx-4+Math.sin(i*2.4+T*3)*9*q,y-4-q*24*k,2.5+q*6,'#fff')}g.globalAlpha=1;
  if(!still.matches)for(let i=0;i<5;i++){const q=(T*3+i/5)%1;dot(fx+Math.cos(i*1.3+2)*13*q,y-Math.sin(i*1.1+.5)*12*q+q*q*10,1.4,'#ffb52e')}
  g.save();g.translate(x,sy);g.scale(k,k);man(0,{d:-1,up:(still.matches?1:T*16),hat:'#8fd0ef',coat:'#1f4e8c'});g.translate(-11,-25);g.rotate(-.9+a*.45);line([[0,0],[-11,0]],'#cfd8de',3);g.beginPath();g.arc(-13,0,3.2,.7,5.6);g.strokeStyle='#cfd8de';g.lineWidth=2.4;g.stroke();g.restore();
  box(x+9*k,sy-8,14,8,'#d3122a',1);line([[x+9*k+4,sy-8],[x+9*k+4,sy-11],[x+9*k+10,sy-11],[x+9*k+10,sy-8]],INK,1.4)}};
// kule tipi: double direk kısa, stand direk uzun; top drive raylı gövde, kelly dört köşe boru ve döner masa
const RIGCOL=['#7a5a3c','#6b4d6e','#2f6d72','#1f5a94','#a3231f'];
const mastH=sy=>(sy-14)*(rigOf(s).st===3?1:.77);
const hoist=(x,sy,th,hook,rig,turning,trip)=>{const c=RIGCOL[rigIdx(s)];
 for(let i=0;i<(rig.st===3?5:3);i++)line([[x-27+i*3,sy-9],[x-15+i*1.7,sy-9-(th-9)*.56]],'#aeb8c0',1.6);
 if(rig.td)for(const o of[-6.5,6.5])line([[x+o,sy-th+3],[x+o,sy-14]],'#8b949b',1.6);
 line([[x-2,sy-th],[x-2,hook]],STEEL,1.4);line([[x+2,sy-th],[x+2,hook]],STEEL,1.4);
 if(rig.td){rect(x-2.5,hook+20,5,Math.max(0,sy-9-hook-20),'#cfd4d8');box(x-9,hook-2,18,20,c,2);rect(x-6,hook+1,12,4,'#ffd23e');rect(x-4,hook+18,8,5,'#cfd4d8');if(turning)for(let i=-4;i<5;i+=4)rect(x+((i+rot*5+12)%10)-5,hook+19,1.6,3,INK)}
 else if(trip){// manevra: kelly kenarda, dizi elevatörle çekilip indirilir
  box(x+14,sy-9-(th-9)*.5,6,(th-9)*.5,'#c9a24a',0);box(x-7,hook-2,14,9,'#d3122a',1);box(x-5,hook+8,10,5,'#555',1);rect(x-2.5,hook+13,5,Math.max(0,sy-9-hook-13),'#cfd4d8');for(let y=hook+22;y<sy-12;y+=16)rect(x-4,y,8,4,'#8b949b')}
 else{box(x-6,hook-2,12,8,'#d3122a',1);rect(x-3,hook+6,6,5,'#555');box(x-3.5,hook+11,7,Math.max(2,sy-12-hook-11),'#c9a24a',0);if(turning)line([[x+Math.sin(rot*2)*3,hook+12],[x+Math.sin(rot*2)*3,sy-13]],'#7d5f1d',1.4);
  box(x-13,sy-14,26,5,'#3b444b',1);if(turning)for(let i=0;i<3;i++)rect(x-12+((i*9+rot*6)%24),sy-13,3,3,'#ffd23e')}};
// kimyasal sahası: her kimyasalın yığını stokla büyür, küçülür
const CHL={bar:'B',p:'P',s:'S',l:'K',g:'O',c:'L'};
const yard=(x,w,sy,th)=>{if(w<30)return;const n=6,cw=w/n,H2=th*.8;
 // çatılı hangar: oluklu arka duvar, kemer çatı, tabela, önü açık
 const wt=sy-H2-13,ar=17,L=x-3,R=x+w+3,mid=x+w/2;rect(L,wt,R-L,sy-wt,'#8d979c');for(let a=L+4;a<R;a+=6)rect(a,wt,1.5,sy-wt,'#7b858a');
 const gr=g.createLinearGradient(0,wt,0,wt+22);gr.addColorStop(0,'#0007');gr.addColorStop(1,'#0000');g.fillStyle=gr;g.fillRect(L,wt,R-L,22);
 rect(L,sy-3,R-L,3,'#7b5a3a');for(const a of[L-1,R-3]){rect(a,wt,4,sy-wt,'#c9530f');line([[a,wt],[a,sy]],INK,1)}
 g.beginPath();g.moveTo(L-4,wt+2);g.quadraticCurveTo(mid,wt-ar*2,R+4,wt+2);g.closePath();g.fillStyle='#e8641b';g.fill();g.save();g.clip();for(let a=L;a<R+4;a+=8)rect(a,wt-ar*2,2,ar*2+2,'#c9530f');g.restore();g.strokeStyle=INK;g.lineWidth=2;g.stroke();
 g.font='700 10px Barlow,sans-serif';{const q=g.measureText('KİMYASAL').width+8;box(mid-q/2,wt-11,q,12,'#fff',2)}g.textAlign='center';g.fillStyle=INK;g.fillText('KİMYASAL',mid,wt-1.6);
 Object.keys(STK).forEach((k,i)=>{const X=x+i*cw,q=s.stk[k]/STK[k].max,rows=8,full=q*rows,rh=(H2-8)/rows;
  for(let r=0;r<Math.ceil(full);r++){const y=sy-3-(r+1)*rh,a=Math.min(1,full-r);if(k==='p'||k==='s'){box(X+1.2,y+rh*(1-a),cw-2.4,rh*a,CHC[k],1);line([[X+1.5,y+rh*.5],[X+cw-1.5,y+rh*.5]],'#0004',1)}else box(X+.8+(r%2)*.8,y+rh*(1-a),cw-2.4,rh*a,CHC[k],k==='bar'?1:2)}
  if(s.stk[k]<STK[k].u&&Math.sin(T*6)>0)txt('!',X+cw/2,sy-8,'#d3122a','center',700);
  g.font='700 10px Barlow,sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText(CHL[k],X+cw/2,sy-H2+1)});};
// malzeme araçları: kamyonet, kamyon, tır
const cargo=(x,y,c,dir,v,full)=>{const L=[16,30,52][v];g.save();g.translate(x,y);g.scale(dir,1);
 rect(-L/2-2,-8,L+18,3,'#222');box(L/2+2,-21,13,14,['#3f7fc0','#e8641b','#1f7a5a'][v],2);rect(L/2+8,-18,5,6,'#cdeeff');box(-L/2-2,-12,L+2,5,'#8b949b',1);
 if(full)for(let r=0;r<(v?2:1);r++)for(let i=0;i<Math.floor(L/8);i++)box(-L/2+i*8,-18-r*6,7,6,c,1);
 for(const a of v===2?[-L/2+5,-L/2+15,L/2-6,L/2+9]:[-L/2+4,L/2+9]){dot(a,-3,4.2,'#111');const r=x*.22*dir;dot(a+Math.cos(r)*2,-3+Math.sin(r)*2,1.2,'#ddd')}g.restore()};
// geliş: döner masadan taşan akış; blowout: kuleyi aşan fışkırma ve masaya yağan çamur
const gush=(x,sy,b)=>{const tt=still.matches?1:T,hgt=b?mastH(sy)*(.55+.5*b)+Math.sin(tt*9)*4:8+Math.min(30,s.gain*.35),n=b?90:22,sp=b?46+60*b:14;
 const pool=b?30+Math.min(90,sp):10+s.gain*.25;g.fillStyle='#2b140a';g.beginPath();g.ellipse(x,sy-9,pool,b?5:3,0,0,7);g.fill();
 if(b){for(const[w,c]of[[20,'#2b140a'],[12,'#5a2f16'],[5,'#8a5a2e']])line([[x+Math.sin(tt*13)*2,sy-8],[x+Math.sin(tt*11)*3,sy-hgt*.6],[x+Math.sin(tt*9)*5,sy-hgt]],c,w*(.7+.3*b));
  for(let i=0;i<7;i++){g.globalAlpha=.55;dot(x+Math.sin(tt*3+i*2)*18,sy-hgt+Math.cos(tt*4+i)*8,10+i%3*4,i%2?'#2b140a':'#6b4a35')}g.globalAlpha=1}
 for(let i=0;i<n;i++){const q=(tt*(b?.9:1.3)+i/n)%1,a=(i*.618%1-.5)*2,X=x+a*sp*q,Y=sy-9-hgt*(4*q*(1-q))*(b?1:.9)*(.6+.4*(i*.382%1));dot(X,Y,b?2+i%3:1.8,i%3?'#3a1b0c':'#7a4a22')}
 if(b)for(let i=0;i<10;i++)rect(x-38+i*8,sy-9,3,3+((tt*14+i*5)%9),'#2b140a')};
// taşma: çamur tanktan akar, sahaya yayılır; İSG uzmanı gelir, sondajı durdurur, tutanak tutar
const spillScene=(a,k,sy,tk,small)=>{if(!tk)return;const[x,w,h]=tk,c={'Dizel tankı':'#d9a21b','Brine tankı':'#4fd0ea'}[a.c.name]||'#6b3413',f=Math.min(1,k*2.2),fl=k<.55;
 for(const o of[x-2,x+w-3]){rect(o,sy-h,5,h*Math.min(1,k*5),c);if(fl)for(let i=0;i<6;i++){const q=(T*1.5+i/6)%1;dot(o+2+Math.sin(i*3)*5*q,sy-h+h*q,2.4,c)}}rect(x-2,sy-h-3,w+4,4,c);
 g.fillStyle=c;g.beginPath();g.ellipse(x+w/2,sy+1,(w*.5+10)+f*(small?50:85),3+f*(small?4:6),0,0,7);g.fill();for(let i=0;i<9;i++)dot(x+w/2+Math.sin(i*2.4)*(w*.5+f*(small?55:95)),sy+2+i%3*2,2+f*3,c);
 const K2=small?.95:1.3,to=x+w/2,from=W+12,X=k<.38?from+(to-from)*k/.38:to,wk=k<.38&&!still.matches;
 g.save();g.translate(X,sy);g.scale(K2,K2);man(0,{d:-1,w:wk?T*13:null,up:k>.38&&k<.62?1.5:0,hat:'#ffffff',coat:'#39a845'});if(k>.62){box(-15,-24,9,12,'#fff',1);line([[-13,-21+((T*6)%7)],[-9,-21+((T*6)%7)]],INK,1)}
 if(k>.38&&k<.62){line([[-11,-28],[-11,-36]],INK,2);g.fillStyle='#d3122a';g.beginPath();for(let i=0;i<8;i++){const an=Math.PI/8+i*Math.PI/4;g.lineTo(-11+Math.cos(an)*9,-43+Math.sin(an)*9)}g.closePath();g.fill();g.font='700 7px Barlow,sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText('DUR',-11,-40.5)}g.restore();
 if(k>.38){const t=k<.62?'İSG: SONDAJ DURDURULDU':'TUTANAK · CEZA '+money(fineOf(a.c.name));g.font='700 12px Barlow,sans-serif';const tw=g.measureText(t).width+12,bx=lim(X-tw/2,4,W-tw-4);box(bx,sy+14,tw,18,'#fff',5,'#d3122a');txt(t,bx+tw/2,sy+27,'#b00d22','center',700)}};
// BOP kesiti: annular, çift ram, choke/kill hatları; shut 0 açık, 1 kapalı
const bopH=small=>small?36:54;
const bopDraw=(x,sy,shut,small,k)=>{const z=small?.72:1.06;let y=sy+3;if(k!=null){const q=Math.min(1,k/.7);y-=(1-q*q*(3-2*q))*(small?75:125)}
 const steel=(X,Y,w,h,r=0)=>{const d=g.createLinearGradient(X,0,X+w,0);for(const[o,c]of[[0,'#3c464d'],[.28,'#aab4ba'],[.55,'#7a868e'],[1,'#2b3439']])d.addColorStop(o,c);box(X,Y,w,h,d,r)};
 const red=(X,Y,w,h,r=0)=>{const d=g.createLinearGradient(X,0,X+w,0);for(const[o,c]of[[0,'#6d0f19'],[.3,'#cf3038'],[.6,'#a81c28'],[1,'#560a13']])d.addColorStop(o,c);box(X,Y,w,h,d,r)};
 g.save();g.translate(x,y);g.scale(z,z);if(k!=null&&k<.7)line([[-13,3],[0,-24],[13,3]],'#333',1.3);
 // choke ve kill hatları
 for(const d of[-1,1]){steel(d>0?13:-31,40.5,18,4);steel(d*24-3,38,6,9,1);rect(d*24-1,35,2,3,'#1f0f09');rect(d*24-4,34,8,1.8,'#a81c28')}
 // annular
 steel(-17,0,34,3.5,1);red(-15,3.5,30,13,4);steel(-17,16.5,34,3.5,1);
 // ram gövdeleri, bonnet ve hidrolik silindirler
 for(const Y of[20,29]){red(-15,Y,30,8.5,1);for(const d of[-1,1]){steel(d>0?15:-19,Y+.6,4,7.3);steel(d>0?19:-29,Y+1.8,10,5,1.5);const r=6*(1-shut);rect(d>0?29:-29-r,Y+3.5,r,1.7,'#dfe5e8')}}
 steel(-17,37.5,34,3);steel(-11,40.5,22,6);steel(-17,46.5,34,3.5,1);
 for(const Y of[1.7,18.2,39,48.2])for(const a of[-14,-8,8,14])dot(a,Y,.9,'#1f0f09');
 // iç kesit: kuyu boşluğu, dizi, annular paker ve ram blokları
 rect(-6.5,0,13,50,'#120c09');rect(-2.5,-2,5,54,'#c3cace');rect(-2.5,-2,1.3,54,'#7d878d');
 for(const d of[-1,1]){const a=4*shut;g.fillStyle='#2f6f8f';g.beginPath();g.moveTo(d*6.5,5);g.lineTo(d*(5.5-a*.75),8);g.lineTo(d*(5.5-a*.75),13);g.lineTo(d*6.5,15.5);g.closePath();g.fill();
  for(const Y of[21.5,30.5]){const e=6.5-4*shut,f=d>0?e:-6.5;rect(f,Y,Math.max(.8,6.5-e),5.5,shut>.5?'#f2b705':'#d8a100')}}
 g.restore()};
