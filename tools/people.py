"""16 nhân vật MBTI, 4 hòn đảo nhóm, cảnh hero và ngọn núi ước mơ."""
import os
from kit import *
from kit import _mesh
import objects as O

BLACK, DBROWN, CHEST = '#2B2838', '#4A3128', '#7A4B36'
S1, S2, S3 = '#FFD9BF', '#F3C09C', '#D99F78'

def hair(style, c, R=.62):
    sidez = {'bob': -.42, 'long': -.5, 'pig': -.2, 'tail': -.12, 'bun': -.12, 'buns': -.12}.get(style, -.05)
    if style != 'curly' or True:
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=56, v_segments=40, radius=R * 1.07)
        def cut(v):
            y, z = v.co.y / R, v.co.z / R
            t = min(max((-y + .12) / .5, 0), 1); t = t * t * (3 - 2 * t)
            return z < (sidez / .62 if y < .35 else min(sidez / .62, -.55)) * (1 - t) + .42 * t
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if cut(v)], context='VERTS')
        o = link(_mesh(bm), c)
        m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .09; m.offset = -1
        m = o.modifiers.new('m', 'SMOOTH'); m.factor = .5; m.iterations = 4
        m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = 1
    def lock(x, z, w, h, r): sphere((x * R, -R * math.sqrt(max(1 - x * x - z * z, .05)) * 1.0, z * R), 1, c, (w * R, .13 * R, h * R), (0, r, 0))
    if style in ('short', 'spiky'):
        for x, z, w, h, r in ((-.38, .5, .36, .2, -28), (.1, .56, .42, .2, 12), (.5, .46, .26, .18, 32)): lock(x, z, w, h, r)
    elif style == 'side':
        for x, z, w, h, r in ((-.45, .47, .24, .2, -40), (.15, .55, .55, .22, 18), (.58, .36, .2, .22, 48)): lock(x, z, w, h, r)
    elif style in ('bob', 'long', 'buns'):
        for i in range(5): lock(-.5 + i * .25, .44 - abs(i - 2) * .02, .16, .24, (i - 2) * 7)
    elif style in ('pig', 'tail', 'bun'):
        for s in (-1, 1): lock(s * .34, .5, .42, .2, s * 30)
    if style == 'bob':
        for s in (-1, 1): sphere((s * .6, .06, -.2), 1, c, (.13, .36, .42), (0, s * 8, 0))
        sphere((0, .3, -.2), 1, c, (.6, .4, .42))
    if style == 'spiky':
        for x, y, z, rx, ry in ((-.3, 0, .56, 0, -25), (0, -.1, .66, 12, 0), (.28, 0, .58, 0, 24), (-.12, .25, .6, -25, -10), (.16, .28, .58, -25, 12)): cyl((x, y, z), .2, .36, c, (rx, ry, 0), .05, .04)
    if style == 'curly':
        for i in range(70):
            z = 1 - i / 70 * 1.45; a = i * 2.39996; r = math.sqrt(max(1 - z * z, 0)); x, y = r * math.cos(a), r * math.sin(a)
            if y < -.2 and z < .42: continue
            sphere((x * .62, y * .6, z * .62 + .03), .165, c)
    if style == 'long': lathe([(0, -.85), (.4, -.85), (.56, -.6), (.6, -.1), (.5, .3), (0, .4)], c, (0, .16, -.1), scale=(1, .72, 1))
    if style == 'tail': torus((0, .55, .38), .13, .05, CORAL, (55, 0, 0)); tube([(0, .55, .4), (.25, .92, .45), (.48, .95, 0), (.5, .85, -.45)], .17, c)
    if style == 'bun': sphere((0, .12, .78), .27, c); torus((0, .1, .62), .2, .05, YEL)
    if style == 'buns':
        for s in (-1, 1): sphere((s * .5, .08, .55), .25, c)
    if style == 'pig':
        for s in (-1, 1): sphere((s * .66, .08, -.05), .1, YEL); tube([(s * .7, .08, -.12), (s * .85, .05, -.4), (s * .74, 0, -.72)], .14, c)

