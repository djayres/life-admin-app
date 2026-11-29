exec(open('cards2.py').read().split('# end card')[0])
words=['Bills','Car insurance','Home insurance','Mortgage','Energy','Broadband','Gym memberships','Subscriptions','MOTs','Birthdays','School dates']
for i,wd in enumerate(words):
    overlay([(wd,lora(80,500),'#ffffff',0)],1010,f'x{i}.png')
bg=Image.new('RGB',(W,H)); px=bg.load(); top=(255,179,71); bot=(236,72,153)
for y in range(H):
    k=y/H; c=tuple(int(top[i]+(bot[i]-top[i])*k) for i in range(3))
    for x in range(W): px[x,y]=c
g=Image.new('L',(W,H),0); ImageDraw.Draw(g).ellipse((200,20,520,340),fill=150); g=g.filter(ImageFilter.GaussianBlur(55)); bg.paste((255,224,140),(0,0),g)
icon=Image.open('/home/claude/life-admin-app/docs/icon-512.png').convert('RGBA').resize((130,130))
m=Image.new('L',icon.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,129,129),30,fill=255)
bg.paste(icon,(295,70),m)
d=ImageDraw.Draw(bg)
def c(y,t,f,fill):
    w=d.textlength(t,font=f); d.text(((W-w)/2,y),t,font=f,fill=fill)
c(225,'Life admin never felt',F(L,50),'#0f3d24')
c(282,'this good.',lora(84,500),'#ffffff')
c(410,'Never let a bill slip past again.',F(R,33),'#0f3d24')
c(452,'We review your emails for renewals and due dates.',F(L,25),'#0f3d24')
c(492,'All of life’s renewals.',lora(40,500),'#ffffff')
chips=['Monthly expenses','Utility bills','Mortgage','Remortgage dates','Car insurance','Home insurance','Gym memberships','Energy','Broadband & mobile','Subscriptions','MOTs & car tax','Birthdays','School & kids’ clubs','Important dates']
f=F(R,26); y=560; row=[]; rows=[]; maxw=640
for t in chips:
    w=d.textlength(t,font=f)+40
    if sum(r[1] for r in row)+w+10*len(row)>maxw: rows.append(row); row=[]
    row.append((t,w))
rows.append(row)
n=0
for row in rows:
    tot=sum(r[1] for r in row)+10*(len(row)-1); x=(W-tot)/2
    for t,w in row:
        if n<K:
            d.rounded_rectangle((x,y,x+w,y+48),24,fill=(255,255,255),outline=None)
            d.text((x+20,y+9),t,font=f,fill='#0f3d24')
        n+=1; x+=w+10
    y+=60
y+=30
d.rounded_rectangle((170,y,550,y+90),45,fill='#0f3d24')
c(y+22,'Download free',F(M,40),'#ffffff')
c(y+120,'We’ve got you.',lora(46,500),'#ffffff')
bg.save(f'ed_{K:02d}.png')
