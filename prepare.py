"""Generate a standalone BuildFigures.jsx. No external Illustrator automation."""
from __future__ import annotations
import argparse
from pathlib import Path
import math
import re
import shutil

from standalone import TEMPLATE, compile_jsx
SAFE = re.compile(r'^[\w][\w .()\-]{0,110}$',re.UNICODE)

def name(s):
    if not SAFE.fullmatch(s) or s.endswith(('.', ' ')) or re.match(r'^(CON|PRN|AUX|NUL|LPT[0-9]|COM[0-9])(\.|$)',s,re.I):
        raise ValueError(f"Use a simple, unique file stem for this job: {s!r}")
    return s

def checked_file(path,folder):
    if path.is_symlink() or not path.is_file() or path.resolve().parent!=folder.resolve():
        raise ValueError(f"Expected a regular local file in {folder}: {path}")
    return path

def read_name_map(path,stems):
    """Optionally map input stems to job names without changing source files."""
    mapping={}
    if path is None:return mapping
    rows=checked_file(path,path.parent).read_text(encoding='utf-8-sig').splitlines()
    for pos,row in enumerate(rows,1):
        if not row.strip():continue
        fields=row.split('\t')
        if len(fields)!=2:raise ValueError(f"{path.name}:{pos}: expected two tab-separated names")
        source,target=map(name,fields)
        if source not in stems or source in mapping:
            raise ValueError(f"{path.name}:{pos}: unknown or repeated input: {source}")
        mapping[source]=target
    if not mapping:raise ValueError(f"Empty name map: {path}")
    return mapping

def num(s):
    v=float(s)
    if not math.isfinite(v):
        raise ValueError("Non-finite number")
    return v

IMAGE_EXT=('.png','.jpg','.jpeg','.tif','.tiff')

def asset(key):
    name(key)
    return key if key.lower().endswith(IMAGE_EXT) else key+'.png'

def groups(root,stem,single):
    path=root/'groups'/(stem+'.txt')
    if not path.exists() and single:path=root/'groups.txt'
    if not path.exists():return None
    checked_file(path,path.parent)
    return path.read_text(encoding='utf-8-sig').splitlines()

def drawing(path):
    rows=path.read_text(encoding="utf-8-sig").splitlines()
    if not rows:raise ValueError(f"Empty drawing {path}")
    w,h=map(num,rows[0].split('\t'))
    if min(w,h)<=0:
        raise ValueError(f"Non-positive dimensions: {path}")
    im=set()
    layer=False
    counts=dict(t=0,p=0,i=0,layer=0)
    names=set()
    for lineno,row in enumerate(rows[1:],2):
        if not row: continue
        fields=row.split('\t')
        tag=fields[0]
        try:
            if tag=='layer' and len(fields)==2 and fields[1].strip():
                if fields[1] in names:raise ValueError("Duplicate layer name")
                names.add(fields[1])
                layer=True
                counts['layer']+=1
                continue
            if not layer or tag not in ('p','t','i'):
                raise ValueError("Begin with a layer; only t, i, p and layer are valid")
            if tag=='i':
                _,key,x,y,iw,ih=fields
                num(x);num(y)
                if min(num(iw),num(ih))<=0: raise ValueError("Image size")
                im.add(name(key))
            elif tag=='t':
                _,x,y,text,pt,font,ang,color,*opt=fields
                num(x);num(y);num(ang)
                if (not text.strip() or not font or num(pt)<=0 or len(opt)>1 or (opt and num(opt[0])<=0)
                        or not re.fullmatch('[0-9a-fA-F]{6}',color)):
                    raise ValueError("Invalid text attributes")
            else:
                _,points,fill,stroke,weight,opacity,closed=fields
                if not fill and not stroke:raise ValueError("Invisible path")
                for s in (fill,stroke):
                    if s and not re.fullmatch('[0-9a-fA-F]{6}',s):raise ValueError("Bad RGB")
                if (closed not in ('0','1') or not 0<num(opacity)<=1
                    or num(weight)<0 or (stroke and num(weight)==0)):
                    raise ValueError("Invalid path attributes")
                pending=0
                for k,point in enumerate(points.split(' ')):
                    xy=point.split(',')
                    num(xy[0]);num(xy[1])
                    if len(xy)==3 and xy[2]=='1' and k:
                        pending=(pending+1)%3
                    elif len(xy)!=2 or pending:
                        raise ValueError("Use complete cubic triples following an initial anchor")
                if pending or k==0:raise ValueError("Incomplete path")
            counts[tag]+=1
        except (IndexError,ValueError) as e:
            raise ValueError(f"{path.name}:{lineno}: {e}") from e
    if not counts["t"]+counts["p"]+counts["i"]:raise ValueError(f"No artwork in {path}")
    return w,h,counts,im

def pdfinfo(path):
    import pypdfium2 as pdf
    doc=pdf.PdfDocument(str(path))
    try:
        if len(doc)!=1:raise ValueError(f"Split into individual single-page PDFs first: {path}")
        page=doc[0]
        w,h=page.get_size()
        kinds={obj.type for obj in page.get_objects()}
        if not (kinds & {1,2,3,4,5}):raise ValueError(f"No artwork: {path}")
        if 1 not in kinds:print(f"REVIEW {path.name}: no live PDF text detected")
        if not kinds & {1,2}:print(f"REVIEW {path.name}: no editable vector paths detected")
        return w,h
    finally:
        doc.close()

