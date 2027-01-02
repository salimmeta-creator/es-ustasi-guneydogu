// hi-vis, SPP, ECD kaçağı, çözümler ve pack-off zinciri (yalnız model)
const fs=require('fs'),M=new Function(fs.readFileSync(__dirname+'/../src/model.js','utf8')+';return{FIELDS,newWell,mud,props,spp,sppRef,ecd,treat,transfer,prepare,step,fix,form,overECD,prog,vol,rigOf,idle,RIGS,sppOf,pumpCheck}')(),{props,spp,sppRef,ecd}=M;
const ok=(n,c,x='')=>{console.log(c?'✓':'✗ HATA',n,x);if(!c)process.exitCode=1};
const well=(fi,d,cased,mw)=>{const s=M.newWell(fi,0);Object.assign(s,{spud:true,d,md:d,cased,tested:true,dayT:0});s.a=M.mud(700,mw??M.prog(s).mw[0]+.3,(M.prog(s).owr[0]+1.5)/100);s.stk.g=800;return s};
const P=s=>{const p=props(s.a);return`SPP ${spp(s)} ECD ${ecd(s).toFixed(2)} YP ${p.yp.toFixed(1)} MW ${p.mw.toFixed(2)} OWR ${(p.owr*100).toFixed(1)}`};
Math.random=()=>.5;
for(let fi=0;fi<7;fi++){const F=M.FIELDS[fi];for(const r of[M.newWell(fi,0).rig])for(const[to]of F.sec){const s=well(fi,to-10,0);s.rig=r;s.flow=2;console.log(F.lv,to,'yüksek debi',P(s),'sınır',M.rigOf(s).psi,'çatlatma',M.form(s).fg);if(spp(s)>M.rigOf(s).psi)ok('pompa sınırı',false)}}
const s=well(3,2600,2200);console.log('başlangıç',P(s),'fg',M.form(s).fg);const a0=spp(s),y0=props(s.a).yp;M.treat(s,'hv');ok('1 pil reolojiyi bozmaz',props(s.a).yp-y0<.6,P(s));M.treat(s,'hv');ok('2. pil reoloji ve SPP artırır',props(s.a).yp>y0+3&&spp(s)>a0+80,P(s));
let n=2;while(!(M.overECD(s)>0)&&n<12){M.treat(s,'hv');n++;console.log(n+'. pil',P(s))}ok('devam edince ECD aşılır, kaçak başlar',s.loss>3&&n<9,n+' pil');
const v=M.vol(s.a);M.idle(s,1);ok('kaçakta tank düşer',M.vol(s.a)<v,(v-M.vol(s.a)).toFixed(0)+' bbl/sa');
const c=(n,f)=>{const q=structuredClone(s),p=props(q.a),x=spp(q);f(q);const r=props(q.a);console.log('  ',n,'SPP',x,'→',spp(q),'YP',p.yp.toFixed(1),'→',r.yp.toFixed(1),'MW',p.mw.toFixed(2),'→',r.mw.toFixed(2),'OWR',(p.owr*100).toFixed(1),'→',(r.owr*100).toFixed(1));ok(n+' SPP düşürür',spp(q)<x);return[p,r]};
c('debi düşür',q=>{q.flow=0});let[p,r]=c('dizel',q=>{M.treat(q,'o');M.treat(q,'o')});ok('dizel OWR yükseltir',r.owr>p.owr);[p,r]=c('santrifüj',q=>M.treat(q,'cen'));ok('santrifüj ağırlık düşürür',r.mw<p.mw);[p,r]=c('yeni çamur',q=>{q.a=structuredClone(q.a);const k=700/M.vol(q.a);q.res=M.mud(300,M.prog(q).mw[0]+.15,.82);M.transfer(q);M.transfer(q)});ok('yeni çamur ağırlık ve reoloji düşürür',r.mw<p.mw&&r.yp<p.yp);
const go=(rop,flow,act)=>{const q=well(1,930,900);q.rop=rop;q.flow=flow;q.stk.g=800;for(let i=0;i<60&&!q.stuck&&q.d<1400;i++){M.step(q,()=>.5);q.a=M.mud(700,10.3,.79);q.drag=0;q.kick=q.frozen=false;if(act&&q.cut>20)act(q);}return q};
let q=go(2,0);ok('hızlı + düşük debi pack-off yapar',q.stuck==='pack',Math.round(q.d)+' m SPP '+spp(q));
const q2=structuredClone(q);M.fix(q,'circ',()=>.5);ok('sirkülasyon açar',!q.stuck);M.fix(q2,'hv',()=>.5);ok('hi-vis açar',!q2.stuck);
ok('hızlı + yüksek debi pack-off yapmaz',go(2,2).stuck!=='pack');ok('hızlı + düşük debi, sirkülasyonla önlenir',go(2,0,z=>M.treat(z,'sh')).stuck!=='pack');ok('hi-vis ile önlenir',go(2,0,z=>M.treat(z,'hv')).stuck!=='pack');ok('yavaş + düşük debi pack-off yapmaz',go(0,0).stuck!=='pack');
