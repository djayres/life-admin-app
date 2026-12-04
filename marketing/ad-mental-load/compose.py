import json,sys,subprocess,os,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter
W,H,FPS=1080,1920,30
R='/home/claude/rec/'
D='/usr/share/fonts/opentype/inter/'
def F(n,s): return ImageFont.truetype(D+n,s)
def lora(s):
    f=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/Lora-Italic-Variable.ttf',s)
    try: f.set_variation_by_axes([500])
    except Exception: pass
    return f
INK=(17,17,17); GREY=(138,138,138); BG=(244,242,238); TEAL=(15,181,174)
def ease(k): k=max(0,min(1,k)); return 1-(1-k)**3
m=json.load(open(R+'frames.json')); FR=m['frames']; T0=m['t0wall']; MK={k:v-T0 for k,v in m['marks']}
_cache={}
def src(t):
    best=FR[0][1]
    lo,hi=0,len(FR)-1
    for tt,i in FR:
        if tt<=t: best=i
        else: break
    if best not in _cache:
        if len(_cache)>8: _cache.clear()
        _cache[best]=Image.open(R+f'frames/{best:05d}.jpg').convert('RGB')
    return _cache[best]
# ---------- app timeline: (src_start, src_end, speed, caption line1, line2)
SEG=[(0.0,MK['days'],1.0,"Light admin.","Just what’s next."),
     (MK['days'],MK['deep'],1.0,"Nativity. Parties. Concerts.","All the little things."),
     (MK['deep'],MK['share'],1.3,"Deep admin.","Every date, in one place."),
     (MK['share'],MK['accept'],1.25,"Share the load.","Hand the nativity to Jo."),
     (MK['accept'],MK['costs'],1.0,"Jo’s got it.","One less thing on your mind."),
     (MK['costs'],MK['end']-0.2,1.4,"Bills and renewals too.","Quietly sorted.")]
APP=[];t=0
for a,b,s,l1,l2 in SEG:
    d=(b-a)/s; APP.append((t,t+d,a,s,l1,l2)); t+=d
APPDUR=t
# phone geometry
SW=620; SH=round(SW*1688/780); BZ=14; PX=(W-SW)//2; PY=430; RAD=64
mask=Image.new('L',(SW,SH),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,SW-1,SH-1),RAD,fill=255)
shadow=Image.new('L',(W,H),0); ImageDraw.Draw(shadow).rounded_rectangle((PX-BZ+10,PY-BZ+30,PX+SW+BZ-10,PY+SH+BZ+30),RAD+BZ,fill=120); shadow=shadow.filter(ImageFilter.GaussianBlur(40))
base=Image.new('RGB',(W,H),BG); base.paste((190,185,178),(0,0),shadow)
ImageDraw.Draw(base).rounded_rectangle((PX-BZ,PY-BZ,PX+SW+BZ,PY+SH+BZ),RAD+BZ,fill=(20,20,20))
def text_c(d,y,s,f,fill,x=None):
    w=d.textlength(s,font=f); d.text(((W-w)/2 if x is None else x,y),s,font=f,fill=fill)
def caption_layer(l1,l2):
    im=Image.new('RGBA',(W,300),(0,0,0,0)); d=ImageDraw.Draw(im)
    f1=F('InterDisplay-Regular.otf',72); f2=F('InterDisplay-Light.otf',58)
    text_c(d,40,l1,f1,INK+(255,)); text_c(d,138,l2,f2,GREY+(255,))
    return im
_cap={}
def cap(l1,l2):
    k=(l1,l2)
    if k not in _cap: _cap[k]=caption_layer(l1,l2)
    return _cap[k]
