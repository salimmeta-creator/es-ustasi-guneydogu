// açılış animasyonu: Güneydoğu bozkırında kurgusal bir kara kulesi.
// Gece vardiyası, yönlü sondaj, göçük ve takım sıkışması, çamur kaçağı, blowout, BOP kapanışı, şafak: 31 saniye.
// Dünya birimleri: yer yüzeyi y=0, kule tabanı y=-66. Kuyu y=430'dan sonra kıvrılıp y=730'da yatay gider.
const introTpl=document.getElementById('intro').cloneNode(true);
// zorla: oyuncu introyu kendisi istedi, hareket azaltma ayarı açık olsa da oynar
const playIntro=zorla=>{
let box0=document.getElementById('intro');if(zorla){box0?.remove();box0=introTpl.cloneNode(true);document.body.prepend(box0)}
const still={matches:!zorla&&matchMedia('(prefers-reduced-motion:reduce)').matches};
const cv=document.getElementById('icv'),c=cv.getContext('2d'),skip=document.getElementById('iskip'),ttl=document.getElementById('ittl');
const TAU=Math.PI*2,END=31,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const CAM=[[0,0,-150,.78,0],[3.2,0,-120,.94,0],[5.3,45,570,1.5,0],[8,235,690,2,-.07],[10,375,712,2.1,0],[11.1,290,700,2.5,.05],[13.5,284,700,2.75,.08],[14.4,440,715,1.9,0],[16.2,535,720,1.9,-.05],[17.6,680,722,2.3,0],[18.7,665,718,1.9,.03],[20.2,170,560,1.05,0],[21.5,0,-140,.86,0],[24.2,0,-150,.82,0],[25.2,0,-34,2.7,0],[27,0,-34,2.9,0],[28.6,0,-165,.84,0],[31,0,-178,.78,0]];
const cam=t=>{let i=0;while(i<CAM.length-2&&t>CAM[i+1][0])i++;const a=CAM[i],b=CAM[i+1],k=sm(t,a[0],b[0]);return[1,2,3,4].map(j=>mix(a[j],b[j],k))};
// kuyu yolu: s ölçülen derinlik; düşey, 300 birim yarıçaplı kıvrım, yatay
const KO=508,RD=300,ARC=RD*Math.PI/2,path=s=>{if(s<KO)return[0,s-78,0];if(s<KO+ARC){const a=(s-KO)/RD;return[RD-RD*Math.cos(a),430+RD*Math.sin(a),a]}return[RD+s-KO-ARC,730,Math.PI/2]};
const off=(s,d)=>{const[x,y,a]=path(s);return[x+Math.cos(a)*d,y-Math.sin(a)*d]};
const pipe=(a,b,col,w,d=0)=>{if(b<=a)return;const p=[];for(let s=a;s<b;s+=14)p.push(off(s,d));p.push(off(b,d));c.lineJoin='round';L(p,col,w)};
const bitAt=t=>t<5.3?700:t<10.2?mix(700,1085,sm(t,4.8,10.6)):t<13.7?1083:mix(1083,1380,sm(t,13.7,17.5));
const rnd=i=>{const x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x)};
let W,H,S,t=still.matches?END:0,last=0,done=false,cue=0;
const size=()=>{const p=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*p;cv.height=H*p;c.setTransform(p,0,0,p,0,0);S=Math.max(H/620,Math.min(W/430,H/440))};
const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},D=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const L=(p,f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
const poly=(p,f)=>{c.fillStyle=f;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
const rgb=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],k))).join()})`;
const soft={};const puff=(x,y,r,col)=>{let s2=soft[col];if(!s2){s2=soft[col]=document.createElement('canvas');s2.width=s2.height=64;const q=s2.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,`rgba(${col},1)`);g.addColorStop(.45,`rgba(${col},.55)`);g.addColorStop(1,`rgba(${col},0)`);q.fillStyle=g;q.fillRect(0,0,64,64)}c.drawImage(s2,x-r,y-r,r*2,r*2)};
const metal=(x,w,a,b,d)=>{const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,a);g.addColorStop(.35,b);g.addColorStop(1,d);return g};

const sky=(T,dawn,fire,cy,z)=>{const hz=H/2-cy*z*S,g=c.createLinearGradient(0,Math.min(0,hz-H),0,Math.max(hz,1));
 g.addColorStop(0,rgb([5,10,24],[38,72,120],dawn));g.addColorStop(.65,rgb([14,26,48],[214,126,92],dawn));g.addColorStop(1,rgb([30,46,68],[255,205,138],dawn));R(0,0,W,H,g);
 if(hz<-20)return;
 for(let i=0;i<70;i++){const y=rnd(i+9)*hz*.8;c.globalAlpha=(1-dawn)*(.25+.5*rnd(i))*(.7+.3*Math.sin(T*1.5+i));D(rnd(i*3)*W,y,.6+rnd(i+4),'#dfe9ff')}c.globalAlpha=1;
 if(dawn>.02){const sy=hz+50-dawn*95,g2=c.createRadialGradient(W*.74,sy,4,W*.74,sy,H*.5);g2.addColorStop(0,'#fff3cfee');g2.addColorStop(.14,'#ffd58a99');g2.addColorStop(1,'#ffb46a00');c.globalAlpha=dawn;R(0,0,W,hz+4,g2);D(W*.74,sy,26*S,'#fff4d6');c.globalAlpha=1}
 for(let i=0;i<9;i++){const x=((rnd(i+40)*1.5+T*.006*(1+i%3))%1.5-.25)*W,y=hz*(.12+rnd(i+60)*.5),r=(34+rnd(i+70)*40)*S;for(const[a,b,q]of[[0,0,1],[.9,.16,.8],[-.95,.2,.75],[1.8,.3,.5],[-1.7,.34,.45]])for(const[col,al]of[['24,34,54',1-dawn],['236,158,132',dawn]]){c.globalAlpha=.6*al;puff(x+a*r,y+b*r*.6,r*q*1.15,col)}c.globalAlpha=1}
 
 for(const[o,h,n,a,b]of[[3,92,.010,[20,30,50],[150,104,112]],[7,58,.017,[15,24,38],[128,92,78]],[11,30,.028,[12,18,26],[104,82,52]]]){c.fillStyle=rgb(a,b,dawn);c.beginPath();c.moveTo(-5,hz+3);for(let x=-5;x<=W+8;x+=8){const u=(x-W/2)/S;c.lineTo(x,hz-S*h*z*(.55+.3*Math.sin(u*n+o)+.17*Math.sin(u*n*2.7+o*2)+.05*Math.sin(u*n*7+o)))}c.lineTo(W+5,hz+3);c.fill()}
 for(let i=0;i<26;i++){const x=W*(.1+.17*rnd(i+80)),y=hz-S*z*(10+rnd(i+90)*20);c.globalAlpha=(1-dawn)*(.5+.4*Math.sin(T*2+i));D(x,y,1.1*S**.5,'#ffd48a')}c.globalAlpha=1;
 if(fire>0){const g3=c.createRadialGradient(W/2,hz-150*S,10,W/2,hz-150*S,H*.75);g3.addColorStop(0,`rgba(255,120,30,${.5*fire})`);g3.addColorStop(1,'rgba(255,80,0,0)');R(0,0,W,H,g3)}};

// kara kulesi, kamp, tanklar ve flare
const emb=new Image();emb.src=EMBLEM;
const lamp=(x,y,r,col,a)=>{c.globalAlpha=a;puff(x,y,r,col);c.globalAlpha=1};
const rig=(T,fire,dawn)=>{const nt=1-dawn*.9,win=dawn>.6?'#9fc3d6':'#ffd97a';
 // kamp barakaları
 for(const[x,w,col]of[[-400,66,'#d9dfe2'],[-326,66,'#e7ebed'],[-252,60,'#d9dfe2']]){R(x,-34,w,28,metal(x,w,'#8d989f',col,'#77838b'));R(x-3,-38,w+6,5,'#e8641b');R(x,-14,w,3,'#e8641b');for(const d of[10,w-24])R(x+d,-29,13,9,win);R(x+w/2-4,-26,9,20,'#5b6a73');R(x+5,-6,8,6,'#333');R(x+w-13,-6,8,6,'#333');if(nt>.2)lamp(x+w/2,-38,26,'255,222,150',.5*nt)}
 // jeneratör ve pompalar
 for(const x of[-176,-142]){R(x,-26,30,22,metal(x,30,'#173f4d','#3b8b9b','#102f3a'));R(x+4,-40,4,14,'#555');R(x,-5,30,5,'#222')}
 // çamur tankları, elek, silo
 R(136,-40,26,6,'#7b868d');for(const[x,w]of[[136,60],[200,60],[264,50]]){R(x,-34,w,32,metal(x,w,'#5b2a12','#a8602f','#4a210e'));for(let i=8;i<w;i+=11)R(x+i,-34,2,32,'#0003');R(x-1,-37,w+2,4,'#f2b705');R(x,-3,w,3,'#222')}L([[138,-50],[312,-50]],'#f2b705',1.6);for(let x=138;x<=312;x+=29)L([[x,-50],[x,-36]],'#f2b705',1.4);
 for(const x of[336,362]){R(x,-78,20,54,metal(x,20,'#8f9aa1','#eef2f3','#7b878e'));poly([[x,-24],[x+20,-24],[x+13,-10],[x+7,-10]],'#98a3a9');L([[x+2,-24],[x+2,0]],'#444',2);L([[x+18,-24],[x+18,0]],'#444',2)}
 // flare hattı
 L([[420,0],[420,-92]],'#6b767d',3);L([[420,-60],[400,0]],'#6b767d',1);L([[420,-60],[440,0]],'#6b767d',1);for(let i=0;i<8;i++){const q=(T*1.3+i/8)%1;c.globalAlpha=(1-q)*.8;puff(420+q*12+Math.sin(T*6+i)*2,-94-q*26,11*(1-q*.5),q<.4?'255,214,120':'255,120,40')}c.globalAlpha=1;
 // alt yapı: ortası açık, BOP görünür
 for(const d of[-1,1]){for(const x of[92,56]){R(d*x-4,-66,8,66,metal(d*x-4,8,'#9a3d10','#f07a35','#7e300c'))}L([[d*92,-64],[d*56,-2]],'#c9530f',3);L([[d*56,-64],[d*92,-2]],'#c9530f',3);R(d>0?50:-98,-4,48,4,'#2b3439')}
 R(-102,-78,204,13,metal(-102,204,'#22323d','#61798a','#18242c'));R(-102,-67,204,2.5,'#f2b705');
 L([[-102,-92],[102,-92]],'#f2b705',1.5);for(let x=-102;x<=102;x+=17)L([[x,-92],[x,-78]],'#f2b705',1.3);
 R(-96,-112,44,34,metal(-96,44,'#8d9ba3','#e9eef0','#788790'));R(-99,-116,50,5,'#e8641b');for(const x of[-91,-76,-64])R(x,-106,10,10,win);
 L([[102,-74],[134,-4]],'#8b979e',5);R(132,-8,1,8,'#555');L([[-102,-74],[-126,0]],'#8b979e',3);
 // mast
 const top=-300,X=(y,d)=>d*mix(36,10,(-78-y)/(-78-top)),st=rgb([232,100,27],[240,120,50],dawn);
 for(const d of[-1,1])L([[X(-78,d),-78],[X(top,d),top]],st,4);for(let i=0;i<8;i++){const a=-78+(top+78)*i/8,b=-78+(top+78)*(i+1)/8;L([[X(a,-1),a],[X(b,1),b]],st,1.7);L([[X(a,1),a],[X(b,-1),b]],st,1.7);L([[X(b,-1),b],[X(b,1),b]],st,1.7)}
 R(-14,top-8,28,8,'#333');R(-34,-196,26,3,'#f2b705');for(let i=0;i<6;i++)L([[-31+i*3.4,-196],[-24+i*3.4,-79]],'#aeb8be',1);
 if(fire<.05){const hy=-190+Math.sin(T*.8)*30;L([[-2,top],[-2,hy]],'#cfd4d8',1);L([[2,top],[2,hy]],'#cfd4d8',1);R(-9,hy,18,14,'#d3122a');R(-2.5,hy+14,5,-78-hy-14,'#cfd4d8')}
 for(const[x,y]of[[-34,-94],[34,-94],[-20,-196],[20,-250],[168,-52],[290,-52],[-98,-94]])lamp(x,y,24,'255,232,170',.9*nt);if(Math.sin(T*3)>0)lamp(0,top-12,16,'255,70,60',1);
 // simge: vardiya kabininin yanında, META-1 tabelasında
 if(emb.complete&&emb.naturalWidth){c.save();c.beginPath();c.roundRect(-97,-82,18,18,4);c.clip();c.drawImage(emb,-97,-82,18,18);c.restore()}
 // kule tabanındaki META-1 tabelası, korkuluktaki iki spot aydınlatır
 const sx=72,sl=1-dawn*.75;R(sx-27,-82,54,18,'#0d2a38');R(sx-25.5,-80.5,51,15,rgb([24,74,96],[30,84,106],dawn));
 const sg=c.createLinearGradient(0,-82,0,-64);sg.addColorStop(0,`rgba(255,240,196,${.8*sl})`);sg.addColorStop(1,`rgba(255,226,160,${.12*sl})`);
 for(const d of[-1,1])poly([[sx+d*13-3,-97],[sx+d*13+3,-97],[sx+d*13+14,-64],[sx+d*13-14,-64]],sg);
 c.font='700 16px "Barlow Condensed",sans-serif';c.textAlign='center';c.fillStyle='#fff';c.shadowColor='#ffe9b0';c.shadowBlur=7*sl*S;c.fillText('META-1',sx,-67.4);c.shadowBlur=0;
 for(const d of[-1,1]){const x=sx+d*13;L([[x,-91],[x,-98]],'#2a333b',1.6);poly([[x-2.5,-101],[x+2.5,-101],[x+4.5,-96.5],[x-4.5,-96.5]],'#2a333b');R(x-4,-96.8,8,1.4,'#fff6d8');lamp(x,-96,15,'255,240,196',.85*sl)}
 if(fire>0){const al=.5+.5*Math.sin(T*TAU);for(const[x,y]of[[-74,-118],[230,-50],[-292,-40]])lamp(x,y,40,'255,40,30',.85*al*fire)}
 // vardiyaya gelen kamyon: önce farlar
 if(t<4.2){const x=-470+Math.min(1,t/3.2)*(1-Math.pow(1-Math.min(1,t/3.2),2))*260;c.globalAlpha=.3;poly([[x+28,-12],[x+150,-26],[x+150,0]],'#ffeeb0');c.globalAlpha=1;R(x-34,-22,40,16,'#3b6a4a');R(x+8,-20,20,15,'#e8641b');R(x+18,-17,7,7,'#cdeeff');for(const w of[-24,-10,18])D(x+w,-4,5,'#111');lamp(x+28,-12,14,'255,240,180',1)}};

// kuyu: kademeli casing, açık kuyu, matkap; BOP yerüstünde, alt yapının içinde
const JAR=[12.5,13.4],mixc=k=>rgb([186,92,36],[233,196,110],k);
const well=(T,front,shut)=>{const bs=bitAt(t),spin=t<10.4||t>13.7&&t<17.7,jam=sm(t,10.3,11.5)*(1-sm(t,13.5,13.9));
 pipe(KO-40,bs+5,'#2a1d14',29);pipe(KO-40,bs+4,'#4a2c17',22);pipe(KO-40,bs,'#5d3519',13);
 R(-26,0,52,120,'#a7a49c');R(-21,0,42,120,'#4e4a45');R(-19,0,38,330,'#9aa5ab');R(-15,0,30,330,'#57514b');pipe(78,570,'#b4bec3',26);pipe(78,574,'#1b0f0a',19);pipe(78,572,'#4a2c17',16);for(const d of[-1,1])poly([[d*19,322],[d*27,334],[d*19,334]],'#2f3b44');
 // çamur akışı: dizi içinden aşağı, anülüsten yukarı
 if(t<17.8)for(let i=0;i<150;i++){const s=bs-((T*(spin?58:10)+i*bs/150)%bs);if(s<80)continue;const d=(i%2?-1:1)*(5.5+rnd(i)*3);const[x,y]=off(s,d);D(x,y,.8+rnd(i+5)*1.2,i%3?'#c98a4d':'#8d5a31')}
 pipe(0,bs-34,'#8b969d',5);pipe(0,bs-34,'#d6dde0',2.2);for(let s=40;s<bs-60;s+=46)pipe(s,s+6,'#aab5bb',8);
 // BHA: stabilizer, motor, matkap
 pipe(bs-150,bs-34,'#6d7a82',8);for(const o of[150,92])pipe(bs-o,bs-o+12,'#3f8b9b',14);pipe(bs-34,bs-8,'#e8641b',10);
 const[bx,by,ba]=path(bs);c.save();c.translate(bx,by);c.rotate(-ba);R(-7,-10,14,8,'#3d4a52');const ph=spin?T*9:0;for(let i=0;i<5;i++){const a=Math.sin(ph+i*TAU/5)*7.5;D(a,0,3.2,i%2?'#f2b705':'#38464e');D(a*.8,3.4,1.5,'#111')}c.restore();
 if(spin&&t>4){for(let i=0;i<16;i++){const q=(T*2+rnd(i))%1,a=ba+(rnd(i+4)-.5)*2.6;c.globalAlpha=1-q;D(bx+Math.sin(a)*(6+q*20)*(i%2?1:-.3),by+Math.cos(a)*(6+q*18),1.5*(1-q)+.5,i%3?'#ffd98a':'#b07a45')}c.globalAlpha=1}
 // gaz
 if(front!=null)for(let i=0;i<190;i++){const q=(i/190+T*.5)%1,s=1380*(1-q);if(s<front||(shut>.95&&s<78))continue;const ex=mix(1.5,4.4,q*q),[x,y]=off(s,(rnd(i)-.5)*(s<78?8:14));c.globalAlpha=.9;D(x,y,ex*(.6+rnd(i+2)*.6),i%3?'#ffe9b8':'#ffb35c')}c.globalAlpha=1;
 // göçük: tavandan kopan şeyl takımı gömer, jar darbesiyle dağılır
 const cave=sm(t,9.9,11.3);if(cave>0&&t<17){const go=sm(t,13.5,14.3);c.fillStyle='#15100e';c.beginPath();for(let i=0;i<=16;i++){const s=880+i*9,d=10+cave*(10+rnd(i+60)*15)*Math.sin(Math.PI*i/16),p=off(s,d);i?c.lineTo(...p):c.moveTo(...p)}for(let i=16;i>=0;i--)c.lineTo(...off(880+i*9,9));c.fill();
  for(let i=0;i<46;i++){const q=sm(t,10+rnd(i)*1.1,10.7+rnd(i)*1.1);if(q<=0)continue;const s=886+rnd(i+11)*132,[x0,y0]=off(s,24),[x1,y1]=off(s+(rnd(i+3)-.5)*10,(rnd(i+21)-.5)*19),e=go*(40+rnd(i+9)*90);const x=mix(x0,x1,q*q)-e*.9,y=mix(y0,y1,q*q)-Math.sin(go*3)*6*rnd(i),z=2.6+rnd(i+31)*4.2;c.globalAlpha=1-go;c.save();c.translate(x,y);c.rotate(rnd(i)*6+q*3+go*4);poly([[-z,-z*.5],[0,-z*.9],[z,-z*.2],[z*.6,z*.8],[-z*.7,z*.6]],['#6d6470','#524b58','#8a7f88'][i%3]);c.restore()}c.globalAlpha=1;
  if(jam>0){const p=.5+.5*Math.sin(t*7);c.globalCompositeOperation='lighter';c.globalAlpha=jam*(.35+.3*p);puff(...off(945,0),75,'255,45,25');c.globalCompositeOperation='source-over';c.globalAlpha=jam*(.55+.45*p);pipe(880,1020,'#ff5a3c',5);c.globalAlpha=1}
  for(const h of JAR){const q=(t-h)/.55;if(q>0&&q<1){c.globalCompositeOperation='lighter';c.globalAlpha=1-q;const[x,y]=off(945,0);c.strokeStyle='#ffd9a0';c.lineWidth=5*(1-q);c.beginPath();c.ellipse(x,y,20+q*95,12+q*62,0,0,TAU);c.stroke();for(let i=0;i<26;i++){const a=rnd(i+h*9)*TAU,d=q*(40+rnd(i+2)*70);D(x+Math.cos(a)*d,y+Math.sin(a)*d*.7,1.8*(1-q),'#ffc46a')}c.globalCompositeOperation='source-over';c.globalAlpha=1}}}
 // kaçak: çatlaklar açılır, çamur formasyona gider, LCM tıkar
 const lo=sm(t,14.6,15.5);if(lo>0&&t<20){const seal=sm(t,16.3,17.1);for(let f=0;f<5;f++){const s0=1180+f*17,dir=f%2?1:-1;let[x,y]=off(s0,dir*9);const pts=[[x,y]];for(let j=0;j<9;j++){x+=(rnd(f*9+j)-.45)*15;y+=-dir*(7+rnd(f*5+j)*7);pts.push([x,y])}const n=lo*9,vis=pts.slice(0,Math.ceil(n)+1);L(vis,'#120a06',6);L(vis,mixc(seal),3.2);
   for(let i=0;i<9;i++){const q=(T*.8+rnd(i+f*7))%1*n,j=Math.min(pts.length-2,Math.floor(q));if(seal>.6||j+1>=vis.length)continue;const k=q-j;D(mix(pts[j][0],pts[j+1][0],k),mix(pts[j][1],pts[j+1][1],k),1.7,'#ffb36b')}}}
 c.save();c.translate(0,-522);
 const rd=metal(-26,52,'#6d0f19','#d2383f','#560a13'),gy=metal(-32,64,'#39444b','#aeb8be','#2a3339');
 R(-9,460,18,12,gy);R(-28,472,56,4,gy);c.fillStyle=rd;c.beginPath();c.roundRect(-22,476,44,15,5);c.fill();R(-26,491,52,3,gy);
 for(const y of[494,506]){R(-22,y,44,10,rd);for(const d of[-1,1]){const a=mix(46,37,shut);R(d>0?22:-36,y+1.5,14,7,gy);R(d>0?36:-a,y+4,a-36,2,'#e5ebee')}}R(-28,517,56,5,gy);
 for(const d of[-1,1]){for(const y of[474,492.5,519])for(const x of[10,18,25])D(d*x,y,1,'#1f0f09')}
 R(-7,464,14,58,'#0e0907');R(-2,460,4,62,'#c3cace');for(const d of[-1,1]){const a=4.4*shut;poly([[d*7,478],[d*(6.5-a),481],[d*(6.5-a),487],[d*7,490]],'#3f86a8');for(const y of[496,508]){const w=mix(.8,5,shut);R(d>0?7-w:-7,y,w,6,'#ffc933')}}
 if(front!=null&&shut<.9)for(let i=0;i<10;i++)D((rnd(i+5)-.5)*9,522-((T*90+i*6)%58),1.5,'#ffe2a0');c.restore()};

const flame=(T,k)=>{if(k<=0)return;c.globalCompositeOperation='lighter';for(let i=0;i<130;i++){const q=(T*(.75+rnd(i)*.5)+rnd(i+7))%1,h=330*k*(.55+.45*rnd(i+3)),x=(rnd(i+11)-.5)*(18+66*q)+Math.sin(T*3+i)*9*q+q*q*34,y=-78-h*q,r=(13+22*Math.sin(Math.PI*Math.min(1,q*1.15)))*(1-q*.55)*mix(.5,1,k);c.globalAlpha=.42*(1-q)*k;puff(x,y,r*1.7,q<.16?'255,226,140':q<.5?'255,138,36':'214,48,20')}c.globalCompositeOperation='source-over';c.globalAlpha=1;
 for(let i=0;i<40;i++){const q=(T*.9+rnd(i+20))%1,a=(rnd(i+30)-.5)*2;c.globalAlpha=(1-q)*k;D(a*150*q,-90-330*k*(rnd(i+33)+.4)*(q*1.9-q*q*1.1),1.5,'#ffd27a')}c.globalAlpha=1};
const smoke=(T,k,y0)=>{for(let i=0;i<34;i++){const q=(T*.16+rnd(i+50))%1;c.globalAlpha=.5*k*Math.sin(Math.PI*q);puff(14+q*210+(rnd(i)-.5)*60*q,y0-q*330,26+84*q,i%2?'18,18,22':'44,42,48')}c.globalAlpha=1};

let T=0;const grain=document.createElement('canvas');grain.width=grain.height=160;{const q=grain.getContext('2d'),d=q.createImageData(160,160);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=26}q.putImageData(d,0,0)}
const LAY=[[0,70,[74,52,34],[186,138,82]],[70,110,[62,46,38],[150,108,72]],[180,150,[88,80,68],[168,154,126]],[330,130,[48,44,52],[92,84,98]],[460,140,[76,54,40],[142,102,72]],[600,96,[58,50,62],[78,74,88]],[696,74,[112,96,68],[176,160,124]],[770,560,[52,48,54],[92,84,98]]];
const draw=()=>{const dawn=sm(t,27.1,29.5),fire=sm(t,21.4,22.2)*(1-sm(t,26,27.7)),shut=sm(t,25.1,26.1),front=t>17.5&&t<28?mix(1380,0,sm(t,17.5,21.6)):null;
 const[cx,cy,z,roll]=cam(t),deep=sm(cy,60,300);let jolt=0;for(const h of JAR)if(t>h&&t<h+.5)jolt=(1-(t-h)*2)*9;const k=z*S,sh=(fire*3+jolt+(t>10.3&&t<11.4?2.5:0))*S;c.save();sky(T,dawn,fire,cy,z);
 c.translate(W/2+Math.sin(T*31)*sh*.5,H/2+Math.cos(T*27)*sh*.5);c.rotate(roll);c.scale(k,k);c.translate(-cx,-cy);const hw=W/2/k+20+H*.12/k,hh=H/2/k+20+W*.1/k,x0=cx-hw,x1=cx+hw;
 smoke(T,Math.max(fire,.55*sm(t,26.5,27.5)*(1-sm(t,28.7,30.8)*.75)),-130);
 // zemin ve formasyonlar
 for(const[y,h,f,f2]of LAY)R(x0,y,hw*2,h+1,rgb(f,f2,Math.max(dawn*.8,deep*.16)));
 const cw=44,ch=17;for(let i=Math.floor(x0/cw);i<=x1/cw;i++)for(let j=Math.max(1,Math.floor((cy-hh)/ch));j<=(cy+hh)/ch;j++){const n=i*37+j*101,y=j*ch,x=i*cw,lime=(y>180&&y<330)||(y>696&&y<770);if(lime){R(x+(j%2)*22,y,cw,1,'#0003');R(x+(j%2)*22,y,1,ch,'#0003')}else if(rnd(n)>.45)R(x+rnd(n+1)*30,y+rnd(n+2)*9,8+rnd(n+3)*16,1.3,rnd(n)>.8?'#fff1':'#0003')}
 // petrollü zon
 if(deep>0){const g=c.createLinearGradient(430,0,900,0);g.addColorStop(0,'#120a0600');g.addColorStop(.35,'#1a0e07cc');g.addColorStop(1,'#1a0e07ee');c.fillStyle=g;c.beginPath();c.ellipse(760,733,330,31,0,0,TAU);c.fill();for(let i=0;i<60;i++){const x=520+rnd(i+70)*460,y=712+rnd(i+90)*42;c.globalAlpha=.5;D(x,y,1.2+rnd(i)*1.6,'#c77a2c')}c.globalAlpha=1}
 if(t>17&&t<20.5){const p=.5+.5*Math.sin(T*4);c.globalCompositeOperation='lighter';c.globalAlpha=sm(t,17,17.8)*(.55+.35*p);puff(712,730,120,'255,130,40');c.globalCompositeOperation='source-over';c.globalAlpha=1}
 // yol, taşlar, kuru ot
 R(x0,-1,hw*2,6,rgb([104,78,50],[214,168,104],dawn));
 well(T,front,shut);
 // matkap başında sinema ışığı
 if(deep>0&&t<19){const[x,y]=t>10.3&&t<13.9?off(945,0):path(bitAt(t));c.globalCompositeOperation='lighter';c.globalAlpha=.24*deep;puff(x,y,130,'255,176,96');c.globalAlpha=.06*deep;puff(x-60,y-40,120,'90,170,210');c.globalCompositeOperation='source-over';c.globalAlpha=1}
 if(cy<320){rig(T,fire,dawn);flame(T,fire);
 for(let i=0;i<120;i++){const x=(rnd(i+700)-.5)*hw*2.1;if(Math.abs(x)<104)continue;const h=4+rnd(i+20)*9,b=Math.sin(T*1.6+x*.03)*2.2;L([[x,3],[x+b,3-h]],rgb([92,78,44],[232,190,104],dawn),1.1)}
 if(fire>0){c.globalAlpha=.5*fire;c.save();c.scale(1,.12);puff(0,10,330,'255,140,50');c.restore();c.globalCompositeOperation='lighter';
  // anamorfik mercek parlaması
  c.globalAlpha=.42*fire*(.85+.15*Math.sin(T*7));c.save();c.translate(0,-120);c.scale(1,.022);puff(0,0,620,'120,170,255');c.restore();c.globalCompositeOperation='source-over';c.globalAlpha=1}}
 c.restore();
 // rüzgârla savrulan toz
 const dust=1-sm(cy,40,160);if(t>10.2&&t<12.2){for(let i=0;i<22;i++){c.globalAlpha=.2*Math.sin(Math.PI*cl((t-10.2)/2));puff(W/2+(rnd(i)-.5)*W*.9+(t-10.2)*30*(rnd(i+2)-.5),H/2+(rnd(i+5)-.5)*H*.5,(40+rnd(i+6)*70)*S,'150,132,120')}c.globalAlpha=1}
 if(dust>0){for(let i=0;i<36;i++){const x=(rnd(i)*W*1.3+T*(26+rnd(i+2)*40))%(W*1.3)-W*.15,y=H/2-cy*z*S-rnd(i+8)*70*S*z;c.globalAlpha=.1*dust*(.4+rnd(i+4));puff(x,y,(10+rnd(i+6)*24)*S,dawn>.4?'255,222,170':'150,130,110')}c.globalAlpha=1}
 // vinyet, film greni, sinema bantları, geçiş
 const post=1-sm(t,28.1,29.4),vg=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.22,W/2,H/2,Math.hypot(W,H)*.56);vg.addColorStop(0,'rgba(4,5,12,0)');vg.addColorStop(1,`rgba(4,5,12,${.22+.66*Math.max(deep,.3)*post})`);R(0,0,W,H,vg);
 if(post>0){c.globalAlpha=.42*post;const ox=-Math.random()*160,oy=-Math.random()*160;for(let x=ox;x<W;x+=160)for(let y=oy;y<H;y+=160)c.drawImage(grain,x,y);c.globalAlpha=1}
 for(const h of[...JAR,21.45]){const q=(t-h)/.35;if(q>0&&q<1){c.globalAlpha=.32*(1-q);R(0,0,W,H,'#ffe2b8');c.globalAlpha=1}}
 const bar=H*.09*post;R(0,0,W,bar,'#000');R(0,H-bar,W,bar,'#000');if(t<1){c.globalAlpha=1-t;R(0,0,W,H,'#000');c.globalAlpha=1}
 const e=sm(t,28.4,29.5);ttl.style.opacity=e;ttl.style.transform=`translateY(${(1-e)*18}px)`;if(t>28.4)ttl.hidden=false;if(t>=END&&skip.textContent!=='Oyuna gir'){skip.textContent='Oyuna gir';box0.classList.add('end')}};
// ses yalnız kullanıcı ekrana dokunduysa çalar (tarayıcı kuralı)
const alarm=()=>beep(620,.35,'square',.05),thud=()=>{beep(52,.5,'sawtooth',.16);beep(190,.18,'triangle',.1)};
const CUE=[[4.2,()=>beep(58,2.6,'sawtooth',.04)],[7,()=>beep(62,2.6,'sawtooth',.04)],[10.4,()=>beep(40,1.1,'sawtooth',.12)],[11.4,()=>beep(330,.5,'square',.04)],[12.5,thud],[13.4,thud],[14.8,()=>beep(95,1.4,'sine',.1)],[17.6,()=>beep(70,1.2,'sine',.14)],[21.45,()=>beep(46,1.8,'sawtooth',.14)],[22.2,alarm],[23.2,alarm],[24.2,alarm],[26,()=>beep(110,.4,'triangle',.15)],[28.5,()=>{[392,494,587].forEach((f,i)=>setTimeout(()=>beep(f,.6,'triangle',.08),i*170))}]];
// ağır çekim: göçükte, jar darbesinde ve patlama anında parçacıklar yavaşlar
const slow=t=>t>11&&t<13.9?.35:t>21.5&&t<22.7?.4:1;
const loop=now=>{if(done)return;const dt=Math.min(.1,(now-last)/1000||0);last=now;T+=dt*slow(t);if(!still.matches)t=Math.min(END,t+dt);while(cue<CUE.length&&t>=CUE[cue][0]){if(navigator.userActivation?.hasBeenActive)CUE[cue][1]();cue++}draw();requestAnimationFrame(loop)};
const close=()=>{if(done)return;done=true;if(zorla)document.getElementById('replay').focus({preventScroll:true});removeEventListener('resize',size);removeEventListener('keydown',key);document.documentElement.classList.remove('intro');box0.classList.add('out');setTimeout(()=>box0.remove(),still.matches?0:450)};
const key=e=>{if(e.key==='Escape'){e.preventDefault();close()}};
skip.onclick=close;addEventListener('keydown',key);addEventListener('resize',size);document.documentElement.classList.add('intro');size();skip.focus({preventScroll:true});requestAnimationFrame(loop);
window.introAt=v=>{t=v;cue=CUE.length};
};
if(location.hash==='#atla')document.getElementById('intro').remove();else{
 // telefon dik tutuluyorsa önce yatay çevirme uyarısı; çevirince ya da geçilince intro başlar
 const rot=document.getElementById('rot'),dik=matchMedia('(orientation:portrait) and (max-width:599px) and (pointer:coarse)');
 if(!dik.matches)playIntro(false);else{rot.hidden=false;const go=()=>{if(rot.hidden)return;rot.hidden=true;dik.removeEventListener('change',go);playIntro(false)};dik.addEventListener('change',go);document.getElementById('rskip').onclick=go}
}
document.getElementById('replay').onclick=()=>playIntro(true);
