# Décors des 5 maps : Tournicotron, Glouglouville, Ronflopolis, Gribouillistan, Flipperator.   python3 nouvelles.py [dossier] [lesquelles]
from kitmap import *
R = random.Random(3); Q = sys.argv[2] if len(sys.argv) > 2 else 'tgrdf'
def pose(k, f, x, y, z, ry=0, s=1, *a, rx=0, rz=0): k.push(x, y, z, ry, s, rx, rz); f(k, *a); k.pop()

# ================= TOURNICOTRON (centre 0,0,10) =================
def trompette(k):
    k.wedge('cuivre', 'cuivre', [(.25, 0), (.3, 2.6), (.55, 3.6), (1.1, 4.4), (1.9, 4.9), (2.0, 4.95)], 20); k.wedge('cuivref', 'cuivref', [(1.95, 4.93), (1.0, 4.35), (.4, 3.4), (.1, 3)], 20); k.tor('jaune', 0, 4.93, 0, 1.97, .13, 'y', 24, 6)
    for i in range(3): k.cyl('jaune', 0, .8 + i * .55, .35, .16, .16, .9, 8, 'z'); k.sph('creme', 0, .8 + i * .55, .85, .18, seg=8)
    k.tor('cuivre', 0, 1.35, -.45, .95, .16, 'x', 20, 6)
def gramo(k):
    k.box('framb', 0, .6, 0, 2.6, 1.2, 2.6, .15); k.box('sarcelle', 0, .15, 0, 3, .35, 3, .1); k.cyl('noir', 0, 1.28, 0, 1.05, 1.05, .1, 24); k.cyl('jaune', 0, 1.35, 0, .3, .3, .06, 14); k.rod('cuivref', (1.3, .7, 0), (1.9, .7, 0), .08); k.rod('cuivref', (1.9, .7, 0), (1.9, 1.1, 0), .08); k.sph('jaune', 1.9, 1.15, 0, .15, seg=8)
    k.rod('cuivre', (0, 1.3, -1), (0, 2.6, -1.2), .17); k.push(0, 2.6, -1.2, 0, 1, .95); k.wedge('cuivre', 'cuivref', [(.17, 0), (.35, .9), (.8, 1.7), (1.6, 2.3), (1.95, 2.4)], 16); k.wedge('framb', 'framb', [(1.9, 2.39), (1.5, 2.2), (.7, 1.5), (.2, .8)], 16); k.pop()
