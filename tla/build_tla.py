import shutil,os
SRC='/home/claude/lifeapp'; OUT='/home/claude/tla-repo'; INDEX='/home/claude/tla/app/index.html'
h=open(INDEX).read()
head='''<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="TLA">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#1d4ed8">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="manifest.json">
<script>/* TLA keeps its own phone storage, separate from LA on the same web address */(function(){try{var P="tla:",S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem;S.getItem=function(k){return g.call(this,P+k)};S.setItem=function(k,v){return s.call(this,P+k,v)};S.removeItem=function(k){return r.call(this,P+k)}}catch(e){}})();</script><script src="config.js"></script><script>window.LA_CLAUDE_URL="https://claude.ai/artifact/WN52CMyUCF3DtJU1JxpdTN";</script>
<script src="shell.js?v=22"></script>
'''
assert '</title>' in h
import re as _re
h,_nf=_re.subn(r'<link rel="icon" href="data:image/svg\+xml[^"]*">','<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png?v=2">',h,count=1)
assert _nf==1
h=h.replace('</title>','</title>\n'+head,1)
css='''#gsignin{position:fixed;inset:0;z-index:99;background:linear-gradient(180deg,#ffb066 0%,#ffc07f 35%,#ffcf98 65%,#ffe4c7 90%,#fbf6ea 100%);color:#0f3d24;display:grid;place-items:center;padding:24px;text-align:center}
#gsignin .gs-in{max-width:340px}#gsignin img{border-radius:22px;box-shadow:0 12px 30px rgba(120,60,90,.18)}#gsignin h1{font:800 40px "Inter Tight",sans-serif;letter-spacing:-.05em;margin:18px 0 8px}#gsignin p{opacity:.9;line-height:1.5}
#gsbtn{margin:18px 0 14px;min-height:52px;padding:0 28px;border-radius:26px;border:0;background:#0f3d24;color:#fff;font:800 17px "Plus Jakarta Sans",system-ui,sans-serif;cursor:pointer}#gsignin small{opacity:.75;display:block}#gsignin .gs-priv{margin:14px 0 0}#gsignin .gs-priv a{color:#0f3d24;font-weight:600;text-underline-offset:3px}#gsbtn{display:block;margin:18px auto 14px}
#a2hs{position:fixed;left:12px;right:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:50;background:#1d4ed8;background-image:radial-gradient(ellipse farthest-corner at 50% 45%,#3f74f6 0%,#1d4ed8 48%,#0d2563 100%);color:#fff;border-radius:14px;padding:12px 44px 12px 14px;font-size:14px;line-height:1.45;box-shadow:0 8px 24px rgba(0,0,0,.3)}#a2hs button.x{position:absolute;right:6px;top:6px;background:none;border:0;color:#fff;font-size:20px;min-width:36px;min-height:36px}
header{padding-top:max(14px,env(safe-area-inset-top))}
#splash{position:fixed;inset:0;z-index:98;background:linear-gradient(180deg,#ffb066 0%,#ffc07f 35%,#ffcf98 65%,#ffe4c7 90%,#fbf6ea 100%);color:#0f3d24;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:0;text-align:center;padding:0;transition:opacity .45s;background:#ffe2c4}
#splash.out{opacity:0;pointer-events:none}#splash .spt{position:relative;flex:1 1 auto;width:100%;overflow:hidden;background:linear-gradient(180deg,#ffb066 0%,#ffc07f 40%,#ffcf98 75%,#ffdcb4 100%)}#splash .spf{position:absolute;left:3%;bottom:34px;width:94%;height:auto;max-height:86%;object-fit:contain;object-position:50% 100%}#splash .spc{position:absolute;fill:#fff;opacity:.6;filter:drop-shadow(0 6px 14px rgba(200,110,90,.2))}#splash .spb{position:relative;flex:0 0 auto;width:100%;min-height:36%;margin-top:-28px;border-radius:28px 28px 0 0;background:linear-gradient(180deg,#ffe2c4,#fbefe0);box-shadow:0 -10px 30px rgba(180,90,40,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:28px 24px max(28px,env(safe-area-inset-bottom))}
#splash h1{margin:0;font:italic 500 clamp(28px,8.4vw,38px)/1.1 Lora,Georgia,serif;letter-spacing:0;white-space:pre-line}#splash p{margin:0;color:#0f3d24;opacity:.8;font-weight:600}
@media (prefers-reduced-motion:no-preference){#splash .spf{animation:sp-fade 1.1s ease-out backwards}#splash h1{animation:sp-fade 1s .35s ease-out backwards}#splash p{animation:sp-fade 1s .6s ease-out backwards}}
#splash .bar{display:block;width:210px;height:8px;border-radius:4px;background:rgba(120,20,50,.18);overflow:hidden}#splash .bar i{display:block;height:8px;width:0;background:#fff;border-radius:4px;box-shadow:0 0 10px rgba(255,255,255,.95)}
#splash form{display:flex;flex-direction:column;gap:12px;width:min(300px,100%)}#splash input{min-height:52px;border-radius:14px;border:0;padding:0 16px;font:18px system-ui,sans-serif;text-align:center;color:#064d27}
#splash button{min-height:52px;border-radius:26px;border:0;background:#fff;color:#064d27;font:700 17px system-ui,sans-serif}
@keyframes sp-pop{from{transform:scale(.96);opacity:0}to{transform:none;opacity:1}}@keyframes sp-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@keyframes sp-load{to{width:100%}}
#a2hs .inst{display:inline-block;margin-top:8px;background:#fff;color:#1d4ed8;border:0;border-radius:20px;padding:8px 18px;font:700 15px system-ui,sans-serif;position:static;min-height:40px}
.signout{display:block;margin:24px auto 8px;background:none;border:0;color:var(--muted);text-decoration:underline;font:14px inherit;min-height:44px}

/* clean splash (3 Dec): white, the new picture, thin black type */
#splash{background:#fff!important;color:#111!important}
#splash .spt{background:#537fa0!important}
#splash .spf{left:0!important;top:0!important;bottom:0!important;width:100%!important;height:100%!important;max-height:none!important;object-fit:cover!important;object-position:50% 30%!important}
#splash .spb{background:#fff!important;box-shadow:none!important;margin-top:-24px!important;border-radius:24px 24px 0 0!important}
#splash h1{font:400 clamp(24px,7.2vw,34px)/1.05 Inter,system-ui,sans-serif!important;letter-spacing:-.04em!important;color:#111!important}
#splash p{color:#6f6f6f!important;font-weight:400!important;font-family:Inter,system-ui,sans-serif!important}
#splash .bar{background:#eee!important;height:4px!important;min-height:0!important;padding:0!important;border:0!important;border-radius:2px!important}#splash .bar i{background:#111!important;box-shadow:none!important;height:4px!important}
/* 17 Dec: lower panel in the picture's teal, white type and bar */
#splash{background:#1d4ed8!important}#splash .spb{background:#1d4ed8!important;background-image:none!important}#splash h1{color:#fff!important}#splash p{color:#fff!important;opacity:.92!important}#splash .bar{background:rgba(255,255,255,.3)!important}#splash .bar i{background:#fff!important}#splash input{color:#111}#splash button{background:#fff!important;color:#111!important}
'''
h=h.replace('</style>',css+'</style>',1)
tail='''<script>
(function(){
 function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
 var signedOut=!!document.getElementById("gsignin");
 var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 var sa=navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
 /* opening screen: greeting by name */
 var greet=function(n){var h=new Date().getHours();var g=h<5?"Up late":h<12?"Good morning":h<17?"Good afternoon":"Good evening";return n?g+",\\n"+n:g};
 function splash(){var old=document.getElementById("splash");if(old)old.remove();
  var sp=document.createElement("div");sp.id="splash";document.body.appendChild(sp);
  var SCENE='<div class="spt"><img class="spf" src="hero-blue.webp" alt=""></div>';
  var show=function(n){sp.innerHTML=SCENE+'<div class="spb"><h1>'+greet(n).replace(/[<>&]/g,"")+'</h1><p>TLA demo · loading the Morgan family…</p><div class="bar"><i></i></div></div>';
  (function(){var f=sp.querySelector('.bar i'),w=0;if(!f)return;clearInterval(window.__laBar);window.__laBar=setInterval(function(){if(!document.body.contains(f)){clearInterval(window.__laBar);return}w+=1.2;if(w>100)w=100;f.style.width=w+'%';if(w>=100)clearInterval(window.__laBar)},40)})();
   var gone=false,done=function(){if(gone)return;gone=true;sp.classList.add("out");setTimeout(function(){sp.remove()},500)};
   setTimeout(done,3800);setTimeout(function(){if(sp.parentNode)sp.remove()},6500);sp.addEventListener("click",done)};
  var name=ls("la_name");
  if(name)show(name);else{sp.innerHTML=SCENE+'<div class="spb"></div>';var shown=false;var go=function(n){if(shown)return;shown=true;show(n)};
   window.addEventListener("la-name",function(e){go(e.detail)});setTimeout(function(){go(ls("la_name")||"")},1200)}}
 if(!signedOut){splash();
  /* greet again whenever the app is reopened after a break (phones keep apps paused in the background) */
  var hiddenAt=0;document.addEventListener("visibilitychange",function(){if(document.hidden){hiddenAt=Date.now()}else if(hiddenAt&&Date.now()-hiddenAt>60000){splash();try{window.dispatchEvent(new Event("la-resume"))}catch(e){}}});
  window.addEventListener("pageshow",function(e){if(e.persisted)splash()});
 }
 /* install prompt */
 var deferred=null,bar=null;
 function banner(html){if(bar||sa)return;bar=document.createElement("div");bar.id="a2hs";bar.innerHTML=html+'<button class="x" aria-label="Close">×</button>';
  bar.querySelector(".x").onclick=function(){bar.remove();ls("la_a2hs","1")};document.body.appendChild(bar)}
 window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;if(bar)bar.remove(),bar=null;
  banner('<b>Get the Life Admin app</b><br>Install it on your phone: full screen, with its own icon.<br><button class="inst">Install</button>');
  bar.querySelector(".inst").onclick=function(){deferred.prompt();deferred.userChoice.then(function(){bar&&bar.remove();bar=null})}});
 window.addEventListener("appinstalled",function(){if(bar)bar.remove();bar=null});
 setTimeout(function(){if(!sa&&!deferred&&!ls("la_a2hs"))banner((ios?"<b>Get the Life Admin app</b><br>Tap <b>Share</b> (square with arrow) then <b>Add to Home Screen</b>.":(/Edg\\//.test(navigator.userAgent)?"<b>Get the Life Admin app</b><br>Click Edge’s <b>⋯</b> menu, then <b>More tools</b> → <b>Apps</b> → <b>Install this site as an app</b>.":"<b>Get the Life Admin app</b><br>Tap Chrome’s <b>⋮</b> menu then <b>Add to Home screen</b> / <b>Install app</b>."))+"<br><small style='opacity:.75'>Already installed? Open Life Admin from your home screen instead.</small>")},2500);
 if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
 var v=document.getElementById("vault");if(v&&window.LA_signOut){var b=document.createElement("button");b.className="signout";b.textContent="Sign out";b.onclick=window.LA_signOut;v.parentNode.appendChild(b)}
})();
</script>
</body>'''
h=h.replace('</body>',tail,1)
# 17 Dec: auto-update. Each build gets an id; the app checks version.txt when it comes back on screen and refreshes itself once if there's a newer build
import time as _t
BID=str(int(_t.time()))
UPD="""<script>window.LA_BUILD="%s";(function(){function busy(){var a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return true;var m=document.getElementById("emenu");return !!(m&&!m.hidden)}
function chk(){if(busy())return;fetch("version.txt?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""}).then(function(v){v=String(v||"").trim();if(!/^\\d+$/.test(v)||v===window.LA_BUILD||+v<+window.LA_BUILD)return;try{if(sessionStorage.getItem("la_upd")===v)return;sessionStorage.setItem("la_upd",v)}catch(e){}location.replace(location.pathname+"?v="+v+location.hash)}).catch(function(){})}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")chk()});window.addEventListener("pageshow",function(){setTimeout(chk,1500)});setTimeout(chk,5000);setInterval(chk,15*60000)})();</script>""" % BID
h=h.replace('</body>',UPD+'</body>',1)
os.makedirs(OUT,exist_ok=True)
open(OUT+'/index.html','w').write(h)
open(OUT+'/version.txt','w').write(BID)
for f in ['shell.js','pdf.min.js','pdf.worker.min.js','family.jpg','sun.svg','family2.webp','pom.webp','logo-tile.webp','hero.webp','hero-blue.webp','letter-read.webp','banner1.webp','banner-anim.webp','banner-still.webp','banner-first.webp','banner-cat.webp','banner-cat-first.webp','banner-cat-still.webp','banner-hat.webp','banner-hat-first.webp','banner-hat-still.webp','banner-bfly.webp','banner-bfly-first.webp','banner-bfly-still.webp','banner-letter.webp','banner-letter-first.webp','banner-letter-still.webp','banner-no.webp','banner-no-first.webp','banner-no-still.webp','banner-no2.webp','banner-no2-first.webp','banner-no2-still.webp','banner-mask.webp','banner-mask-first.webp','banner-mask-still.webp','banner-build.webp','banner-build-first.webp','banner-build-still.webp','banner-bfly2.webp','banner-bfly2-first.webp','banner-bfly2-still.webp','banner-feathers.webp','banner-feathers-first.webp','banner-feathers-still.webp','banner-breathe.webp','banner-breathe-first.webp','banner-breathe-still.webp','banner-hands.webp','banner-hands-first.webp','banner-hands-still.webp','banner-smile2.webp','banner-smile2-first.webp','banner-smile2-still.webp','banner-phew.webp','banner-phew-first.webp','banner-phew-still.webp','banner-pom.webp','banner-pom-first.webp','banner-pom-still.webp','banner-point.webp','banner-point-first.webp','banner-point-still.webp','banner-thought.webp','banner-thought-first.webp','banner-thought-still.webp','banner-quit.webp','banner-quit-first.webp','banner-quit-still.webp','banner-shrug.webp','banner-shrug-first.webp','banner-shrug-still.webp','banner-phone.webp','banner-phone-first.webp','banner-phone-still.webp','banner-bearskin.webp','banner-bearskin-first.webp','banner-bearskin-still.webp','banner-relax.webp','banner-relax-first.webp','banner-relax-still.webp','banner-oops.webp','banner-oops-first.webp','banner-oops-still.webp','banner-pom2.webp','banner-pom2-first.webp','banner-pom2-still.webp','banner-sun.webp','banner-sun-first.webp','banner-sun-still.webp','banner-disguise.webp','banner-disguise-first.webp','banner-disguise-still.webp','banner-beep.webp','banner-beep-first.webp','banner-beep-still.webp','banner-dane.webp','banner-dane-first.webp','banner-dane-still.webp','banner-ball.webp','banner-ball-first.webp','banner-ball-still.webp','banner-smiley.webp','banner-smiley-first.webp','banner-smiley-still.webp','banner2.webp','banner3.webp','panel1.webp','panel2.webp','panel3.webp','icon-192.png','icon-512.png','apple-touch-icon.png','ad.mp4','ad2.mp4','ad2-poster.jpg','ad-poster.jpg','la-badge.png','splash-192.png','splash-512.png','privacy.html','mission.html','s.html','lists.js','l.html']: shutil.copy(SRC+'/'+f,OUT+'/'+f)
if not os.path.exists(OUT+'/config.js'): open(OUT+'/config.js','w').write('window.LA_CLIENT_ID="";\n')
open(OUT+'/manifest.json','w').write('{"name":"TLA: Training Life Admin","short_name":"TLA","id":"/","start_url":"/","scope":"/","display":"standalone","background_color":"#1d4ed8","theme_color":"#1d4ed8","icons":[{"src":"splash-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"splash-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icon-192.png","sizes":"192x192","type":"image/png","purpose":"maskable"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}')
open(OUT+'/sw.js','w').write("self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>self.clients.claim());self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>fetch(e.request)))});\n")
print("built")
