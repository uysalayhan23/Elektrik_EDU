import ctypes as C, json, hashlib, pathlib
import numpy as np
from PIL import Image
E=C.CDLL('libEGL.so.1'); I=C.c_int; U=C.c_uint; P=C.c_void_p; S=C.c_char_p; F=C.c_float
root=pathlib.Path(__file__).parent
sha=lambda b:hashlib.sha256(b).hexdigest()
def egl(name,ret,args):
 f=getattr(E,name); f.restype=ret; f.argtypes=args; return f
proc=egl('eglGetProcAddress',P,[S]); err=egl('eglGetError',U,[])
def gl(name,ret,args):
 p=proc(name.encode()); assert p,name; return C.CFUNCTYPE(ret,*args)(p)
def g(name,ret,*args):return gl('gl'+name,ret,list(args))
def ok(v,label):
 if not v:raise RuntimeError(f'{label}: EGL {err():#x}')
 return v
D=ok(gl('eglGetPlatformDisplayEXT',P,[U,P,P])(0x31DD,None,None),'display'); major,minor=I(),I();ok(egl('eglInitialize',U,[P,P,P])(D,C.byref(major),C.byref(minor)),'init');ctx=surf=None
try:
 ok(egl('eglBindAPI',U,[U])(0x30A0),'bind');cfg=P();n=I();attrs=(I*13)(0x3033,1,0x3040,4,0x3024,8,0x3023,8,0x3022,8,0x3025,16,0x3038);ok(egl('eglChooseConfig',U,[P,P,P,I,P])(D,attrs,C.byref(cfg),1,C.byref(n)) and n.value,'config');W,H=1000,600
 surf=ok(egl('eglCreatePbufferSurface',P,[P,P,P])(D,cfg,(I*5)(0x3057,W,0x3056,H,0x3038)),'surface');ctx=ok(egl('eglCreateContext',P,[P,P,P])(D,cfg,None,(I*3)(0x3098,2,0x3038)),'context');ok(egl('eglMakeCurrent',U,[P,P,P,P])(D,surf,surf,ctx),'current')
 getstr=g('GetString',S,U);info={k:getstr(v).decode() for k,v in [('vendor',0x1f00),('renderer',0x1f01),('version',0x1f02),('glsl',0x8b8c)]};info['egl']=f'{major.value}.{minor.value}'
 shaders=[];evidence={}
 for kind,typ in [('vertex',0x8b31),('fragment',0x8b30)]:
  b=(root/(kind+'.glsl')).read_bytes();sh=g('CreateShader',U,U)(typ);src=S(b);length=I(len(b));g('ShaderSource',None,U,I,P,P)(sh,1,C.byref(src),C.byref(length));g('CompileShader',None,U)(sh);state=I();g('GetShaderiv',None,U,U,P)(sh,0x8b81,C.byref(state));log=C.create_string_buffer(8192);g('GetShaderInfoLog',None,U,I,P,P)(sh,len(log),None,log);evidence[kind]={'sha256':sha(b),'compiled':bool(state.value),'log':log.value.decode()};assert state.value;shaders.append(sh)
 prog=g('CreateProgram',U)();[g('AttachShader',None,U,U)(prog,s) for s in shaders];g('LinkProgram',None,U)(prog);state=I();g('GetProgramiv',None,U,U,P)(prog,0x8b82,C.byref(state));assert state.value;evidence['link']=True;g('UseProgram',None,U)(prog)
 locs=[g('GetAttribLocation',I,U,S)(prog,k.encode()) for k in ['pos','col','normal','mr']];us={k:g('GetUniformLocation',I,U,S)(prog,k.encode()) for k in ['axisR','axisU','axisB','distance','aspect','target','ortho','illumination']};assert min(locs)>=0 and min(us.values())>=0
 b=U();g('GenBuffers',None,I,P)(1,C.byref(b));g('BindBuffer',None,U,U)(0x8892,b)
 for j,loc in enumerate(locs):g('EnableVertexAttribArray',None,U)(loc);g('VertexAttribPointer',None,U,I,U,C.c_ubyte,I,P)(loc,2 if j==3 else 3,0x1406,0,44,P(j*12))
 g('Viewport',None,I,I,I,I)(0,0,W,H);g('ClearColor',None,F,F,F,F)(.87,.90,.93,1);g('Enable',None,U)(0x0b71);g('DepthFunc',None,U)(0x0203);clear=g('Clear',None,U);geterror=g('GetError',U);read=g('ReadPixels',None,I,I,I,I,U,U,P);finish=g('Finish',None);draw=g('DrawArrays',None,U,I,I);buffer=g('BufferData',None,U,C.c_ssize_t,P,U);u3=g('Uniform3fv',None,I,I,P);u1=g('Uniform1f',None,I,F)
 def pixels():
  raw=(C.c_ubyte*(W*H*4))();finish();read(0,0,W,H,0x1908,0x1401,raw);return np.ctypeslib.as_array(raw).reshape(H,W,4)[::-1].copy()
 clear(0x4100);bg=pixels();assert geterror()==0 and np.all(bg==bg[0,0]);out=[]
 for f in json.loads((root/'frames.json').read_text()):
  name=f['name'];payload=(root/(name+'.bin')).read_bytes();assert len(payload)==f['vertices']*44 and sha(payload)==f['packedSha256'];assert np.isfinite(np.frombuffer(payload,dtype='<f4')).all();buf=C.create_string_buffer(payload);buffer(0x8892,len(payload),buf,0x88e8);assert geterror()==0
  for k,v in [('axisR','right'),('axisU','up'),('axisB','back')]:u3(us[k],1,(F*3)(*f['axes'][v]))
  for k,v in dict(distance=f['distance'],aspect=W/H,target=f['target'],ortho=float(f['ortho']),illumination=1).items():u1(us[k],v)
  clear(0x4100);draw(4,0,f['vertices']);im=pixels();error=geterror();assert error==0
  mask=np.any(im[:,:,:3]!=bg[:,:,:3],axis=2);ys,xs=np.where(mask);assert len(xs)>100 and xs.min()>0 and ys.min()>0 and xs.max()<W-1 and ys.max()<H-1
  path=root/(name+'.png');Image.fromarray(im,'RGBA').save(path);f.update(pixelSha256=sha(im.tobytes()),pngSha256=sha(path.read_bytes()),foregroundPixels=int(mask.sum()),bbox=[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())],glError=int(error));out.append(f)
 assert len({f['pixelSha256'] for f in out})==len(out)
 report={'environment':info,'shader':evidence,'resolution':[W,H],'clearRGBA':bg[0,0].tolist(),'frames':out,'limitations':['Software EGL pbuffer, not browser WebGL, native Windows or hardware GPU. No multisampling, UI, continuous motion, performance or listening acceptance.','Full model Git blob exact; CGI and PBR used excerpts FNV matched; not full renderer lifecycle. Three local packed FNV differ from connector, counts match.','Five sampled poses, no general photorealism, tolerance or collision certification.']};(root/'render-results.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
finally:
 egl('eglMakeCurrent',U,[P,P,P,P])(D,None,None,None)
 if ctx:egl('eglDestroyContext',U,[P,P])(D,ctx)
 if surf:egl('eglDestroySurface',U,[P,P])(D,surf)
 egl('eglTerminate',U,[P])(D)
