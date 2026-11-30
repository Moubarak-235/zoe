# Fusionne contenu/MM.json dans tome1-4.json et attribue une photo unique par jour.
import json,glob,os
os.chdir('/home/claude/zoe')
P=json.load(open('contenu/photos.json'))
C={}
for f in sorted(glob.glob('contenu/[0-9][0-9].json')):C.update(json.load(open(f)))
DEF={1:'desert',2:'chemin',3:'lumiere',4:'eau',5:'chemin',6:'moisson',7:'desert',8:'eau',9:'montagne',10:'moisson',11:'lumiere',12:'nuit'}
ORDER=['lumiere','chemin','montagne','eau','desert','nuit','priere','communaute','moisson','bougie']
used=set();tomes=[json.load(open(f'tome{t}.json')) for t in range(1,5)]
jours=[d for T in tomes for d in T['jours']]
for d in jours:
  c=C.get(str(d['jour']))
  if c:
    for k in ('med','bilan','priere_adresse','prieres','ambiance','theme','louange'):
      if k in c:d[k]=c[k]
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
print('jours réécrits:',sum(1 for d in jours if d['jour'] and str(d['jour']) in C),'/ 365 · photos uniques:',len(used),'· louanges répétées deux jours de suite:',rep)
