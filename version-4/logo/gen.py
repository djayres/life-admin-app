from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f=TTFont('/tmp/mf/package/files/montserrat-latin-800-normal.woff')
gs=f.getGlyphSet();cmap=f.getBestCmap();upm=f['head'].unitsPerEm
def word(text,size,cx,baseline,track):
    s=size/upm;names=[cmap[ord(c)] for c in text];adv=[gs[n].width*s for n in names];tr=track*size
    x=cx-(sum(adv)+tr*(len(text)-1))/2;d=''
    for n,a in zip(names,adv):
        pen=SVGPathPen(gs);gs[n].draw(TransformPen(pen,(s,0,0,-s,x,baseline)));d+=pen.getCommands();x+=a+tr
    return d
life=word("LIFE",50,256,243,0.14);admin=word("ADMIN",50,256,299,0.08)
rays=''.join(f'<rect x="252.5" y="{40 if i%3==0 else 52}" width="7" height="{70 if i%3==0 else 54}" rx="3.5" fill="#fff" opacity="{1 if i%3==0 else .8}" transform="rotate({i*10} 256 256)"/>' for i in range(36))
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<defs><radialGradient id="la-bg" cx="0.5" cy="0.5" r="0.72"><stop offset="0" stop-color="#9be22d"/><stop offset="0.32" stop-color="#4cc13a"/><stop offset="0.68" stop-color="#14873f"/><stop offset="1" stop-color="#033a1c"/></radialGradient>
<radialGradient id="la-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#e6ff7a" stop-opacity="0.55"/><stop offset="0.55" stop-color="#b8f046" stop-opacity="0.18"/><stop offset="1" stop-color="#b8f046" stop-opacity="0"/></radialGradient></defs>
<rect class="la-tile" width="512" height="512" rx="116" fill="url(#la-bg)"/><rect class="la-tile" width="512" height="512" rx="116" fill="url(#la-glow)"/>
<g class="la-sun"><g>{rays}</g>
<circle cx="256" cy="256" r="128" fill="#fff"/>
<path d="{life}" fill="#064d27"/><path d="{admin}" fill="#064d27"/>
<path d="M210 320 Q256 368 302 320" fill="none" stroke="#1f9a45" stroke-width="11" stroke-linecap="round"/></g>
</svg>'''
open('logo2.svg','w').write(svg)
