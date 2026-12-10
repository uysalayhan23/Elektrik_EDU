import hashlib,json,pathlib
import numpy as np
from PIL import Image
root=pathlib.Path(__file__).resolve().parent
sha=lambda b:hashlib.sha256(b).hexdigest()
r=json.loads((root/'render-results.json').read_text());bg=np.array(r['clearRGBA'],dtype=np.uint8);assert r['resolution']==[1000,600] and len(r['frames'])==3
assert r['shader']['vertex']['compiled'] and r['shader']['fragment']['compiled'] and r['shader']['link']
base=next(f for f in json.loads((root/'baseline-report.json').read_text())['frames'] if f['name']=='new-nut');frames={}
for n,f in [('baseline-iso',base)]+[(f['name'],f) for f in r['frames']]:
 b=(root/(n+'.bin')).read_bytes();png=(root/(n+'.png')).read_bytes();a=np.array(Image.open(root/(n+'.png')).convert('RGBA'));assert a.shape==(600,1000,4)
 assert len(b)==44*f['vertices'] and sha(b)==f['packedSha256'] and np.isfinite(np.frombuffer(b,dtype='<f4')).all()
 assert sha(png)==f['pngSha256'] and sha(a.tobytes())==f['pixelSha256'] and f['glError']==0
 ys,xs=np.where(np.any(a[:,:,:3]!=bg[:3],axis=2));assert len(xs)==f['foregroundPixels'] and [int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())]==f['bbox']
 assert 0<xs.min()<=xs.max()<999 and 0<ys.min()<=ys.max()<599
 frames[n]=(f,b,a)
pairs=[];prefix=4055040
for old,new in [('baseline-iso','new-iso'),('old-front','new-front')]:
 f,b,a=frames[old];g,c,d=frames[new];assert b!=c and b[:prefix]==c[:prefix] and f['bbox']==g['bbox']
 assert all(f[k]==g[k] for k in ['axes','distance','target','ortho'])
 ma=np.any(a[:,:,:3]!=bg[:3],axis=2);mb=np.any(d[:,:,:3]!=bg[:3],axis=2);assert np.array_equal(ma,mb)
 diff=np.any(a!=d,axis=2);assert (int(diff.sum())==0 if new=='new-iso' else diff.any())
 pairs.append(dict(old=old,new=new,changedPixels=int(diff.sum()),silhouetteExact=True,prefixBytes=prefix,prefixSHA256=sha(b[:prefix]),oldMeanRGB=float(a[diff,:3].mean()) if diff.any() else None,newMeanRGB=float(d[diff,:3].mean()) if diff.any() else None))
print(json.dumps({'newDraws':3,'verifiedFrames':4,'pairs':pairs,'result':'PASS'},indent=2))