def note(k, c='framb'): k.sph(c, 0, 0, 0, .42, .75, 10, 1.15, .6); k.rod(c, (.42, .1, 0), (.42, 1.9, 0), .09); k.box(c, .75, 1.75, 0, .7, .3, .14, .04, rz=-.35)
if 't' in Q:
    k = Kit(); k.push(0, 0, 10)
    k.wedge('sarcelle', 'sarcelle', [(15.2, -.75), (15.4, -1.2), (15.1, -3.4), (14, -4)], 48); k.tor('cuivre', 0, -.72, 0, 15.1, .38, 'y', 56, 8); k.tor('cuivre', 0, -3.5, 0, 14.9, .34, 'y', 56, 8); k.wedge('cuivref', 'cuivref', [(14, -4), (9, -6.2), (5, -7), (.1, -7.2)], 28)
    for i in range(24): a = 2 * math.pi * i / 24; k.sph('lampe' if i % 2 else 'jaune', 15.45 * math.cos(a), -2.2, 15.45 * math.sin(a), .34, seg=8)
    for i in range(12): a = 2 * math.pi * (i + .5) / 12; k.push(15.35 * math.cos(a), -2.2, 15.35 * math.sin(a), H - a); k.box('framb', 0, 0, 0, 2.2, 1.5, .25, .1); k.pop()
    k.cyl('cuivref', 0, -11, 0, 1.2, 2.4, 8, 14); k.pop()
    for i, a in enumerate((.5, 2.25, 3.95, 5.7)):
        x, z = 21.5 * math.cos(a), 10 + 21.5 * math.sin(a); k.push(x, -1.2, z, H - a + math.pi); k.cyl('sarcelle', 0, -.5, 0, 3, 3, 1, 20, b=.12); k.cyl('cuivref', 0, -2, 0, 1, 2.4, 2.2, 14); k.tor('jaune', 0, -.1, 0, 3, .15, 'y', 24, 5); gramo(k); k.pop()
    for i, a in enumerate((1.35, 3.1, 4.85, 6.2)):
        x, z = 22 * math.cos(a), 10 + 22 * math.sin(a); k.push(x, 2, z, H - a + math.pi, 1.25, 1.1); trompette(k); k.pop()
    for i in range(16): a = R.random() * 6.28; r = R.uniform(24, 40); k.push(r * math.cos(a), R.uniform(2, 14), 10 + r * math.sin(a), -a, R.uniform(.9, 1.6)); note(k, ('framb', 'sarcelle', 'jaune', 'violet')[i % 4]); k.pop()
    for i in range(12): a = 2 * math.pi * i / 12 + .2; r = R.uniform(34, 55); k.push(r * math.cos(a), R.uniform(-9, -3), 10 + r * math.sin(a), a); nuage(k, R.uniform(1.4, 2.6), 'creme' if i % 3 else 'peau'); k.pop()
    k.save('tourni')
    for j, (r0, r1, n, c) in enumerate(((3, 6.6, 8, ('framb', 'creme')), (6.7, 10.6, 12, ('sarcelle', 'creme', 'cuivre')), (10.7, 14.8, 16, ('framb', 'creme', 'sarcelle', 'creme')))):
        k = Kit()
        for i in range(n):
            a0, a1 = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n; secteur(k, c[i % len(c)], r0, r1, a0, a1, -.7, 0, 5); a = a0 + .04
            for r in (r0 + .4, r1 - .4): k.sph('jaune', r * math.cos(a), .0, r * math.sin(a), .13, .5, 6)
            if i % 2 == 0: am = (a0 + a1) / 2; k.push((r0 + r1) / 2 * math.cos(am), .015, (r0 + r1) / 2 * math.sin(am), -am, 1); [poly(k, 'jaune' if c[i % len(c)] != 'creme' else 'orange', [(-.9, -.1), (0, .55), (.9, -.1), (.9, .28), (0, .93), (-.9, .28)], .03, Matrix.Translation((0, 0, d)) @ Matrix.Rotation(-H, 4, 'X')) for d in (-.5, .4)]; k.pop()
        k.tor('cuivre', 0, -.06, 0, r1 - .03, .11, 'y', 48, 5); k.save('tourni_anneau%d' % (j + 1))
    k = Kit(); k.cyl('cuivre', 0, .25, 0, 2.7, 2.5, .5, 28, b=.1); k.cyl('framb', 0, 2.0, 0, 1.7, 1.5, 3, 24); k.cyl('jaune', 0, 3.6, 0, 1.95, 1.95, .3, 24, b=.06)
    for i in range(6): a = 2 * math.pi * i / 6; k.rod('cuivre', (2 * math.cos(a), .4, 2 * math.sin(a)), (1.7 * math.cos(a), 3.6, 1.7 * math.sin(a)), .16, 8)
    k.push(0, 4.1, 0, 0, 1, H); engrenage(k, 2.6, .4, 14); k.pop(); k.cyl('cuivre', 0, 5.4, 0, .4, .4, 2.6, 12); k.push(0, 7.6, 0)
    for sx in (-1, 1): k.tor('jaune', sx * 1.25, .5, 0, .95, .32, 'z', 24, 8)
    k.sph('jaune', 0, 0, 0, .7, seg=12); k.pop(); k.save('tourni_cle')
    k = Kit(); engrenage(k, 3, .7, 14); k.save('tourni_roue')

# ================= GLOUGLOUVILLE =================
def savon(k, c='rose', w=4, h=1.4, d=2.6): k.box(c, 0, h / 2, 0, w, h, d, .45); k.box('blanc', 0, h + .01, 0, w * .55, .05, d * .4, .02)
def bouteille(k, c='turq', c2='blanc', h=5): k.cyl(c, 0, h / 2, 0, 1.5, 1.5, h, 20, b=.35); k.cyl(c, 0, h + .35, 0, 1.4, .6, .8, 20); k.cyl(c2, 0, h + 1.2, 0, .75, .7, 1.1, 16, b=.1); k.cyl(c2, 0, h * .5, 0, 1.53, 1.53, h * .4, 20); k.sph('rose', 0, h * .5, -1.5, .5, 1, 10, 1, .25)
def canard(k):
    k.sph('jaune', 0, .7, 0, 1.5, .75, 16, 1, 1.2); k.sph('jaune', 0, 2.1, -.9, .95, 1, 14); k.sph('orange', 0, 1.95, -1.85, .42, .4, 10, 1.1, 1.1); k.sph('jaune', 0, 1.35, 1.6, .5, 1, 8, .8, .9)
    for s in (-1, 1): k.sph('noir', s * .4, 2.35, -1.68, .16, 1.2, 8); k.sph('jaune', s * 1.4, .85, .2, .6, .7, 10, .5, 1.3)
