import hashlib,json,pathlib
import numpy as np
from PIL import Image
root=pathlib.Path(__file__).parent
report=json.loads((root/'render-results.json').read_text()); frames={x['name']:x for x in report['frames']}; bg=np.array(report['clearRGBA']); results=[]
for name in ['bolt-assembled','sheet-exploded','wood-assembled']:
 a,b=[np.asarray(Image.open(root/(name+'-'+tag+'.png')).convert('RGBA')) for tag in ['red','green']]
 for tag,im in [('red',a),('green',b)]:
  f=frames[name+'-'+tag]; assert hashlib.sha256(im.tobytes()).hexdigest()==f['pixelSha256']; assert hashlib.sha256((root/(name+'-'+tag+'.png')).read_bytes()).hexdigest()==f['pngSha256']; assert f['glError']==0
 assert np.array_equal(np.any(a!=bg,axis=2),np.any(b!=bg,axis=2)); assert frames[name+'-red']['state']==frames[name+'-green']['state']; assert frames[name+'-red']['physics']==frames[name+'-green']['physics']; assert all(frames[name+'-red'][k]==frames[name+'-green'][k] for k in ['axes','distance','target','ortho','vertices'])
 diff=np.any(a!=b,axis=2); y,x=np.where(diff); assert diff.any(); delta=(b.astype(int)-a.astype(int))[diff,:3]; results.append(dict(name=name,changedPixels=int(diff.sum()),bounds=[int(x.min()),int(y.min()),int(x.max()),int(y.max())],silhouetteIdentical=True,meanRGBBefore=a[diff,:3].mean(0).tolist(),meanRGBAfter=b[diff,:3].mean(0).tolist(),minChannelDelta=int(delta.min()),maxChannelDelta=int(delta.max())))
assert frames['bolt-assembled-red']['pixelSha256']=='44cbcafc78e2de8e1cd2bf4a51d968cadde82ad662775bd51d20c4bfa2e970b7'
(root/'pixel-results.json').write_text(json.dumps(results,indent=2)+'\n'); print(json.dumps(results,indent=2))