def person(look, skin, hcol, top, pants, shoes=WHITE, L=(-.62, -.12, .72), R=(.62, -.12, .72), outfit='hoodie', trim=WHITE, glasses=None, smile=1, wink=False, cap=None):
    # chân
    for s in (-1, 1):
        cyl((s * .17, 0, .33), .135, .5, pants, b=.05); sphere((s * .18, -.07, .09), .16, shoes, (.95, 1.35, .68)); box((s * .18, -.07, .03), (.27, .4, .06), NAVY, .025)
    if outfit == 'dress': lathe([(0, .36), (.46, .36), (.45, .44), (.33, .9), (.24, 1.26), (0, 1.32)], top)
    else: lathe([(0, .48), (.33, .48), (.37, .56), (.35, .85), (.27, 1.2), (.16, 1.33), (0, 1.34)], top)
    if outfit == 'hoodie':
        torus((0, .04, 1.27), .25, .09, top); box((0, -.34, .7), (.36, .1, .2), trim, .05, (-6, 0, 0))
        for s in (-1, 1): cyl((s * .08, -.33, 1.07), .015, .2, trim, (-14, 0, 0), .005)
    elif outfit == 'blazer':
        plate([(-.13, 0), (.13, 0), (0, -.46)], .06, WHITE, (0, -.285, 1.26), (82, 0, 0), b=.01); plate([(-.035, 0), (.035, 0), (.05, -.27), (0, -.33), (-.05, -.27)], .05, trim, (0, -.325, 1.23), (82, 0, 0), b=.01); torus((0, .02, 1.28), .2, .05, WHITE)
        for z in (.72, .6): sphere((0, -.375, z), .025, trim)
    elif outfit == 'scarf': torus((0, 0, 1.26), .25, .1, trim); tube([(.16, -.28, 1.2), (.18, -.37, .85)], .08, trim)
    elif outfit == 'overall':
        box((0, -.31, .92), (.36, .1, .34), pants, .04, (-10, 0, 0)); lathe([(0, .46), (.35, .46), (.39, .55), (.375, .76), (0, .76)], pants)
        for s in (-1, 1): tube([(s * .15, -.31, 1.05), (s * .19, -.2, 1.26)], .035, pants); sphere((s * .13, -.36, 1.03), .03, YEL)
    elif outfit == 'dress': torus((0, 0, 1.27), .2, .05, trim); lathe([(0, .35), (.475, .35), (.47, .42), (0, .42)], trim, sub=1)
    elif outfit == 'stripe':
        for z, r in ((.68, .365), (.86, .35), (1.04, .31)): torus((0, 0, z), r - .012, .03, trim)
        torus((0, 0, 1.29), .18, .045, trim)
    # tay
    for s, h in ((-1, L), (1, R)):
        sh = (s * .25, 0, 1.17); mid = ((sh[0] + h[0]) / 2 + s * .09, (sh[1] + h[1]) / 2 + .03, (sh[2] + h[2]) / 2 - .05)
        tube([sh, mid, h], .105, top); sphere(h, .125, skin)
    # đầu
    with grp((0, 0, 1.86)):
        sphere((0, 0, 0), .62, skin, (1.02, .97, .96))
        for s in (-1, 1):
            sphere((s * .62, .03, -.06), .11, skin, (.6, 1, 1.1))
            if wink and s == 1: tube([(.15, -.585, -.03), (.23, -.585, .02), (.31, -.56, -.03)], .02, BLACK)
            else: sphere((s * .22, -.565, -.02), .078, BLACK, (.85, .45, 1.2)); sphere((s * .22 + .02, -.602, .025), .021, WHITE)
            sphere((s * .37, -.485, -.17), .085, '#FF9E94', (1, .35, .62), (0, 0, s * 35)); tube([(s * .14, -.585, .16), (s * .22, -.578, .185), (s * .3, -.55, .165)], .017, hcol)
        sphere((0, -.605, -.09), .035, skin)
        if smile == 2: plate([(-.12, 0), (.12, 0), (.09, -.08), (0, -.12), (-.09, -.08)], .03, '#B34A4A', (0, -.575, -.17), (82, 0, 0), b=.008)
        else: tube([(-.1, -.572, -.21), (0, -.572, -.25), (.1, -.572, -.21)], .018, '#9A4A44')
        hair(look, hcol)
        if glasses:
            for s in (-1, 1): torus((s * .23, -.63, -.01), .155, .022, glasses, (86, 0, s * 8)); tube([(s * .38, -.6, .01), (s * .575, -.24, .02)], .018, glasses)
            tube([(-.08, -.655, .02), (.08, -.655, .02)], .018, glasses)
        if cap:
            lathe([(.7, .16), (.69, .32), (.52, .6), (0, .76), ], cap); cyl((0, -.62, .27), .42, .05, cap, (14, 0, 0), .02); sphere((0, 0, .76), .06, WHITE)