def eponge(k): k.box('jaune', 0, .7, 0, 4, 1.4, 2.8, .3); [k.sph('orange', R.uniform(-1.7, 1.7), R.choice((.3, .8, 1.15)), -1.38, R.uniform(.1, .22), .8, 7, 1, .4) for _ in range(14)]
if 'g' in Q:
    k = Kit()   # baignoire : z de -16 à 100, x de -30 à 30
    N = 44; P = []
    for i in range(N): a = 2 * math.pi * i / N; ca, sa = math.cos(a), math.sin(a); P.append((34 * math.copysign(abs(ca) ** .62, ca), 42 + 64 * math.copysign(abs(sa) ** .62, sa)))
    q = bmesh.new(); L = [(0.8, -9), (.93, 2), (1.0, 34), (1.04, 36.5), (1.1, 36.5), (1.12, 34)]; V = [[q.verts.new((x * f, y, 42 + (z - 42) * f)) for x, z in P] for f, y in L]
    for A, B in zip(V, V[1:]):
        for i in range(N): j = (i + 1) % N; q.faces.new((A[i], A[j], B[j], B[i]))
    k.add('creme', q, Matrix())
    k.push(-26, 40, 60, H * .9, 1.6); k.cyl('jaune', 0, 0, 2, 1.8, 1.8, 6, 20, 'z', .2); k.rod('jaune', (0, 0, -1), (0, 0, -9), 1.3, 16); k.sph('jaune', 0, 0, -9, 1.35, seg=16); k.rod('jaune', (0, 0, -9), (0, -4.5, -9.6), 1.3, 16); k.tor('jaune', 0, -4.5, -9.6, 1.25, .3, 'y', 20, 6); k.cyl('jaune', 0, 2.6, 1, .5, .6, 3, 12); [k.rod('jaune', (0, 4, 1), (3 * math.cos(a), 4, 1 + 3 * math.sin(a)), .42, 10) or k.sph('jaune', 3 * math.cos(a), 4, 1 + 3 * math.sin(a), .75, seg=10) for a in (0, H, 2 * H, 3 * H)]; k.pop()
    k.rod('gris', (0, 58, 104), (0, 58, 92), .9, 12); k.rod('gris', (0, 58, 92), (0, 54, 89), .9, 12); k.push(0, 53, 88.4, 0, 1, -.35); k.cyl('gris', 0, 0, 0, 4.4, 1, 2.2, 24); k.cyl('turq', 0, -1.15, 0, 4.1, 4.1, .2, 24); k.pop()
    for sd in (-1, 1):
        for i in range(9): # montagnes de mousse, flacons, savons, brosses contre les bords
            z = 2 + i * 10; x = sd * R.uniform(15, 20); y0 = -2 + max(0, z - 6) * .36
            for _ in range(6): k.sph('mousse' if R.random() < .7 else 'rose', x + R.uniform(-4, 4), y0 + R.uniform(-3, 2), z + R.uniform(-4, 4), R.uniform(1.3, 2.9), .9, 9)
            t = i % 4; k.push(x - sd * 2.5, y0 + 1.2, z, R.uniform(-.5, .5), 1.05)
            if t == 0: bouteille(k, ('turq', 'violet', 'rose')[i % 3], 'blanc', 6)
            elif t == 1: savon(k, 'menthe'); k.push(.3, 1.4, 0, .5); savon(k, 'rose'); k.push(-.2, 1.4, 0, -.7); savon(k, 'citron'); k.pop(); k.pop()
            elif t == 2: eponge(k)
            else: k.push(0, 0, 0, 0, 1, 0, .25 * sd); k.cyl('bleu', 0, 4, 0, .5, .4, 8, 12); k.box('blanc', .15, 8.4, 0, 1, 2.6, .9, .2); k.box('turq', -.75, 8.4, 0, .9, 2.4, .8, .1); k.pop()
            k.pop()
    for i in range(20): a = R.uniform(0, 6.28); k.sph('verre', R.uniform(-13, 13) * 1.3, R.uniform(4, 40), R.uniform(0, 90), R.uniform(.5, 1.6), seg=12)
    k.save('glou'); k = Kit(); canard(k); k.save('glou_canard')

