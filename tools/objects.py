"""Đồ vật 3D: nghề nghiệp, chủ đề kiến thức, phụ kiện nhân vật. Mỗi hàm dựng quanh gốc, mặt trước hướng -Y."""
from kit import *

def laptop():
    box((0, 0, .06), (2, 1.3, .12), GREY, .06); box((0, -.05, .125), (1.7, .7, .03), NAVY, .01)
    for r in range(3):
        for i in range(9): box((-.72 + i * .18, .18 - r * .2, .15), (.13, .14, .04), WHITE, .02)
    with grp((0, .62, .1), (-14, 0, 0)):
        box((0, 0, .65), (2, .1, 1.3), GREY, .08); box((0, -.05, .66), (1.8, .04, 1.1), NAVY, .04)
        for z, x, w, c in ((1, -.4, .8, MINT), (.8, -.2, .9, YEL), (.6, -.45, .4, PINK), (.6, .2, .5, LAV), (.4, -.3, .7, MINT)):
            box((x, -.09, z), (w, .04, .09), (c, .5, .4), .02)

def datachart():
    box((0, 0, .06), (2.2, 1, .12), WHITE, .06)
    for i, (h, c) in enumerate(((.5, LAV), (.85, MINT), (1.2, YEL), (1.65, PUR))): box((-.75 + i * .5, .1, .12 + h / 2), (.36, .36, h), c, .07)
    with grp((.45, -.6, .75), (0, 38, 0)): magnifier(.42)

def magnifier(r=.42):
    torus((0, 0, 0), r, .07, NAVY, (90, 0, 0)); cyl((0, 0, 0), r * .95, .03, ('#DDF3FF', .1), (90, 0, 0), .01)
    cyl((0, 0, -r - .36), .08, .6, CORAL)

def robot():
    box((0, 0, .5), (1, .7, .8), LAV, .2); box((0, 0, 1.35), (1.35, .95, .85), WHITE, .28)
    box((0, -.46, 1.35), (1.02, .1, .52), NAVY, .18)
    for x in (-.24, .24): sphere((x, -.53, 1.38), .1, (MINT, .3, 1.5), (1, .4, 1.2))
    cyl((0, 0, 1.92), .04, .3, NAVY); sphere((0, 0, 2.12), .12, YEL)
    for s in (-1, 1):
        cyl((s * .72, 0, 1.35), .2, .14, PUR, (0, 90, 0)); tube([(s * .52, 0, .7), (s * .82, -.05, .6), (s * .85, -.25, .85)], .1, PUR); sphere((s * .85, -.28, .92), .16, YEL)
        cyl((s * .26, 0, .05), .2, .2, NAVY)
    heart3d((0, -.38, .55), .15)

def palette():
    pts = [(1.05, .1), (.8, .7), (.1, .95), (-.7, .75), (-1.05, .1), (-.8, -.6), (-.15, -.85), (.15, -.55), (.45, -.4), (.85, -.4)]
    plate(pts, .2, '#E8B98A', (0, 0, 1), (75, 0, 0), smooth=True, holes=(circle(.13, 16, (.62, -.08)),), b=.05)
    for x, z, c in ((-.7, .15, CORAL), (-.5, .55, YEL), (0, .68, MINT), (.5, .5, PUR), (-.45, -.35, SKY)): sphere((x, -.12 - z * -.26, 1 + z * .97), .17, c, (1, .5, 1))
    with grp((.45, -.42, .95), (0, 32, 0)): brush()

def brush(c=PUR):
    cyl((0, 0, -.2), .055, 1.3, c); cyl((0, 0, .5), .075, .2, GREY); lathe([(0, 0), (.08, 0), (.11, .12), (.07, .28), (0, .4)], CORAL, (0, 0, .58))

def house(roof=PUR, wall=CREAM, s=1):
    with grp(scale=s):
        box((0, 0, .5), (1.3, 1.1, 1), wall, .05)
        plate([(-.88, 0), (.88, 0), (0, .8)], 1.35, roof, (0, 0, .98), b=.06)
        box((0, -.56, .35), (.34, .08, .7), BROWN, .04); sphere((.1, -.62, .35), .03, YEL)
        for x in (-.42, .42): box((x, -.56, .6), (.26, .06, .28), (YEL, .4, .5), .03)
        box((.45, .1, 1.5), (.2, .2, .5), CORAL, .03)

