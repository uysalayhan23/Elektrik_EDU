import os, ctypes as C, json, pathlib, sys
os.environ['EGL_PLATFORM']='surfaceless'
os.environ['LIBGL_ALWAYS_SOFTWARE']='1'
from PIL import Image
E=C.CDLL('libEGL.so.1'); G=C.CDLL('libGLESv2.so.2')
I=C.c_int; U=C.c_uint; P=C.c_void_p; F=C.c_float; S=C.c_char_p
def sig(lib,k,restype,*args):
 f=getattr(lib,k);f.restype=restype;f.argtypes=list(args);return f
eglGetDisplay=sig(E,'eglGetDisplay',P,P);eglInitialize=sig(E,'eglInitialize',U,P,C.POINTER(I),C.POINTER(I))
eglChooseConfig=sig(E,'eglChooseConfig',U,P,C.POINTER(I),C.POINTER(P),I,C.POINTER(I))
eglBindAPI=sig(E,'eglBindAPI',U,U);eglCreatePbufferSurface=sig(E,'eglCreatePbufferSurface',P,P,P,C.POINTER(I));eglCreateContext=sig(E,'eglCreateContext',P,P,P,P,C.POINTER(I));eglMakeCurrent=sig(E,'eglMakeCurrent',U,P,P,P,P)
display=eglGetDisplay(None);a=I();b=I();assert eglInitialize(display,C.byref(a),C.byref(b)), 'EGL init'
attrs=(I*15)(0x3033,1,0x3040,4,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3025,24,0x3038)
cfg=P();n=I();assert eglChooseConfig(display,attrs,C.byref(cfg),1,C.byref(n)) and n.value
assert eglBindAPI(0x30A0)
w,h=1200,720
surface=eglCreatePbufferSurface(display,cfg,(I*5)(0x3057,w,0x3056,h,0x3038));ctx=eglCreateContext(display,cfg,None,(I*3)(0x3098,2,0x3038));assert surface and ctx and eglMakeCurrent(display,surface,surface,ctx)
fn=lambda k,r,*a:sig(G,k,r,*a)
gr=fn('glGetString',S,U);print('Renderer:',gr(0x1F01).decode())
create=fn('glCreateShader',U,U);source=fn('glShaderSource',None,U,I,C.POINTER(S),C.POINTER(I));compile_=fn('glCompileShader',None,U);getsh=fn('glGetShaderiv',None,U,U,C.POINTER(I));shlog=fn('glGetShaderInfoLog',None,U,I,C.POINTER(I),P)
def shader(k,path):
 sh=create(k);txt=S(path.read_bytes());source(sh,1,C.byref(txt),None);compile_(sh);ok=I();getsh(sh,0x8B81,C.byref(ok))
 if not ok.value:
  buf=C.create_string_buffer(8192);shlog(sh,len(buf),None,buf);raise RuntimeError(buf.value.decode())
 return sh
d=pathlib.Path(sys.argv[1]);vs=shader(0x8B31,d/'vertex.glsl');fs=shader(0x8B30,d/'fragment.glsl')
program=fn('glCreateProgram',U)();attach=fn('glAttachShader',None,U,U);attach(program,vs);attach(program,fs);fn('glLinkProgram',None,U)(program);ok=I();fn('glGetProgramiv',None,U,U,C.POINTER(I))(program,0x8B82,C.byref(ok));assert ok.value
fn('glUseProgram',None,U)(program)
buffer=U();fn('glGenBuffers',None,I,C.POINTER(U))(1,C.byref(buffer));fn('glBindBuffer',None,U,U)(0x8892,buffer)
attrib=fn('glGetAttribLocation',I,U,S);enable=fn('glEnableVertexAttribArray',None,U);pointer=fn('glVertexAttribPointer',None,U,I,U,C.c_ubyte,I,P)
for name,sz,off in [('pos',3,0),('col',3,12),('normal',3,24),('mr',2,36),('finishCoord',4,44)]:
 loc=attrib(program,name.encode());assert loc>=0;enable(loc);pointer(loc,sz,0x1406,0,60,P(off))
uniform=fn('glGetUniformLocation',I,U,S);u1=fn('glUniform1f',None,I,F);u3=fn('glUniform3f',None,I,F,F,F)
fn('glViewport',None,I,I,I,I)(0,0,w,h);fn('glEnable',None,U)(0x0B71);fn('glDepthFunc',None,U)(0x0203)
for key in (sys.argv[2:] or ['quantities','meters','terms']):
 data=(d/(key+'.bin')).read_bytes();m=json.loads((d/(key+'.json')).read_text())
 raw=C.create_string_buffer(data);fn('glBufferData',None,U,C.c_ssize_t,P,U)(0x8892,len(data),raw,0x88E8)
 for k,v in [('axisR','right'),('axisU','up'),('axisB','back')]:u3(uniform(program,k.encode()),*m['axes'][v])
 for k,v in {'distance':m['distance'],'aspect':w/h,'target':m.get('target',.22),'ortho':1,'illumination':1,'pixelHeight':h}.items():u1(uniform(program,k.encode()),v)
 fn('glClearColor',None,F,F,F,F)(.87,.90,.93,1);fn('glClear',None,U)(0x4100);fn('glDrawArrays',None,U,I,I)(4,0,m['count'])
 err=fn('glGetError',U)();assert err==0,hex(err);px=C.create_string_buffer(w*h*4);fn('glReadPixels',None,I,I,I,I,U,U,P)(0,0,w,h,0x1908,0x1401,px)
 im=Image.frombytes('RGBA',(w,h),px.raw).transpose(Image.Transpose.FLIP_TOP_BOTTOM).convert('RGB');im.save(d/(key+'.png'));print(key,m['count'],'vertices',im.getbbox())
