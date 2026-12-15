import urllib.request, urllib.parse, json, pathlib, hashlib, datetime, re
out=pathlib.Path('r125-rights-evidence');out.mkdir(exist_ok=True)
base='https://huggingface.co'
model='Enpeai/enpe-ai-tts'
# Generation interval is bounded by the verified original generation and checkpoint runs.
cutoffs=['2026-12-14T20:00:00+00:00','2026-12-15T00:00:00+00:00']
records=[]
def fetch(url,name,limit=2000000):
 try:
  req=urllib.request.Request(url,headers={'User-Agent':'Elektrik-EDU-license-audit/1.0','Accept':'*/*'})
  with urllib.request.urlopen(req,timeout=15) as r:
   b=r.read(limit+1)
   if len(b)>limit: raise ValueError('response exceeds bound')
   p=out/name;p.write_bytes(b)
   records.append({'url':url,'file':name,'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest(),'status':r.status})
   return b
 except Exception as e:
  records.append({'url':url,'error':str(e)})
  return None
def obj(b):
 try:return json.loads(b) if b else None
 except Exception:return None
info=obj(fetch(base+'/api/models/'+model,'model-info.json'))
history=obj(fetch(base+'/api/models/'+model+'/commits/main','model-history.json'))
revisions=[]
if isinstance(info,dict) and info.get('sha'):revisions.append(info['sha'])
if isinstance(history,list):
 for cutoff in cutoffs:
  eligible=[x for x in history if x.get('date','') and datetime.datetime.fromisoformat(x['date'].replace('Z','+00:00'))<=datetime.datetime.fromisoformat(cutoff)]
  if eligible:
   v=max(eligible,key=lambda x:x['date'])['id']
   if v not in revisions:revisions.append(v)
for rev in revisions[:3]:
 if not re.fullmatch('[a-f0-9]{40}',rev):continue
 tree=obj(fetch(base+'/api/models/'+model+'/tree/'+rev+'?recursive=true&expand=false','tree-'+rev+'.json'))
 names={x.get('path','') for x in tree} if isinstance(tree,list) else set()
 for f in ['README.md','LICENSE','LICENSE.txt','LICENSE.md','NOTICE','NOTICE.txt']:
  if f=='README.md' or f in names:
   fetch(base+'/'+model+'/resolve/'+rev+'/'+f,rev+'-'+f)
 for f in sorted(names):
  if re.search(r'(speaker|voice|license|notice)',f,re.I) and f.lower().endswith(('.json','.md','.txt')) and f.count('/')<3 and f not in ['README.md','LICENSE','LICENSE.txt','LICENSE.md','NOTICE','NOTICE.txt']:
   fetch(base+'/'+model+'/resolve/'+rev+'/'+urllib.parse.quote(f,safe='/'),rev+'-'+f.replace('/','_'),limit=500000)
for ds in ['cloud0day3/antalia-voice-corpus','alperiox/alania-tr-250h-24k','cloud0day3/alania-synthetic-speech-tr']:
 n=ds.replace('/','-')
 x=obj(fetch(base+'/api/datasets/'+ds,n+'-info.json'))
 if isinstance(x,dict) and re.fullmatch('[a-f0-9]{40}',x.get('sha','')):
  fetch(base+'/datasets/'+ds+'/resolve/'+x['sha']+'/README.md',n+'-README.md')
summary={'status':'SOURCE_RETRIEVAL_ONLY','model':model,'candidateRevisions':revisions,'cutoffs':cutoffs,'limits':'Current/historical repository evidence; generation used mutable main and exact resolved revision not recorded. No inferred speaker consent or legal clearance. No voice data sent. No model weights downloaded.','records':records}
(out/'rights-retrieval.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding='utf-8')
print('RIGHTS_RETRIEVAL='+json.dumps({'revisions':revisions,'success':sum('status' in x for x in records),'errors':sum('error' in x for x in records),'records':records},ensure_ascii=False))