def architect():
    with grp((0, 0, 0)):
        box((0, 0, .04), (2.3, 1.9, .06), '#7FA8E8', .02)
        for i in range(5): box((-.92 + i * .46, 0, .075), (.015, 1.7, .01), WHITE, .002); box((0, -.7 + i * .35, .075), (2.1, .015, .01), WHITE, .002)
        cyl((0, .98, .13), .13, 2.3, '#A9C6F2', (0, 90, 0))
    with grp((-.1, .15, .08)): house(CORAL, WHITE, .95)
    with grp((.55, -.75, .17), (90, 0, 25)): plate([(-.5, 0), (.6, 0), (-.5, .75)], .08, YEL, rot=(0, 0, 0), b=.02, holes=([(-.33, .15), (.15, .15), (-.33, .46)],))

def clapper():
    box((0, 0, .65), (1.9, .22, 1.25), NAVY, .08)
    def bar(z, r):
        with grp((-.92, 0, z), (0, r, 0)):
            box((.95, 0, .13), (1.9, .24, .26), WHITE, .04)
            for i in range(4): plate([(0, 0), (.24, 0), (.36, .25), (.12, .25)], .26, NAVY, (.12 + i * .46, 0, .005), b=.005)
    bar(1.28, 0); bar(1.56, -16)
    plate([(-.22, -.28), (-.22, .28), (.3, 0)], .12, YEL, (0, -.14, .65), b=.04)
    with grp((.85, -.45, .32)):
        torus((0, 0, 0), .28, .05, GREY, (90, 0, 0)); cyl((0, 0, 0), .27, .1, CORAL, (90, 0, 0))
        for i in range(5): cyl((.15 * math.cos(i * 1.257), -.05, .15 * math.sin(i * 1.257)), .05, .05, NAVY, (90, 0, 0))

def mic(stand=True):
    with grp((0, 0, 1.45 if stand else 0), (0, 22, 0)):
        lathe([(0, -.95), (.11, -.95), (.13, -.85), (.2, -.05), (.24, .02), (0, .02)], NAVY); torus((0, 0, .04), .25, .05, YEL)
        sphere((0, 0, .3), .33, GREY)
        for a in range(0, 180, 30): torus((0, 0, .3), .33, .012, WHITE, (90, 0, a))
        for z in (.18, .3, .42): torus((0, 0, z), math.sqrt(max(.33 ** 2 - (z - .3) ** 2, .01)), .012, WHITE)

def singer():
    mic()
    for x, z, c in ((-.75, 1.7, PUR), (.95, 1.1, CORAL)):
        with grp((x, 0, z)):
            sphere((-.12, 0, -.2), .13, c, (1.2, .8, .9)); sphere((.3, 0, -.12), .13, c, (1.2, .8, .9))
            cyl((0, 0, .08), .03, .5, c); cyl((.42, 0, .16), .03, .5, c); box((.21, 0, .36), (.48, .08, .12), c, .03, (0, -11, 0))

def doctor():
    box((0, 0, .7), (1.8, .7, 1.25), WHITE, .22); box((0, -.02, .7), (1.83, .72, .12), LAV, .02)
    tube([(-.35, 0, 1.3), (-.33, 0, 1.6), (.33, 0, 1.6), (.35, 0, 1.3)], .07, NAVY)
    box((0, -.38, .72), (.56, .1, .19), GREEN, .05); box((0, -.385, .72), (.19, .11, .56), GREEN, .05)
    tube([(-.95, -.35, 1.2), (-1.02, -.5, .5), (-.6, -.65, .12), (.1, -.7, .12), (.55, -.65, .2)], .05, PUR); cyl((.68, -.66, .24), .17, .1, GREY, (70, 0, 0)); cyl((.68, -.71, .26), .11, .06, NAVY, (70, 0, 0))

def bubble(col, r=.6, flip=1):
    plate(rrect(2 * r, 1.4 * r, .45 * r), .28, col, b=.09); plate([(-.1, 0), (.3, 0), (.32 * flip, -.4)], .2, col, (-.12 * flip, 0, -.6 * r), b=.05)

