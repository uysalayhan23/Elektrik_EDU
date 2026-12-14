import hashlib,io,json,os,pathlib,re,sys,unicodedata,zipfile,importlib.metadata
from huggingface_hub import HfApi,snapshot_download
from faster_whisper import WhisperModel
import wave,numpy as np
from scipy.signal import resample_poly
root=pathlib.Path(os.environ['RUNNER_TEMP'])
out=pathlib.Path(os.environ['GITHUB_WORKSPACE'])/'r125-asr-evidence';out.mkdir(exist_ok=True)
sha=lambda b:hashlib.sha256(b).hexdigest()
intake=root/'r125-merged/R125_CHECKPOINT_INTAKE.zip'
assert sha(intake.read_bytes())=='6f776a38531c022287154e5851166e0063384fab467d00bc2bc2790aff468e85'
mapping=json.loads(pathlib.Path('docs/edu-recovery/candidates/R125-VOICE/pronunciation.json').read_text(encoding='utf-8'))
model_id='Systran/faster-whisper-small'
revision=HfApi().model_info(model_id).sha
model_dir=snapshot_download(model_id,revision=revision,allow_patterns=['config.json','model.bin','tokenizer.json','vocabulary.*','preprocessor_config.json'])
model=WhisperModel(model_dir,device='cpu',compute_type='int8',cpu_threads=4)
def tokens(s):
 s=unicodedata.normalize('NFC',s).replace('I','ı').replace('İ','i').lower()
 return re.findall(r'[a-zçğıöşüâîû0-9]+',s)
def edit(a,b):
 d=list(range(len(b)+1))
 for i,x in enumerate(a,1):
  nd=[i]
  for j,y in enumerate(b,1): nd.append(min(nd[-1]+1,d[j]+1,d[j-1]+(x!=y)))
  d=nd
 return d[-1]
def number_words(n):
 ones=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'];tens=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan']
 if n==0:return 'sıfır'
 if n<100:return ' '.join(x for x in [tens[n//10],ones[n%10]] if x)
 if n<1000:return ' '.join(x for x in [ones[n//100] if n//100>1 else '', 'yüz',number_words(n%100) if n%100 else ''] if x)
 if n<1000000:return ' '.join(x for x in [number_words(n//1000) if n//1000>1 else '', 'bin',number_words(n%1000) if n%1000 else ''] if x)
 if n<1000000000:return ' '.join(x for x in [number_words(n//1000000),'milyon',number_words(n%1000000) if n%1000000 else ''] if x)
 return str(n)
def normalize(s):
 s=s.replace('İ','i').replace('I','ı').lower()
 s=re.sub(r'(?<=\d)[ .](?=\d{3}(?:\D|$))','',s)
 s=re.sub(r'\b(\d+)[,.](\d+)\b',lambda m:number_words(int(m[1]))+' virgül '+' '.join(number_words(int(c)) for c in m[2]),s)
 s=re.sub(r'\b\d+\b',lambda m:number_words(int(m[0])),s)
 for a,b in [('kwh','kilovat saat'),('mwh','megavat saat'),('gwh','gigavat saat'),('wh','vat saat'),('watt','vat'),('kilowatt','kilovat'),('joule','jul')]:s=re.sub(r'\b'+a+r'\b',b,s)
 return tokens(s)
rows=[]
with zipfile.ZipFile(intake) as z:
 assert z.testzip() is None
 m=json.loads(z.read('intake.json'));assert m['received']==m['expected']==11
 for ref,c in zip(mapping['parts'],m['clips'],strict=True):
  assert ref['id']==c['id'] and ref['text']==c['text']
  audio=z.read(c['id']+'.wav');assert sha(audio)==c['sha256']
  with wave.open(io.BytesIO(audio),'rb') as wav:
   assert wav.getnchannels()==1 and wav.getsampwidth()==2 and wav.getframerate()==24000
   pcm=np.frombuffer(wav.readframes(wav.getnframes()),dtype='<i2').astype(np.float32)/32768.0
  samples=resample_poly(pcm,2,3).astype(np.float32)
  segs,info=model.transcribe(samples,language='tr',beam_size=5,temperature=0,condition_on_previous_text=False,vad_filter=False)
  segs=list(segs);hyp=' '.join(s.text.strip() for s in segs);a=tokens(ref['spoken']);b=tokens(hyp);na=normalize(ref['spoken']);nb=normalize(hyp)
  row={'id':c['id'],'sha256':c['sha256'],'referenceSpoken':ref['spoken'],'recognized':hyp,'rawWordErrors':edit(a,b),'rawReferenceWords':len(a),'normalizedWordErrors':edit(na,nb),'normalizedReferenceWords':len(na),'avgLogProb':[s.avg_logprob for s in segs],'noSpeechProb':[s.no_speech_prob for s in segs]}
  rows.append(row);print('ASR_CLIP='+json.dumps(row,ensure_ascii=False),flush=True)
  (out/'asr-partial.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
assert len(rows)==11
report={'status':'ASR_DIAGNOSTIC_ONLY','model':model_id,'revision':revision,'engine':importlib.metadata.version('faster-whisper'),'intakeSha256':sha(intake.read_bytes()),'clips':len(rows),'rawWER':sum(r['rawWordErrors'] for r in rows)/sum(r['rawReferenceWords'] for r in rows),'normalizedWER':sum(r['normalizedWordErrors'] for r in rows)/sum(r['normalizedReferenceWords'] for r in rows),'normalization':'Turkish case, punctuation, integer and decimal expansion, common electrical units; no reference-guided recognition','naturalListening':'NOT_RUN','rows':rows}
(out/'asr-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print('ASR_SUMMARY='+json.dumps({k:v for k,v in report.items() if k!='rows'}),flush=True)