def at(fn, loc, s=1, rot=(0, 0, 0), *a):
    with grp(loc, rot, s): fn(*a)

def telescope():
    for a in (0, 120, 240): tube([(0, 0, .8), (.38 * math.cos(math.radians(a)), .38 * math.sin(math.radians(a)), 0)], .035, NAVY)
    with grp((0, 0, .95), (0, 60, 0)): cyl((0, 0, .1), .15, .8, PUR); cyl((0, 0, .56), .2, .2, YEL); cyl((0, 0, -.4), .1, .25, NAVY)

def atom():
    sphere((0, 0, 0), .13, YEL)
    for a in (0, 60, 120): torus((0, 0, 0), .42, .022, PUR, (90, a, 0), (1, .38, 1))
    for x, z in ((.42, 0), (-.21, .36), (-.2, -.36)): sphere((x, -.02, z), .055, CORAL)

def flag(c=CORAL):
    cyl((0, 0, .75), .035, 1.7, WHITE); sphere((0, 0, 1.62), .07, YEL); plate([(0, 0), (.25, .05), (.45, -.02), (.72, .04), (.72, .46), (.45, .4), (.25, .47), (0, .42)], .06, c, (.02, 0, 1.12), b=.02)

def lantern():
    torus((0, 0, .5), .1, .025, NAVY, (90, 0, 0)); cyl((0, 0, .36), .2, .12, NAVY, r2=.06); lathe([(0, -.05), (.17, -.05), (.2, .1), (.17, .3), (0, .3)], (YEL, .4, .9)); cyl((0, 0, -.07), .2, .08, NAVY)
    for a in range(4): x, y = .19 * math.cos(a * 1.571 + .78), .19 * math.sin(a * 1.571 + .78); cyl((x, y, .12), .018, .36, NAVY, b=.005)

def openbook(c=MINT):
    for s in (-1, 1):
        with grp(rot=(0, -s * 14, 0)): box((s * .27, 0, 0), (.54, .7, .05), c, .02); box((s * .26, 0, .05), (.48, .62, .07), CREAM, .03); [box((s * .27, .18 - i * .12, .09), (.32, .025, .01), GREY, .003) for i in range(4)]

def balloons():
    for x, z, c in ((-.28, 1.25, CORAL), (.02, 1.52, YEL), (.32, 1.2, PUR)):
        tube([(0, 0, 0), (x * .4, 0, z * .5), (x, 0, z - .3)], .012, GREY); sphere((x, 0, z), .25, c, (1, 1, 1.18)); cyl((x, 0, z - .31), .05, .06, c, r2=.02)