def psychologist():
    head = [(-.1, -.95), (.55, -.95), (.55, -.5), (.8, -.35), (.95, .2), (.75, .75), (.2, 1), (-.4, .9), (-.75, .45), (-.72, .1), (-.95, -.2), (-.72, -.3), (-.7, -.62), (-.2, -.62)]
    plate(head, .42, LAV, (0, 0, 1), b=.14, smooth=True); heart3d((.08, -.24, 1.25), .42)
    star3d((1.05, -.1, 1.85), .16); star3d((-.95, -.1, 1.65), .11, MINT)

def vet():
    # chú mèo cam
    lathe([(0, 0), (.5, 0), (.58, .2), (.45, .7), (.28, 1), (0, 1.05)], '#F6B26B'); sphere((0, -.33, .42), .33, CREAM, (1, .6, 1.15))
    with grp((0, -.08, 1.25)):
        sphere((0, 0, 0), .56, '#F6B26B', (1.12, .92, .9))
        for s in (-1, 1):
            cyl((s * .36, 0, .47), .2, .36, '#F6B26B', (0, s * 18, 0), r2=.03); cyl((s * .355, -.07, .45), .12, .26, PINK, (0, s * 18, 0), r2=.02)
            sphere((s * .22, -.49, .02), .07, NAVY, (.85, .5, 1.1)); sphere((s * .24, -.53, .05), .02, WHITE)
            sphere((s * .36, -.42, -.13), .08, PINK, (1, .4, .6))
            sphere((s * .22, -.42, -1.18), .15, CREAM, (1, 1.3, .7))
        sphere((0, -.52, -.1), .04, CORAL); tube([(-.1, -.5, -.17), (-.05, -.51, -.2), (0, -.52, -.15), (.05, -.51, -.2), (.1, -.5, -.17)], .013, NAVY)
        for x in (-.12, 0, .12): box((x, -.05, .5 - abs(x) * .4), (.05, .3, .05), '#D98A3F', .02)
    tube([(.35, .3, .15), (.85, .25, .2), (1, .2, .6), (.8, .2, .9)], .09, '#F6B26B'); torus((0, -.05, .86), .33, .06, MINT); box((0, -.42, .76), (.16, .06, .16), WHITE, .03); box((0, -.46, .76), (.1, .03, .035), GREEN, .01); box((0, -.462, .76), (.035, .032, .1), GREEN, .01)

def books(cols=(PUR, MINT, CORAL)):
    z = 0
    for i, c in enumerate(cols):
        with grp((0, 0, z + .14), (0, 0, (-8, 9, -3)[i % 3])):
            box((0, 0, 0), (1.5, 1.05, .28), c, .07); box((.03, -.05, 0), (1.5, 1.02, .19), CREAM, .03)
        z += .28

def teacher():
    books()
    sphere((-.15, 0, 1.12), .33, CORAL, (1.08, 1.08, .92)); tube([(-.15, 0, 1.38), (-.1, 0, 1.6)], .035, BROWN); sphere((.03, 0, 1.56), .12, GREEN, (1.3, .6, .5), (0, -25, 0))
    with grp((.5, -.1, 1.15), (0, 14, 0)): pencil()

def pencil(s=.8):
    with grp(scale=s):
        cyl((0, 0, 0), .11, .9, YEL, seg=6, b=.01); cyl((0, 0, -.57), .11, .25, '#F1D3AE', (180, 0, 0), .005, .03); cyl((0, 0, -.68), .035, .07, NAVY, (180, 0, 0), .003, .005); cyl((0, 0, .5), .115, .1, GREY); cyl((0, 0, .6), .11, .14, CORAL)

def socialwork():
    for s, c in ((-1, '#F2C3A0'), (1, '#D79B77')):
        with grp((s * .52, 0, .5), (0, s * 22, 0)):
            box((0, 0, 0), (.62, .3, .6), c, .14)
            for i in range(4): cyl((-.23 + i * .155, 0, .45), .075, .55, c, b=.07)
            tube([(-s * .3, -.02, -.05), (-s * .48, -.05, .15), (-s * .45, -.05, .35)], .08, c); cyl((0, 0, -.42), .27, .35, (MINT if s < 0 else PUR), b=.06)
    heart3d((0, -.12, 1.55), .5)

