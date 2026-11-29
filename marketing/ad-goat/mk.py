from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H=720,1280
D='/usr/share/fonts/opentype/inter/'
L=D+'InterDisplay-Light.otf'; R=D+'InterDisplay-Regular.otf'; M=D+'InterDisplay-Medium.otf'; BK=D+'InterDisplay-Black.otf'
LI='/usr/share/fonts/truetype/google-fonts/Lora-Italic-Variable.ttf'
def F(p,s): return ImageFont.truetype(p,s)
def lora(s):
    f=F(LI,s)
    try: f.set_variation_by_axes([500])
    except Exception: pass
    return f
GREEN='#0f3d24'
bg=Image.new('RGB',(W,H)); px=bg.load(); top=(255,179,71); bot=(236,72,153)
for y in range(H):
    k=y/H; c=tuple(int(top[i]+(bot[i]-top[i])*k) for i in range(3))
    for x in range(W): px[x,y]=c
g=Image.new('L',(W,H),0); ImageDraw.Draw(g).ellipse((150,60,570,480),fill=150); g=g.filter(ImageFilter.GaussianBlur(70)); bg.paste((255,224,140),(0,0),g)
bg.save('bg.png')
def layer(name,items):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    for y,t,f,fill in items:
        w=d.textlength(t,font=f); d.text(((W-w)/2,y),t,font=f,fill=fill)
    im.save(name)
# card A
layer('a1.png',[(470,'Time to sort',F(L,80),GREEN)])
layer('a2.png',[(570,'your life out.',lora(104),'#ffffff')])
# card B
layer('b1.png',[(330,'After all,',lora(58),'#ffffff')])
layer('b2.png',[(420,'2027 is the year of the',F(L,48),GREEN)])
layer('b3.png',[(485,'GOAT.',F(BK,220),GREEN)])
layer('b4.png',[(760,'Greatest  Of  All  Time',F(R,34),'#ffffff')])
# end
icon=Image.open('/home/claude/life-admin-app/docs/icon-512.png').convert('RGBA').resize((190,190))
m=Image.new('L',icon.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,189,189),44,fill=255)
e0=Image.new('RGBA',(W,H),(0,0,0,0)); sh=Image.new('L',(W,H),0); ImageDraw.Draw(sh).rounded_rectangle((265,215,455,405),44,fill=110); sh=sh.filter(ImageFilter.GaussianBlur(18))
e0.paste(Image.new('RGBA',(W,H),(120,30,60,255)),(0,0),sh); e0.paste(icon,(265,200),m); e0.save('e0.png')
layer('e1.png',[(470,'Get after it.',F(L,92),GREEN)])
layer('e2.png',[(580,'It’s free.',lora(120),'#ffffff')])
im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
d.rounded_rectangle((170,800,550,890),45,fill=GREEN); f=F(M,40); t='Download free'; w=d.textlength(t,font=f); d.text(((W-w)/2,822),t,font=f,fill='#fff')
f=F(R,30); t='Life Admin · Mental load, gone.'; w=d.textlength(t,font=f); d.text(((W-w)/2,930),t,font=f,fill='#ffffff')
im.save('e3.png')
