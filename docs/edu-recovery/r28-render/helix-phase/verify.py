import hashlib,json,pathlib
import numpy as np
from PIL import Image
root=pathlib.Path(__file__).resolve().parent
sha=lambda x:hashlib.sha256(x).hexdigest()
r=json.loads((root/'render-results.json').read_text());bg=np.array(r['clearRGBA'],dtype=np.uint8);assert r['resolution']==[1000,600]
assert r['shader']['vertex']['compiled'] and r['shader']['fragment']['compiled'] and r['shader']['link']
for f in r['frames']:
 n=f['name'];b=(root/(n+'.bin')).read_bytes();png=(root/(n+'.png')).read_bytes();a=np.array(Image.open(root/(n+'.png')).convert('RGBA'));assert a.shape==(600,1000,4)
 assert len(b)==44*f['vertices'] and sha(b)==f['packedSha256'] and np.isfinite(np.frombuffer(b,dtype='<f4')).all()
 assert sha(png)==f['pngSha256'] and sha(a.tobytes())==f['pixelSha256'] and f['glError']==0
 ys,xs=np.where(np.any(a[:,:,:3]!=bg[:3],axis=2));assert len(xs)==f['foregroundPixels'] and [int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())]==f['bbox']
 assert 0<xs.min()<=xs.max()<999 and 0<ys.min()<=ys.max()<599
 print(n,'PASS',len(xs))
assert len({f['pixelSha256'] for f in r['frames']})==5
print('5/5 independent file, packed, pixel and bounds verification PASS')