def journalist():
    with grp((0, 0, .95), (0, -6, 0)):
        box((0, 0, 0), (1.5, .16, 1.85), CREAM, .05); box((0, -.09, .68), (1.2, .03, .24), NAVY, .02); box((-.3, -.09, .15), (.6, .03, .6), LAV, .03); sphere((-.3, -.1, .24), .11, YEL, (1, .3, 1)); plate([(-.28, 0), (.28, 0), (.06, .3), (-.06, .16)], .04, PUR, (-.3, -.12, -.13), b=.01)
        for z in (.4, .25, .1, -.05): box((.36, -.09, z), (.48, .03, .06), GREY, .02)
        for z in (-.35, -.5, -.65): box((0, -.09, z), (1.2, .03, .06), GREY, .02)
    with grp((.72, -.4, .72), (0, 0, 0), .85): mic(False)

def lawyer():
    cyl((0, 0, .08), .55, .16, NAVY); cyl((0, 0, .9), .07, 1.6, YEL); sphere((0, 0, 1.78), .13, YEL); box((0, 0, 1.6), (1.9, .1, .1), YEL, .05, (0, 7, 0))
    for s in (-1, 1):
        z = 1.6 - s * .115
        for x in (-.32, .32): tube([(s * .9, 0, z), (s * .9 + x, 0, z - .65)], .014, GREY, smooth=False)
        lathe([(0, -.2), (.2, -.17), (.36, 0), (.38, .02), (.33, 0), (.18, -.12), (0, -.14)], PUR, (s * .9, 0, z - .66))
    heart3d((-.9, -.03, 1.12), .17); sphere((.9, 0, .87), .17, MINT)

def rocket():
    with grp((0, 0, .95), (0, 18, 0)):
        lathe([(0, -.7), (.3, -.7), (.42, -.2), (.4, .3), (.22, .8), (0, 1.05)], WHITE); lathe([(.32, .55), (.225, .8), (.1, .98), (0, 1.07)], CORAL, scale=(1.03, 1.03, 1.01))
        torus((0, -.4, .2), .17, .05, PUR, (90, 0, 0)); cyl((0, -.39, .2), .16, .05, SKY, (90, 0, 0)); cyl((0, 0, -.74), .25, .16, NAVY)
        for a in (0, 120, 240):
            with grp(rot=(0, 0, a + 30)): plate([(.33, 0), (.33, -.55), (.75, -.8), (.7, -.4)], .12, PUR, (0, 0, .05), b=.04)
        lathe([(0, -1.5), (.12, -1.25), (.2, -.95), (.15, -.8), (0, -.8)], (YEL, .5, .8)); lathe([(0, -1.25), (.07, -1.1), (.1, -.95), (0, -.8)], (CORAL, .5, .6), (0, -.13, 0))
    cloud((-.5, .1, -.35), .55); cloud((.35, -.2, -.42), .5); star3d((1, 0, 1.7), .14); star3d((-.8, 0, 1.3), .1, MINT)

def megaphone(c=PUR):
    with grp(rot=(0, 68, 0)):
        lathe([(.0, -.6), (.2, -.6), (.22, -.55), (.24, -.2), (.36, .25), (.7, .62), (.66, .62), (.3, .25), (0, .1)], c); torus((0, 0, .62), .68, .05, YEL); cyl((0, 0, -.62), .22, .14, NAVY)
    tube([(-.25, 0, -.2), (-.28, 0, -.62)], .09, NAVY)

def marketing():
    with grp((-.1, 0, 1), (0, 0, 0)): megaphone()
    heart3d((1.15, 0, 1.75), .2); star3d((1.25, 0, .75), .18); sphere((1.45, 0, 1.25), .1, MINT)

def accountant():
    with grp((-.25, 0, .95), (-8, 0, 0)):
        box((0, 0, 0), (1.25, .26, 1.8), LAV, .14); box((0, -.13, .6), (.98, .06, .36), NAVY, .05)
        for x in (.12, .26, .4): box((x, -.17, .6), (.08, .02, .2), (MINT, .4, .6), .01)
        for r in range(4):
            for c in range(3): box((-.34 + c * .34, -.15, .2 - r * .29), (.24, .1, .2), (CORAL if (r, c) == (3, 2) else WHITE), .05)
    for i in range(5): cyl((.8, -.4, .07 + i * .13), .3, .12, YEL, b=.03)
    for i in range(3): cyl((1.25, -.65, .07 + i * .13), .26, .12, '#F7BE55', b=.03)