def app_frame(t):
    seg=next((s for s in APP if s[0]<=t<s[1]),APP[-1])
    st=seg[2]+(t-seg[0])*seg[3]
    im=base.copy()
    scr=src(st).resize((SW,SH),Image.LANCZOS)
    im.paste(scr,(PX,PY),mask)
    # caption: fade/slide in when caption text changes
    l1,l2=seg[4],seg[5]
    cstart=seg[0]
    for s in reversed(APP):
        if s[0]<=seg[0] and (s[4],s[5])==(l1,l2): cstart=s[0]
        elif s[0]<seg[0]: break
    k=ease((t-cstart)/0.45)
    c=cap(l1,l2); a=c.getchannel('A').point(lambda v:int(v*k)); c2=c.copy(); c2.putalpha(a)
    im.paste(c2,(0,int(150+30*(1-k))),c2)
    # intro: phone rises in
    if t<0.5:
        e=ease(t/0.5); bg=Image.new('RGB',(W,H),BG)
        sc=0.9+0.1*e; sm=im.resize((int(W*sc),int(H*sc)),Image.LANCZOS)
        bg.paste(sm,((W-sm.width)//2,(H-sm.height)//2+int(80*(1-e))))
        im=Image.blend(Image.new('RGB',(W,H),BG),bg,e)
    return im
# ---------- hook
hero=Image.open(R+'site/hero.webp').convert('RGB')
HS=H*1.0/hero.height
def hook_frame(t,dur=3.8):
    z=1.0+0.08*(t/dur); s=HS*z*1.02
    hw,hh=int(hero.width*s),int(hero.height*s)
    big=hero.resize((hw,hh),Image.LANCZOS)
    cx=int(hw*0.5)
    x0=cx-W//2; y0=(hh-H)//2+int(hh*0.0)
    im=big.crop((x0,y0,x0+W,y0+H))
    g=Image.new('L',(W,H),0); dg=ImageDraw.Draw(g)
    for y in range(H): 
        v=int(min(1,max(0,(y-H*0.5)/(H*0.28)))*215); dg.line((0,y,W,y),fill=v)
    im.paste((10,30,34),(0,0),g)
    d=ImageDraw.Draw(im)
    if t<2.1:
        k1=ease((t-0.15)/0.45); k2=ease((t-0.55)/0.5)
        lay=Image.new('RGBA',(W,H),(0,0,0,0)); dl=ImageDraw.Draw(lay)
        text_c(dl,1390+int(30*(1-k1)),"Carrying the",F('InterDisplay-Light.otf',78),(255,255,255,int(255*k1)))
        text_c(dl,1485+int(30*(1-k2)),"mental load?",lora(150),(255,255,255,int(255*k2)))
        im.paste(lay,(0,0),lay)
    else:
        tt=t-2.1; k1=ease(tt/0.4); k2=ease((tt-0.35)/0.45)
        lay=Image.new('RGBA',(W,H),(0,0,0,0)); dl=ImageDraw.Draw(lay)
        text_c(dl,1410+int(30*(1-k1)),"Hand it over.",lora(150),(255,255,255,int(255*k1)))
        text_c(dl,1600+int(30*(1-k2)),"Life Admin shares it out.",F('InterDisplay-Light.otf',58),(255,255,255,int(235*k2)))
        im.paste(lay,(0,0),lay)
    return im
# ---------- end card
icon=Image.open(R+'site/logo-tile.webp').convert('RGBA').resize((240,240),Image.LANCZOS)
im_=Image.new('L',(240,240),0); ImageDraw.Draw(im_).rounded_rectangle((0,0,239,239),56,fill=255)
def end_frame(t,last):
    im=Image.new('RGB',(W,H),(255,255,255)); d=ImageDraw.Draw(im)
    lay=Image.new('RGBA',(W,H),(0,0,0,0)); dl=ImageDraw.Draw(lay)
    def a(t0): return ease((t-t0)/0.45)
    k=a(0.2); ic=icon.copy(); ic.putalpha(im_.point(lambda v:int(v*k)))
    lay.paste(ic,((W-240)//2,470+int(30*(1-k))),ic)
    k=a(0.45); text_c(dl,800+int(30*(1-k)),"We’ve got you.",F('InterDisplay-Regular.otf',104),INK+(int(255*k),))
    k=a(0.75); text_c(dl,960+int(30*(1-k)),"School plays, birthdays, bills.",F('InterDisplay-Light.otf',54),GREY+(int(255*k),))
    text_c(dl,1030+int(30*(1-k)),"Share the mental load.",F('InterDisplay-Light.otf',54),GREY+(int(255*k),))
    k=a(1.15)
    bw,bh=520,110; bx=(W-bw)//2; by=1200+int(30*(1-k))
    dl.rounded_rectangle((bx,by,bx+bw,by+bh),55,fill=(17,17,17,int(255*k)))
    text_c(dl,by+28,"Life Admin · Free",F('InterDisplay-Medium.otf',46),(255,255,255,int(255*k)))
    text_c(dl,by+150,"wearelifeadmin.com",F('InterDisplay-Light.otf',44),INK+(int(255*k),))
    im.paste(lay,(0,0),lay)
    if t<0.4 and last is not None: im=Image.blend(last,im,ease(t/0.4))
    return im
def render(name,dur,fn):
    tmp=R+f'out/{name}.tmp.mp4'
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r',str(FPS),tmp],stdin=subprocess.PIPE)
    n=round(dur*FPS)
    for i in range(n): p.stdin.write(fn(i/FPS).tobytes())
    p.stdin.close(); assert p.wait()==0; os.rename(tmp,R+f'out/{name}.mp4')
if __name__=='__main__':
    if sys.argv[1]=='stills':
        hook_frame(1.4).save(R+'p_hook1.jpg',quality=85); hook_frame(3.2).save(R+'p_hook2.jpg',quality=85)
        for tt in [1.0,6.0,12.5,20.0,24.0]: app_frame(tt).save(R+f'p_app{tt}.jpg',quality=85)
        end_frame(2.5,None).save(R+'p_end.jpg',quality=85); print('app dur',APPDUR)
    else:
        render('s1_hook',3.8,hook_frame)
        render('s2_app',APPDUR,app_frame)
        last=app_frame(APPDUR-1/FPS)
        render('s3_end',3.4,lambda t:end_frame(t,last))