# ================= RONFLOPOLIS =================
def matelas(k, c, w=7, d=5, h=1.2): k.box(c, 0, h / 2, 0, w, h, d, .4); k.tor('blanc', 0, h, 0, .01, .01) if 0 else None; [k.sph('blanc', x * w / 2 * .9, h * .5, z * d / 2, .14, seg=6) for x in (-.8, -.3, .3, .8) for z in (-1, 1)]; k.box('blanc', 0, h * .5, 0, w + .06, .14, d + .06, .05)
def maison(k, c='rose', t='bleu'):
    for i, m in enumerate(('lavande', 'menthe', 'rose', 'citron')): k.push(R.uniform(-.2, .2), i * 1.2, 0, R.uniform(-.08, .08)); matelas(k, m); k.pop()
    k.push(0, 4.8, 0); k.box('creme', 0, 1.7, 0, 4, 3.4, 3.4, .15)
    for sx in (-1, 1): k.box(c, sx * 1.25, 4.2, 0, 3.3, .35, 4.3, .12, rz=-sx * .72)
    k.box('fenetre', 0, 1.9, -1.72, 1.3, 1.4, .1, .05); k.box('bois', 0, 1.9, -1.78, .12, 1.4, .08, 0); k.box('bois', 0, 1.9, -1.78, 1.3, .12, .08, 0); k.box(t, 1.1, 4.9, .6, .6, 1.4, .6, .06); k.pop()
def lampe(k): k.box('boisf', 0, 1, 0, 2.2, 2, 2, .15); k.sph('jaune', 0, 1.3, -1.05, .14, seg=6); k.cyl('blanc', 0, 2.7, 0, .15, .3, 1.4, 10); k.cyl('fenetre', 0, 3.7, 0, 1, .6, 1.1, 16)
def oreiller(k, c='rose', w=3.4, d=2.4):
    q = bmesh.new(); bmesh.ops.create_grid(q, x_segments=10, y_segments=10, size=1)
    top = [v for v in q.verts]; 
    for v in top: x, y = v.co.x, v.co.y; e = (1 - x ** 4) * (1 - y ** 4); p = 1 + .1 * (abs(x * y) ** 3) - .07 * ((1 - abs(y) ** 2) * abs(x) ** 6 + (1 - abs(x) ** 2) * abs(y) ** 6); v.co = Vector((x * w / 2 * p, .62 * e ** .5, -y * d / 2 * p))
    q2 = q.copy(); [setattr(v, 'co', Vector((v.co.x, -v.co.y, v.co.z))) for v in q2.verts]; bmesh.ops.reverse_faces(q2, faces=q2.faces[:]); k.add(c, q, Matrix.Translation((0, .6, 0))); k.add(c, q2, Matrix.Translation((0, .6, 0)))
def tete_lit(k, c='bois', w=16, h=7):
    for sx in (-1, 1): k.cyl(c, sx * w / 2, h / 2, 0, .75, .75, h, 14); k.sph(c, sx * w / 2, h + .7, 0, 1.15, seg=14)
    P = [(-w / 2, .5), (w / 2, .5), (w / 2, h * .7)] + [(w / 2 * math.cos(a), h * .7 + 2.4 * math.sin(a)) for a in [math.pi * i / 16 for i in range(1, 16)]] + [(-w / 2, h * .7)]; poly(k, c, P, .7)
def lune(k):
    P = [(8 * math.cos(a), 8 * math.sin(a)) for a in [H + math.pi * i / 22 for i in range(23)]] + [(3.2 - 5.6 * math.cos(H - math.pi * i / 22) * 1.0, -8 + 16 * i / 22) if 0 else (-(-1) * 0 + -4.3 * math.cos(-H + math.pi * i / 22), 8 * math.sin(-H + math.pi * i / 22)) for i in range(1, 22)]
    poly(k, 'lunee', P, 3); k.sph('lunee', -8.2, .6, 0, 1.1, .8, 10); k.rod('noir', (-6.6, 2.4, -1.6), (-5.2, 2.0, -1.6), .16); k.sph('rose', -5.4, -.2, -1.4, .8, .7, 8, 1, .3); k.rod('framb', (-7, -2.2, -1.5), (-6, -2.5, -1.5), .16)
    k.push(-2.2, 7.6, 0, 0, 1, 0, .55); k.tor('blanc', 0, 0, 0, 2.7, .6, 'y', 24, 7); k.wedge('menthe', 'lavande', [(2.7, .2), (2.2, 2.2), (1.2, 4), (.1, 5.6)], 14); k.sph('blanc', 0, 5.8, 0, .8, seg=10); k.pop()