def flask(c=MINT):
    lathe([(0, 0), (.62, 0), (.7, .1), (.6, .35), (.24, .95), (.22, 1.4), (.28, 1.45), (0, 1.45)], ('#EAF6FF', .15)); lathe([(0, -.0), (.63, 0), (.72, .1), (.62, .35), (.43, .66), (0, .66)], (c, .3), scale=(1.02, 1.02, 1)); torus((0, 0, 1.44), .24, .05, WHITE)
    for x, z, r in ((-.2, .4, .08), (.12, .25, .06), (.05, .52, .05)): sphere((x, -.6 + z * .35, z), r, WHITE)

def scientist():
    with grp((-.25, 0, 0)): flask()
    with grp((.75, -.15, 0)):
        lathe([(0, 0), (.13, .03), (.15, .15), (.15, .9), (0, .9)], ('#EAF6FF', .15)); lathe([(0, -.01), (.135, .02), (.16, .15), (.16, .5), (0, .5)], CORAL, scale=(1.02, 1.02, 1)); torus((0, 0, .9), .16, .035, WHITE)
    for x, z, r, c in ((-.3, 1.75, .12, MINT), (-.05, 2.02, .08, LAV), (-.38, 2.15, .06, YEL)): sphere((x, 0, z), r, c)

def turbine():
    lathe([(0, -.5), (.3, -.35), (.9, -.05), (1.1, 0), (0, .02)], '#7ED0B4'); lathe([(0, 0), (.09, 0), (.05, 1.7), (0, 1.7)], WHITE, sub=1)
    with grp((0, -.1, 1.7), (0, 15, 0)):
        for a in (0, 120, 240):
            with grp(rot=(0, a, 0)): plate([(-.04, 0), (.13, .22), (.05, 1.02), (-.03, 1.02)], .06, WHITE, b=.02)
        sphere((0, -.04, 0), .12, YEL)
    pine((.6, .1, 0), .75); bush((-.6, -.15, 0), 1); bush((.3, -.5, 0), .6, '#9FE0C8'); sphere((-.75, .1, 1.55), .24, (YEL, .5, .3))

def gear(r, col, n=9, d=.3):
    pts = []
    for i in range(n):
        for da, k in ((-.30, .8), (-.2, 1.04), (.2, 1.04), (.30, .8)):
            a = (i + da) * math.tau / n; pts.append((r * k * math.cos(a), r * k * math.sin(a)))
    plate(pts, d, col, b=.05, holes=(circle(r * .33),))

def wrench(c=GREY):
    pts = [(-.11, -.8), (.11, -.8), (.11, .35), (.32, .5), (.36, .85), (.2, 1), (.13, .72), (-.13, .72), (-.2, 1), (-.36, .85), (-.32, .5), (-.11, .35)]
    plate(pts, .16, c, b=.05)

def mechanic():
    with grp((-.35, .1, 1.15)): gear(.8, PUR)
    with grp((.72, .1, .55), (0, 12, 0)): gear(.5, YEL, 8)
    with grp((.3, -.3, 1.05), (0, 40, 0)): wrench()

def pilot():
    with grp((0, 0, 1), (0, -14, 0)):
        with grp(rot=(0, 90, 0)): lathe([(0, -1.15), (.12, -1.1), (.32, -.5), (.36, .3), (.26, .85), (0, 1.1)], WHITE)
        for s in (-1, 1):
            plate([(-.25, 0), (.3, 0), (-.1, 1.15), (-.4, 1.15)], .1, LAV, (0, 0, -.05), (0 if s > 0 else 180, 0, 0), b=.04)
            plate([(-.95, 0), (-.7, 0), (-.95, .5), (-1.12, .5)], .08, LAV, (0, 0, .1), (0 if s > 0 else 180, 0, 0), b=.03)
        plate([(-1.1, .1), (-.6, .15), (-1, .75), (-1.25, .75)], .1, PUR, b=.04)
        for i in range(5): sphere((-.45 + i * .24, -.345, .08), .06, NAVY, (1, .3, 1))
        sphere((.82, 0, .12), .19, SKY, (.9, 1.05, .6)); cyl((.15, -.62, -.2), .12, .34, CORAL, (0, 90, 0))
    cloud((-.75, -.5, .3), .6); cloud((.8, .5, .35), .5)

