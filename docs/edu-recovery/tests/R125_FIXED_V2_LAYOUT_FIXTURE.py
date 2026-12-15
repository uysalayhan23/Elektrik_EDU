from pathlib import Path
from playwright.sync_api import sync_playwright
import json
p=Path('/mnt/data/r125fix2/source'); app=p/'app'; checks=[]
styles='\n'.join((app/x).read_text() for x in ['guided/guided.css','r4/first-pilot.css','guided-engine/golden-shell.css','guided-engine/fixed-viewport.css'])
html='''<style>header{max-width:1180px;margin:auto} section{border:1px solid #ccc;padding:20px;margin:16px 0}canvas{width:100%;height:220px}</style><style>'''+styles+'''</style><header><a>Kitaplık</a><h1>4.7 · Elektrik Sayacıyla Enerji Ölçümleri</h1><p>Temel Elektrik Elektronik 9 s.109–112</p><nav>'''+(' <a>Ölçme aletleri ve enerji tüketimi</a> ' * 10)+'''</nav><p>Deney güvenlik uyarıları</p></header><main><section id="host"></section><section id="lab"><canvas id="scene"></canvas>'''+('<p>Ölçüm ve deney ayarları</p>'*30)+'''</section><section id="teacher"><p id="caption">Anlatım</p><details><ol id="transcript"></ol></details><div id="voiceStatus"></div><audio id="guidedMedia"></audio>'''+('<p>Ses ve öğretmen ayarları</p>'*20)+'''</section><section id="goal">Hedef</section><section id="assessment">Sorular</section><section id="compare">Karşılaştırma</section><section id="source-limits"><h2>Kaynak ve sınırlar</h2>'''+('<p>Kitap kaynağı ve sınırlar korunmaktadır.</p>'*30)+'''</section></main>'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':900});page.set_content(html)
 page.evaluate('''()=>{window.EDU_GUIDED_ENGINE={titles:['Hedef','Öğretmen anlatımı','Gözlem','Rehberlik','Tahmin','Deney','Yorum','Ölçme','Kazanım']};window.EDU_AUDIO_CONTEXT={groups:[Array.from({length:11},(_,i)=>({id:'p'+i,text:('Özgün örnek anlatım '+i+' ').repeat(35)}))]};window.EDU_GUIDED_AUDIO={subscribePart(f){f('p0');return ()=>{}},playbackSnapshot(){return {kind:'recorded',verified:false,partId:'p0',state:'idle'}}};}''')
 for name in ['transcript-focus.js','fixed-panel.js','golden-shell.js']:page.add_script_tag(content=(app/'guided-engine'/name).read_text())
 page.evaluate('''()=>{const $=id=>document.getElementById(id);window.shell=EDU_GOLDEN_SHELL.mount({host:$('host'),lab:$('lab'),teacher:$('teacher'),goal:$('goal'),assessment:$('assessment'),compare:$('compare'),title:'Enerji ölçümleri',source:'Kitap',stopVoice(){},focusPart(){},redraw(){}});const primary=document.createElement('button');primary.textContent='İlerle';$('host').append(primary);$('host').append(document.createTextNode('Öğretmen anlatımı ve ilgili sahneyi incele. '.repeat(20)));shell.update({stage:'narration',index:1,completed:['goal'],notice:'Kaydedildi',events:[]},primary)}''')
 def ck(n,v):checks.append({'name':n,'pass':bool(v)});print(n,bool(v),flush=True)
 ck('only two direct grid children',page.locator('main > *').count()==2)
 ck('source preserved in rail',page.locator('.rail #source-limits').count()==1)
 for w,h in [(1440,900),(1024,768),(390,844),(900,500)]:
  page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(100)
  if w<=850 or h<=560:page.get_by_role('button',name='Anlatım',exact=True).click(timeout=2000)
  page.get_by_role('slider',name='Anlatım paneli %').fill('55');page.get_by_role('slider',name='Yazı boyutu %').fill('140');page.locator('.edu-full-transcript').dispatch_event('wheel')
  toggle=page.get_by_role('button',name='Otomatik takip: kapalı',exact=True)
  try:toggle.click(timeout=2000);ck(f'{w}x{h} real pointer re-enable',page.get_by_role('button',name='Otomatik takip: açık',exact=True).count()==1)
  except Exception as e:ck(f'{w}x{h} real pointer re-enable',False);print(str(e)[:1200])
  ck(f'{w}x{h} columns positive',page.locator('.columns').evaluate('(e)=>e.getBoundingClientRect().height>0'))
  ck(f'{w}x{h} bottom reachable',page.locator('.bottom').evaluate('(e)=>e.getBoundingClientRect().bottom<=innerHeight+1&&e.getBoundingClientRect().height>0'))
  ck(f'{w}x{h} document bounded',page.evaluate('document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1'))
  if w<=850 or h<=560:page.get_by_role('button',name='3D',exact=True).click(timeout=2000);ck(f'{w}x{h} scene tab',page.locator('.visual').is_visible() and not page.locator('.teach').is_visible())
  page.screenshot(path=f'/mnt/data/r125fix2/fixture-{w}x{h}.png')
 b.close()
Path('/mnt/data/r125fix2/layout-tests.json').write_text(json.dumps({'scope':'isolated Chromium DOM fixture, actual shell/CSS, synthetic content and mock audio; not native full application','checks':checks},indent=2));assert all(x['pass'] for x in checks)