def clipboard():
    box((0, 0, 0), (.62, .07, .82), BROWN, .04); box((0, -.04, -.03), (.52, .03, .68), CREAM, .01); box((0, -.05, .38), (.24, .08, .1), GREY, .03)
    for i in range(3): box((.06, -.065, .18 - i * .2), (.26, .02, .04), GREY, .01); tube([(-.2, -.07, .18 - i * .2), (-.165, -.07, .14 - i * .2), (-.1, -.07, .23 - i * .2)], .016, GREEN, smooth=False)

def plant():
    lathe([(0, 0), (.17, 0), (.24, .3), (.26, .32), (0, .3)], CORAL)
    for a, h in ((-38, .42), (0, .55), (36, .44)):
        with grp((0, 0, .3), (0, a, 0)): cyl((0, 0, h / 2), .02, h, GREEN, b=.005); sphere((0, 0, h), .15, GREEN, (.62, .4, 1.15))

def gift(c=MINT):
    box((0, 0, .26), (.62, .62, .5), c, .05); box((0, 0, .5), (.7, .7, .12), c, .04); box((0, 0, .29), (.12, .72, .57), WHITE, .02); box((0, 0, .29), (.72, .12, .57), WHITE, .02)
    for s in (-1, 1): torus((s * .13, 0, .62), .11, .04, CORAL, (90, s * 28, 0), (1.2, .8, 1))

def skateboard():
    plate(rrect(1.5, .42, .2), .07, YEL, (0, 0, .2), (0, 0, 0), b=.03)
    for x in (-.48, .48):
        for y in (-.13, .13): cyl((x, y, .09), .09, .1, CORAL, (90, 0, 0))

def ruler():
    box((0, 0, 0), (.24, .06, 1.5), YEL, .02); [box((-.05 if i % 2 else -.03, -.035, -.65 + i * .13), (.08 if i % 2 else .13, .02, .02), NAVY, .005) for i in range(11)]

def _t(**k): return lambda: person(**k)
def intj():
    person('side', S1, BLACK, PUR, NAVY, outfit='blazer', trim=YEL, glasses=NAVY, L=(-.5, -.35, 1.02), R=(.62, -.2, .85)); at(telescope, (.92, -.1, 0), 1)
def intp():
    person('curly', S2, DBROWN, LAV, NAVY, trim=PUR, glasses=PUR, L=(-.33, -.5, 1.18), R=(.72, -.2, 1.25)); at(atom, (.95, -.25, 1.72), .95)
def entj():
    person('tail', S1, DBROWN, NAVY, NAVY, outfit='blazer', trim=CORAL, L=(-.45, -.12, .82), R=(.78, -.15, 1.2), shoes=PUR); at(flag, (.8, -.2, 0), 1.08, (0, 0, 0), PUR)
def entp():
    person('spiky', S2, CHEST, YEL, PUR, trim=WHITE, smile=2, wink=True, L=(-.68, -.25, 1.32), R=(.7, -.2, .95)); at(O.bulb, (-.82, -.25, 1.75), .62, (0, -12, 0)); at(O.gear, (.95, -.15, .4), 1, (0, 0, 0), .38, MINT, 8, .18)
def infj():
    person('long', S1, BLACK, '#5FBFAE', CREAM, outfit='dress', trim=CREAM, L=(-.68, -.25, .98), R=(.4, -.3, .85)); at(lantern, (-.72, -.3, .42), 1)
def infp():
    person('bob', S1, CHEST, MINT, NAVY, trim=WHITE, L=(-.3, -.5, .92), R=(.3, -.5, .92)); at(openbook, (0, -.68, 1.0), .85, (28, 0, 0)); star3d((.85, -.2, 1.35), .12); heart3d((-.85, -.2, 1.25), .13); star3d((.72, -.2, .95), .07, WHITE)
def enfj():
    person('side', S2, DBROWN, '#5FBFAE', CREAM, outfit='scarf', trim=YEL, smile=2, L=(-.72, -.15, 1.45), R=(.72, -.15, 1.45)); heart3d((.92, -.2, 1.85), .24); star3d((-.92, -.2, 1.85), .19)
