import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':720,'height':1280},record_video_dir='vid',record_video_size={'width':720,'height':1280})
    pg=await ctx.new_page()
    await pg.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='html{zoom:2}#onb .ob-skip,#onb .ob-next,#onb .ob-foot{visibility:hidden!important}#onb .ob-fw{height:196px!important}#onb .ob-pc{top:44%!important}#onb.ob-s3 .ob-pc{animation-delay:.4s!important}';document.head.appendChild(s)})")
    await pg.goto('http://localhost:8765/?welcome'); 
    await pg.wait_for_selector('#onb .ob-next',state='attached',timeout=20000)
    await pg.wait_for_timeout(2600)
    for i in range(4):
        await pg.evaluate("document.querySelector('#onb .ob-next').click()")
        await pg.wait_for_timeout(2600)
    await ctx.close(); await b.close()
asyncio.run(main())
