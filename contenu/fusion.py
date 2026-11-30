# Fusionne contenu/MM.json dans tome1-4.json et attribue une photo unique par jour.
import json,glob,os,re
os.chdir('/home/claude/zoe')
P=json.load(open('contenu/photos.json'))
C={}
for f in sorted(glob.glob('contenu/[0-9][0-9].json')):C.update(json.load(open(f)))
DEF={1:'desert',2:'chemin',3:'lumiere',4:'eau',5:'chemin',6:'moisson',7:'desert',8:'eau',9:'montagne',10:'moisson',11:'lumiere',12:'nuit'}
ORDER=['lumiere','chemin','montagne','eau','desert','nuit','priere','communaute','moisson','bougie']
# Vidéos YouTube exactes : titre|artiste -> id (+ titre|artiste corrigés)
YT={}
for ln in open('contenu/youtube.tsv',encoding='utf-8'):
  c=ln.rstrip('\n').split('\t')
  if len(c)<2 or not re.fullmatch(r'[A-Za-z0-9_-]{11}',c[1]):continue
  t,a=(c[2] if len(c)>2 else c[0]).split('|',1)
  YT[c[0]]=(c[1],t,a)
used=set();tomes=[json.load(open(f'tome{t}.json')) for t in range(1,5)]
jours=[d for T in tomes for d in T['jours']]
for d in jours:
  c=C.get(str(d['jour']))
  if c:
    for k in ('med','bilan','priere_adresse','prieres','ambiance','theme','louange'):
      if k in c:d[k]=c[k]
  l=d.get('louange')
  if l:
    m=YT.get(l[0]+'|'+l[1])
    if m:d['louange']=[m[1],m[2],m[0]]
    else:d['louange']=l[:2]
  th=d.get('theme') or DEF[int(d['date'][5:7])]
  pick=None
  for t in [th]+ORDER:
    for x in P.get(t,[]):
      if x not in used:pick=x;break
    if pick:break
  used.add(pick);d['photo']=pick
for t,T in enumerate(tomes,1):json.dump(T,open(f'tome{t}.json','w'),ensure_ascii=False,separators=(',',':'))
# contrôles
prev=None;rep=0
for d in jours:
  s=tuple(d.get('louange') or [])
  if s and s==prev:rep+=1
  prev=s
nyt=sum(1 for d in jours if len(d.get('louange') or [])>2)
print('vidéos exactes:',nyt,'/ 365')
print('jours réécrits:',sum(1 for d in jours if d['jour'] and str(d['jour']) in C),'/ 365 · photos uniques:',len(used),'· louanges répétées deux jours de suite:',rep)