def mouton(k):
    for x, y, z, r in ((0, 1.35, 0, .85), (-.6, 1.4, .1, .65), (.6, 1.4, 0, .65), (0, 1.85, 0, .65), (0, 1.3, .5, .6), (0, 1.3, -.5, .6), (-.95, 1.35, 0, .45), (.4, 1.8, .3, .5), (-.4, 1.8, -.2, .5)): k.sph('mousse', x, y, z, r, 1, 10)
    k.sph('noir', 1.15, 1.75, 0, .48, 1.15, 12, .9, .85); k.sph('mousse', 1.05, 2.2, 0, .36, .8, 8)
    for s in (-1, 1): k.sph('noir', 1.0, 1.95, s * .52, .22, .5, 8, .8, 1.3); k.sph('blanc', 1.52, 1.9, s * .18, .12, seg=7); [k.cyl('noir', x, .45, s * .4, .13, .16, .95, 8) for x in (-.5, .5)]
def reveil(k):  # suspendu à (0,0,0)
    k.cyl('boisf', 0, -2.6, 0, .17, .17, 5.2, 10); k.push(0, -6.3, 0); k.cyl('bleu', 0, 0, 0, 1.3, 1.3, .95, 26, 'z', .16); k.cyl('creme', 0, 0, -.5, 1.05, 1.05, .08, 24, 'z'); k.cyl('creme', 0, 0, .5, 1.05, 1.05, .08, 24, 'z')
    for zz in (-.56, .56): k.rod('noir', (0, 0, zz), (0, .75, zz), .07); k.rod('noir', (0, 0, zz), (.5, -.2, zz), .07); [k.sph('framb', .85 * math.cos(a), .85 * math.sin(a), zz, .08, seg=6) for a in [i * H for i in range(4)]]
    for s in (-1, 1): k.sph('jaune', s * .8, 1.25, 0, .55, .8, 12); k.rod('jaune', (s * .7, -1.1, 0), (s * 1.0, -1.55, 0), .14)
    k.pop()
if 'r' in Q:
    k = Kit(); [k.cyl('bois', sx * 8.6, .2, -10, .7, .7, 4.4, 14) or k.sph('jaune', sx * 8.6, 2.9, -10, .95, seg=14) for sx in (-1, 1)]; k.box('bois', 0, -.2, -10.2, 17, 1.4, .6, .15); pose(k, oreiller, -9.8, .2, -5, .9, 1.2, 'rose'); pose(k, oreiller, 9.8, .2, -5, -.9, 1.2, 'menthe')
    for i, (x, y, z) in enumerate(((-21, -6, 14), (22, -5, 30), (-22, -5, 58), (22, -6, 78), (-21, -4, 104), (22, -2, 128), (-22, -3, 158), (23, -6, 196), (-22, -8, 222), (22, -7, 250))):
        k.push(x, y, z, (-1 if x < 0 else 1) * -.5 + (math.pi if 0 else 0)); k.push(0, -1.8, 0); nuage(k, 3.2); k.pop(); maison(k, ('rose', 'bleu', 'turq', 'orange')[i % 4], ('bleu', 'rose')[i % 2]); k.push(5.6, -.3, -.6); lampe(k); k.pop(); k.pop()
    pose(k, lune, -25, 19, 136, .35, 1.7)
    for i in range(34): k.push(R.choice((-1, 1)) * R.uniform(26, 60), R.uniform(-14, 24), R.uniform(-10, 290), 0, R.uniform(1, 2.6)); nuage(k, 1, ('nuage', 'lavande', 'menthe')[i % 3] if i % 2 else 'nuage'); k.pop()
    for i in range(26): k.push(R.choice((-1, 1)) * R.uniform(14, 40), R.uniform(8, 34), R.uniform(0, 280)); poly(k, 'lampe', etoile(.9, .4), .3); k.pop()
    k.save('ronf')
    for n, f in (('mouton', mouton), ('reveil', reveil), ('oreiller', lambda k: oreiller(k, 'corps', 3.8, 5.0)), ('lit', tete_lit)): k = Kit(); f(k); k.save('ronf_' + n)

# ================= GRIBOUILLISTAN =================
def crayon(k, c='corps', L=16, r=.85):  # allongé le long de z, dessus plat à y = 0
    k.push(0, -r * .866, 0); k.cyl(c, 0, 0, 0, r, r, L, 6, 'z'); k.cyl('peau', 0, 0, L / 2 + .8, r, .28, 1.6, 6, 'z'); k.cyl(c, 0, 0, L / 2 + 1.85, .28, .03, .5, 6, 'z'); k.cyl('gris', 0, 0, -L / 2 - .4, r * 1.02, r * 1.02, .8, 14, 'z'); k.cyl('rose', 0, 0, -L / 2 - 1.2, r * .95, r * .95, .9, 14, 'z', .15); k.pop()
