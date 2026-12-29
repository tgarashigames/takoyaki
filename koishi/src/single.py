"""遊んで確かめるために 1 枚の html にまとめる。python single.py 出力.html"""
import re, sys, base64, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; h = (R/'index.html').read_text(); im = {n: 'data:image/webp;base64,' + base64.b64encode((R/f'img/{n}.webp').read_bytes()).decode() for n in ('knit', 'sole', 'mesh')}
A = '<script>window.KOISHI={' + ','.join(f'{k}:"{v}"' for k, v in im.items()) + ',shape:' + (R/'img/shape.json').read_text() + '}</script>'
h = h.replace('<script src="../lib/tg-lang.js"></script>', '<script>' + (R.parent/'lib/tg-lang.js').read_text().replace('</script', '<\\/script') + '</script>'); h = re.sub(r'<script src="(\w+\.js)"></script>', lambda m: '<script>' + (R/m[1]).read_text() + '</script>', h); h = re.sub(r'<script[^>]*src="[./]*/lib/[^>]*></script>\n?', '', h); i = h.index('<script>'); h = h[:i] + A + '\n' + h[i:]; pathlib.Path(sys.argv[1]).write_text(h); print(len(h)//1024, 'KB')
