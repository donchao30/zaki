# Case du Casier : modèle 3D de face, fond transparent, 256x256.  python3 thumb.py <clé> [...]
import sys, os, subprocess
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '..', '..')
for k in sys.argv[1:]:
    tmp = '/tmp/zaki_thumb_' + k
    subprocess.run([sys.executable, os.path.join(here, 'render_views.py'), os.path.join(root, 'models', k + '.glb'), tmp, '768', 'face'], capture_output=True)
    im = Image.open(tmp + '_face.png').convert('RGBA')
    bb = im.split()[-1].point(lambda a: 255 if a > 8 else 0).getbbox(); im = im.crop(bb)
    s = 236 / max(im.size); im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    out = Image.new('RGBA', (256, 256), (0, 0, 0, 0)); out.alpha_composite(im, ((256 - im.width) // 2, (256 - im.height) // 2))
    out.save(os.path.join(root, 'thumbs', k + '.png')); print('case', k, im.size)
