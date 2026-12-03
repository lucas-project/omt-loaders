"""
Generates the 1200x630 share images in public/og/ (home.png and <slug>.png).

Optional, run it after adding or changing a loader:
    pip install playwright && playwright install chromium
    python scripts/og/make_og.py

It bundles the real components with esbuild, renders each one in headless Chromium with reduced motion
(a deterministic still frame) and screenshots a small branded card. Fonts come from node_modules/@fontsource-variable.
"""
import json, pathlib, re, subprocess, sys, tempfile

root = pathlib.Path(__file__).resolve().parents[2]
out = root / "public" / "og"
out.mkdir(parents=True, exist_ok=True)
src = (root / "lib" / "registry.ts").read_text()
slugs = re.findall(r'^\s*slug: "([a-z0-9-]+)"', src, re.M)
names = dict(re.findall(r'slug: "([a-z0-9-]+)"[\s\S]*?name: \{ en: "([^"]+)"', src))

tmp = pathlib.Path(tempfile.mkdtemp())
subprocess.run(
    [str(root / "node_modules/.bin/esbuild"), str(root / "scripts/og/entry.tsx"), "--bundle", f"--outfile={tmp}/app.js",
     "--define:process.env.NODE_ENV=\"production\"", "--jsx=automatic", "--log-level=error"],
    check=True, cwd=root,
)
fonts = root / "node_modules" / "@fontsource-variable"
def font(pkg, pattern):
    return next((fonts / pkg / "files").glob(pattern)).as_uri()
head = f"""<style>
@font-face{{font-family:Bricolage;src:url({font('bricolage-grotesque','*latin-wght-normal.woff2')});font-weight:200 800}}
@font-face{{font-family:GeistMono;src:url({font('geist-mono','*latin-wght-normal.woff2')});font-weight:100 900}}
*{{box-sizing:border-box;margin:0}} body{{width:1200px;height:630px;background:#F5F2EA;color:#1C1A14;font-family:Bricolage,sans-serif;overflow:hidden;position:relative}}
.brand{{position:absolute;left:72px;top:64px;font:600 26px GeistMono;letter-spacing:.04em;color:#D4401A}}
.title{{position:absolute;left:72px;top:140px;width:560px;font-weight:700;font-size:84px;line-height:1.02;letter-spacing:-.02em}}
.sub{{position:absolute;left:72px;top:430px;width:540px;font-size:30px;line-height:1.3;color:#5A5648}}
.cmd{{position:absolute;left:72px;bottom:60px;font:500 22px GeistMono;background:#1C1A14;color:#F5F2EA;padding:14px 22px;border-radius:12px}}
.card{{position:absolute;right:64px;top:64px;width:470px;height:502px;border-radius:28px;background:#EAE6DA;border:2px solid #DDD8C8;display:flex;align-items:center;justify-content:center}}
.grid{{position:absolute;right:48px;top:48px;width:500px;height:534px;display:grid;grid-template-columns:repeat(3,1fr);gap:0}}
.grid .cell{{display:flex;align-items:center;justify-content:center}}
#stage{{display:contents}}
</style>"""

from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1200, "height": 630}, reduced_motion="reduce")
    pg.on("pageerror", lambda e: print("pageerror", str(e)[:200]))
    def shot(name, body, query):
        html = tmp / f"{name}.html"
        html.write_text(f'<!doctype html><meta charset=utf-8>{head}{body}<script src="app.js"></script>')
        pg.goto(html.as_uri() + "?" + query)
        pg.wait_for_timeout(700)
        pg.screenshot(path=str(out / f"{name}.png"))
    for s in slugs:
        n = names[s]
        shot(s, f'<div class=brand>LOADERS</div><div class=title>{n}</div><div class=sub>Loading animation for React. One shadcn command, MIT.</div>'
                f'<div class=cmd>React · shadcn/ui · MIT</div><div class=card><div id=stage></div></div>', f"slugs={s}&size=300")
    home = ["comet-orbit", "black-hole", "arc-ring", "jellyfish", "nautilus", "golden-tree", "starling-flock", "koi", "sun"]
    shot("home", '<div class=brand>LOADERS</div><div class=title style="font-size:64px">33 loading animations drawn from math</div>'
                 '<div class=sub>Open-source React components for shadcn/ui. MIT.</div><div class=cmd>React · shadcn/ui · MIT</div><div class=grid><div id=stage style="display:contents"></div></div>',
         "slugs=" + ",".join(home) + "&size=150")
    b.close()
print("wrote", len(slugs) + 1, "images to", out)
