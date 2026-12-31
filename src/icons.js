// Giriş ekranı simgeleri (64x64, elle çizilmiş SVG)
const svg=x=>`<svg class="ic" viewBox="0 0 64 64" aria-hidden="true">${x}</svg>`;
const K='stroke="#1f0f09" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const FICON=[
 // Batman: at başı pompa ve petrol damlası
 ['#ffd45e','#c98a00',`<rect width="64" height="64" fill="#9ed4ee"/><circle cx="51" cy="13" r="7" fill="#fff3b0"/><path d="M0 48q32-8 64 0v16H0z" fill="#d9a94e"/><path d="M0 56h64v8H0z" fill="#b98532"/>
 <path d="M29 26l-9 26h20z" fill="#d3122a" ${K}/><path d="M26 41h9" ${K}/><path d="M10 29l40-11 2 6-40 11z" fill="#f04a3a" ${K}/><path d="M48 14q10 1 9 14l-6 0z" fill="#d3122a" ${K}/><path d="M54 28v24" ${K}/><circle cx="12" cy="36" r="6" fill="#5b3a24" ${K}/><path d="M49 52h11" ${K} stroke-width="4"/><circle cx="30" cy="25" r="3" fill="#ffd45e" ${K}/>`],
 // Adıyaman: Nemrut heykel başı
 ['#ffc49a','#c0652a',`<rect width="64" height="64" fill="#ffb27a"/><circle cx="48" cy="18" r="10" fill="#ffe08a"/><path d="M0 50L30 20l34 32v12H0z" fill="#c98e5e"/><path d="M0 54h64v10H0z" fill="#9a6338"/>
 <path d="M21 24L32 5l11 19z" fill="#e9dcc6" ${K}/><path d="M19 24h26v18q0 14-13 16-13-2-13-16z" fill="#f4ead8" ${K}/><path d="M36 24h9v18q0 14-13 16 6-6 6-16z" fill="#d3c2a4"/><path d="M19 24h26" ${K}/><path d="M23 31h6M35 31h6" ${K}/><circle cx="26" cy="35" r="1.8"/><circle cx="38" cy="35" r="1.8"/><path d="M32 33v8h-3M28 46q4 3 8 0" fill="none" ${K}/>`],
 // Diyarbakır: surlar ve karpuz
 ['#b9e59a','#4f8f2d',`<rect width="64" height="64" fill="#bfe6f5"/><path d="M0 50h64v14H0z" fill="#8fbf5a"/><path d="M2 28h6v5h6v-5h6v5h24v-5h6v5h6v-5h6v26H2z" fill="#4c4a50" ${K}/><path d="M18 16h5v5h6v-5h6v5h6v-5h5v38H18z" fill="#6a676f" ${K}/><path d="M26 54V41q6-9 12 0v13z" fill="#241a18" ${K}/><path d="M22 29h7M34 34h8M6 41h7M50 40h7M50 47h6" stroke="#8f8b95" stroke-width="2"/>
 <path d="M38 47h24q-1 14-12 14T38 47z" fill="#2f8f3a" ${K}/><path d="M41 47h18q-1 10-9 10t-9-10z" fill="#ff5260"/><path d="M46 50v2M50 52v2M54 50v2" ${K}/>`],
 // Şırnak / Gabar: dağda kule
 ['#a9d8f2','#2b7ea8',`<rect width="64" height="64" fill="#8fd0ef"/><path d="M-4 58L16 24l12 18 14-22 26 38z" fill="#5f7f63" ${K}/><path d="M42 20l26 38H50z" fill="#48644c"/><path d="M0 54h64v10H0z" fill="#8a6a45"/>
 <path d="M23 56L30 12h6l7 44" fill="none" ${K} stroke-width="3"/><path d="M28 24l10 9-13 10 16 11M38 24l-10 9 13 10-16 11M26 33h14M25 43h16" fill="none" ${K}/><path d="M28 8h10v6H28z" fill="#d3122a" ${K}/><path d="M18 55h30v5H18z" fill="#ffd45e" ${K}/><path d="M52 6q6 7 0 11-6-4 0-11z" fill="#ff7a1c" ${K}/>`],
 // Cizre: kırık fay blokları
 ['#e3c6f5','#7d4aa3',`<rect width="64" height="64" fill="#d9c2ee"/><path d="M4 18h25l-7 42H4z" fill="#e9b25c" ${K}/><path d="M4 30h23l-2 11H4z" fill="#a4602f"/><path d="M4 48h20l-2 12H4z" fill="#6c6473"/><path d="M4 18h25l-7 42H4z" fill="none" ${K}/>
 <path d="M37 8h23v52H29z" fill="#e9b25c" ${K}/><path d="M35 20h25v11H33z" fill="#a4602f"/><path d="M31 41h29v19H29z" fill="#6c6473"/><path d="M37 8h23v52H29z" fill="none" ${K}/><path d="M36 12l-9 20h7l-7 22 14-27h-7l6-15z" fill="#ffe34d" ${K}/>`],
 // Siirt HPHT: ateşli basınç göstergesi
 ['#ffb0a3','#b3261a',`<rect width="64" height="64" fill="#5a1713"/><path d="M32 2q4 9 13 14 14 12 13 27-2 19-26 19T6 43q0-11 8-19 1 6 6 7 0-18 12-29z" fill="#ff7a1c" ${K}/><path d="M32 18q18 12 17 28-2 13-17 13T15 46q0-8 6-13 9-5 11-15z" fill="#ffd045"/>
 <circle cx="32" cy="42" r="14" fill="#fff" ${K}/><path d="M22 46a10 10 0 0 1 15-12" fill="none" stroke="#2f9e4f" stroke-width="4"/><path d="M37 34a10 10 0 0 1 5 12" fill="none" stroke="#d3122a" stroke-width="4"/><path d="M32 43l7-5" ${K} stroke-width="3"/><circle cx="32" cy="43" r="3"/>`],
 // Hakkâri: karlı zirve ve soru işareti
 ['#cfe6ff','#4b74a8',`<rect width="64" height="64" fill="#7fb4e6"/><path d="M-4 60L22 14l12 20 8-12 26 38z" fill="#5c7394" ${K}/><path d="M22 14l12 20-6 26h20z" fill="#465a78"/><path d="M22 14l9 15-5 5-5-5-5 6-3-5zM42 22l9 13-5 1-4-4-5 3-3-1z" fill="#fff" ${K}/><path d="M0 57h64v7H0z" fill="#e8f3ff"/><circle cx="47" cy="44" r="14" fill="#ffd45e" ${K}/><path d="M42 40q0-6 5-6t5 5q0 3-5 6v2" fill="none" ${K} stroke-width="4"/><circle cx="47" cy="52" r="2.4"/><circle cx="10" cy="10" r="1.6" fill="#fff"/><circle cx="38" cy="8" r="1.6" fill="#fff"/><circle cx="56" cy="18" r="1.6" fill="#fff"/>`]];