def livre(k, c, w=9, h=1.8, d=6.5): k.box('papier', .12, h / 2, 0, w - .5, h * .78, d - .4, .05); k.box(c, 0, .12, 0, w, .24, d, .08); k.box(c, 0, h - .12, 0, w, .24, d, .08); k.box(c, -w / 2, h / 2, 0, .3, h, d, .12)
def pot(k, c='bleu'):
    k.cyl(c, 0, 2.2, 0, 2.3, 2.6, 4.4, 24, b=.12, caps=True); k.tor('blanc', 0, 4.4, 0, 2.55, .2, 'y', 24, 6)
    for i, m in enumerate(('rouge', 'jaune', 'vert', 'violet', 'orange')): a = 6.28 * i / 5; k.push(1.3 * math.cos(a), 5.2, 1.3 * math.sin(a), 0, .5, -H + .14 * math.sin(a), .0); crayon(k, m, 9, .85); k.pop()
def gomme(k): k.box('rose', -1.1, .9, 0, 2.2, 1.8, 1.9, .28); k.box('bleu', .55, .9, 0, 1.9, 1.86, 1.96, .1); k.box('blanc', 1.6, .9, 0, .9, 1.8, 1.9, .25)
def punaise(k, c='rouge'): k.cyl(c, 0, .9, 0, .9, .6, .5, 16, b=.1); k.cyl(c, 0, 1.6, 0, .5, .55, 1.2, 14); k.cyl(c, 0, 2.3, 0, .85, .85, .35, 16, b=.1); k.cyl('gris', 0, .3, 0, .03, .1, 1.1, 8)
def trombone(k, c='vert'): [k.rod(c, a, b, .16, 8) for a, b in zip([(-1, -2, 0), (-1, 2, 0), (0, 2.8, 0), (1, 2, 0), (1, -1.6, 0), (.2, -2.3, 0), (-.5, -1.6, 0), (-.5, 1.4, 0)], [(-1, 2, 0), (0, 2.8, 0), (1, 2, 0), (1, -1.6, 0), (.2, -2.3, 0), (-.5, -1.6, 0), (-.5, 1.4, 0), (.4, 1.4, 0)])]
def craie(k, c, L=13): k.cyl(c, 0, L / 2, 0, 1.15, 1.15, L, 20, b=.1); k.cyl(c, 0, L + 1, 0, 1.0, .35, 2, 20); k.cyl('noir', 0, L * .5, 0, 1.18, 1.18, .25, 20); k.cyl('noir', 0, L * .5 + 2.6, 0, 1.18, 1.18, .25, 20); k.cyl('papier', 0, L * .5 + 1.3, 0, 1.17, 1.17, 2.3, 20)
def taille(k):  # taille-crayon géant : tunnel le long de z
    for a0 in range(12):
        a = math.pi * a0 / 11; k.push(9.0 * math.cos(a), 8.4 * math.sin(a), 0, 0, 1, 0, a); k.box('rouge' if a0 % 2 else 'jaune', 0, 0, 0, 1.4, 2.7, 10, .2); k.pop()
    k.box('gris', 0, 9.6, 0, 7, .5, 9, .1, rz=.1); k.cyl('noir', 0, 10, 0, .7, .7, .5, 14)
