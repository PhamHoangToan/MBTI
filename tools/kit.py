"""Bộ dụng cụ dựng hình "đất sét" dùng chung cho mọi minh họa."""
import bpy, bmesh, math, random
from contextlib import contextmanager
from mathutils import Vector, Matrix

LAV, MINT, YEL, CREAM, NAVY, PUR = '#CFC7FF', '#8FDACC', '#FFD37A', '#FFF9EE', '#34365A', '#7565C9'
WHITE, PINK, CORAL, SKY, BROWN, GREEN, GREY = '#FFFFFF', '#FFB3BD', '#FF8F7A', '#A9CDF7', '#8A5A44', '#4FB59F', '#B9BBD0'

_mats, _stack = {}, []

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear(); _stack.clear(); random.seed(7)

def lin(c):
    c = c / 255
    return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4

def mat(hexc, rough=.5, emit=0, metal=0):
    key = (hexc, rough, emit, metal)
    if key not in _mats:
        m = bpy.data.materials.new(str(key)); m.use_nodes = True
        b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        rgb = [lin(int(hexc[i:i + 2], 16)) for i in (1, 3, 5)] + [1]
        b.inputs['Base Color'].default_value = rgb
        b.inputs['Roughness'].default_value = rough
        b.inputs['Metallic'].default_value = metal
        b.inputs['Coat Weight'].default_value = .15
        if emit:
            b.inputs['Emission Color'].default_value = rgb
            b.inputs['Emission Strength'].default_value = emit
        _mats[key] = m
    return _mats[key]

def link(data, col, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1)):
    o = bpy.data.objects.new('o', data)
    bpy.context.scene.collection.objects.link(o)
    o.location, o.rotation_euler = loc, [math.radians(a) for a in rot]
    o.scale = (scale,) * 3 if isinstance(scale, (int, float)) else scale
    if col: data.materials.append(mat(*col) if isinstance(col, tuple) else mat(col))
    if _stack: o.parent = _stack[-1]
    return o

@contextmanager
def grp(loc=(0, 0, 0), rot=(0, 0, 0), scale=1):
    e = link(None, None, loc, rot, scale)
    _stack.append(e)
    try: yield e
    finally: _stack.pop()

def _mesh(bm, smooth=True):
    me = bpy.data.meshes.new('m'); bm.to_mesh(me); bm.free()
    if smooth:
        for p in me.polygons: p.use_smooth = True
    return me

def bevel(o, w, seg=4):
    m = o.modifiers.new('b', 'BEVEL'); m.width = w; m.segments = seg; m.limit_method = 'ANGLE'
    o.modifiers.new('w', 'WEIGHTED_NORMAL')
    return o

def sphere(loc, r, col, scale=(1, 1, 1), rot=(0, 0, 0)):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=24, radius=r)
    return link(_mesh(bm), col, loc, rot, scale)

def box(loc, size, col, b=.05, rot=(0, 0, 0)):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    return bevel(link(_mesh(bm), col, loc, rot), min(b, min(size) * .49))

def cyl(loc, r, h, col, rot=(0, 0, 0), b=.04, r2=None, seg=64):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)
    return bevel(link(_mesh(bm), col, loc, rot), min(b, h * .45))

def torus(loc, R, r, col, rot=(0, 0, 0), scale=(1, 1, 1)):
    pts = [(R * math.cos(a), R * math.sin(a), 0) for a in [i * math.tau / 48 for i in range(48)]]
    return tube(pts, r, col, True, loc, rot, scale)

def tube(pts, r, col, cyclic=False, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), smooth=True):
    """Ống tròn đi qua các điểm, bo hai đầu."""
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 6
    cu.use_fill_caps = True; cu.resolution_u = 12
    s = cu.splines.new('BEZIER' if smooth else 'POLY')
    if smooth:
        s.bezier_points.add(len(pts) - 1)
        for bp, p in zip(s.bezier_points, pts):
            bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    else:
        s.points.add(len(pts) - 1)
        for bp, p in zip(s.points, pts): bp.co = (*p, 1)
    s.use_cyclic_u = cyclic
    if not cyclic:
        with grp(loc, rot, scale):
            for p in (pts[0], pts[-1]): sphere(p, r, col)
    return link(cu, col, loc, rot, scale)

