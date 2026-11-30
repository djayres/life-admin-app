# Builds build_tla.py from LA's build_standalone.py so TLA always matches LA (only TLA-specific bits differ)
s=open('/home/claude/lifeapp/build_standalone.py').read()
def rep(a,b):
    global s
    assert a in s,a[:60]; s=s.replace(a,b,1)
rep("SRC='/home/claude/lifeapp'; OUT='/home/claude/life-admin-app/docs'","SRC='/home/claude/lifeapp'; OUT='/home/claude/tla-repo'; INDEX='/home/claude/tla/app/index.html'")
rep("h=open(SRC+'/index.html').read()","h=open(INDEX).read()")
rep('<meta name="apple-mobile-web-app-title" content="Life Admin">','<meta name="apple-mobile-web-app-title" content="TLA">')
rep('<script src="config.js"></script>','<script>/* TLA keeps its own phone storage, separate from LA on the same web address */(function(){try{var P="tla:",S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem;S.getItem=function(k){return g.call(this,P+k)};S.setItem=function(k,v){return s.call(this,P+k,v)};S.removeItem=function(k){return r.call(this,P+k)}}catch(e){}})();</script><script src="config.js"></script><script>window.LA_CLAUDE_URL="https://claude.ai/artifact/WN52CMyUCF3DtJU1JxpdTN";</script>')
rep('"name":"Life Admin","short_name":"Life Admin","id":"/life-admin-app/","start_url":"/life-admin-app/","scope":"/life-admin-app/"','"name":"TLA: Training Life Admin","short_name":"TLA","id":"/TLA/","start_url":"/TLA/","scope":"/TLA/"')
rep("<p>Getting your life admin…</p>","<p>TLA demo · loading the Morgan family…</p>")
open('/home/claude/tla/build_tla.py','w').write(s)
print('build_tla.py regenerated')