if 'd' in Q:
    k = Kit()
    for sx in (-1, 1):
        for i in range(7): k.tor('gris', sx * 7.6, .2, -7 + i * 3, 1.1, .16, 'z', 20, 6, .5); 
    k.push(-9, -1, 13, 0); craie(k, 'rouge'); k.pop(); k.push(9, -1, 13); craie(k, 'bleu'); k.pop(); k.push(0, 12.6, 13, H, .72); k.push(0, .6, 0); crayon(k, 'jaune', 23, .9); k.pop(); k.pop()
    C5 = ('rouge', 'bleu', 'vert', 'jaune', 'violet', 'orange', 'turq')
    for i, (x, y, z) in enumerate(((-22, -9, 8), (22, -9, 24), (-23, -10, 48), (23, -9, 70), (-22, -9, 96), (23, -8, 120), (-23, -8, 150), (22, -7, 176), (-22, -6, 206), (23, -6, 232), (-22, -6, 254))):
        k.push(x, y, z, R.uniform(-.4, .4)); n = R.randint(3, 5)
        for j in range(n): k.push(R.uniform(-.5, .5), j * 1.85, 0, R.uniform(-.25, .25), 1.25); livre(k, C5[(i + j * 2) % 7]); k.pop()
        k.push(0, n * 1.85 + .4, 0); t = i % 4
        if t == 0: pot(k, C5[(i + 3) % 7])
        elif t == 1: k.push(0, 0, 0, .5, 1.5); gomme(k); k.pop(); k.push(-3.5, 0, 1); punaise(k, 'jaune'); k.pop()
        elif t == 2: k.push(-2, 0, 0, .3); craie(k, 'orange', 7); k.pop(); k.push(2, 0, .6); craie(k, 'violet', 5); k.pop()
        else: k.push(0, 3, 0, .4, 1.4); trombone(k, 'rose'); k.pop(); k.push(3, 0, -1, 0, 1.2); punaise(k, 'bleu'); k.pop()
        k.pop(); k.pop()
    for i in range(12): k.push(R.choice((-1, 1)) * R.uniform(15, 30), R.uniform(6, 24), R.uniform(10, 250), R.uniform(0, 6), R.uniform(.9, 1.6)); (trombone if i % 2 else punaise)(k, C5[i % 7]); k.pop()
    pose(k, taille, 0, 0, 216); k.save('grib')
    for n, f in (('crayon', crayon), ('gomme', gomme)): k = Kit(); f(k); k.save('grib_' + n)
    k = Kit()  # avion en papier (dessus à y=0, pointe +z)
    q = bmesh.new(); V = {n: q.verts.new(p) for n, p in dict(a=(0, 0, 3.6), b=(-2.9, 0, -2.6), c=(2.9, 0, -2.6), d=(0, -1.5, -2.6), e=(-.35, 0, -2.6), f=(.35, 0, -2.6)).items()}
    for t in ('abe', 'afc', 'aed', 'adf', 'aef'): q.faces.new([V[c] for c in t])
    r = q.copy(); bmesh.ops.reverse_faces(r, faces=r.faces[:]); k.add('papier', q, Matrix()); k.add('papier', r, Matrix.Translation((0, -.04, 0))); k.rod('bleu', (0, .02, 3.3), (-2.6, .02, -2.4), .06); k.rod('bleu', (0, .02, 3.3), (2.6, .02, -2.4), .06); k.save('grib_avion')
    k = Kit(); k.cyl('blanc', 0, 0, 0, .95, .95, 3.2, 20, 'x', .1); k.cyl('vert', .1, 0, 0, 1.0, 1.0, 1.7, 20, 'x'); k.cyl('jaune', 1.9, 0, 0, .8, .8, .7, 20, 'x', .12); k.cyl('rouge', -1.75, 0, 0, .98, .98, .4, 20, 'x', .08); k.save('grib_colle')
    k = Kit(); k.box('jaune', 0, .9, 0, 12.2, .5, 1.15, .08); [k.box('noir', -5.8 + i * .4, 1.17, -.4 + (.09 if i % 5 else .2), .06, .03, .3 if i % 5 else .52, 0) for i in range(30)]; k.cyl('rouge', 0, .8, 0, .75, .75, 1.6, 18, b=.12); k.sph('blanc', 0, 1.65, 0, .4, .6, 10); k.save('grib_regle')

