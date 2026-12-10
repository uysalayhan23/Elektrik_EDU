import hashlib, json, pathlib
import numpy as np
from PIL import Image
root=pathlib.Path(__file__).parent
baseline={'drive-ph-cut':'80af8e5c22f4f287b2aedb668ae88460417f9429bc46e5c9f496a651412fe957','drive-t25-cut':'887b661655aa672631ecbf06a6927b806f1f180226e2f04a8cadd8511d388861'}
results=[]
for name,expected in baseline.items():
 a,b=[np.asarray(Image.open(root/(name+'-'+tag+'.png')).convert('RGBA')) for tag in ('red','green')]
 assert hashlib.sha256(a.tobytes()).hexdigest()==expected
 diff=np.any(a!=b,axis=2); ys,xs=np.where(diff)
 assert diff.any() and np.all(a[diff]==[67,70,74,255]) and np.all(b[diff]==[106,108,111,255])
 surface=[a[415,490].tolist(),b[415,490].tolist()]; tip=[a[340,540].tolist(),b[340,540].tolist()]
 assert tip[0]==tip[1] and surface==[[67,70,74,255],[106,108,111,255]]
 lum=lambda q:sum(c*w for c,w in zip(q[:3],[.2126,.7152,.0722]))
 contrast=[lum(surface[j])-lum(tip[j]) for j in range(2)]
 assert contrast[1]>=4*contrast[0]
 results.append(dict(name=name,changedPixels=int(diff.sum()),changedBounds=[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())],surface=surface,tip=tip,lumaDifference=contrast,redPixelIdentical=True))
(root/'pixel-check.json').write_text(json.dumps(results,indent=2)+'\n'); print(json.dumps(results,indent=2))