def enfp():
    person('buns', S1, '#A85D45', YEL, MINT, outfit='overall', smile=2, L=(-.82, -.2, 1.2), R=(.6, -.15, .8), shoes=CORAL); at(balloons, (-1.02, -.2, 1.2), .95)
def istj():
    person('short', S2, BLACK, '#5B6398', NAVY, outfit='blazer', trim=MINT, glasses=NAVY, L=(-.42, -.42, .98), R=(.55, -.2, .8), shoes=BROWN); at(clipboard, (-.36, -.56, 1.0), .85, (-8, 0, 0))
def isfj():
    person('bun', S1, DBROWN, '#A9B0DD', CREAM, outfit='dress', trim=WHITE, L=(-.24, -.5, .86), R=(.24, -.5, .86)); at(plant, (0, -.62, .7), .72)
def estj():
    person('short', S1, CHEST, WHITE, NAVY, outfit='blazer', trim=CORAL, L=(-.45, -.15, .8), R=(.72, -.25, 1.05), shoes=BROWN); at(ruler, (.78, -.32, 1.05), .95, (0, 8, 0)); at(O.books, (-.9, 0, 0), .42)
def esfj():
    person('pig', S2, BLACK, '#5B6398', YEL, outfit='stripe', trim=WHITE, smile=2, L=(-.27, -.5, .85), R=(.27, -.5, .85), shoes=CORAL); at(gift, (0, -.66, .8), .72, (0, 0, 14))
def istp():
    person('short', S2, DBROWN, WHITE, '#E9A93C', outfit='overall', cap=NAVY, L=(-.45, -.15, .8), R=(.7, -.25, 1.2), shoes=NAVY); at(O.wrench, (.74, -.3, 1.42), .5, (0, 14, 0)); at(O.gear, (-.88, -.1, .36), 1, (0, 0, 0), .34, YEL, 8, .18)
def isfp():
    person('bob', S1, BLACK, YEL, BROWN, outfit='stripe', trim=CREAM, L=(-.55, -.35, .95), R=(.7, -.25, 1.2)); at(O.palette, (-.62, -.5, .55), .45); at(O.brush, (.74, -.3, 1.42), .62, (0, 14, 0))
def estp():
    person('spiky', S3, BLACK, CORAL, NAVY, trim=YEL, smile=2, L=(-.8, -.1, 1.15), R=(.82, -.1, 1.02), shoes=WHITE)
def _estp():
    with grp((0, 0, .27)): estp()
    at(skateboard, (0, -.05, 0), 1.1)
def esfp():
    person('curly', S3, BLACK, '#F7BE55', PUR, outfit='scarf', trim=CORAL, smile=2, L=(-.75, -.15, 1.4), R=(.42, -.55, 1.15), shoes=YEL); at(O.mic, (.4, -.66, 1.3), .48, (0, -26, 0), False); star3d((-.95, -.2, 1.8), .17); star3d((.95, -.1, 1.9), .1, CORAL)

TYPES = dict(intj=intj, intp=intp, entj=entj, entp=entp, infj=infj, infp=infp, enfj=enfj, enfp=enfp, istj=istj, isfj=isfj, estj=estj, esfj=esfj, istp=istp, isfp=isfp, estp=_estp, esfp=esfp)

# ---------- đảo ----------
def island(top, rock, R=1.7):
    lathe([(0, -1.5), (.25, -1.35), (.6, -.95), (.95, -.75), (1.3, -.35), (R * .96, -.18), (0, -.16)], rock)
    lathe([(0, -.28), (R * .93, -.28), (R * 1.03, -.14), (R, .02), (R * .9, .05), (0, .05)], top)
    for a, r, s in ((20, 1.15, .3), (150, 1.2, .24), (260, 1.05, .28)): sphere((r * math.cos(math.radians(a)), r * math.sin(math.radians(a)), -.6), s, rock, (1, 1, 1.3))

