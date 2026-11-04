import json,pathlib,re,unicodedata
ROOT=pathlib.Path(__file__).resolve().parents[2];OUT=ROOT/'outputs/creadores_ampliacion_20261104'
def slug(s):return re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()).strip('-')
base=json.loads((ROOT/'outputs/influencers_latam_20261024/research_ampliado.json').read_text(encoding='utf-8-sig'))['rows']
ed={}
for ef in OUT.glob('sur_editorial*.json'):ed.update(json.loads(ef.read_text(encoding='utf-8-sig')))
ims=json.loads((OUT/'sur_images.json').read_text(encoding='utf8'))
sources=json.loads((OUT/'sur_sources.json').read_text(encoding='utf8'))
groups={}
for row in base:
 if row[0] not in ['Argentina','Bolivia','Brasil','Chile','Paraguay','Uruguay'] or row[1]=='Dr. Gabriel Aedo':continue
 groups.setdefault(row[1],[]).append(row)
badphotos=['lisbethperaltamakeup','briyitmichelmakeup','camilapudim','marimaria','isiortrippp']
out=[]
for name,rows in groups.items():
 r=rows[0];h=r[4];d=ed.get(h,{})
 cs=slug(r[0]);s=d.get('slug',slug(name.split(' / ')[0]))
 c={'id':s,'name':name,'country':r[0],'countrySlug':cs,'slug':s,'path':f'/creadores/{cs}/{s}/','reviewedAt':'2026-11-04','status':'pending','countryConnection':r[10],'primaryTopic':r[2],'topics':[],'role':'Creador/a de contenido','cardSummary':'','intro':'','why':'','idealFor':'','whatToExpect':[],'editorialNote':'','reviewLimitations':[],**d}
 c['socials']=[{'network':x[3],'handle':x[4],'url':x[7],'followers':x[5],'asOf':str(x[9])+'; lectura conservada de la base del 24/10/2026, no contador actual','source':x[8]} for x in rows]
 pages=list(dict.fromkeys(sources.get(h,[])+[x[8] for x in rows]))
 c['sources']=[{'title':'Fuente consultada: '+u.split('/')[2],'url':u} for u in pages]
 c['image']=ims.get(h) if h not in badphotos else None
 if c['image'] and d and not d.get('pendingReason'):c['status']='ready'
 if not d:c['pendingReason']='Investigación iniciada; redacción individual todavía en curso.'
 elif not c['image']:c['pendingReason']=d.get('pendingReason','Falta retrato real individual correctamente identificado.')
 out.append(c)
(OUT/'sur.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps({'total':len(out),'ready':sum(c['status']=='ready' for c in out),'pending':sum(c['status']!='ready' for c in out)}))
