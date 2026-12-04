# Unisce i sorgenti (src/) nel gioco a file unico index.html
import os, glob
R = os.path.dirname(os.path.abspath(__file__))
page = open(os.path.join(R, 'src', 'page.html'), encoding='utf-8').read()
css = open(os.path.join(R, 'src', 'style.css'), encoding='utf-8').read()
js = '\n'.join(open(p, encoding='utf-8').read() for p in sorted(glob.glob(os.path.join(R, 'src', 'js', '*.js'))))
assert page.count('/*CSS*/') == 1 and page.count('/*JS*/') == 1
out = page.replace('/*CSS*/', css.strip()).replace('/*JS*/', js.strip())
open(os.path.join(R, 'index.html'), 'w', encoding='utf-8').write(out)
print('index.html', len(out), 'byte')