def crystal(loc, s, c):
    with grp(loc, scale=s): cyl((0, 0, .3), .16, .6, c, seg=6, b=.02); cyl((0, 0, .74), .16, .28, c, seg=6, b=.01, r2=.01)

def analysts():
    island(LAV, '#8F82D6')
    with grp((-.25, .25, .05)):
        cyl((0, 0, .5), .72, 1, WHITE, b=.05); torus((0, 0, 1), .73, .07, YEL); lathe([(.72, 0), (.67, .3), (.42, .6), (0, .72)], PUR, (0, 0, 1))
        with grp((.12, -.3, 1.4), (0, 0, 0)):
            with grp(rot=(52, 0, 18)): cyl((0, 0, .3), .16, .95, NAVY); cyl((0, 0, .78), .2, .14, YEL)
        box((0, -.71, .3), (.32, .08, .6), NAVY, .04)
        for x in (-.42, .42): sphere((x, -.6, .62), .12, (YEL, .4, .6), (1, .35, 1))
    at(O.books, (.98, -.65, .05), .36); crystal((1.15, .35, .05), 1, MINT); crystal((1.38, .15, .05), .65, PUR); crystal((-1.25, -.45, .05), .8, YEL)
    at(O.gear, (-.75, -1.05, .4), 1, (0, 0, 0), .32, CORAL, 8, .16)
    with grp((1.15, .3, 2.1)): sphere((0, 0, 0), .3, YEL); torus((0, 0, 0), .5, .04, PUR, (12, 24, 0))
    star3d((-1.35, 0, 2), .14); star3d((.45, 0, 2.75), .1, MINT)

def diplomats():
    island('#A6E3D6', '#5DB8A6')
    tube([(-.3, .3, 0), (-.25, .3, .55), (-.38, .28, 1.15)], .17, BROWN); tube([(-.28, .3, .7), (.1, .25, 1.05)], .09, BROWN)
    for x, y, z, r, c in ((-.45, .3, 1.75, .72, MINT), (.22, .22, 1.45, .5, '#7ED0B4'), (-1.05, .25, 1.4, .45, '#7ED0B4'), (-.1, .35, 2.2, .45, '#BDEFE3')): sphere((x, y, z), r, c)
    for x, z, c in ((-.7, 1.6, CORAL), (-.2, 1.55, YEL), (.3, 1.3, CORAL), (-1.05, 1.35, YEL), (-.35, 2.05, CORAL)): heart3d((x, -.42 if x > -1 else -.22, z), .12, c)
    cyl((.75, -.75, .06), .5, .03, SKY, b=.01); tube([(.2, -.9, .1), (.55, -.85, .42), (.95, -.72, .42), (1.3, -.6, .1)], .07, CREAM)
    at(lantern, (-1.2, -.6, .15), .85); at(openbook, (-.45, -1.05, .2), .7, (12, 0, 20)); bush((1.2, .45, .05), 1.2, '#7ED0B4'); bush((1.45, .1, .05), .8, '#BDEFE3')
    for x, y, c in ((.3, -1.35, PINK), (.95, .1, YEL), (-1.4, 0, WHITE), (0, -.6, PINK)): cyl((x, y, .13), .015, .2, GREEN, b=.003); sphere((x, y, .25), .08, c)
    cloud((1.25, .3, 2.25), .5)

