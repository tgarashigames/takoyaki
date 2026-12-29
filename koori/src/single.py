"""遊んで確かめるために 1 枚の html にまとめる。python single.py 出力.html"""
import re, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; h = (R/'index.html').read_text()
h = h.replace('<script src="../lib/tg-record.js" data-home="tl"></script>', '')
h = h.replace('<script async src="/lib/tg-ga.js"></script>\n', '')
h = re.sub(r'<script src="([\w./-]+\.js)"></script>', lambda m: '<script>' + (R/m[1]).read_text().replace('</script', '<\\/script') + '</script>', h); pathlib.Path(sys.argv[1]).write_text(h); print(len(h)//1024, 'KB')
