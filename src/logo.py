# Logo çizimi: Barlow Condensed Black Italic (SIL OFL) harflerinden vektör yol üretir, src/logo.js yazar.
# Kullanım: python3 src/logo.py <woff2 klasörü>   (gerekli: fonttools, brotli)
import sys,os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
d=sys.argv[1]
F=[TTFont(os.path.join(d,f'barlow-condensed-{n}-900-italic.woff2')) for n in('latin','latin-ext')]
def text(s,size,x,y,sp=0):
    out='';pos={}
    for ch in s:
        f=next(f for f in F if ord(ch) in f.getBestCmap());g=f.getBestCmap()[ord(ch)];k=size/f['head'].unitsPerEm
        gs=f.getGlyphSet();p=SVGPathPen(gs,ntos=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.'));r=DecomposingRecordingPen(gs);gs[g].draw(r);r.replay(TransformPen(p,(k,0,0,-k,x,y)));out+=p.getCommands();w=f['hmtx'][g][0]*k;pos[ch]=(x,w);x+=w+sp
    return out,x-sp,pos
S,sx,pos=text('SPUD',190,16,158,3)
G,gx,_=text('GÜNEYDOĞU',50,0,0,7.5)
ux,uw=pos['U'];cx=ux+uw*.5
W=sx+34
G,gx,_=text('GÜNEYDOĞU',50,0,0,7.5)
G,_,_=text('GÜNEYDOĞU',50,(W-gx)/2-8,213,7.5)
H1,hx,_=text('SPUD',44,4,38,.5)
H2,h2x,_=text('GÜNEYDOĞU',23,hx+17,31,1.6)
import base64
EM=base64.b64encode(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'icon.svg'),'rb').read()).decode()
js=f'''// src/logo.py üretir, elle düzenleme
const LOGO=(()=>{{const S="{S}",G="{G}",id='lg',cx={cx:.1f},W={W:.0f};
const derrick=`<g stroke="#1b0d06" stroke-linecap="round" fill="none"><path d="M${{cx-15}} 24L${{cx-3.5}} -38M${{cx+27}} 24L${{cx+15.5}} -38" stroke-width="5.5"/><path d="M${{cx-13}} 12L${{cx+21}} -6L${{cx-7}} -22L${{cx+16}} -36M${{cx+25}} 12L${{cx-9}} -6L${{cx+19}} -22L${{cx-4}} -36" stroke-width="3"/><path d="M${{cx-6}} -39H${{cx+18}}" stroke-width="7"/></g>`;
return{{
big:`<svg viewBox="-4 -46 ${{W+8}} 282" role="img" aria-label="Spud: Güneydoğu"><defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf5"/><stop offset=".49" stop-color="#ffdf9a"/><stop offset=".5" stop-color="#ff9a2e"/><stop offset="1" stop-color="#e3470f"/></linearGradient><linearGradient id="lg2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0e2f3e"/><stop offset=".5" stop-color="#17627a"/><stop offset="1" stop-color="#0e2f3e"/></linearGradient></defs>
<g stroke-linejoin="round">${{derrick.replaceAll('#1b0d06','#fff6e2')}}
<path d="${{S}}" transform="translate(7 9)" fill="#1b0d06" stroke="#1b0d06" stroke-width="17"/><path d="${{S}}" fill="#1b0d06" stroke="#1b0d06" stroke-width="15"/><path d="${{S}}" fill="none" stroke="#fff6e2" stroke-width="5"/><path d="${{S}}" fill="url(#lg1)"/>
<path d="M14 172H${{W}}L${{W-13}} 224H1Z" fill="url(#lg2)" stroke="#1b0d06" stroke-width="7"/><path d="M18 176.5H${{W-5}}" stroke="#6fd3ea" stroke-width="2" opacity=".8"/><path d="${{G}}" fill="#fff"/></g></svg>`,
small:`<svg viewBox="0 0 {h2x+14:.0f} 46" role="img" aria-label="Spud: Güneydoğu"><g stroke-linejoin="round"><path d="M{hx+9:.0f} 10H{h2x+13:.0f}L{h2x+7:.0f} 37H{hx+2:.0f}Z" fill="#0e3a4b"/><path d="{H1}" fill="#1b0d06" stroke="#1b0d06" stroke-width="6.5"/><path d="{H1}" fill="#ffe3a6"/><path d="{H2}" fill="#fff"/></g></svg>`}}}})();
const EMBLEM='data:image/svg+xml;base64,{EM}';
for(const e of document.querySelectorAll('[data-emblem]'))e.src=EMBLEM;
for(const e of document.querySelectorAll('[data-logo]'))e.innerHTML=LOGO[e.dataset.logo];
'''
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'logo.js'),'w').write(js);print(len(js),W,cx)