def chef():
    with grp((0, .1, .7), (0, -8, 0)):
        cyl((0, 0, 0), .5, .5, WHITE, b=.08)
        for i in range(7): sphere((.4 * math.cos(i * .8976), .4 * math.sin(i * .8976), .48), .33, WHITE)
        sphere((0, 0, .62), .45, WHITE); torus((0, 0, -.17), .505, .045, PUR)
    with grp((.15, -.75, .22), (18, 0, 0)):
        cyl((0, 0, 0), .55, .16, NAVY, b=.05); tube([(.5, 0, .02), (1.25, 0, .08)], .08, CORAL)
        sphere((-.05, 0, .1), .34, WHITE, (1.1, .9, .18)); sphere((-.05, 0, .16), .15, YEL, (1, 1, .6))

def guide():
    box((0, 0, .8), (1.5, .55, 1.25), CORAL, .18)
    for x in (-.45, .45): box((x, -.01, .8), (.12, .58, 1.27), '#E0735F', .03); cyl((x, 0, .1), .12, .18, NAVY, (90, 0, 0))
    tube([(-.25, 0, 1.4), (-.25, 0, 1.75), (.25, 0, 1.75), (.25, 0, 1.4)], .055, NAVY)
    star3d((0, -.3, .95), .2); cyl((.78, -.45, .42), .4, .13, WHITE, (90, 0, 0)); torus((.78, -.5, .42), .38, .06, PUR, (90, 0, 0))
    with grp((.78, -.55, .42), (0, 35, 0)): plate([(-.08, 0), (.08, 0), (0, .28)], .04, CORAL, b=.01); plate([(-.08, 0), (.08, 0), (0, -.28)], .04, NAVY, b=.01)

def trophy(c=YEL):
    box((0, 0, .15), (.85, .6, .3), NAVY, .06); lathe([(0, .3), (.28, .3), (.1, .45), (.09, .65), (.3, .85), (.52, 1.2), (.55, 1.65), (.5, 1.65), (0, 1.5)], (c, .3))
    for s in (-1, 1): tube([(s * .5, 0, 1.5), (s * .85, 0, 1.45), (s * .78, 0, 1.1), (s * .4, 0, .95)], .06, (c, .3))
    star3d((0, -.52, 1.3), .2, WHITE)

def coach():
    trophy()
    with grp((.72, -.45, .36)):
        sphere((0, 0, 0), .36, CORAL)
        torus((0, 0, 0), .355, .018, NAVY, (90, 0, 20)); torus((0, 0, 0), .355, .018, NAVY, (0, 90, 20)); torus((0, 0, 0), .355, .018, NAVY, (20, 0, 0))

# ---- góc kiến thức ----
def mirror():
    cyl((0, 0, .06), .55, .12, NAVY); cyl((0, 0, .35), .07, .55, NAVY); plate(circle(.85, 48), .2, PUR, (0, 0, 1.4), b=.07, scale=(1, 1.1, 1)); plate(circle(.7, 48), .1, ('#E3F6FF', .12), (0, -.09, 1.4), b=.02, scale=(1, 1.1, 1))
    for x in (-.22, .22): sphere((x, -.16, 1.45), .065, NAVY, (.8, .4, 1.1))
    tube([(-.18, -.16, 1.2), (0, -.17, 1.11), (.18, -.16, 1.2)], .028, NAVY)
    for x in (-.38, .38): sphere((x, -.15, 1.25), .08, PINK, (1, .3, .6))
    star3d((.95, -.1, 2.2), .2); star3d((-1, -.1, 1.9), .12, MINT); star3d((.98, -.1, .85), .1, CORAL)

def speech():
    with grp((-.3, .1, 1.5)): bubble(PUR, .85, -1)
    for x in (-.72, -.3, .12): sphere((x, -.1, 1.5), .11, WHITE)
    with grp((.5, -.35, .7)): bubble(YEL, .7, 1)
    heart3d((.5, -.52, .72), .24)

def emotion():
    heart3d((0, 0, 1.05), 1.02, PINK)
    for x in (-.3, .3): sphere((x, -.36, 1.2), .08, NAVY, (.8, .5, 1.1)); sphere((x * 1.75, -.33, 1), .1, CORAL, (1, .3, .6))
    tube([(-.17, -.37, 1), (0, -.38, .9), (.17, -.37, 1)], .03, NAVY); cloud((-.95, -.3, .35), .5); sphere((.98, 0, 1.95), .2, (YEL, .5, .3))
    for i in range(8): a = i * math.pi / 4; box((.98 + .33 * math.cos(a), 0, 1.95 + .33 * math.sin(a)), (.13, .05, .05), YEL, .02, (0, -math.degrees(a), 0))