def prepare(args):
    if not TEMPLATE.is_file():raise FileNotFoundError(TEMPLATE)
    src=(args.pdf or args.drawings or args.ai).resolve(strict=True)
    out=args.out.resolve()
    if out.exists():raise FileExistsError(f"Select a new output directory: {out}")
    dpi=getattr(args,'dpi',600)
    if not 1<=dpi<=2400:raise ValueError("Select a resolution from 1 to 2400 dpi")
    jobs=[];files={};seen=set();sidecars={};models={}
    if args.drawings and (src/'groups.txt').is_file() and len(list((src/'data').glob('*.txt')))!=1:
        raise ValueError("For multiple drawings, put one file per drawing in groups/")
    def include(file,dest):
        if dest in files and files[dest]!=file:raise ValueError(f"Duplicate: {dest}")
        files[dest]=file
    if args.drawings:
        paths=sorted((src/'data').glob('*.txt'))
    else:
        ext='.pdf' if args.pdf else '.ai'
        paths=sorted([v for v in src.iterdir() if v.suffix.lower()==ext and v.is_file()]) if src.is_dir() else [src]
    if not paths:raise ValueError("No matching files")
    mapping=read_name_map(getattr(args,'name_map',None),{f.stem for f in paths})
    for f in paths:
        checked_file(f, f.parent)
        original=name(f.stem)
        stem=mapping.get(original,original)
        main=''; alt=''; data=''
        if args.drawings:
            w,h,c,images=drawing(f)
            for im in sorted(images):
                key=asset(im)
                include(checked_file(src/'images'/key,src/'images'),'images/'+key)
            data=stem+'.txt'
            include(f,'data/'+data)
            labels=groups(src,original,len(paths)==1)
            cleaned=[]
            if labels is not None:
                rows=f.read_text(encoding='utf-8-sig').splitlines()[1:]
                if len(rows)!=len(labels):raise ValueError(f"Group label count mismatch: {stem}")
                for row,title in zip(rows,labels):
                    if not row:continue
                    if not title.strip() or '\t' in title or (row.startswith('layer\t') and title!='-'):
                        raise ValueError(f"Invalid group label: {stem}")
                    cleaned.append(title)
                sidecars[data]='\n'.join(cleaned)+'\n'
            style=src/'styles'/(original+'.json')
            if style.exists():
                style=checked_file(style,src/'styles')
                include(style,'styles/'+stem+'.json')
            else:
                style=None
            models[data]=(f,cleaned,style,c)
            candidate=src/'PDF'/(stem+'.pdf')
            if candidate.exists():
                pw,ph=pdfinfo(checked_file(candidate,src/'PDF'))
                if max(abs(w-pw),abs(h-ph))>1:raise ValueError("PDF and drawing dimensions differ: "+stem)
                alt=stem+'.pdf'
                include(candidate,'sources/'+alt)
        else:
            if f.suffix.lower()!=ext:raise ValueError(f"Expected {ext}: {f}")
            w,h=pdfinfo(f) if args.pdf else (0,0)
            main=stem+ext
            include(f,'sources/'+main)
        slots={stem.casefold()}
        if alt:slots.add(stem.casefold()+'_pdf')
        if stem.upper().startswith('CHECK_') or slots & seen:raise ValueError("Reserved or duplicate job name "+stem)
        seen.update(slots)
        jobs.append([stem,data or '-',main or '-',alt or '-',str(w),str(h)])
    out.mkdir(parents=True,exist_ok=False)
    resources={k:v for k,v in files.items() if k.startswith(('images/','sources/'))}
    compile_jsx(out/'BuildFigures.jsx',jobs,models,resources,dpi)
    if getattr(args,'keep_workfiles',False):
        for dest,source in files.items():
            target=out/dest
            target.parent.mkdir(parents=True,exist_ok=True)
            shutil.copyfile(source,target)
        (out/'jobs.tsv').write_text(''.join('\t'.join(line)+'\n' for line in jobs),encoding='utf-8')
        for key,text in sidecars.items():
            (out/'groups').mkdir(exist_ok=True)
            (out/'groups'/key).write_text(text,encoding='utf-8')
        (out/'resolution.txt').write_text(str(dpi),encoding='ascii')
    print(f"Prepared {len(jobs)} job(s), {len(resources)} embedded asset(s). Run only: {out / 'BuildFigures.jsx'}")

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    g=ap.add_mutually_exclusive_group(required=True)
    g.add_argument('--pdf',type=Path,help='Single-page PDF, or directory of single-page PDFs')
    g.add_argument('--ai',type=Path,help='Self-contained native AI file or folder, one artboard per file')
    g.add_argument('--drawings',type=Path,help='Root with data/*.txt, optional images/ and PDF/')
    ap.add_argument('--name-map',type=Path,help='Optional UTF-8 TSV of input stem and output stem, no header. Backup PDFs use the output stem.')
    ap.add_argument('--out',type=Path,required=True)
    ap.add_argument('--dpi',type=int,default=600,help='Native PNG target resolution')
    ap.add_argument('--keep-workfiles',action='store_true',help='Also stage working files for PPT or review. JSX always runs alone.')
    args=ap.parse_args()
    prepare(args)
