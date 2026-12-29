"""遊んで確かめるために 1 枚の html にまとめる。python single.py 出力.html"""
import re, sys, base64, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; h = (R/'index.html').read_text(); im = {n: f'data:image/{n[-4:].strip(".")};base64,' + base64.b64encode((R/'img'/n).read_bytes()).decode() for n in ('bg.webp', 'pos.png', 'env.webp', 'knit.webp', 'foam.webp')}
A = '<script>window.SODE={' + ','.join(f'"{k}":"{v}"' for k, v in im.items()) + ',shape:' + (R/'img/shape.json').read_text() + '}</script>\n'
h = re.sub(r'<script[^>]*src="[^"]*(tg-record|tg-ga)\.js"[^>]*></script>\n?', '', h); h = re.sub(r'<script src="([\w./-]+\.js)"></script>', lambda m: '<script>' + (R/m[1]).read_text().replace('</script', '<\\/script').replace('<!--', '<\\!--') + '</script>', h); i = h.index('<script>'); pathlib.Path(sys.argv[1]).write_text(h[:i] + A + h[i:]); print(len(h[:i] + A + h[i:])//1024, 'KB')
