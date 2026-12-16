import sys,re
for p in sys.argv[1:]:
    s=open(p,encoding='utf8').read()
    a=s.index("/* green tabs -> yellow */");b=s.index("/* round chevron arrows (EE style) */")
    s=s[:a]+'/* To check tab and Share list chip keep their original green (yellow tried and dropped, 16 Dec) */\nnav button[data-i="2"],nav button[data-i="2"][aria-selected=true]{background:#0fb5ae!important;color:#fff!important}\n'+s[b:]
    s=s.replace(";--yel:#f3ee1c","")
    open(p,'w',encoding='utf8').write(s);print(p,s.count("yel"))
