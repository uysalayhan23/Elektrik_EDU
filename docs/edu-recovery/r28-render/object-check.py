import ctypes as C, json, hashlib, pathlib
E=C.CDLL('libEGL.so.1'); I=C.c_int; U=C.c_uint; P=C.c_void_p; S=C.c_char_p; F=C.c_float

def egl(name,ret,args):
 f=getattr(E,name); f.restype=ret; f.argtypes=args; return f
proc=egl('eglGetProcAddress',P,[S]); err=egl('eglGetError',U,[])
def gl(name,ret,args):
 p=proc(name.encode()); assert p, name; return C.CFUNCTYPE(ret,*args)(p)
def ok(v,label):
 if not v: raise RuntimeError(f'{label}: EGL error {err():#x}')
 return v
D=gl('eglGetPlatformDisplayEXT',P,[U,P,P])(0x31DD,None,None); ok(D,'display')
major,minor=I(),I(); ok(egl('eglInitialize',U,[P,P,P])(D,C.byref(major),C.byref(minor)),'initialize')
ctx=surf=None
try:
 ok(egl('eglBindAPI',U,[U])(0x30A0),'bind ES')
 attrs=(I*13)(0x3033,1,0x3040,4,0x3024,8,0x3023,8,0x3022,8,0x3025,16,0x3038)
 cfg=P(); n=I(); ok(egl('eglChooseConfig',U,[P,P,P,I,P])(D,attrs,C.byref(cfg),1,C.byref(n)) and n.value,'config')
 surf=ok(egl('eglCreatePbufferSurface',P,[P,P,P])(D,cfg,(I*5)(0x3057,1000,0x3056,600,0x3038)),'surface')
 ctx=ok(egl('eglCreateContext',P,[P,P,P,P])(D,cfg,None,(I*3)(0x3098,2,0x3038)),'context')
 ok(egl('eglMakeCurrent',U,[P,P,P,P])(D,surf,surf,ctx),'current')
 getstr=gl('glGetString',S,[U]); info={k:getstr(v).decode() for k,v in [('vendor',0x1F00),('renderer',0x1F01),('version',0x1F02),('glsl',0x8B8C)]}; info['egl']=f'{major.value}.{minor.value}'
 root=pathlib.Path(__file__).parent
 create=gl('glCreateShader',U,[U]); source=gl('glShaderSource',None,[U,I,P,P]); compile=gl('glCompileShader',None,[U]); getiv=gl('glGetShaderiv',None,[U,U,P]); getlog=gl('glGetShaderInfoLog',None,[U,I,P,P]); shaders=[]; evidence={}
 for kind,typ in [('vertex',0x8B31),('fragment',0x8B30)]:
  b=(root/(kind+'.glsl')).read_bytes().rstrip(b'\n'); sh=create(typ); src=S(b); length=I(len(b)); source(sh,1,C.byref(src),C.byref(length)); compile(sh); state=I(); getiv(sh,0x8B81,C.byref(state)); log=C.create_string_buffer(8192); getlog(sh,len(log),None,log); evidence[kind]={'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest(),'compiled':bool(state.value),'log':log.value.decode()}; shaders.append(sh)
 prog=gl('glCreateProgram',U,[])(); attach=gl('glAttachShader',None,[U,U]); [attach(prog,s) for s in shaders]; gl('glLinkProgram',None,[U])(prog); state=I(); gl('glGetProgramiv',None,[U,U,P])(prog,0x8B82,C.byref(state)); log=C.create_string_buffer(8192); gl('glGetProgramInfoLog',None,[U,I,P,P])(prog,len(log),None,log)
 evidence['link']={'success':bool(state.value),'log':log.value.decode()}; print(json.dumps({'environment':info,'results':evidence},indent=2)); assert all(evidence[k]['compiled'] for k in ['vertex','fragment']) and state.value
 # Actual drawing follows the application renderer's 44-byte layout and uniforms.
 import numpy as np
 from PIL import Image
 W,H=1000,600
 def g(name,ret,*args): return gl('gl'+name,ret,list(args))
 geterror=g('GetError',U); use=g('UseProgram',None,U); use(prog)
 attrib=g('GetAttribLocation',I,U,S); uniform=g('GetUniformLocation',I,U,S)
 locs=[attrib(prog,k.encode()) for k in ['pos','col','normal','mr']]
 us={k:uniform(prog,k.encode()) for k in ['axisR','axisU','axisB','distance','aspect','target','ortho','illumination']}
 assert min(locs)>=0 and min(us.values())>=0
 b=U(); g('GenBuffers',None,I,P)(1,C.byref(b)); g('BindBuffer',None,U,U)(0x8892,b)
 buffer=g('BufferData',None,U,C.c_ssize_t,P,U); enable=g('EnableVertexAttribArray',None,U); pointer=g('VertexAttribPointer',None,U,I,U,C.c_ubyte,I,P)
 for j,loc in enumerate(locs): enable(loc); pointer(loc,2 if j==3 else 3,0x1406,0,44,P(j*12))
 g('Viewport',None,I,I,I,I)(0,0,W,H); g('ClearColor',None,F,F,F,F)(.87,.90,.93,1); g('Enable',None,U)(0x0B71); g('DepthFunc',None,U)(0x0203)
 clear=g('Clear',None,U); read=g('ReadPixels',None,I,I,I,I,U,U,P); draw=g('DrawArrays',None,U,I,I); finish=g('Finish',None); u3=g('Uniform3fv',None,I,I,P); u1=g('Uniform1f',None,I,F)
 def pixels():
  raw=(C.c_ubyte*(W*H*4))(); finish(); read(0,0,W,H,0x1908,0x1401,raw); return np.ctypeslib.as_array(raw).reshape(H,W,4)[::-1].copy()
 clear(0x4000|0x0100); bg=pixels(); assert not geterror(); bg_color=bg[0,0].tolist(); assert np.all(bg==bg[0,0]); results=[]
 for frame in json.loads((root/'frames.json').read_text()):
  name=frame['name']; payload=(root/(name+'.bin')).read_bytes(); assert len(payload)==frame['vertices']*44; array=np.frombuffer(payload,dtype='<f4').reshape(-1,11); assert np.isfinite(array).all()
  src=C.create_string_buffer(payload); buffer(0x8892,len(payload),src,0x88E8)
  for name2,k in [('axisR','right'),('axisU','up'),('axisB','back')]: u3(us[name2],1,(F*3)(*frame['axes'][k]))
  for k,val in dict(distance=frame['distance'],aspect=W/H,target=frame['target'],ortho=float(frame['ortho']),illumination=1).items(): u1(us[k],val)
  clear(0x4000|0x0100); draw(4,0,frame['objectVertices']); im=pixels(); error=geterror(); assert error==0,(name,error)
  mask=np.any(im[:,:,:3]!=bg[:,:,:3],axis=2); ys,xs=np.where(mask); assert len(xs)>100,(name,'blank frame'); touches=bool(xs.min()==0 or xs.max()==W-1 or ys.min()==0 or ys.max()==H-1); assert name.startswith('drive-') or not touches,(name,'touches border'); frame['foregroundTouchesBorder']=touches
  full=np.asarray(Image.open(root/(name+'.png')).convert('RGBA')); equal=np.all(full[mask]==im[mask],axis=1); frame['objectVisiblePixels']=int(mask.sum()); frame['objectPixelMatch']=int(equal.sum()); frame['objectPixelMatchRatio']=float(equal.mean()); frame['objectBBox']=[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())]; assert frame['objectPixelMatchRatio']>.99,(name,'occlusion',frame['objectPixelMatchRatio']); assert frame['state']['focus']=='head' or not touches,(name,'object clipped'); fn=root/(name+'-objects.png'); Image.fromarray(im,'RGBA').save(fn)
  frame.update(pixelSha256=hashlib.sha256(im.tobytes()).hexdigest(),pngSha256=hashlib.sha256(fn.read_bytes()).hexdigest(),packedSha256=hashlib.sha256(payload).hexdigest(),foregroundPixels=int(mask.sum()),bbox=[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())],rgbUnique=int(len(np.unique(im[mask,:3],axis=0))),glError=int(error))
  results.append(frame)
 assert len(set(f['pixelSha256'] for f in results))==len(results)
 report={'environment':info,'shader':evidence,'resolution':[W,H],'clearRGBA':bg_color,'frames':results,'limitations':['Native GLES software draw via EGL pbuffer, not WebGL or Windows browser.','No multisample framebuffer requested; application antialias setting not tested.','Object-prefix isolation of drive scene (receiver omitted for diagnostic only); compared to previous complete images. No additional scenario count.','Exact source blobs verified by scene-pack.cjs. Full drive frame can contain a deliberately cropped receiver; head-detail view can crop the tool. Object-only CPU framing bound is separate from pixel foreground.']}
 (root/'object-results.json').write_text(json.dumps(report,indent=2)+'\n'); print(json.dumps(report,indent=2))
finally:
 egl('eglMakeCurrent',U,[P,P,P,P])(D,None,None,None)
 if ctx: egl('eglDestroyContext',U,[P,P])(D,ctx)
 if surf: egl('eglDestroySurface',U,[P,P])(D,surf)
 egl('eglTerminate',U,[P])(D)
