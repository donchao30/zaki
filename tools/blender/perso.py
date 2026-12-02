# Pièces communes aux persos habillés (métiers, sports...) : corps Zaki, visage, vêtements, chapeaux.
import math
from kit import *

SKIN = 0xf6b48c

def zaki(cols, cuts=(), skin=SKIN, c=(0, 0, 0.62), r=(0.38, 0.34, 0.52), p=2.3, n=48, deform=None):
    """Corps en haricot. cols : couleurs de bas en haut (len(cuts)+1), cuts : hauteurs z des changements."""
    ms = [m if not isinstance(m, int) else mat('c%06x' % m, m, 0.55) for m in cols]
    b = sq('corps', c, r, p=p, material=ms[-1], n=n, deform=deform)
    if cuts: stripes(b, (0, 0, 1), list(cuts), ms)
    return b, Surf(b)

def M(c, rough=0.55, emit=0.0):
    return mat('c%06x' % c, c, rough, emit)

def cute(s, z=0.82, sep=0.25, er=0.052, mouth='smile', brows=False, cheeks=True, **k):
    face(s, 0, z, sep, er, style='black', brows=brows, cheeks=cheeks, mouth=mouth, mouth_dz=k.pop('mouth_dz', 0.085),
         mouth_w=k.pop('mouth_w', 0.045), eye_h=k.pop('eye_h', er * 1.15), cheek_col=k.pop('cheek_col', 0xff8a96), **k)

def brow_lines(s, z, sep, ang=0.0, col=0x3a2010, w=0.09, r=0.012):
    """Sourcils droits (ang>0 : froncés vers le centre)."""
    for sgn in (-1, 1):
        a = s.hit(sgn * (sep / 2 - w / 2), z - ang * w / 2); b = s.hit(sgn * (sep / 2 + w / 2), z + ang * w / 2)
        tube('sourcil', [a[0] + a[1] * 0.01, b[0] + b[1] * 0.01], r, M(col, 0.5))

def on(s, x, z, off=0.0, d=(0, 1, 0)):
    hl, hn = s.hit(x, z, d)[:2]
    return hl + hn * off, hn

def curve_on(s, pts, r, col, off=None, d=(0, 1, 0), bone='Spine01'):
    off = r * 0.8 if off is None else off
    P = [on(s, x, z, off, d)[0] for x, z in pts]
    return tube('trait', P, r, col if not isinstance(col, int) else M(col), bone=bone)

def button(s, x, z, col, r=0.018, d=(0, 1, 0)):
    p, n = on(s, x, z, 0.004, d)
    return ell('bouton', tuple(p), (r, r, r), M(col, 0.35))

def arms(sleeve, hand=SKIN, sh=(0.34, 0.56), hd=(0.48, 0.34), r=0.085, cuff=None, hand_r=0.068):
    stub_arms(0, sh=sh, hand=hd, r=r, r2=r * 0.95, material=M(sleeve) if isinstance(sleeve, int) else sleeve)
    for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
        hp = Vector((sgn * (hd[0] + 0.012), -0.005, hd[1] - 0.055))
        ell('main', tuple(hp), (hand_r, hand_r * 0.92, hand_r * 0.95), M(hand) if isinstance(hand, int) else hand, bone=bone)
        if cuff is not None:
            tube('manchette', [(sgn * (hd[0] - 0.01), 0, hd[1] + 0.025), (sgn * (hd[0] + 0.004), 0, hd[1] - 0.005)], r * 1.04, M(cuff), bone=bone)

def hand_pt(sgn, hd=(0.48, 0.34)):
    return Vector((sgn * (hd[0] + 0.012), -0.04, hd[1] - 0.055))

def legs(pants, shoes, x=0.15, top=0.3, r=0.09, foot=(0.095, 0.125, 0.05)):
    stub_legs(0, x=x, top=top, r=r, foot=foot, material=M(pants) if isinstance(pants, int) else pants, foot_mat=M(shoes, 0.4))

