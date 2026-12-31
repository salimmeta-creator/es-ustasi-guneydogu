// otomatik oyuncu: her saha kazanılabilir mi?
const fs=require('fs');const src=fs.readFileSync(__dirname+'/../src/model.js','utf8');
const api=new Function(src+';return{FIELDS,newWell,step,test,treat,order,prepare,transfer,shutIn,kill,killMW,props,form,windowOf,vol,stars,ecd,ream,fix,runCasing,perforate,produce,prog,compliance,wait,choose,steer,estimate,planned,sidetrack,abandon,rescue,RESC,thaw,rigFit}')();
const{FIELDS,newWell,step,treat,order,prepare,transfer,shutIn,kill,killMW,props,form,windowOf,vol,stars,ecd,ream,fix,runCasing,perforate,produce,prog,compliance,wait,choose,steer,estimate,planned,sidetrack,abandon,rescue,RESC,thaw}=api;const mode=process.argv[2]||'v',rigA=process.argv[3];
for(let fi=0;fi<FIELDS.length;fi++)for(const lazy of[false,true,false,false,false]){const s=rigA===undefined?newWell(fi,0):newWell(fi,0,+rigA);if(rigA!==undefined&&api.rigFit(fi,+rigA)==='no')continue;let n=0;
 while(!s.over&&n++<4000){if(s.phase==='collapsed'){if(Object.keys(RESC).some(k=>rescue(s,k)))continue;if(s.holes.length>1)abandon(s);else sidetrack(s);continue}if(s.kick&&!s.shut&&!lazy)shutIn(s);if(s.frozen&&(!s.kick||s.shut)){thaw(s);wait(s,5);continue}if(!lazy){
  if(s.stuck){fix(s,{pack:'circ',mech:'jar',diff:'pill'}[s.stuck]);continue}
  if(s.phase==='casing'){for(let i=0;s.drag>50&&i<3;i++)ream(s);for(let i=0;s.cut>25&&i<6;i++){s.flow=2;treat(s,'sh')}runCasing(s);continue}if(s.phase==='dir'){choose(s,mode);continue}if(s.phase){perforate(s);produce(s);continue}
  if(s.dir&&s.dev>40)steer(s);
  if(s.drag>60)ream(s);s.flow=s.cut>20?2:1;
  if(s.die<150)order(s,'die');if(s.brine<60)order(s,'brine');
  if(!s.res||vol(s.res)<150)prepare(s);
  let g=0;while(vol(s.a)<550&&g++<6&&(transfer(s)||treat(s,'o'))){}
  const f=form(s),R=prog(s);
  for(let i=0;i<30;i++){const p=props(s.a),o=p.owr*100;let k=null;
   if(p.mw<R.mw[0]+.05)k='bar';else if(o<R.owr[0]+.3)k='o';else if(o>R.owr[1]-.3)k='w';else if(p.mw>R.mw[1]||ecd(s)>f.fg-.05)k=o<(R.owr[0]+R.owr[1])/2?'o':'w';
   else if(p.es<R.es+60)k=p.S<5?'s':p.P<9?'p':p.L<3.5?'l':p.S<9?'s':'sh';
   else if(p.L<3)k='l';else if(p.yp<16)k='g';else if(p.sf>.07)k='cen';else if(f.vug&&p.C<4)k='c';else if(s.cut>30||s.caving>30||s.a.mix<.75)k='sh';
   if(!k||!treat(s,k))break}
  if(s.kick){if(!s.shut)shutIn(s);let i=0;while(!kill(s)&&i++<20)treat(s,'bar')}
 }else if(s.stuck){fix(s,'jar')}else if(s.kick){if(!s.shut)shutIn(s);let i=0;while(!kill(s)&&i++<20)treat(s,'bar')}
 else if(vol(s.a)<=310){order(s,'die');if(!treat(s,'o'))api.FIELDS&&prepare(s),transfer(s)}
  if(lazy&&s.phase){choose(s,mode);if(runCasing(s)){ream(s);treat(s,'sh');treat(s,'sh')}perforate(s);produce(s)}
  const t0=s.t;step(s);wait(s,(s.t-t0)*10+1)}
 const p=props(s.a);console.log(FIELDS[fi].lv,lazy?'tedbirsiz':'dikkatli',s.over,'d',s.d,'sağlık',Math.round(s.health),'maliyet',Math.round(s.cost),'gün',(s.t/24).toFixed(1),'yıldız',stars(s),'uyum',compliance(s),JSON.stringify(s.ev),'bütçe',planned(s),'üretim',s.rate0,'MD',Math.round(s.md),'mw',p.mw.toFixed(1),'es',Math.round(p.es))}
