from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H=720,1280
L='/usr/share/fonts/opentype/inter/InterDisplay-Light.otf'
XL='/usr/share/fonts/opentype/inter/InterDisplay-ExtraLight.otf'
R='/usr/share/fonts/opentype/inter/InterDisplay-Regular.otf'
M='/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf'
LI='/usr/share/fonts/truetype/google-fonts/Lora-Italic-Variable.ttf'
def F(p,s): return ImageFont.truetype(p,s)
def lora(s,w=500):
    f=F(LI,s)
    try: f.set_variation_by_axes([w])
    except Exception: pass
    return f
def overlay(lines,y0,name,shadow=(15,61,36,200)):
    """lines: list of (text,font,fill,gap)"""
    txt=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(txt); y=y0
    for t,f,fill,gap in lines:
        w=d.textlength(t,font=f); d.text(((W-w)/2,y),t,font=f,fill=fill); y+=gap
    a=txt.split()[3]
    sh=Image.new('RGBA',(W,H),shadow); sh.putalpha(a.filter(ImageFilter.GaussianBlur(14)).point(lambda v:min(255,int(v*1.6))))
    out=Image.alpha_composite(Image.new('RGBA',(W,H),(0,0,0,0)),sh); out=Image.alpha_composite(out,txt); out.save(name)
overlay([('Life is',F(L,74),'#ffffff',86),('chaotic.',lora(100,500),'#ffffff',0)],120,'cap_chaos.png')
words=['Finances','Subscriptions','MOTs','Important dates','School runs','Kids’ clubs']
for i,wd in enumerate(words):
    overlay([(wd,lora(78,500),'#ffffff',0)],1010,f'w{i}.png')
overlay([('We’ve',F(L,70),'#ffffff',84),('got you.',lora(96,500),'#ffffff',0)],930,'wegot.png')
# end card
bg=Image.new('RGB',(W,H)); px=bg.load(); top=(255,179,71); bot=(236,72,153)
for y in range(H):
    k=y/H; c=tuple(int(top[i]+(bot[i]-top[i])*k) for i in range(3))
    for x in range(W): px[x,y]=c
g=Image.new('L',(W,H),0); ImageDraw.Draw(g).ellipse((170,90,550,470),fill=150); g=g.filter(ImageFilter.GaussianBlur(60)); bg.paste((255,224,140),(0,0),g)
icon=Image.open('/home/claude/life-admin-app/docs/icon-512.png').convert('RGBA').resize((200,200))
m=Image.new('L',icon.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,199,199),46,fill=255)
sh=Image.new('L',(W,H),0); ImageDraw.Draw(sh).rounded_rectangle((260,190,460,390),46,fill=110); sh=sh.filter(ImageFilter.GaussianBlur(18)); bg.paste((120,30,60),(0,0),sh)
bg.paste(icon,(260,175),m)
d=ImageDraw.Draw(bg)
def c(y,t,f,fill):
    w=d.textlength(t,font=f); d.text(((W-w)/2,y),t,font=f,fill=fill)
c(440,'Life admin',F(L,84),'#0f3d24')
c(535,'never felt',F(L,84),'#0f3d24')
c(625,'this good.',lora(104,500),'#ffffff')
c(790,'Finances · subscriptions · MOTs',F(R,32),'#ffffff')
c(838,'important dates · school and kids',F(R,32),'#ffffff')
d.rounded_rectangle((170,940,550,1030),45,fill='#0f3d24')
c(962,'Download free',F(M,40),'#ffffff')
c(1080,'We’ve got you.',lora(44,500),'#ffffff')
bg.save('endcard2.png')