def cap(col, z=1.0, rad=0.36, h=0.17, visor=None, visor_len=0.11, band=None, sy=0.95, tilt=0.0, rond=False):
    """Casquette / képi : calotte + visière.  rond=True : casque en dôme."""
    prof = [(rad * math.cos(t), h * math.sin(t)) for t in [math.pi / 2 * i / 10 for i in range(11)]] if rond else [(rad, 0.0), (rad * 1.01, h * 0.4), (rad * 0.85, h * 0.85), (rad * 0.4, h * 1.02), (0.0, h * 1.05)]
    prof[-1] = (0.0, prof[-1][1])
    o = lathe('calotte', prof, M(col), c=(0, 0.0, z), sy=sy)
    if band is not None:
        lathe('bandeau', [(rad * 1.015, -0.005), (rad * 1.03, 0.0), (rad * 1.03, h * 0.3), (rad * 1.015, h * 0.32)], M(band), c=(0, 0, z), sy=sy)
    if visor is not None:
        pts = [(rad * 0.9 * math.cos(a), -rad * sy * 0.9 * math.sin(a)) for a in [math.pi * i / 16 for i in range(17)]]
        pts += [(rad * 0.9 * math.cos(a) * 1.05, -(rad * sy * 0.9 + visor_len) * math.sin(a)) for a in [math.pi * (16 - i) / 16 for i in range(17)]]
        slab('visiere', pts, 0.02, M(visor), origin=(0, 0, z + 0.005), u=(1, 0, 0), v=(0, 1, 0.1 + tilt))
    return o

def brim_hat(col, z=1.0, crown_r=0.27, crown_h=0.2, brim_r=0.5, band=None, dent=True, sy=0.95, curl=0.03):
    """Chapeau à bord (paille, cowboy...)."""
    lathe('bord', [(0.0, -0.012), (brim_r * 0.9, -0.01 + curl * 0.2), (brim_r, curl), (brim_r * 0.98, curl + 0.016), (brim_r * 0.88, 0.006 + curl * 0.2), (0.0, 0.012)], M(col), c=(0, 0, z), sy=sy)
    prof = [(crown_r, 0.0), (crown_r * 1.0, crown_h * 0.6), (crown_r * 0.92, crown_h * 0.92), (crown_r * 0.6, crown_h * (0.94 if dent else 1.02)), (0.0, crown_h * (0.86 if dent else 1.05))]
    lathe('calotte', prof, M(col), c=(0, 0, z), sy=sy)
    if band is not None:
        lathe('ruban', [(crown_r * 1.01, 0.008), (crown_r * 1.03, 0.012), (crown_r * 1.03, 0.06), (crown_r * 1.01, 0.065)], M(band), c=(0, 0, z), sy=sy)

def shell(col, z0, z1, ycut=-0.15, off=0.012, c=(0, 0, 0.62), r=(0.38, 0.34, 0.52), p=2.3, keep_front=False, solid=0.0):
    """Vêtement qui épouse le corps entre z0 et z1 ; sans le devant (y < ycut) sauf keep_front."""
    o = sq('coque', c, r, p=p, material=M(col) if isinstance(col, int) else col, n=40, bone=None)
    me = o.data; bm = bmesh.new(); bm.from_mesh(me)
    for z in (z0, z1): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1))
    if not keep_front: bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, ycut, 0), plane_no=(0, 1, 0))
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (z0 < f.calc_center_median().z < z1) or (not keep_front and f.calc_center_median().y < ycut)], context='FACES')
    bm.normal_update()
    for v in bm.verts: v.co += v.normal * off
    bm.to_mesh(me); bm.free()
    if solid: m_ = o.modifiers.new('e', 'SOLIDIFY'); m_.thickness = solid
    return add(to_mesh(o))

def flap(s, sgn, col, z=0.47, top=0.2, bot=-0.3, inner=0.04):
    """Pan avant d'une veste ouverte."""
    pts = [(inner, top), (0.14, top + 0.02), (0.24, 0.0), (0.26, bot), (0.06, bot), (inner + 0.01, 0.04)]
    return decal('pan', s, sgn * 0.2, z, R_poly([(sgn * (x - 0.14), y) for x, y in pts]), M(col) if isinstance(col, int) else col, h=dome(0.014), off=0.004, rings=12, seg=70)

def hair_cap(s, col, z=0.95, w=0.36, h=0.28, fringe=None, back=True, thick=0.035):
    """Cheveux : calotte sur le haut de la tête + frange optionnelle [(x, y)...] en bas."""
    cap = []
    for k in range(41):
        a = math.pi * k / 40
        cap.append((w * math.cos(a), h * math.sin(a)))
    cap += fringe or [(-w, -0.04), (-w * 0.5, -0.06), (0.0, -0.05), (w * 0.5, -0.06), (w, -0.04)]
    decal('cheveux', s, 0, z, R_poly(cap), M(col, 0.5), h=dome(thick), off=0.004, rings=14, seg=96)
    if back:
        decal('cheveux_dos', s, 0, 0, R_ell(w, h * 1.3), M(col, 0.5), h=dome(thick), off=0.004, rings=12, seg=72, d=(0, -1, 0), origin=(0, 3, z - 0.02))
    return ell('calotte', (0, 0.03, z + 0.04), (w * 0.95, 0.31, h * 0.68), M(col, 0.5))

def shorts(s, col, z=0.36):
    """Short/pantalon : bas du corps coloré jusqu'à z (via stripes sur le corps)."""
    pass