# ================= FLIPPERATOR =================
if 'f' in Q:
    TY = lambda z: 0 if z < 14 else (z - 14) * .17 if z < 44 else 5.1 if z < 64 else 5.1 + (z - 64) * .17 if z < 94 else 10.2 if z < 110 else 10.2 + (z - 110) * .2 if z < 126 else 13.4
    k = Kit(); zs = [-10, 14, 44, 64, 94, 110, 126, 146]
    for z0, z1 in zip(zs, zs[1:]):
        y0, y1 = TY(z0), TY(z1)
        for sx in (-1, 1):
            a, b = (sx * 9.6, y0 + .6, z0), (sx * 9.6, y1 + .6, z1); k.rod('magenta', a, b, .75, 10); k.rod('ncyan', (sx * 9.6, y0 + 1.35, z0), (sx * 9.6, y1 + 1.35, z1), .16, 8); k.rod('nrose', (sx * 10.2, y0 - .5, z0), (sx * 10.2, y1 - .5, z1), .22, 8); k.rod('fonce', (sx * 9.9, y0 - 1.4, z0), (sx * 9.9, y1 - 1.4, z1), .9, 8)
    for sx in (-1, 1):
        for i, z in enumerate(range(-6, 146, 8)): k.sph(('lampe', 'nrose', 'ncyan', 'nvert')[i % 4], sx * 9.6, TY(z) + 1.6, z, .36, seg=8)
        for z0 in (22, 72):  # rampes en tube transparentes sur les côtés
            P = [(sx * (11.5 + 2.6 * math.sin(math.pi * t)), TY(z0 + 22 * t) + 1.2 + 4 * math.sin(math.pi * t), z0 + 22 * t) for t in [i / 14 for i in range(15)]]
            for a, b in zip(P, P[1:]): k.rod('ncyan' if z0 == 22 else 'nvert', a, b, .2, 6); a2, b2 = [(p[0] + sx * 1.7, p[1], p[2]) for p in (a, b)]; k.rod('ncyan' if z0 == 22 else 'nvert', a2, b2, .2, 6)
            for p in P[::2]: k.tor('chrome', p[0] + sx * .85, p[1] + .1, p[2], .95, .1, 'z', 16, 5)
            k.sph('chrome', P[7][0] + sx * .85, P[7][1] + .5, P[7][2], .8, seg=14)
        for z in (52, 100): k.push(sx * 13.5, TY(z) + 1, z, -sx * .5, 1.3); k.cyl('violet', 0, 1.5, 0, 1.9, 1.9, 3, 20, b=.2); k.cyl('nrose', 0, 3.2, 0, 1.7, 1.7, .4, 20); k.push(0, 5.4, 0); poly(k, 'njaune', etoile(1.8, .8), .5); k.pop(); k.pop()
    k.push(0, 13.4, 140); k.cyl('jaune', 0, .3, 0, 6.6, 6.2, .6, 32, b=.1); k.cyl('magenta', 0, .85, 0, 5, 4.8, .5, 32, b=.1); k.tor('njaune', 0, .65, 0, 6.3, .14, 'y', 36, 6)
    k.box('rouge', 0, 2.2, 1.6, 3.4, 1, 2.6, .25); k.box('jaune', 0, 4.6, 3, 3.8, 6.4, .7, .25); k.box('rouge', 0, 4.4, 2.7, 2.8, 5, .5, .2); [k.box('jaune', s * 1.9, 3, 1.6, .5, 2.4, 2.8, .15) or k.sph('jaune', s * 1.7, 8.1, 3, .5, seg=10) for s in (-1, 1)]; k.sph('jaune', 0, 8.6, 3, .75, seg=12); k.pop()
    for sx in (-1, 1): k.push(sx * 10, 13.4, 144); k.cyl('noir', 0, 2, 0, .5, .8, 4, 12); k.push(0, 4.6, 0, 0, 1, -.8, sx * .5); k.cyl('gris', 0, 0, 0, 1.1, .8, 2, 16); k.cyl('lampe', 0, -1.05, 0, 1.0, 1.0, .1, 16); k.pop(); k.pop()
    for i in range(26):
        a, y, z = R.choice((-1, 1)) * R.uniform(24, 60), R.uniform(-6, 40), R.uniform(-10, 180); k.push(a, y, z, R.uniform(-.6, .6), R.uniform(1.2, 2.8)); n = ('nrose', 'ncyan', 'njaune', 'nvert')[i % 4]
        if i % 3: E = etoile(1.5, .68); [k.rod(n, (*p, 0), (*q_, 0), .13, 6) for p, q_ in zip(E, E[1:] + E[:1])]
        else: k.sph(('violet', 'turq', 'orange')[i % 9 // 3], 0, 0, 0, 1.3, seg=14); k.push(0, 0, 0, 0, 1, .4); k.tor(n, 0, 0, 0, 2.1, .16, 'y', 28, 5); k.pop()
        k.pop()
    k.save('flip')
    k = Kit(); P = [(-.95 * math.cos(t) - 0, .95 * math.sin(t)) for t in [-H + math.pi * i / 10 for i in range(11)]]; P = [(-1.0 * math.cos(t), 1.0 * math.sin(t)) for t in [H - math.pi * i / 10 for i in range(11)]] + [(5.6 + .5 * math.cos(t), .5 * math.sin(t)) for t in [-H + math.pi * i / 8 for i in range(9)]]
    poly(k, 'blanc', [(x * 1.0, y) for x, y in P], .9, Matrix.Translation((0, .55, 0)) @ Matrix.Rotation(-H, 4, 'X')); poly(k, 'magenta', [(x * .97 + .05, y * .82) for x, y in P], 1.1, Matrix.Translation((0, .6, 0)) @ Matrix.Rotation(-H, 4, 'X')); k.cyl('njaune', 0, 1.2, 0, .55, .55, .25, 16); k.rod('nrose', (1.2, 1.17, 0), (5.2, 1.17, 0), .12, 6); k.save('flip_bat')
    k = Kit(); k.sph('chrome', 0, 0, 0, 1.05, seg=20); k.sph('blanc', -.35, .55, -.55, .3, .8, 8); k.save('flip_bille')
