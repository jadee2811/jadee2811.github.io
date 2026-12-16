#!/usr/bin/env python3
"""Regenerate the 1200x630 link-preview / chat-card images (assets/og/*.png) in the site's current style.
Needs google-chrome (headless) and network for Google Fonts. Run from the repo root."""
import json, os, subprocess, html, sys
ROOT = os.getcwd()
FONTS = '<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Figtree:wght@500;600&display=swap" rel="stylesheet">'
BASE = '''<!doctype html><meta charset="utf-8">''' + FONTS + '''<style>
*{box-sizing:border-box;margin:0}html,body{width:1200px;height:630px;overflow:hidden}
body{font-family:Figtree,Arial,sans-serif;color:#fff;position:relative}
.logo{position:absolute;left:56px;top:48px;height:46px}
.kick{position:absolute;left:64px;bottom:52px;font:600 22px Figtree;letter-spacing:.14em;text-transform:uppercase;color:#cdf0c0}
h1{font:800 64px/1.05 "Baloo 2";letter-spacing:-.01em}
</style>'''

def shot(name, body):
    p = f'/tmp/og_{name}.html'
    open(p, 'w', encoding='utf8').write(BASE + body)
    out = os.path.join(ROOT, 'assets/og', name + '.png')
    png = os.path.join(ROOT, 'assets/og', name + '.png')
    subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
                    '--virtual-time-budget=6000', '--window-size=1200,630', f'--screenshot={out}', 'file://' + p],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    from PIL import Image  # chat answer cards and some crawlers skip heavy images: keep each preview ~100-200 KB
    Image.open(out).convert('RGB').save(out[:-4] + '.jpg', quality=82, optimize=True, progressive=True); os.remove(out)

def img(rel): return 'file://' + os.path.join(ROOT, rel)

LOGO = f'<img class="logo" src="{img("assets/logo-white.svg")}">'

PAGES = {
 'about': ('hawaii', 'About Jade', 'Someone of many trades, living on Earth fully.'),
 'cv': ('da-nang', 'CV', 'Bui Thi Bich Ngoc (Jade) · AI Product Manager / Product Owner'),
 'work': ('hcmc', 'Selected work', 'Digital platforms and AI systems for healthcare, retail, technology and tourism.'),
 'blog': ('bao-loc', 'Blog', 'Notes on building products, applying AI and making systems work.'),
 'contact': ('hue', "Let's talk", 'Curious about something? Get in touch with Jade.'),
}
if len(sys.argv) > 1 and sys.argv[1] == 'pages':
    only = True
else:
    only = False
for slug, (bg, title, sub) in PAGES.items():
    shot('page-' + slug, f'''<style>body{{background:linear-gradient(rgba(8,38,12,.35),rgba(8,38,12,.7)),url({img("assets/hero-"+bg+".webp")}) center/cover}}
.c{{position:absolute;left:64px;right:64px;top:50%;transform:translateY(-50%)}}p{{font:500 28px/1.4 Figtree;margin-top:18px;opacity:.95;max-width:900px}}h1{{font-size:84px}}</style>{LOGO}
<div class="c"><h1>{html.escape(title)}</h1><p>{html.escape(sub)}</p></div><div class="kick">jadeshare.space</div>''')
if only:
    print('pages done'); sys.exit(0)

# default (home/about/...)
shot('default', f'''<style>body{{background:linear-gradient(rgba(8,38,12,.35),rgba(8,38,12,.68)),url({img("assets/hero-dak-lak.webp")}) center/cover}}
.c{{position:absolute;left:64px;right:64px;top:50%;transform:translateY(-50%)}}h1 em{{font-style:normal;color:#cdf0c0}}
p{{font:500 28px/1.4 Figtree;margin-top:18px;opacity:.95}}</style>{LOGO}
<div class="c"><h1>Jade<br><em>AI Product Owner &amp; AI Growth Advisor</em></h1><p>Turning complex business problems into practical systems.</p></div><div class="kick">jadeshare.space</div>''')

CASES = {
 'umc': ('UMC Digital Health Platform', 'logo-umc.webp', '#ffffff', '#cfe6ff', '#10281a'),
 'money-forward': ('Money Forward Vietnam Digital Experience', 'logo-money-forward.svg', '#ffffff', '#ffdcae', '#10281a'),
 'rang-dong': ('Rạng Đông AI-Assisted Dealer Commerce', 'logo-rang-dong.png', '#ffffff', '#ffcfc9', '#10281a'),
 'viettel-store': ('Viettel Store AI Sales Advisor', 'logo-viettel-store.png', '#f2667f', '#c93a58', '#ffffff'),
 'media-mart': ('MediaMart AI Sales & Customer Service', 'logo-media-mart.png', '#f2705f', '#b8353a', '#ffffff'),
 'jungle-boss': ('Jungle Boss Adventure Travel Experience', None, '#4f9a6a', '#1c4a32', '#ffffff'),
 'truong-son': ('Trường Sơn Online Auction Platform', None, '#b98650', '#59391f', '#ffffff'),
}
for slug, (title, logo, g1, g2, fg) in CASES.items():
    lg = f'<img src="{img("assets/"+logo)}" style="position:absolute;left:64px;top:56px;max-height:90px;max-width:420px">' if logo else \
         f'<div style="position:absolute;left:64px;top:60px;font:800 44px \'Baloo 2\'">{html.escape(title.split(" ")[0] + (" "+title.split(" ")[1] if slug=="jungle-boss" else ""))}</div>'
    shot(slug, f'''<style>body{{color:{fg};background:radial-gradient(55% 65% at 88% 16%,color-mix(in srgb,{g2},#fff 40%),transparent 72%),radial-gradient(60% 70% at 6% 98%,color-mix(in srgb,{g2},#000 14%),transparent 70%),radial-gradient(45% 55% at 45% 45%,{g1},transparent 82%),{g2}}}
h1{{color:{fg}}}.k2{{position:absolute;left:64px;bottom:56px;font:600 22px Figtree;letter-spacing:.14em;text-transform:uppercase;opacity:.75}}</style>{lg}
<div style="position:absolute;left:64px;right:120px;bottom:120px"><h1>{html.escape(title)}</h1></div><div class="k2">Case study · Jade</div>''')

T = json.load(open('/tmp/blogtitles.json', encoding='utf8'))
for slug, (title, cat) in T.items():
    shot('blog-' + slug, f'''<style>body{{background:url({img("assets/blog/"+slug+".webp")}) center/cover}}
.g{{position:absolute;inset:0;background:linear-gradient(transparent 38%,rgba(8,38,12,.88))}}h1{{font-size:54px}}</style>
<div class="g"></div><div style="position:absolute;left:64px;right:64px;bottom:64px"><div style="font:600 20px Figtree;letter-spacing:.14em;text-transform:uppercase;color:#cdf0c0;margin-bottom:14px">{html.escape(cat)}</div><h1>{html.escape(title)}</h1></div>''')
print('done')