def lathe(profile, col, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), sub=2, seg=32):
    """Xoay một đường viền (r, z) quanh trục đứng."""
    bm = bmesh.new(); rings = []
    for r, z in profile:
        if r <= 1e-5: rings.append([bm.verts.new((0, 0, z))])
        else: rings.append([bm.verts.new((r * math.cos(i * math.tau / seg), r * math.sin(i * math.tau / seg), z)) for i in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for i in range(seg):
            j = (i + 1) % seg
            f = [a[i % len(a)], a[j % len(a)], b[j % len(b)], b[i % len(b)]]
            f = list(dict.fromkeys(f))
            if len(f) > 2: bm.faces.new(f)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = link(_mesh(bm), col, loc, rot, scale)
    if sub: m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = sub
    return o

def plate(pts, depth, col, loc=(0, 0, 0), rot=(90, 0, 0), scale=1, b=.04, smooth=False, holes=()):
    """Hình phẳng đùn khối. Mặc định đứng, quay mặt về phía trước (-Y)."""
    cu = bpy.data.curves.new('p', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    cu.extrude = max(depth / 2 - b, 0.001); cu.bevel_depth = b; cu.bevel_resolution = 4; cu.offset = -b
    for ring in (pts, *holes):
        s = cu.splines.new('BEZIER' if smooth else 'POLY')
        if smooth:
            s.bezier_points.add(len(ring) - 1)
            for bp, p in zip(s.bezier_points, ring):
                bp.co = (*p, 0); bp.handle_left_type = bp.handle_right_type = 'AUTO'
        else:
            s.points.add(len(ring) - 1)
            for bp, p in zip(s.points, ring): bp.co = (*p, 0, 1)
        s.use_cyclic_u = True
    return link(cu, col, loc, rot, scale)

def circle(r, n=40, c=(0, 0)):
    return [(c[0] + r * math.cos(i * math.tau / n), c[1] + r * math.sin(i * math.tau / n)) for i in range(n)]

def rrect(w, h, r, n=8):
    out = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n); out.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return out

def heart(s=1, n=60):
    return [(s * 16 * math.sin(t) ** 3 / 17, s * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 17)
            for t in [i * math.tau / n + .001 for i in range(n)]]

def star(R=1, k=.52, n=5):
    return [((R if i % 2 == 0 else R * k) * math.sin(i * math.pi / n), (R if i % 2 == 0 else R * k) * math.cos(i * math.pi / n)) for i in range(2 * n)]

def star3d(loc, r, col=YEL, rot=(90, 0, 0)): return plate(star(r, .58), r * .5, col, loc, rot, b=r * .16)
def heart3d(loc, r, col=CORAL, rot=(90, 0, 0)):
    """Trái tim phồng: chồng các vòng viền thu nhỏ dần theo độ dày."""
    bm = bmesh.new(); n, k = 48, 9; rings = []
    for j in range(-k + 1, k):
        ph = j / k * math.pi / 2; c = math.cos(ph) ** .6
        rings.append([bm.verts.new((x * c, y * c, r * .36 * math.sin(ph))) for x, y in heart(r, n)])
    for a, b in zip(rings, rings[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    for ring, z in ((rings[0], -1), (rings[-1], 1)):
        v = bm.verts.new((0, 0, z * r * .36))
        for i in range(n): bm.faces.new((ring[i], ring[(i + 1) % n], v))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = link(_mesh(bm), col, loc, rot); m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = 1
    return o

def cloud(loc, s=1, col=WHITE):
    with grp(loc, scale=s):
        for x, z, r in ((-.55, 0, .3), (-.15, .16, .42), (.35, .08, .36), (.7, -.04, .24), (.1, -.08, .34)):
            sphere((x, 0, z), r, col, (1, .8, .85))

def pine(loc, s=1, col=GREEN):
    with grp(loc, scale=s):
        cyl((0, 0, .12), .07, .24, BROWN)
        for z, r in ((.38, .32), (.62, .25), (.84, .17)): cyl((0, 0, z), r, .36, col, r2=.03, b=.05)

def bush(loc, s=1, col=GREEN):
    with grp(loc, scale=s):
        for x, y, z, r in ((0, 0, .16, .2), (.2, .05, .12, .14), (-.19, -.03, .12, .15)): sphere((x, y, z), r, col)

# ---------- render ----------
def _pts():
    dg = bpy.context.evaluated_depsgraph_get()
    for o in bpy.context.scene.objects:
        if o.type in ('MESH', 'CURVE'):
            e = o.evaluated_get(dg)
            for c in e.bound_box: yield e.matrix_world @ Vector(c)

def shoot(path, w, h, az=0, el=8, fit=1.06, center=None, span=None, samples=72):
    sc = bpy.context.scene
    bpy.context.view_layer.update()
    a, e = math.radians(az), math.radians(el)
    d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    q = (-d).to_track_quat('-Z', 'Y'); right, up = q @ Vector((1, 0, 0)), q @ Vector((0, 1, 0))
    if center is None:
        P = list(_pts()); xs, ys = [p.dot(right) for p in P], [p.dot(up) for p in P]
        cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
        sx, sy = max(xs) - min(xs), max(ys) - min(ys)
        big = max(sx, sy * w / h) if w >= h else max(sy, sx * h / w)
        span = big * fit
        c = right * cx + up * cy
    else: c = Vector(center)
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = span; cam.clip_end = 200
    co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co)
    co.rotation_mode = 'QUATERNION'; co.rotation_quaternion = q; co.location = c + d * 40; sc.camera = co
    k = span / 3
    for off, power, size, colr in (((-3, 5, 4), 330, 3.5, (1, .95, .88)), ((4.5, 4, 1), 120, 4, (.88, .86, 1)), ((2.5, -4, 4.5), 260, 2.5, (.95, .9, 1))):
        L = bpy.data.lights.new('l', 'AREA'); L.energy = power * k * k; L.size = size * k; L.color = colr
        lo = bpy.data.objects.new('l', L); sc.collection.objects.link(lo)
        # off = (ngang, về phía camera, lên)
        flat = Vector((d.x, d.y, 0)).normalized()
        lo.location = c + (right * off[0] + flat * off[1] + Vector((0, 0, off[2]))) * k
        lo.rotation_mode = 'QUATERNION'; lo.rotation_quaternion = (c - lo.location).to_track_quat('-Z', 'Y')
    wd = bpy.data.worlds.new('w'); wd.use_nodes = True; sc.world = wd
    bg = next(n for n in wd.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs[0].default_value = (.93, .92, 1, 1); bg.inputs[1].default_value = .55
    sc.render.engine = 'CYCLES'
    pr = bpy.context.preferences.addons['cycles'].preferences
    pr.compute_device_type = 'METAL'; pr.get_devices()
    for dv in pr.devices: dv.use = True
    sc.cycles.device = 'GPU'; sc.cycles.samples = samples; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 6
    sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100
    sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    sc.render.filepath = path; bpy.ops.render.render(write_still=True)
