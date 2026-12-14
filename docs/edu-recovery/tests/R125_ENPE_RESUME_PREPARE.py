import pathlib,zipfile,hashlib,json,os,sys
d=pathlib.Path(os.environ['R125_PREVIOUS']);root=pathlib.Path(os.environ['R125_APP']);out=pathlib.Path(os.environ['R125_EVIDENCE']);out.mkdir(parents=True,exist_ok=True)
sha=lambda b:hashlib.sha256(b).hexdigest()
pkg=d/'Elektrik_EDU_R125_REFERENCE_TEST_ONLY.zip'
partial=d/'R125_Enpe_Erkek4_Studio16_INTAKE.zip'
assert sha(pkg.read_bytes())=='fef0ab9bfb5692c5f79db253e0ada07bf19fb17a4506f1aa50230f675df7dffe'
assert sha(partial.read_bytes())=='93d5ef44c5f8ea4738d8d80609eb4005b1b34c593462e72432599a6d6c67252b'
with zipfile.ZipFile(pkg) as z:
 assert z.testzip() is None;z.extractall(root)
with zipfile.ZipFile(partial) as z:
 assert z.testzip() is None;assert sha(z.read('tee-4-7-1-1.wav'))=='c1414be430004bb91df15d930d4aa3ba5ab312cc17b700581a48c421ced3a844'
p=pathlib.Path('docs/edu-recovery/candidates/R125-VOICE/pronunciation.json')
m=json.loads(p.read_text(encoding='utf-8'));assert m['topicId']=='edu9-tee-4-7' and len(m['parts'])==11
assert len({x['id'] for x in m['parts']})==11
maphash=sha(p.read_bytes()); script=root/'app/voice/index.html'
s=script.read_text(encoding='utf-8');anchor=' const sents=splitSents(p.text,165),chunks=[];'
assert s.count(anchor)==1
mapping=json.dumps(m,ensure_ascii=False).replace('<','\\u003c')
helper='const R125_PRONUNCIATION='+mapping+';\\nfunction r125Spoken(p){if(CONTEXT.topicId!==R125_PRONUNCIATION.topicId)return p.text;const q=R125_PRONUNCIATION.parts.find(x=>x.id===p.id);if(!q||q.text!==p.text)throw Error("R125 özgün anlatım metni değişmiş.");return q.spoken;}\\n'
helper=helper.replace('\\n','\n')
s=s.replace('async function makeParagraph(eng,p,i,total=PARTS.length,label=""){',helper+'async function makeParagraph(eng,p,i,total=PARTS.length,label=""){')
s=s.replace(anchor,' const sents=splitSents(r125Spoken(p),165),chunks=[];')
s=s.replace('outputRights:"VERIFY_BEFORE_PUBLICATION",acousticAcceptance:"NOT_RUN"','pronunciation:{revision:"R125-VOICE-1",mappingSha256:"'+maphash+'",originalFirstClipReused:true},outputRights:"VERIFY_BEFORE_PUBLICATION",acousticAcceptance:"NOT_RUN"')
script.write_text(s,encoding='utf-8')
print('PRONUNCIATION_MAP_SHA256='+maphash)
print('PARTIAL_SOURCE_SHA256='+sha(partial.read_bytes()))
