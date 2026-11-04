import requests,json,re,html,pathlib,unicodedata,concurrent.futures
from html.parser import HTMLParser
from urllib.parse import urljoin
ROOT=pathlib.Path(__file__).resolve().parents[2]
OUT=ROOT/'outputs/creadores_ampliacion_20261104'
SOURCES=json.loads((OUT/'sur_sources.json').read_text(encoding='utf-8'))
BASE=json.loads((ROOT/'outputs/influencers_latam_20261024/research_ampliado.json').read_text(encoding='utf-8-sig'))
NAMES={r[4]:r[1] for r in BASE['rows']}
def slug(s):return re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()).strip('-')
class Parser(HTMLParser):
 def __init__(self):super().__init__();self.images=[];self.og=[]
 def handle_starttag(self,t,a):
  d=dict(a)
  if t=='img':self.images.append(d)
  if t=='meta' and d.get('property')=='og:image':self.og.append(d.get('content'))
cache={}
def fetch(u):
 try:
  r=requests.get(u,timeout=25);r.raise_for_status();return u,r.text
 except Exception:return u,''
urls=list(dict.fromkeys(u for p in SOURCES.values() for u in p))
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
 for u,t in ex.map(fetch,urls):cache[u]=t
def candidates(handle,page,t):
 p=Parser();p.feed(t);name=NAMES.get(handle,handle);parts=[v for v in slug(name).split('-') if len(v)>3]
 if 'modash.io' in page:
  m=re.search(r'href="https://www.instagram.com/'+re.escape(handle)+r'(?:/)?"',t)
  if m:
   j=t.rfind('<img',0,m.start());pp=Parser();pp.feed(t[j:t.find('>',j)+1]);return [(x.get('src'),x.get('alt','')) for x in pp.images]
  return []
 scored=[]
 for im in p.images:
  src=im.get('src') or im.get('data-src') or '';alt=im.get('alt','')
  score=sum(1 for part in parts if part in slug(alt+' '+src))
  if handle=='soydadatina' and 'biogra' in (alt+src).lower():score+=5
  if handle=='joacociencia' and 'joaquin' in slug(alt):score+=5
  if handle=='marcia_makeup' and 'marcia' in slug(alt):score+=2
  if score:scored.append((score,urljoin(page,src),alt))
 scored.sort(reverse=True,key=lambda v:v[0])
 return [(u,a) for _,u,a in scored]+[(urljoin(page,u),'Imagen principal del artículo') for u in p.og if u]
def download(item):
 handle,pages=item
 for page in pages:
  for u,alt in candidates(handle,page,cache.get(page,''))[:5]:
   try:
    rr=requests.get(html.unescape(u),timeout=20);rr.raise_for_status()
    if not rr.headers.get('content-type','').startswith('image/'):continue
    from PIL import Image
    import io
    im=Image.open(io.BytesIO(rr.content));w,h=im.size
    if w<100 or h<100:continue
    ext='png' if im.format=='PNG' else 'webp' if im.format=='WEBP' else 'jpg'
    file=slug(NAMES[handle].split(' / ')[0])+'.'+ext
    target=ROOT/'public/images/creadores'/file;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(rr.content)
    return handle,{'src':'/images/creadores/'+file,'url':html.unescape(u),'sourceUrl':page,'credit':'Retrato publicado por '+page.split('/')[2]+'; autor fotográfico no indicado','alt':'Retrato de '+NAMES[handle], 'dimensions':[w,h],'originalAlt':alt}
   except Exception:continue
 return handle,None
results={}
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
 for handle,im in ex.map(download,SOURCES.items()):results[handle]=im;print(json.dumps({'handle':handle,'image':bool(im)},ensure_ascii=True),flush=True)
(OUT/'sur_images.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
(OUT/'sur_fetch_status.json').write_text(json.dumps({u:bool(t) for u,t in cache.items()},indent=2),encoding='utf-8')
