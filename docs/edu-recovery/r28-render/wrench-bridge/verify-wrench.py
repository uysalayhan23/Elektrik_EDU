import hashlib,json,pathlib
import numpy as np
from PIL import Image
root=pathlib.Path(__file__).resolve().parent
sha=lambda b:hashlib.sha256(b).hexdigest()
r=json.loads((root/'render-results.json').read_text());bg=np.array(r['clearRGBA'],dtype=np.uint8);assert r['resolution']==[1000,600] and len(r['frames'])==6
assert r['shader']['vertex']['compiled'] and r['shader']['fragment']['compiled'] and r['shader']['link']
frames={}
for f in r['frames']:
 n=f['name'];b=(root/(n+'.bin')).read_bytes();png=(root/(n+'.png')).read_bytes();a=np.array(Image.open(root/(n+'.png')).convert('RGBA'));assert a.shape==(600,1000,4)
 assert len(b)==44*f['vertices'] and sha(b)==f['packedSha256'] and np.isfinite(np.frombuffer(b,dtype='<f4')).all()
 assert sha(b[:f['prefixBytes']])==f['prefixSha256']
 assert sha(png)==f['pngSha256'] and sha(a.tobytes())==f['pixelSha256'] and f['glError']==0
 ys,xs=np.where(np.any(a[:,:,:3]!=bg[:3],axis=2));assert len(xs)==f['foregroundPixels'] and [int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())]==f['bbox']
 assert 0<xs.min()<=xs.max()<999 and 0<ys.min()<=ys.max()<599
 frames[n]=(f,b,a)
assert len({f['pixelSha256'] for f in r['frames']})==6
pairs=[]
for n in ['top-start','top-quarter','perspective-quarter']:
 f,b,a=frames['old-'+n];g,c,d=frames['new-'+n];assert f['prefixBytes']==g['prefixBytes'] and b[:f['prefixBytes']]==c[:g['prefixBytes']] and b!=c
 assert f['physics']==g['physics'] and f['axes']==g['axes'] and f['distance']==g['distance'] and f['target']==g['target']
 diff=np.any(a!=d,axis=2);assert diff.any();pairs.append(dict(pose=n,changedPixels=int(diff.sum()),unchangedPrefixBytes=f['prefixBytes'],prefixSHA256=f['prefixSha256'],oldPixels=f['foregroundPixels'],newPixels=g['foregroundPixels']))
print(json.dumps({'frames':6,'pairs':pairs,'prefixExact':3,'result':'PASS'},indent=2))
