# Image Higgsfield (21:9) -> panorama équirectangulaire 2:1 pour le ciel d'une map.  python3 pano.py src.png dst.jpg [horizon=0.547]
import sys
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]; hzf = float(sys.argv[3]) if len(sys.argv) > 3 else 0.547
s = Image.open(src).convert('RGB'); W = 4096; h = round(W * s.height / s.width); s = s.resize((W, h), Image.LANCZOS)
hz = int(hzf * h); top = 1024 - hz
out = Image.new('RGB', (W, 2048))
if top > 0: out.paste(s.crop((0, 0, W, 6)).resize((W, top)), (0, 0))
out.paste(s, (0, top))
rest = 2048 - (top + h)
if rest > 0: out.paste(s.crop((0, h - rest, W, h)).transpose(Image.FLIP_TOP_BOTTOM), (0, top + h))
B = 200; L = out.crop((0, 0, B, 2048)); R = out.crop((W - B, 0, W, 2048))
for x in range(B): out.paste(Image.blend(R.crop((x, 0, x + 1, 2048)), L.crop((x, 0, x + 1, 2048)), x / B), (W - B + x, 0))
out = out.resize((2048, 1024), Image.LANCZOS); out.save(dst, quality=85, optimize=True)
row = [out.getpixel((x, 514)) for x in range(0, 2048, 8)]
print(dst, 'brume #%02x%02x%02x' % tuple(sum(c[i] for c in row) // len(row) for i in range(3)))
