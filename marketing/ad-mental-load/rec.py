import asyncio,base64,json,os,time,shutil
from playwright.async_api import async_playwright
CSS="""#a2hs{display:none!important}a[href*=compare],a[href*=moneysuper],a[href*=gocompare],a[href*=confused],.lb.dark{display:none!important}
html{scrollbar-width:none}::-webkit-scrollbar{display:none}
.tapdot{position:fixed;z-index:9999;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(17,17,17,.22);border:2px solid rgba(255,255,255,.9);box-shadow:0 2px 10px rgba(0,0,0,.25);pointer-events:none;animation:tapd .55s ease-out forwards}
@keyframes tapd{0%{transform:scale(.5);opacity:1}60%{transform:scale(1.1);opacity:.9}100%{transform:scale(1.5);opacity:0}}"""
JS="""
window.__tap=(x,y)=>{const d=document.createElement('div');d.className='tapdot';d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),700)};
window.__ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
window.__scroll=(el,to,ms,axis)=>new Promise(r=>{const w=el===window;const from=w?scrollY:(axis==='x'?el.scrollLeft:el.scrollTop);const t0=performance.now();
 let snap;if(!w){snap=el.style.scrollSnapType;el.style.scrollSnapType='none';el.style.scrollBehavior='auto'}else document.documentElement.style.scrollBehavior='auto';
 const st=v=>{if(w)scrollTo(0,v);else if(axis==='x')el.scrollLeft=v;else el.scrollTop=v};
 const f=n=>{const k=Math.min(1,(n-t0)/ms);st(from+(to-from)*__ease(k));if(k<1)requestAnimationFrame(f);else{if(!w)el.style.scrollSnapType=snap;r()}};requestAnimationFrame(f)});
"""
OUT='frames'
async def main():
  shutil.rmtree(OUT,ignore_errors=True);os.makedirs(OUT)
  marks=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,service_workers='block')
    pg=await ctx.new_page()
    await pg.route('**/fonts.g*/**',lambda r:r.abort())
    await pg.route('**/wa.me/**',lambda r:r.abort())
    await pg.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent=%s;document.head.appendChild(s)});%s"%(json.dumps(CSS),JS))
    await pg.goto('http://localhost:8765/?noonboard'); await pg.wait_for_timeout(5500)
    await pg.evaluate("window.shWa=()=>{};window.scrollTo(0,0)")
    cdp=await ctx.new_cdp_session(pg)
    frames=[]
    def onf(e):
      frames.append((e['metadata']['timestamp'],e['data']))
      asyncio.ensure_future(cdp.send('Page.screencastFrameAck',{'sessionId':e['sessionId']}))
    cdp.on('Page.screencastFrame',onf)
    await cdp.send('Page.startScreencast',{'format':'jpeg','quality':92,'maxWidth':780,'maxHeight':1688,'everyNthFrame':1})
    T0=time.time()
    def mark(n): marks.append((n,time.time()))
    async def tap(sel,wait=600,nth=0):
      loc=pg.locator(sel).nth(nth); await loc.scroll_into_view_if_needed()
      bb=await loc.bounding_box(); x=bb['x']+bb['width']/2; y=bb['y']+bb['height']/2
      await pg.evaluate(f"__tap({x},{y})"); await pg.wait_for_timeout(160)
      await loc.click(); await pg.wait_for_timeout(wait)
    async def wscroll(to,ms): await pg.evaluate(f"__scroll(window,{to},{ms})")
    mark('light'); await pg.evaluate("__lbReplay()"); await pg.wait_for_timeout(3600)
    await tap('.lday >> nth=3',900)
    mark('deck')            # Mon: Mum's birthday
    # swipe the coming-up deck
    await pg.evaluate("document.querySelector('.ldeck').scrollIntoView({block:'center'})") if False else None
    await wscroll(430,900); await pg.wait_for_timeout(250)
    await pg.evaluate("(async()=>{const d=document.querySelector('.ldeck');const w=d.clientWidth+12;await __scroll(d,w,700,'x');await new Promise(r=>setTimeout(r,500));await __scroll(d,2*w,700,'x')})()")
    await pg.wait_for_timeout(1700)
    mark('scroll')
    await wscroll(1050,1200); await pg.wait_for_timeout(700)
    await wscroll(0,800); await pg.wait_for_timeout(300)
    mark('deep'); await tap('#modesw [data-mode=deep]',800)
    await wscroll(2600,2600); await pg.wait_for_timeout(300)
    await wscroll(0,600)
    mark('dates'); await tap('#nav [data-i="4"]',900)
    await tap('.fi.dt [data-emenu="fam:2"] >> visible=true',800)
    await pg.screenshot(path='m1.jpg',quality=60)
    mark('share')
    await tap('.eopt[data-eact^="share:"]',700)
    await pg.locator('#shName').click(); await pg.keyboard.type('Jo',delay=180); await pg.wait_for_timeout(400)
    await pg.locator('#shNote').click(); await pg.keyboard.type('Can you sort Mum\'s flowers?',delay=45); await pg.wait_for_timeout(400)
    await tap('.shwa',1600)
    mark('accept')
    await pg.evaluate("(async()=>{await __shSet('fam',2,{st:'acc',who:'Jo',em:'',at:new Date().toISOString(),acc:new Date().toISOString()});__render()})()")
    await pg.wait_for_timeout(2200)
    mark('costs'); await tap('#nav [data-i="1"]',900)
    await wscroll(700,1400); await pg.wait_for_timeout(600)
    mark('end')
    await cdp.send('Page.stopScreencast'); await pg.wait_for_timeout(300)
    await b.close()
  t0=frames[0][0]
  idx=[]
  for i,(t,d) in enumerate(frames):
    open(f'{OUT}/{i:05d}.jpg','wb').write(base64.b64decode(d)); idx.append((t-t0,i))
  json.dump({'frames':idx,'marks':[(n,t) for n,t in marks],'t0wall':t0},open('frames.json','w'))
  print(len(frames),'frames',idx[-1][0],'s'); print(marks)
asyncio.run(main())
