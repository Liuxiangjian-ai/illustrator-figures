"""Group a draft authored by slide.mjs without changing its drawing coordinates."""
from lxml import etree as ET
from zipfile import ZipFile,ZIP_DEFLATED
from pathlib import Path
import json,math,sys
from itertools import groupby
if len(sys.argv)!=2:raise SystemExit('usage: python group_slide.py build_dir')
base=Path(sys.argv[1]).resolve(strict=True)
target=base/'candidate.pptx'
ns={'p':'http://schemas.openxmlformats.org/presentationml/2006/main','a':'http://schemas.openxmlformats.org/drawingml/2006/main','r':'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}
def find(d,path): return d.find(path,ns)
def sub(p,k,**a):return ET.SubElement(p,ET.QName(ns[k[0]],k[2:]),{key:str(v) for key,v in a.items()})
def x(d,path):return d.xpath(path,namespaces=ns)
def cn(sh):return find(sh,'./*/p:cNvPr')
def tobytes(e):return ET.tostring(e,encoding="UTF-8",xml_declaration=True,standalone=True)
def xml(z,name):return ET.fromstring(z.read(name))
cfg=json.loads((base/"items.json").read_text(encoding='utf-8'))
items=cfg["items"]
z=ZipFile(base/'draft.pptx')
ppt=xml(z,'ppt/presentation.xml')
slide='ppt/slides/slide1.xml'
sl=xml(z,slide)
tree=find(sl,'.//p:spTree')
shapes=list(tree)[2:]
# Set nested group transforms with identical slide and child coordinates.
assert len(items)==len(shapes)
ids=[int(i) for i in x(sl,'//p:cNvPr/@id')]
assert len(ids)==len(set(ids))
gid=max(ids)
def group(name,objs):
 global gid
 gid+=1
 left=[];top=[];right=[];bottom=[]
 for q in objs:
  tf=find(q,'./*/a:xfrm')
  off,ext=find(tf,'a:off'),find(tf,'a:ext')
  l,t,w,h=float(off.get('x')),float(off.get('y')),float(ext.get('cx')),float(ext.get('cy'))
  rad=math.radians(int(tf.get('rot','0'))/60000)
  c,s=abs(math.cos(rad)),abs(math.sin(rad))
  width,height=c*w+s*h,c*h+s*w
  left.append(l+(w-width)*.5);right.append(l+(w+width)*.5)
  top.append(t+(h-height)*.5);bottom.append(t+(h+height)*.5)
 L=round(min(left));T=round(min(top));W=round(max(right))-L;H=round(max(bottom))-T
 G=ET.Element(ET.QName(ns['p'],'grpSp'))
 nv=sub(G,'p:nvGrpSpPr')
 sub(nv,'p:cNvPr',id=gid,name=name)
 sub(nv,'p:cNvGrpSpPr')
 sub(nv,'p:nvPr')
 tf=sub(sub(G,'p:grpSpPr'),'a:xfrm')
 for a,b in [('a:off','a:ext'),('a:chOff','a:chExt')]:
  sub(tf,a,x=L,y=T)
  sub(tf,b,cx=W,cy=H)
 for child in objs:G.append(child)
 return G
for sh,it in zip(shapes,items):
 assert cn(sh).get('name')==it['label']
 for lock in x(sh,'.//*[@noGrp]'):del lock.attrib['noGrp']
 if it['type']=='path' and it['sc']:
  ln=find(sh,'p:spPr/a:ln')
  ln.set('cap','rnd')
  sub(ln,'a:round')
 if it['type']=='text':
  find(sh,'p:nvSpPr/p:cNvSpPr').set('txBox','1')
  for t in x(sh,'.//a:rPr'):
   if not any(ord(c)>0x2fff for c in it['lab']):t.set('lang','en-US')
   t.set('dirty','0')
 tree.remove(sh)
for letter,arr in groupby(zip(items,shapes),key=lambda x:x[0]['panel']):
 groups=[]
 for name,grp in groupby(arr,key=lambda x:x[0]['gp']):
  content=[q[1] for q in grp]
  if len(content)>1 and name!='-':groups.append(group(name,content))
  else:groups.extend(content)
 pane=group(letter,groups)
 tree.append(pane)
 print(letter,len(groups))
stats=cfg['stats']
assert len(x(tree,'./p:grpSp'))==len(cfg['panels'])
assert len(x(tree,'.//p:pic'))==stats.get('photo',0)
assert x(tree,'.//a:t/text()')==[it['lab'] for it in items if it['type']=='text']
assert len(x(tree,'.//a:path'))==stats.get('path',0)
assert len(x(tree,'.//a:pt'))==sum(i.get('n',0) for i in items)
size=find(ppt,'p:sldSz')
assert all(abs(int(size.get(axis))-cfg[axis])<2 for axis in ['cx','cy'])
assert len(x(tree,'.//p:cNvPr/@id'))==len(set(x(tree,'.//p:cNvPr/@id')))
ET.cleanup_namespaces(sl,top_nsmap=ns)
ppt.set('autoCompressPictures','0')
changed={slide:tobytes(sl),'ppt/presentation.xml':tobytes(ppt)}
with ZipFile(target,'x',compression=ZIP_DEFLATED,compresslevel=5) as out:
 for n in z.namelist():out.writestr(n,changed[n] if n in changed else z.read(n))
z.close()
print(target,target.stat().st_size,stats)