def puzzle():
    def piece(c, tabs):
        pts, s, k = [], .5, .17
        for side in range(4):
            t = tabs[side]; a = side * math.pi / 2; loc = [(-s, s)]
            if t: loc += [(k * 1.15 * math.cos(b) , s + t * (.1 + k * math.sin(b))) for b in [math.radians(210 - i * 24) for i in range(11)]]
            pts += [(x * math.cos(-a) - y * math.sin(-a), x * math.sin(-a) + y * math.cos(-a)) for x, y in loc]
        plate(pts, .3, c, b=.05)
    g = .515
    for x, z, c, t in ((-g, 2 * g + .03, PUR, (0, 1, 1, 0)), (g, 2 * g + .03, YEL, (0, 0, -1, -1)), (-g, 0, MINT, (-1, -1, 0, 0))):
        with grp((x, 0, z + .5)): piece(c, t)
    with grp((g + .32, -.1, .3), (0, 14, 0)): piece(CORAL, (1, 0, 0, 1))

def sunny():
    sphere((0, 0, 1.1), .68, YEL)
    for i in range(12):
        a = i * math.tau / 12; box((.98 * math.cos(a), 0, 1.1 + .98 * math.sin(a)), (.32 if i % 2 else .22, .14, .14), '#FFBE55', .06, (0, -math.degrees(a), 0))
    for x in (-.22, .22): sphere((x, -.63, 1.2), .07, NAVY, (.8, .5, 1.1)); sphere((x * 1.7, -.57, 1.0), .09, CORAL, (1, .3, .6))
    tube([(-.16, -.65, 1.03), (0, -.68, .93), (.16, -.65, 1.03)], .028, NAVY); cloud((-.55, -.6, .35), .75); cloud((.7, -.5, .25), .55)

def signpost():
    lathe([(0, -.3), (.4, -.2), (.95, 0), (0, .06)], '#7ED0B4'); cyl((0, .05, 1.05), .08, 2.1, BROWN)
    def arrow(z, c, s, r):
        with grp((0, -.08, z), (0, r, 0)): plate([(-.65, -.19), (.5, -.19), (.78, 0), (.5, .19), (-.65, .19)][::s], .14, c, b=.04, scale=(s, 1, 1))
    arrow(1.85, PUR, 1, -4); arrow(1.35, YEL, -1, 3); arrow(.88, CORAL, 1, 4); bush((.5, -.2, 0), .8); bush((-.55, -.1, 0), .6, '#9FE0C8')

def bulb():
    lathe([(0, 0), (.16, 0), (.18, .1), (.2, .25), (.42, .6), (.42, .95), (.2, 1.18), (0, 1.22)], (YEL, .3, .25)); cyl((0, 0, -.06), .19, .2, GREY); cyl((0, 0, -.2), .12, .1, NAVY)

def compass(R=1.6):
    """La bàn nằm: bốn cung màu của bốn nhóm tính cách."""
    cyl((0, 0, -.16), R + .22, .3, NAVY, b=.12); torus((0, 0, .02), R + .1, .1, YEL)
    for q, c in enumerate((LAV, MINT, YEL, '#7C80B8')):
        pts = [(.03, .03)] + [(.03 + (R - .05) * math.cos(a), .03 + (R - .05) * math.sin(a)) for a in [math.radians(i * 7.5) for i in range(13)]]
        with grp(rot=(0, 0, q * 90)): plate(pts, .12, c, (0, 0, 0), (0, 0, 0), b=.02)
    for i in range(24):
        a = i * math.tau / 24; r = R * .92
        box((r * math.cos(a), r * math.sin(a), .08), (.16 if i % 6 == 0 else .08, .04, .03), WHITE, .01, (0, 0, math.degrees(a)))

CAREERS = dict(developer=laptop, data=datachart, robotics=robot, designer=palette, architect=architect, film=clapper, singer=singer, doctor=doctor, psychologist=psychologist, vet=vet, teacher=teacher, social=socialwork, journalist=journalist, lawyer=lawyer, founder=rocket, marketing=marketing, finance=accountant, scientist=scientist, environment=turbine, mechanic=mechanic, pilot=pilot, chef=chef, guide=guide, coach=coach)
TOPICS = dict(self=mirror, communication=speech, emotion=emotion, teamwork=puzzle, positive=sunny, orientation=signpost)