const face=(bg,coat,hat,extra)=>`<rect width="64" height="64" fill="${bg}"/><path d="M8 66q0-18 24-18t24 18z" fill="${coat}" ${K}/><path d="M26 44h12v7q-6 5-12 0z" fill="#e0a27a" ${K}/><path d="M17 26h30v8q0 15-15 16-15-1-15-16z" fill="#f6c39c" ${K}/><path d="M15 26q0-18 17-18t17 18z" fill="${hat}" ${K}/><path d="M28 9q4-3 8 0v11h-8z" fill="#ffffff66" ${K}/><path d="M11 26h42" ${K} stroke-width="5"/><circle cx="26" cy="34" r="2.2"/><circle cx="38" cy="34" r="2.2"/>${extra}`;
const RICON=[
 // Junior: gülümseyen, yeşil baret, başparmak yukarı
 ['#c3efb0','#4a9a35',face('#a8e08c','#ff9c3c','#46b83f',`<path d="M26 40q6 6 12 0" fill="#fff" ${K}/><circle cx="21" cy="39" r="2.5" fill="#ff9d8a"/><circle cx="43" cy="39" r="2.5" fill="#ff9d8a"/><path d="M46 63V52l5-9q5 0 3 8h7v12z" fill="#f6c39c" ${K}/>`)],
 // Senior: gözlük, beyaz baret, kontrol listesi
 ['#ffe19a','#c78a10',face('#ffd06b','#2f6fa8','#ffffff',`<circle cx="26" cy="34" r="5" fill="#ffffff55" ${K}/><circle cx="38" cy="34" r="5" fill="#ffffff55" ${K}/><path d="M31 34h2M28 43h8" ${K}/><rect x="43" y="42" width="17" height="21" rx="2" fill="#fff" ${K}/><path d="M48 42h7" ${K} stroke-width="4"/><path d="M47 50l2 2 3-4M47 57l2 2 3-4M55 51h2M55 58h2" fill="none" ${K}/>`)],
 // Uzman: kır sakal, çatık kaş, büyüteç
 ['#ffb9b0','#b8322a',face('#ff9a8c','#3a3038','#d3122a',`<path d="M17 34q3 5 9 5 6-3 12 0 6 0 9-5v2q0 17-15 19-15-2-15-19z" fill="#e9e6e4" ${K}/><path d="M28 44q4-3 8 0" fill="none" ${K}/><path d="M21 29l8 3M43 29l-8 3" ${K} stroke-width="3"/><path d="M52 54l7 8" ${K} stroke-width="6"/><circle cx="47" cy="47" r="9" fill="#cdf1ffcc" ${K} stroke-width="3"/><path d="M42 46q1-4 5-4" fill="none" stroke="#fff" stroke-width="2"/>`)]];
