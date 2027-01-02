// Mühendis barakaları: sahaya göre kalite; tepedeki kamp yerine çizilir (150 x 88 birim, taban y=0)
const CAMP=['Normal, tek kişilik mühendis barakası','Çift kişilik, biraz kötü baraka','Çok güzel, konforlu baraka','Çok kötü baraka','Normal, tek kişilik baraka','Çok kötü baraka','En iyi baraka burada'];
const INK='#1f0f09';
const box=(x,y,w,h,c,r=0,e=INK)=>{g.fillStyle=c;g.beginPath();r?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill();if(e){g.strokeStyle=e;g.lineWidth=1.6;g.stroke()}};
const dfe=(x,y,rot,bg,fg,size=17)=>{g.save();g.translate(x,y);g.rotate(rot);box(-size*1.25,-size*.62,size*2.5,size*1.24,bg,2);g.font=`700 ${size}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;g.fillText('DFE',0,1);g.restore()};
const win=(x,y,w,h,c='#ffe9a3')=>{GLOW.push([g.getTransform(),x,y,w,h,'#ffd86b']);box(x,y,w,h,c);line([[x+w/2,y],[x+w/2,y+h]],INK,1.2)};
const bed=(x,y)=>{box(x,y,15,4,'#d9534a',1);box(x,y-3,5,4,'#fff',1)};
const klima=(x,y)=>{box(x,y,15,10,'#eef2f4',1);const r=still.matches?0:T*9;for(let i=0;i<2;i++)line([[x+7.5-Math.cos(r+i*1.57)*3.5,y+5-Math.sin(r+i*1.57)*3.5],[x+7.5+Math.cos(r+i*1.57)*3.5,y+5+Math.sin(r+i*1.57)*3.5]],'#56656e',1.3)};
const dish=(x,y)=>{line([[x,y],[x,y-9]],INK,2);g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=1.4;g.beginPath();g.ellipse(x+1,y-13,4,8,-.6,0,7);g.fill();g.stroke();line([[x+1,y-13],[x+8,y-17]],INK,1.3)};
const smoke=(x,y,c)=>{for(let i=0;i<4;i++){const q=((still.matches?0:T*.25)+i/4)%1;g.globalAlpha=.7*(1-q);dot(x+Math.sin(q*5+i)*3+q*7,y-q*18,2+q*4,c)}g.globalAlpha=1};
const flower=(x,y,c)=>{line([[x,y],[x,y-5]],'#2f8f3a',1.4);dot(x,y-6,2.3,c)};
const cabins={
 // tek kişilik, temiz ve sade
 normal:(c,c2)=>{box(28,-5,8,5,'#777');box(110,-5,8,5,'#777');box(20,-49,106,44,'#f7f7f4',2);rect(21,-20,104,7,c);box(16,-54,114,6,c2,1);
  for(let x=30;x<124;x+=9)line([[x,-47],[x,-21]],'#0001',1);
  box(30,-37,20,32,c);dot(46,-20,1.5,'#fff');box(27,-4,26,4,'#8d8d8d');win(88,-41,26,18);bed(93,-25);klima(128,-38);dfe(70,-35,0,'#fff',INK,15)},
 // çift kişilik, yıpranmış
 worn:()=>{g.rotate(.018);box(8,-5,8,5,'#555');box(70,-5,8,5,'#555');box(134,-4,8,4,'#555');box(2,-47,146,42,'#d5c59d',1);box(-1,-52,152,6,'#8c7a58',1);
  for(let x=12;x<146;x+=9)line([[x,-45],[x,-7]],'#0002',1);
  for(const[x,h]of[[27,15],[64,22],[119,12],[143,24]])poly([[x-3,-46],[x+4,-46],[x+1,-46+h]],'#a8562a');
  for(const x of[9,122]){box(x,-35,18,30,'#7a6a4e');dot(x+14,-19,1.4,'#ddd')}
  win(32,-39,24,17,'#e6dcae');bed(37,-24);win(93,-39,24,17,'#b9c4c4');bed(98,-24);line([[93,-37],[117,-25]],'#c9a15a',4);line([[94,-24],[116,-38]],'#c9a15a',4);
  poly([[60,-20],[74,-21],[75,-9],[61,-8]],'#a9b3b6',INK);for(const[x,y]of[[62,-18],[72,-19],[73,-11],[63,-10]])dot(x,y,1,INK);dfe(75,-33,-.05,'#efe3c0','#6b3a1c',15)},
 // çok güzel: ahşap, sundurma, klima, çanak, çiçek
 nice:()=>{box(4,-6,142,6,'#9b6a3c');box(14,-50,104,44,'#d99a5b');for(let y=-43;y<-7;y+=7)line([[15,y],[117,y]],'#a8672f',1);
  poly([[6,-50],[24,-73],[110,-73],[128,-50]],'#c0392b',INK);for(let x=30;x<112;x+=13)line([[x,-72],[x-4+(x-66)*.14,-51]],'#8f2419',1.2);
  poly([[116,-48],[146,-42],[146,-38],[116,-44]],'#f2c14e',INK);line([[143,-39],[143,-6]],INK,2.5);
  win(24,-42,26,21);bed(29,-24);poly([[24,-42],[32,-42],[25,-24]],'#fff');poly([[50,-42],[42,-42],[49,-24]],'#fff');
  box(58,-39,20,33,'#2f6fa8',2);dot(74,-22,1.6,'#ffd45e');win(86,-42,26,21);bed(91,-24);poly([[86,-42],[94,-42],[87,-24]],'#fff');poly([[112,-42],[104,-42],[111,-24]],'#fff');
  for(const x of[24,86]){box(x,-20,26,5,'#6b3f1d');for(let i=0;i<4;i++)flower(x+4+i*6,-19,['#ff5a7a','#ffd45e','#fff','#ff5a7a'][i])}
  klima(120,-32);box(122,-13,14,7,'#fff',2);line([[124,-14],[124,-21]],INK,2);dish(100,-73);dfe(67,-61,0,'#fff','#c0392b',16)},
 // çok kötü: eğik, paslı, muşamba çatı
 bad:()=>{g.fillStyle='#6b5133';g.beginPath();g.ellipse(112,-1,34,5,0,0,7);g.fill();g.fillStyle='#8ba3a8';g.beginPath();g.ellipse(118,-1,18,2.5,0,0,7);g.fill();
  box(20,-9,12,9,'#8f8f8f');box(104,-4,10,4,'#777');g.save();g.translate(20,-8);g.rotate(.075);box(0,-42,104,42,'#9c8a78');
  for(let x=8;x<104;x+=8)line([[x,-41],[x,-1]],'#0003',1);
  for(const[x,w,h]of[[4,16,34],[44,12,20],[70,22,38],[96,8,28]])poly([[x,-41],[x+w,-41],[x+w*.6,-41+h],[x+w*.3,-41+h*.7]],'#9d4a20');
  poly([[0,0],[0,-14],[11,-9],[17,0]],'#2a1b14');
  poly([[-6,-40],[-3,-49],[34,-46],[70,-50],[109,-45],[111,-36],[90,-40],[60,-36],[30,-41]],'#2f7fae',INK);for(const x of[18,84]){dot(x,-49,6,'#222');dot(x,-49,2.5,'#777')}
  g.save();g.translate(24,0);g.rotate(-.1);box(0,-31,17,30,'#5a4636');line([[2,-24],[15,-10]],'#8a6a48',3);g.restore();
  box(76,-32,21,16,'#1d1713');poly([[76,-32],[84,-32],[79,-24]],'#cfe3e8');poly([[97,-16],[90,-16],[97,-26]],'#cfe3e8');line([[73,-20],[100,-28]],'#a67c4c',4);
  GLOW.push([g.getTransform(),40,-34,5,6,'#ffb84d']);dfe(58,-23,-.16,'#b98d58','#3a1408',15);g.restore();
  for(let i=0;i<3;i++){const t=still.matches?i:T*3+i*2;dot(124+Math.cos(t)*9,-22+Math.sin(t*1.7)*6,1.2,'#111')}},
 // çok kötü (sıcak saha): delik teneke, kopuk kapı, kalkmış çatı
 hot:()=>{box(16,-7,9,7,'#777');box(116,-7,9,7,'#777');box(12,-46,118,40,'#b5774a');for(let x=18;x<130;x+=6)line([[x,-45],[x,-7]],'#7a421f',1.4);
  for(const[x,w,h]of[[13,20,30],[56,14,34],[104,24,22]])poly([[x,-45],[x+w,-45],[x+w*.7,-45+h],[x+w*.2,-45+h*.6]],'#6d2f14');
  poly([[8,-46],[80,-49],[82,-44],[8,-41]],'#8d8d86',INK);const f=still.matches?0:Math.sin(T*4)*2;poly([[80,-48],[134,-64+f],[137,-59+f],[82,-43]],'#a3a39b',INK);
  box(24,-36,19,30,'#1d1410');g.save();g.translate(43,-6);g.rotate(.42);box(0,-30,17,30,'#7d6b58');dot(4,-15,1.5,'#ddd');g.restore();
  for(const[x,y,r]of[[72,-13,4],[80,-20,2.5],[122,-14,5]])dot(x,y,r,'#1d1410');
  box(96,-36,20,15,'#dcc9a0');line([[96,-34],[116,-23]],'#8a6a48',3);line([[96,-23],[116,-35]],'#8a6a48',3);
  box(138,-15,9,15,'#c0392b',2);line([[136,0],[150,0]],INK,1.5);GLOW.push([g.getTransform(),28,-26,6,8,'#ffb84d']);dfe(76,-33,.13,'#cbb58a','#3a1408',15);
  for(let i=0;i<3;i++){const pts=[];for(let y=0;y<14;y+=2)pts.push([30+i*32+Math.sin(y*.6+(still.matches?0:T*4)+i)*2,-52-y]);line(pts,'#ff7a1caa',1.6)}},
 // en iyi: iki katlı dağ evi
 best:()=>{box(0,-6,150,6,'#8c97a3');box(12,-40,112,34,'#f4e3c8');box(24,-64,88,24,'#b9763a');for(let y=-58;y<-41;y+=6)line([[25,y],[111,y]],'#8a5120',1);
  box(94,-86,10,18,'#8a5a4a');smoke(99,-88,'#fff');poly([[14,-61],[68,-87],[122,-61]],'#7a2e22',INK);poly([[14,-61],[68,-87],[122,-61],[114,-61],[96,-68],[88,-65],[68,-76],[52,-67],[42,-68],[24,-61]],'#fff',INK);
  box(120,-34,28,28,'#cfe9f7');for(const x of[129,138])line([[x,-34],[x,-6]],INK,1.2);poly([[117,-34],[150,-34],[146,-40],[121,-40]],'#2d4f7a',INK);for(const x of[127,134,141])line([[x,-40],[x,-34]],'#9ec6ee',1);
  for(const x of[30,86])win(x,-59,19,14);box(20,-42,96,3,'#5c3517');for(let x=22;x<116;x+=8)line([[x,-48],[x,-41]],'#5c3517',1.6);line([[20,-48],[116,-48]],'#5c3517',2);
  win(18,-34,32,20);bed(24,-17);bed(38-5,-17);box(58,-35,20,29,'#1f7a5a',2);box(62,-31,12,9,'#ffe9a3',1);dot(74,-17,1.6,'#ffd45e');win(86,-34,30,20);box(92,-24,16,9,'#22313c',1);
  box(54,-6,28,3,'#d3122a');for(const x of[52,84]){line([[x,-6],[x,-14]],INK,1.5);dot(x,-16,3,'#ffd45e')}
  for(const x of[5,14])flower(x,-6,'#ff5a7a');dish(116,-60);klima(124,-20);dfe(68,-54,0,'#ffd45e',INK,16)}};
// şirket arabası: beyaz çift kabin pikap, burnu solda (58 x 31 birim)
const pickup=()=>{g.fillStyle='#0003';g.beginPath();g.ellipse(29,0,30,2.6,0,0,7);g.fill();
 poly([[2,-7],[2,-15],[5,-17],[16,-19],[22,-29],[40,-29],[43,-18],[57,-18],[57,-7]],'#fbfbf8',INK);
 poly([[18.5,-19],[23.5,-27],[29.5,-27],[29.5,-19]],'#9fd0e6',INK);poly([[32,-19],[32,-27],[38.5,-27],[40.5,-19]],'#9fd0e6',INK);line([[22,-20],[25.5,-26]],'#fff',1.4);
 rect(3,-11,53.5,2.6,'#e8641b');line([[30.8,-19],[30.8,-7.5]],INK,1);line([[43,-18],[43,-7.5]],INK,1);line([[43,-21],[56,-21],[56,-18]],INK,1.5);
 rect(26.5,-16.5,3,1.2,INK);rect(38,-16.5,3,1.2,INK);box(2,-15.5,3.4,3.4,'#ffe27a',0);rect(55,-15.5,1.8,4,'#d3122a');box(0,-8.5,6,3,'#4c555b',1);box(54,-8.5,5,3,'#4c555b',1);
 box(29,-31.5,5,2.6,'#ff9c1c',1);g.font='700 7px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillStyle='#005c78';g.fillText('DFE',36.8,-12);
 for(const x of[13,47]){dot(x,-5,6,INK);dot(x,-5,2.9,'#c9d0d4');dot(x,-5,1,INK)}for(const[x,y]of[[8,-8],[20,-9],[52,-9]])dot(x,y,1,'#b5774a');
 GLOW.push([g.getTransform(),1,-16,4,4,'#fff2b0'])};
const CABIN=[()=>cabins.normal('#f08a1c','#c0651a'),cabins.worn,cabins.nice,cabins.bad,()=>cabins.normal('#3f7fc0','#2a5a90'),()=>{g.save();g.translate(37,0);g.scale(.78,.93);cabins.hot();g.restore();pickup()},cabins.best];
const HILL=['#d9a94e','#c98e5e','#8fbf5a','#7f9a78','#b9a3c9','#b5734f','#dfeaf5'];
const camp=(fi,sy,base,cx)=>{const r=cx-40,k=Math.min((r-6)/156,(base-3)/94);g.fillStyle=HILL[fi];g.beginPath();g.moveTo(0,sy);g.lineTo(0,base);g.lineTo(r,base);g.quadraticCurveTo(r+14,base+4,cx-6,sy);g.closePath();g.fill();line([[0,base],[r,base]],'#0003',2);
 g.save();g.translate(Math.max(3,(r-156*k)/2),base);g.scale(k,k);CABIN[fi]();g.restore()};
