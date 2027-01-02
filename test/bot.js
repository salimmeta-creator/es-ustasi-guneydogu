// otomatik oyuncu: her saha kazanılabilir mi?  node test/bot.js [v|s|h] [kule no 0-4]
const fs=require('fs'),src=fs.readFileSync(__dirname+'/../src/model.js','utf8');
const M=new Function(src+';return{FIELDS,newWell,step,test,treat,order,prepare,transfer,shutIn,kill,canKill,killMW,props,form,vol,stars,ecd,ream,fix,runCasing,perforate,produce,prog,compliance,wait,choose,steer,planned,planDays,sidetrack,abandon,rescue,RESC,thaw,rigFit,spud,setBop,buy,STK,HSEC,idle,mixLack,prepLeft,reamAll}')();
const{FIELDS,RESC,STK,HSEC,props,vol,prog,form,ecd}=M,mode=process.argv[2]||'v',rigA=process.argv[3];
for(let fi=0;fi<FIELDS.length;fi++)for(const lazy of[false,true,false,false,false]){
 if(rigA!==undefined&&M.rigFit(fi,+rigA)==='no')continue;
 const s=rigA===undefined?M.newWell(fi,0):M.newWell(fi,0,+rigA);let n=0,last=0,worst=100;
 // işlemlerden geçen kuyu saatini gerçek saniyeye çevirip siparişleri ilerletir
 const sync=()=>{M.wait(s,(s.t-last)*HSEC);last=s.t},pause=()=>{M.idle(s,.4);M.wait(s,1);last=s.t};
 const stock=()=>{for(const k in STK){const need={bar:45,p:8,s:8,l:80,g:40,c:80}[k];if(s.stk[k]<need)M.buy(s,k,k==='bar'||s.stk[k]<need/2?2:1)||M.buy(s,k,1)||M.buy(s,k,0)}if(s.die<300)M.order(s,'die');if(s.brine<150)M.order(s,'brine');if(!s.res||vol(s.res)<550)M.prepare(s)};
 const weigh=()=>{let i=0;while(props(s.a).mw<M.killMW(s)&&i++<40&&!s.over){if(!M.treat(s,'bar')){M.buy(s,'bar',2);pause()}sync()}};
 while(!s.over&&n++<40000){sync();worst=Math.min(worst,props(s.a).es);
  if(s.phase==='collapsed'){if(Object.keys(RESC).some(k=>M.rescue(s,k)))continue;if(s.holes.length>1)M.abandon(s);else M.sidetrack(s);continue}
  if(!s.spud){stock();if(M.spud(s).length)pause();continue}
  if(s.kick){if(!lazy)M.shutIn(s);if(s.frozen)M.thaw(s);weigh();M.kill(s);pause();continue}
  if(s.frozen){M.thaw(s);pause();continue}
  if(s.cased&&!s.bop&&!lazy)M.setBop(s);
  if(s.stuck){M.fix(s,lazy?'jar':{pack:'circ',mech:'jar',diff:'pill'}[s.stuck]);continue}
  if(s.phase==='casing'){for(let i=0;i<9&&(M.prepLeft(s)?.rm||s.drag>50);i++)M.ream(s);for(let i=0;i<9&&(M.prepLeft(s)?.sh||s.cut>(lazy?25:10)||(!lazy&&s.caving>10));i++){s.flow=2;M.treat(s,'sh')}if(s.reamAll)M.reamAll(s);M.runCasing(s);continue}
  if(s.phase==='dir'){M.choose(s,mode);continue}
  if(s.phase){M.perforate(s);M.produce(s);continue}
  stock();
  if(!lazy){if(!s.tested)M.test(s);if(s.dir&&s.dev>40)M.steer(s);if(s.drag>60)M.ream(s);s.flow=s.cut>20?2:1;
   while(vol(s.a)<550&&M.transfer(s)){}
   if(vol(s.a)<420&&!M.treat(s,'o')){pause();continue}
   let miss=false;for(let i=0;i<30&&!s.over&&!s.kick;i++){const p=props(s.a),o=p.owr*100,R=prog(s),f=form(s);let k=null;
    if(p.mw<R.mw[0]+.05)k='bar';else if(o<R.owr[0]+.3)k='o';else if(o>R.owr[1]-.3)k='w';else if(p.mw>R.mw[1]||ecd(s)>f.fg-.05)k=o<(R.owr[0]+R.owr[1])/2?'o':'w';
    else if(p.es<R.es+60)k=p.S<5?'s':p.P<9?'p':p.L<3.5?'l':p.S<9?'s':'sh';
    else if(p.L<3)k='l';else if(p.yp<16)k='g';else if(p.sf>.07)k='cen';else if(f.vug&&p.C<4)k='c';else if(s.cut>30||s.caving>30||s.a.mix<.75)k='sh';
    if(!k)break;if(vol(s.a)>960&&k!=='sh'&&k!=='cen')break;if(!M.treat(s,k)){miss=k==='bar';break}}
   if(miss){pause();continue}
  }else if(vol(s.a)<=310&&!M.transfer(s)&&!M.treat(s,'o')){pause();continue}
  if(s.kick||s.over)continue;M.step(s)}
 const p=props(s.a);console.log(FIELDS[fi].lv,lazy?'tedbirsiz':'dikkatli',s.over,'d',Math.round(s.d),'sağlık',Math.round(s.health),'güven',s.trust,'gün',(s.t/24).toFixed(1)+'/'+M.planDays(s),'maliyet/bütçe',(s.cost/M.planned(s)).toFixed(2),'npt',Math.round(s.npt),'yıldız',M.stars(s),'uyum',M.compliance(s),JSON.stringify(Object.fromEntries(Object.entries(s.ev).map(([k,v])=>[k,Math.round(v)]))),'mw',p.mw.toFixed(1),'es',Math.round(p.es),'en düşük es',Math.round(worst))}