const SHORT=['Batman','Adıyaman','Diyarbakır','Şırnak','Cizre','Siirt','Hakkâri'];
// kule simgesi: direk boyu, top drive / kelly ve motor sayısı gerçek seçime göre çizilir
const RIGC=(r,i)=>{const c=['#8a6440','#7d5a86','#2f7f85','#2468ad','#c02a25'][i],bg=['#e9d3bb','#e0cbe8','#bfe6e4','#bcdcf7','#ffc4ba'][i],y=r.st===3?5:18,H=52-y,x=q=>14-10*q;let l='';const n=r.st===3?4:3;
 for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,A=x(a),B=x(b),p=52-H*a,q=52-H*b;l+=`M${32-A} ${p}L${32+B} ${q}M${32+A} ${p}L${32-B} ${q}`}
 let e='';for(let j=0;j<Math.round(r.hp/500);j++)e+=`<rect x="${47+j%2*8}" y="${j>1?39:47}" width="7" height="7" rx="1" fill="#ffd45e" ${K}/>`;
 return[bg,c,`<rect width="64" height="64" fill="#a9d8f2"/><path d="M0 56h64v8H0z" fill="#c99a5c"/><path d="M18 52L28 ${y}h8l10 24" fill="none"/><path d="M18 52L28 ${y}h8L46 52${l}" fill="none" ${K} stroke-width="2.4"/>`+
 (r.td?`<path d="M28 ${y+4}V50M36 ${y+4}V50" stroke="#8b949b" stroke-width="1.6"/><rect x="25" y="${y+12}" width="14" height="14" rx="2" fill="${c}" ${K}/><path d="M28 ${y+17}h8" stroke="#ffd45e" stroke-width="3"/><path d="M32 ${y+26}V56" stroke="#eef2f4" stroke-width="4"/>`:`<rect x="28" y="${y+8}" width="8" height="6" fill="#d3122a" ${K}/><path d="M32 ${y+14}V52" ${K} stroke-width="6"/><path d="M32 ${y+15}V52" stroke="#e0b650" stroke-width="3"/><ellipse cx="32" cy="50" rx="10" ry="3" fill="#56636c" ${K}/>`)+
 `<path d="M12 52h40v5H12z" fill="${c}" ${K}/>${e}`]};
const tile=(a,i,on,t,d,off)=>`<button ${off?'disabled':''} data-i="${i}" aria-pressed="${on}" style="--c:${a[0]};--e:${a[1]}">${svg(a[2])}<span>${t}<small>${d}</small></span></button>`;
