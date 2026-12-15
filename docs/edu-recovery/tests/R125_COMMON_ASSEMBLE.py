#!/usr/bin/env python3
"""Build the exact 307-file TEST_ONLY common candidate from the accepted FIXED V2 package.
Run in the existing developer/acceptance environment, not on the student's PC.
No source generation, network, synthesis, publish, or overwrite.
"""
import hashlib, json, pathlib, subprocess, sys, zipfile
sha=lambda b:hashlib.sha256(b).hexdigest()
gitsha=lambda b:hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()
def canonical(files):
    return sha(''.join(n+'\t'+sha(files[n])+'\n' for n in sorted(files)).encode())
def require(ok,msg):
    if not ok: raise ValueError(msg)
def build(base,rows,read):
    require(len(base)==301 and canonical(base)=='78e0df6fe6bc3cb642f81f733e829085c98c94dfcc6f7345d9578098e1cd93fa','Wrong FIXED V2 package')
    require(len(rows)==13 and len({r['path'] for r in rows})==13,'Overlay coverage')
    out=dict(base)
    for row in rows:
        name=row['path']; status=row['status']
        require(name.startswith('app/') and '..' not in pathlib.PurePosixPath(name).parts and '\\' not in name,'Invalid path')
        require(status in ('added','modified') and ((name in base)==(status=='modified')),'Unexpected path: '+name)
        require(row['carrier'].startswith('docs/edu-recovery/candidates/'),'Invalid carrier')
        b=read(row['carrier'])
        require(gitsha(b)==row['sha'],'Blob mismatch: '+name)
        out[name]=b
    added={r['path'] for r in rows if r['status']=='added'}
    modified={r['path'] for r in rows if r['status']=='modified'}
    require(len(added)==6 and len(modified)==7,'Overlay classification')
    require(set(out)-set(base)==added and {k for k in base if out[k]!=base[k]}==modified and len(out)==307,'Unexpected exact path delta')
    require(all(out[k]==v for k,v in base.items() if k.startswith('audio/')),'Original audio changed')
    require(canonical(out)=='46ba3dffe4699c9000283fd847936199e2ee20029305124e37be27f2b2cb20e3','Target canonical mismatch')
    return out
def main():
    require(len(sys.argv)==3,'Usage: R125_COMMON_ASSEMBLE.py <V2 ZIP or extracted folder> <new output ZIP>')
    src,dest=map(pathlib.Path,sys.argv[1:]);require(not dest.exists(),'Output already exists')
    if src.is_dir():
        base={p.relative_to(src).as_posix():p.read_bytes() for p in src.rglob('*') if p.is_file()}
    else:
        with zipfile.ZipFile(src) as z:
            names=[i.filename for i in z.infolist() if not i.is_dir()]
            require(len(names)==len(set(names)),'Duplicate package entry')
            require(z.testzip() is None,'Base CRC')
            base={n:z.read(n) for n in names}
    meta=json.loads(pathlib.Path('docs/edu-recovery/R125_COMMON_FINAL_DELIVERY.json').read_text(encoding='utf-8'))
    out=build(base,meta['cumulativeFromFixedV2'],lambda p:subprocess.check_output(['git','cat-file','blob','HEAD:'+p]))
    with zipfile.ZipFile(dest,'x',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        for k in sorted(out):z.writestr(k,out[k])
    with zipfile.ZipFile(dest) as z:
        require(z.testzip() is None and all(z.read(k)==v for k,v in out.items()),'Output byte verification')
    print(json.dumps({'status':'TEST_ONLY_ASSEMBLED','entries':len(out),'unchanged':294,'overlay':13,'canonicalSha256':canonical(out),'zipSha256':sha(dest.read_bytes()),'native':'NOT_RUN'},ensure_ascii=False))
if __name__=='__main__': main()
