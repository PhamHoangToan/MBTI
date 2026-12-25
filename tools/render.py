"""blender -b -P tools/render.py -- <thư mục png> [tên...]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import objects as O

args = sys.argv[sys.argv.index('--') + 1:]; out, only = args[0], args[1:]
jobs = {}
for n, f in O.CAREERS.items(): jobs['career-' + n] = (f, dict(w=720, h=720, az=-22, el=16))
for n, f in O.TOPICS.items(): jobs['topic-' + n] = (f, dict(w=900, h=900, az=-16, el=10))
try:
    from people import JOBS; jobs.update(JOBS)
except ImportError: pass
for n, (f, kw) in jobs.items():
    if only and not any(n.startswith(o) for o in only): continue
    reset(); f(); shoot(os.path.join(out, n + '.png'), **kw); print('DONE', n, flush=True)
