# Planche : image 2D | vues 3D, une ligne par skin.  python3 board.py out.png "Titre|img2d|prefix1[,prefix2]" ...
import sys
from PIL import Image, ImageDraw, ImageFont
S = 300
def font(n):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        try: return ImageFont.truetype(p, n)
        except: pass
    return ImageFont.load_default()
F = font(22); f2 = font(15)
rows = [r.split('|') for r in sys.argv[2:]]
def tile(p, bg=(232, 238, 246)):
    t = Image.new('RGBA', (S, S), bg + (255,))
    try:
        a = Image.open(p).convert('RGBA'); a.thumbnail((S, S))
        t.alpha_composite(a, ((S - a.width)//2, (S - a.height)//2))
    except Exception as e:
        ImageDraw.Draw(t).text((10, 10), 'absent', fill='red', font=f2)
    return t
lines = []
for r in rows:
    title, img2d, pre = r[0], r[1], r[2].split(',')
    labels = r[3].split(',') if len(r) > 3 else None
    tiles = [(tile(img2d), '2D')]
    for i, p in enumerate(pre):
        for v in (['face', 'tq', 'side', 'back'] if not p.endswith('.png') else ['']):
            fp = p + ('_' + v + '.png' if v else '')
            lab = (labels[i] + ' ' if labels else '') + {'face': 'face', 'tq': '3/4', 'side': 'profil', 'back': 'dos', '': ''}[v]
            tiles.append((tile(fp), lab))
    lines.append((title, tiles))
W = max(len(t) for _, t in lines) * S
im = Image.new('RGB', (W, len(lines) * (S + 60)), 'white'); d = ImageDraw.Draw(im)
for k, (title, tiles) in enumerate(lines):
    y = k * (S + 60)
    d.text((8, y + 4), title, fill='black', font=F)
    for i, (t, lab) in enumerate(tiles):
        im.paste(t.convert('RGB'), (i * S, y + 34))
        d.text((i * S + 6, y + 38), lab, fill=(60, 60, 60), font=f2)
im.save(sys.argv[1])