def sentinels():
    island('#9AA3D6', '#4B4F82')
    with grp((-.75, .3, .05)):
        lathe([(0, 0), (.48, 0), (.34, 1.75), (0, 1.75)], WHITE, sub=1)
        for z in (.35, 1.0): lathe([(.485 - z * .08, z), (.485 - (z + .33) * .08, z + .33)], CORAL, sub=1)
        cyl((0, 0, 1.8), .46, .12, NAVY); cyl((0, 0, 2.05), .24, .42, (YEL, .4, 1)); cyl((0, 0, 2.42), .4, .36, CORAL, r2=.03); box((0, -.47, .25), (.24, .08, .45), NAVY, .03)
    at(O.house, (.62, .1, .05), .95, (0, 0, -8), NAVY, CREAM)
    for i in range(6): a = math.radians(248 + i * 14); box((1.45 * math.cos(a), 1.45 * math.sin(a), .2), (.09, .06, .34), WHITE, .03, (0, 0, math.degrees(a) + 90))
    tube([(1.45 * math.cos(math.radians(246 + i * 10)), 1.45 * math.sin(math.radians(246 + i * 10)), .24) for i in range(8)], .025, WHITE)
    pine((1.4, .3, .05), 1); pine((-1.4, -.2, .05), .8); at(gift, (-.55, -.85, .05), .5, (0, 0, 20)); at(plant, (.05, -.75, .05), .7); cloud((.9, .3, 2.2), .5)

def explorers():
    island(YEL, '#E2A04A')
    cyl((-.6, .55, .75), .9, 1.5, '#8F82D6', seg=7, r2=.08, b=.06); cyl((-.6, .55, 1.33), .4, .56, WHITE, seg=7, r2=.03, b=.05); cyl((.15, .8, .5), .65, 1, '#A99EE6', seg=6, r2=.06, b=.05)
    with grp((.55, -.55, .05), (0, 0, -25)):
        plate([(-.6, 0), (.6, 0), (0, .85)], 1, CORAL, b=.04); plate([(-.22, 0), (.22, 0), (0, .62)], .1, NAVY, (0, -.5, 0), b=.01)
    with grp((-.55, -.95, .05)):
        for a in (0, 60, 120): cyl((0, 0, .06), .05, .42, BROWN, (90, 0, a))
        lathe([(0, 0), (.15, .05), (.13, .22), (0, .48)], (CORAL, .5, .8)); lathe([(0, 0), (.08, .05), (.07, .16), (0, .3)], (YEL, .5, 1), (0, -.1, .02))
    with grp((1.3, .1, .05)): tube([(0, 0, 0), (0, 0, .75)], .13, GREEN); tube([(0, 0, .3), (.3, 0, .35), (.3, 0, .62)], .08, GREEN); sphere((0, 0, .9), .07, PINK)
    with grp((.9, .3, 2.2)):
        lathe([(0, -.55), (.16, -.55), (.5, .02), (.46, .4), (0, .62)], PUR)
        for a in range(0, 360, 60):
            with grp(rot=(0, 0, a)): tube([(.17, 0, -.54), (.5, 0, 0), (.47, 0, .35), (.1, 0, .6)], .04, YEL)
        box((0, 0, -.9), (.26, .26, .2), BROWN, .04); [tube([(x, y, -.82), (x * 1.2, y * 1.2, -.52)], .012, NAVY) for x in (-.11, .11) for y in (-.11, .11)]
    at(skateboard, (-1.2, -.35, .05), .4, (0, 0, 30)); cloud((-1.2, .3, 2.1), .45)

GROUPS = dict(analysts=analysts, diplomats=diplomats, sentinels=sentinels, explorers=explorers)

def hero():
    O.compass(2.15)
    with grp((0, 0, .16), (0, 0, 32)):
        for s, c in ((1, CORAL), (-1, WHITE)): plate([(-.24, 0), (.24, 0), (0, 1.75 * s)][::s], .16, c, rot=(0, 0, 0), b=.04)
        cyl((0, 0, .08), .2, .2, YEL)
    for fn, (x, y), r in ((enfj, (-.66, 1.2), 6), (intp, (.62, 1.2), -6), (_estp, (-1.38, -.5), 14), (esfj, (1.36, -.5), -14)): at(fn, (x, y, .1), .74, (0, 0, r))
    cloud((-2.5, .4, .5), .8); cloud((2.6, .7, 1.3), .75); cloud((-2.2, 1, 3), .5)
    star3d((-2.35, 0, 1.85), .22); star3d((2.3, 0, 2.6), .28); star3d((.05, .5, 3.3), .16, MINT); star3d((2.5, -.4, .35), .15, CORAL)
    with grp((-1.0, .5, 3.35), (18, -18, 28), .55): plate([(-1, 0), (1, .1), (-.75, .65)], .04, WHITE, rot=(0, 0, 0), b=.01); plate([(-1, 0), (1, .1), (-.75, -.65)], .04, LAV, rot=(0, 0, 0), b=.01); plate([(-.9, 0), (1, .08), (-.8, -.3)], .04, PUR, b=.01)

