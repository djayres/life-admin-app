"""EE-style colour pass (16 Dec 2026): brighter teal, yellow tabs, black -> teal, round chevron arrows.
Usage: python3 ee_patch.py FILE [FILE...]  (edits in place, idempotent)"""
import sys, re

TEAL = "#00b3bd"      # EE teal is about #009aa4; ours is the same hue, a touch brighter
TEAL_D = "#008a93"    # darker teal for text on white
TEAL_T = "#dff6f7"    # pale teal circle (EE's lighter ring, on white)
YEL = "#f3ee1c"       # EE-style bright yellow

CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
CHEV_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'

CSS = f"""
/* ===== EE look (16 Dec): bright teal, yellow tabs, round chevron arrows ===== */
:root{{--teal:{TEAL};--teal-d:{TEAL_D};--teal-t:{TEAL_T};--yel:{YEL}}}
/* black buttons and selected states -> bright teal */
#obai .oa-go,#onb .wl-go,#onb .ob-go,#onb .ob-next,.ob-cta,.mbtn,
button.b.p,:root:not([data-theme=light]) button.b.p,:root[data-theme=dark] button.b.p,.b.p,
.sharebtn,.hbtns .sharebtn#shareBtn,a.b.cmp,a.b.cmp:visited,.mic,.vnbig,.lvoice,.lvoice.lrem,
nav button[aria-selected=true],.fchip[aria-pressed=true],.fchip.on,.modesw button[aria-pressed=true],
.lday.on,.lfound b,.sw .ic{{background:var(--teal)!important;border-color:var(--teal)!important;color:#fff!important}}
.lvoice .lvic{{color:var(--teal)!important}}
nav button[aria-selected=false] .cnt,nav button[aria-selected=false] b,nav button[aria-selected=false] span{{background:var(--teal)!important;color:#fff!important}}
nav button[aria-selected=true] .cnt,nav button[aria-selected=true] b,nav button[aria-selected=true] span{{background:#fff!important;color:var(--teal-d)!important}}
.lday.on i,.lday.on b,.lday.on span{{color:#fff!important}}
.ldots2 i.on,#onb .wl-dots i.on,#onb .ob-dots i.on,.ldots em,.lev em,.due i,#splash .bar i{{background:var(--teal)!important}}
.modesw{{background:var(--teal-t)!important}}.modesw button{{color:var(--teal-d)}}
#setp .top{{background:var(--teal)!important}}
a{{color:var(--teal-d)}}#onb a,#obai a:not(.oa-go){{color:var(--teal-d)!important}}
/* green tabs -> yellow */
nav button[data-i="2"],nav button[data-i="2"][aria-selected=true]{{background:var(--yel)!important;color:#111!important}}
nav button[data-i="2"][aria-selected=true]{{box-shadow:inset 0 0 0 2px #111!important}}
nav button[data-i="2"] .cnt,nav button[data-i="2"] b,nav button[data-i="2"] span{{background:#111!important;color:var(--yel)!important}}
:root .fchip.sl{{background:#fdfbd0!important;border-color:var(--yel)!important;color:#111!important}}
:root .fchip.sl.on{{background:var(--yel)!important;border-color:var(--yel)!important;color:#111!important}}
/* round chevron arrows (EE style) */
.earr{{width:48px;height:48px;border-radius:50%;border:0;background:var(--teal-t);color:var(--teal-d);display:grid;place-items:center;cursor:pointer;flex:none;padding:0;transition:background .2s,transform .12s}}
.earr svg{{width:22px;height:22px}}.earr:active{{transform:scale(.94)}}.earr:hover{{background:#c9eff1}}
.earr[disabled]{{opacity:.35;cursor:default}}
#onb .wl-next{{width:52px!important;height:52px!important;background:var(--teal-t)!important;color:var(--teal-d)!important}}
#onb .wl-prev{{width:52px;height:52px;margin-right:8px}}#onb .wl-prev.hid{{visibility:hidden}}
.lnav2{{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:12px}}.lnav2 .ldots2{{margin-top:0}}
#setp .top #setBack{{width:42px;height:42px;min-width:42px;min-height:42px;border-radius:50%;background:rgba(255,255,255,.22);color:#fff;display:grid;place-items:center;padding:0}}
#setp .top #setBack svg{{width:20px;height:20px}}
"""

JS = """
<script>/* EE arrows: step the Coming up deck (16 Dec) */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ldstep]");if(!b)return;const dk=document.getElementById("ldeck");if(!dk)return;dk.scrollBy({left:(+b.dataset.ldstep)*dk.clientWidth,behavior:"smooth"})});
</script>
"""

def patch(path):
    s = open(path, encoding="utf8").read()
    if "EE look (16 Dec)" in s:
        print(path, "already patched"); return
    # 1. brighter teal everywhere it was hard-coded
    s = re.sub(r"#0fb5ae", TEAL, s, flags=re.I)
    s = s.replace("rgba(15,181,174", "rgba(0,179,189")
    s = re.sub(r"#0a7a75|#0b7c77", TEAL_D, s, flags=re.I)
    # 2. onboarding: chevron next + a back arrow
    old = '<button class="wl-next" type="button" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>'
    assert old in s, "wl-next"
    s = s.replace(old, f'<span style="display:flex;align-items:center"><button class="earr wl-prev hid" type="button" aria-label="Back">{CHEV_L}</button><button class="earr wl-next" type="button" aria-label="Next">{CHEV_R}</button></span>')
    old = 'el.querySelector(".wl-skip").style.visibility=i===N-1?"hidden":""};'
    assert old in s, "go()"
    s = s.replace(old, 'el.querySelector(".wl-skip").style.visibility=i===N-1?"hidden":"";const pv=el.querySelector(".wl-prev");if(pv)pv.classList.toggle("hid",i===0)};')
    old = 'el.querySelector(".wl-next").onclick=()=>go(i+1);'
    assert old in s, "next onclick"
    s = s.replace(old, old + 'el.querySelector(".wl-prev").onclick=()=>go(i-1);')
    # hide the back arrow on the last slide along with next
    s = s.replace("#onb.wl-last .wl-next,#onb.wl-last .wl-dots{display:none}", "#onb.wl-last .wl-next,#onb.wl-last .wl-prev,#onb.wl-last .wl-dots{display:none}")
    # 3. Coming up deck: arrows either side of the dots
    old = '<div class="ldots2">${deck.map((_,k)=>`<i${k?"":` class="on"`}></i>`).join("")}</div>'
    assert old in s, "ldots2"
    s = s.replace(old, f'<div class="lnav2"><button class="earr" type="button" data-ldstep="-1" aria-label="Previous">{CHEV_L}</button>{old}<button class="earr" type="button" data-ldstep="1" aria-label="Next">{CHEV_R}</button></div>')
    # 4. Settings back arrow
    old = '<button type="button" id="setBack" aria-label="Back">←</button>'
    assert old in s, "setBack"
    s = s.replace(old, f'<button type="button" id="setBack" aria-label="Back">{CHEV_L}</button>')
    # 5. CSS + JS at the end of the last style block / before </body>
    k = s.rfind("</style>")
    s = s[:k] + CSS + s[k:]
    k = s.rfind("</body>")
    s = s[:k] + JS + s[k:]
    # theme colour for the phone status bar
    s = re.sub(r'(<meta name="theme-color" content=")[^"]*', r"\g<1>" + TEAL, s, count=1)
    open(path, "w", encoding="utf8").write(s)
    print(path, "patched")

for p in sys.argv[1:]:
    patch(p)
