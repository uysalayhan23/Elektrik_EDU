import pathlib,zipfile,hashlib,json,wave,io,sys,os
sha=lambda b:hashlib.sha256(b).hexdigest()
mapping=json.loads(pathlib.Path('docs/edu-recovery/candidates/R125-VOICE/pronunciation.json').read_text(encoding='utf-8'))
expected={p['id']:p for p in mapping['parts']}
def inspect(p):
 with zipfile.ZipFile(p) as z:
  assert z.testzip() is None
  m=json.loads(z.read('intake.json')); assert m['topicId']==mapping['topicId'] and m['expected']==11 and m['sampleRate']==24000 and m['model']==mapping['model']
  assert m['received']==len(m['clips']) and len(z.namelist())==len(m['clips'])+1
  result={}
  for c in m['clips']:
   i=c['id'];assert i in expected and i not in result and c['text']==expected[i]['text']
   b=z.read(i+'.wav');assert len(b)==c['bytes'] and sha(b)==c['sha256']
   assert c['profile']['speakerId']==435 and c['profile']['steps']==16 and c['profile']['voiceKey']=='erkek_4'
   with wave.open(io.BytesIO(b),'rb') as w:
    assert w.getframerate()==24000 and w.getnchannels()==1 and w.getsampwidth()==2
    assert abs(w.getnframes()/24000-c['duration'])<.005
    samples=memoryview(w.readframes(w.getnframes())).cast('h'); peak=max(abs(x) for x in samples)
    assert 256<=peak<32767
   result[i]=(c,b)
 return m,result
if __name__=='__main__':
 if sys.argv[1]=='clip':
  _,r=inspect(pathlib.Path(sys.argv[2]));i=sys.argv[3];assert list(r)==[i] and r[i][0]['sha256']==sys.argv[4];print('VERIFIED '+i)
 else:
  base=pathlib.Path(sys.argv[2]);dest=pathlib.Path(sys.argv[3]);source=pathlib.Path(sys.argv[4]);dest.mkdir(parents=True,exist_ok=True)
  m,allclips=inspect(source);assert len(allclips)==1 and allclips['tee-4-7-1-1'][0]['sha256']=='c1414be430004bb91df15d930d4aa3ba5ab312cc17b700581a48c421ced3a844'
  for p in sorted(base.rglob('tee-*.zip')):
   _,r=inspect(p)
   for i,(c,b) in r.items():
    if i in allclips: assert allclips[i][0]['sha256']==c['sha256']
    else: allclips[i]=(c,b)
  m['clips']=[allclips[i][0] for i in expected if i in allclips];m['received']=len(allclips);m['pronunciation']={'revision':'R125-VOICE-1','mappingSha256':'5817cf42c9742e02acae0c7aec88cb4d31c09fec1f2c19e58d35a11ddbe846e8'}
  zpath=dest/'R125_CHECKPOINT_INTAKE.zip'
  with zipfile.ZipFile(zpath,'w',compression=zipfile.ZIP_STORED) as z:
   for i in expected:
    if i in allclips:z.writestr(i+'.wav',allclips[i][1])
   z.writestr('intake.json',json.dumps(m,ensure_ascii=False,indent=2).encode())
  _,checked=inspect(zpath);assert len(checked)==len(allclips)
  info={'received':len(checked),'expected':11,'firstClipPreserved':True,'sha256':sha(zpath.read_bytes()),'bytes':zpath.stat().st_size,'durationSeconds':sum(c['duration'] for c,b in checked.values()),'clips':[{'id':i,'sha256':c['sha256'],'seconds':c['duration']} for i,(c,b) in checked.items()],'naturalListening':'NOT_RUN','rightsReview':'OPEN'}
  (dest/'audio-archive-verification.json').write_text(json.dumps(info,indent=2),encoding='utf-8');print('AUDIO_ARCHIVE='+json.dumps(info))
