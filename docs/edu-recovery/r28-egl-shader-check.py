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
 surf=ok(egl('eglCreatePbufferSurface',P,[P,P,P])(D,cfg,(I*5)(0x3057,64,0x3056,64,0x3038)),'surface')
 ctx=ok(egl('eglCreateContext',P,[P,P,P,P])(D,cfg,None,(I*3)(0x3098,2,0x3038)),'context')
 ok(egl('eglMakeCurrent',U,[P,P,P,P])(D,surf,surf,ctx),'current')
 getstr=gl('glGetString',S,[U]); info={k:getstr(v).decode() for k,v in [('vendor',0x1F00),('renderer',0x1F01),('version',0x1F02),('glsl',0x8B8C)]}; info['egl']=f'{major.value}.{minor.value}'
 root=pathlib.Path(__file__).parent
 create=gl('glCreateShader',U,[U]); source=gl('glShaderSource',None,[U,I,P,P]); compile=gl('glCompileShader',None,[U]); getiv=gl('glGetShaderiv',None,[U,U,P]); getlog=gl('glGetShaderInfoLog',None,[U,I,P,P]); shaders=[]; evidence={}
 for kind,typ in [('vertex',0x8B31),('fragment',0x8B30)]:
  b=(root/(kind+'.glsl')).read_bytes().rstrip(b'\n'); sh=create(typ); src=S(b); length=I(len(b)); source(sh,1,C.byref(src),C.byref(length)); compile(sh); state=I(); getiv(sh,0x8B81,C.byref(state)); log=C.create_string_buffer(8192); getlog(sh,len(log),None,log); evidence[kind]={'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest(),'compiled':bool(state.value),'log':log.value.decode()}; shaders.append(sh)
 prog=gl('glCreateProgram',U,[])(); attach=gl('glAttachShader',None,[U,U]); [attach(prog,s) for s in shaders]; gl('glLinkProgram',None,[U])(prog); state=I(); gl('glGetProgramiv',None,[U,U,P])(prog,0x8B82,C.byref(state)); log=C.create_string_buffer(8192); gl('glGetProgramInfoLog',None,[U,I,P,P])(prog,len(log),None,log)
 evidence['link']={'success':bool(state.value),'log':log.value.decode()}; print(json.dumps({'environment':info,'results':evidence},indent=2)); assert all(evidence[k]['compiled'] for k in ['vertex','fragment']) and state.value
finally:
 egl('eglMakeCurrent',U,[P,P,P,P])(D,None,None,None)
 if ctx: egl('eglDestroyContext',U,[P,P])(D,ctx)
 if surf: egl('eglDestroySurface',U,[P,P])(D,surf)
 egl('eglTerminate',U,[P])(D)