def mountain():
    """Ba bậc thềm: hôm nay, 1 năm, 3 năm, và đỉnh là ước mơ."""
    tiers = ((0, 2.1, 1.9, '#5DB8A6', '#A6E3D6'), (2, 1.6, 1.4, '#8F82D6', LAV), (4, 1.1, .92, '#E2A04A', YEL), (6, .68, .5, '#D9D3F7', WHITE))
    for z, r0, r1, c, t in tiers:
        lathe([(0, z - 2 if z else -.5), (r0 * 1.12, z - 2 if z else -.5), (r0 * 1.04, z - 1 if z else -.25), (r1 * 1.04, z - .1), (0, z - .1)], c, sub=2); lathe([(0, z - .24), (r1 * 1.06, z - .24), (r1 * 1.12, z - .1), (r1 * 1.05, z + .04), (0, z + .05)], t)
    for z, r, r2, a0, a1 in ((0, 1.95, 1.45, -75, 5), (2, 1.45, 1.0, -20, -165), (4, 1.0, .5, -160, -20)):
        for i in range(11):
            k = i / 10; a = math.radians(a0 + (a1 - a0) * k); q = r + (r2 - r) * k * .75 + .1; x, y = q * math.cos(a), q * math.sin(a)
            box((x, y, z + .1 + k * 1.86), (.42, .3, .13), CREAM, .05, (0, 0, math.degrees(a)))
    with grp((.05, -.1, 6.05)): at(flag, (0, 0, 0), 1.15); star3d((0, 0, 2.25), .3, (YEL, .4, .5))
    pine((-1.35, -.85, .05), 1.1); pine((-1.65, -.3, .05), .8); bush((1.5, -.6, .05), 1.2); bush((-.55, -1.55, .05), .8, '#7ED0B4')
    with grp((-.75, -.95, 2.05), scale=.8): plate([(-.5, 0), (.5, 0), (0, .7)], .7, CORAL, b=.04); plate([(-.18, 0), (.18, 0), (0, .5)], .1, NAVY, (0, -.34, 0), b=.01)
    at(lantern, (.15, -1.25, 2.15), .7); crystal((-1.15, -.45, 2.05), .7, MINT); at(plant, (.55, -.7, 4.05), .8); at(O.books, (-.1, -.8, 4.05), .28)
    cloud((-2.1, .2, 3.1), .7); cloud((2.0, .3, 1.7), .6); cloud((1.65, .2, 5.2), .65); cloud((-1.5, .2, 5.9), .5)

JOBS = {'type-' + n: (f, dict(w=920, h=920, az=(-9 if i % 2 else 9), el=7, center=(0, 0, 1.45), span=3.4)) for i, (n, f) in enumerate(TYPES.items())}
JOBS |= {'group-' + n: (f, dict(w=1000, h=1000, az=0, el=20)) for n, f in GROUPS.items()}
JOBS['hero'] = (hero, dict(w=1500, h=1300, az=0, el=27, samples=110))
JOBS['mountain'] = (mountain, dict(w=1000, h=1500, az=0, el=13, samples=90))
if os.environ.get('DRAFT'):
    for _, kw in JOBS.values(): kw.update(w=kw['w'] // 2, h=kw['h'] // 2, samples=20)
