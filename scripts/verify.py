"""Render PDF-compatible AI files and separate Illustrator reopen evidence from visual QA."""
import argparse, json, re
from pathlib import Path
import pypdfium2 as pdf
from PIL import ImageChops, Image

def inspect_file(path,target,dpi):
    doc=pdf.PdfDocument(str(path))
    try:
        if len(doc)!=1:raise ValueError("Expected one artboard")
        page=doc[0]
        w,h=page.get_size()
        kinds=[obj.type for obj in page.get_objects()]
        if w*h*(dpi/72)**2>110_000_000:raise ValueError("Choose a lower DPI or render in tiles")
        bm=page.render(scale=dpi/72)
        try:
            im=bm.to_pil().convert("RGB")
            delta=ImageChops.difference(im,Image.new('RGB',im.size,'white'))
            bbox=delta.convert("L").point(lambda t:255 if t>6 else 0).getbbox()
            if bbox is None:raise ValueError('Empty white page')
            im.save(target,dpi=(dpi,dpi))
            with Image.open(target) as check:
                if any(abs(a-dpi)>0.1 for a in check.info.get('dpi',(0,0))):raise ValueError("Incorrect PNG dpi")
                if any(abs(px-pt*dpi/72)>1.1 for px,pt in zip(check.size,(w,h))):raise ValueError("PNG size mismatch")
                check.verify()
            return dict(size_pt=[round(w,2),round(h,2)],visible_px=list(bbox),
                        text=kinds.count(1),paths=kinds.count(2),images=kinds.count(3))
        finally:bm.close()
    finally:doc.close()

def run(src,out,dpi,photo_only=False):
    src=src.resolve(strict=True)
    if out.exists():raise FileExistsError("Use a new QA directory")
    report=src/'check.txt'
    logs=report.read_text(encoding="utf-8-sig").splitlines() if report.exists() else []
    menu=src.parent/'jobs.tsv'
    plan={}; embedded_counts={}
    # The log travels with the outputs, even if the JSX was moved elsewhere.
    for line in logs:
        if not line.startswith("PLAN\t"):continue
        fields=line.split("\t")[1:]
        if len(fields)!=10 or fields[0] in plan:
            raise ValueError("Invalid or repeated job in check.txt")
        plan[fields[0]]=fields[:6]
        embedded_counts[fields[0]]=list(map(int,fields[6:]))
    if not plan and menu.is_file():
        for line in menu.read_text(encoding='utf-8-sig').splitlines():
            if line:
                job=line.split('\t')
                plan[job[0]]=job
    candidates=sorted(p for p in src.iterdir() if p.suffix.lower()=='.ai' and not p.name.startswith(('CHECK_','~')) and p.is_file())
    if not candidates:raise ValueError("No AI files in result directory")
    out.mkdir(parents=True)
    expected=set(plan); attempts=[s for s in logs if ' FAILED ' in s]
    before=set()
    evidence={};names={p.stem for p in candidates}
    for line in logs:
        event=re.match(r'^(.+) (direct|pdf|ai) (.*)$',line)
        if not event:continue
        key,mode,status=event.groups()
        if not plan and (' FAILED ' in line or status.startswith(('before save:', 'reopened:'))):
            expected.add(key)
        if status.startswith("before save: paths="):before.add((key,mode))
        if not status.startswith('reopened: paths=') or (key,mode) not in before:continue
        if plan and key not in plan:continue
        if key in plan and len(plan[key])==6:
            row=plan[key]
            if row[1]!='-':
                if mode!='direct' and not (mode=='pdf' and row[3]!='-'):continue
            elif mode!=Path(row[2]).suffix.lower()[1:]:continue
            fallback=mode=='pdf' and row[3]!='-'
        else:
            fallback=mode=='pdf' and (key+'_PDF' in names or any(x.startswith(key+' direct ') for x in attempts))
        filename=key+('_PDF' if fallback else '')
        evidence[filename]=(key,line,mode,fallback)
    results=[];done=set();issues=0
    for p in candidates:
        match=evidence.pop(p.stem,None)
        record={'file':p.name,'reopened':bool(match)}
        if match:
            key,line,mode,fallback=match
            record.update(illustrator=line,mode=mode,pdf_fallback=fallback)
            if mode=='direct' and plan.get(key):
                model=src.parent/'data'/plan[key][1]
                counts=embedded_counts.get(key)
                if counts is None and model.parent==src.parent/'data' and model.is_file():
                    rows=model.read_text(encoding='utf-8-sig').splitlines()[1:]
                    counts=[sum(r.startswith(tag+'\t') for r in rows) for tag in ('p','t','i','layer')]
                if counts is not None:
                    m=re.search(r'paths=(\d+), text=(\d+), raster=(\d+), layers=(\d+)',line)
                    if not m or list(map(int,m.groups()))!=counts:record['review']='Reopened object counts differ from drawing'
            done.add(key)
        try:
            record.update(inspect_file(p,out/(p.stem+'.png'),dpi))
            if not match:record['review']='Rendered but reopen not proven'
            elif not record['paths'] and not record['text'] and not (photo_only and record['images']):
                record['review']='Check raster-only output'
            else:
                wh=re.search(r'artboard=([0-9.]+)x([0-9.]+)',line)
                if wh and max(abs(float(a)-b) for a,b in zip(wh.groups(),record['size_pt']))>1:
                    record['review']='Artboard differs from log'
        except Exception as e:record['error']=str(e)
        if 'review'in record or 'error'in record:issues+=1
        results.append(record)
        print(p.name,record.get('error') or record.get('review') or 'rendered + logged')
    missing=sorted(expected-done)
    info={'results':results,'failed_attempts':attempts,'pdf_fallback':[r['file'] for r in results if r.get('pdf_fallback')],'missing_or_unverified':missing,'dpi':dpi,'review_count':issues}
    (out/'report.json').write_text(json.dumps(info,ensure_ascii=False,indent=2),encoding='utf8')
    if info['pdf_fallback']:print('Review PDF fallback grouping:',info['pdf_fallback'])
    if missing:print('Missing or unverified:',missing)
    return int(bool(issues or missing))

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('results',type=Path)
    ap.add_argument('--out',required=True,type=Path)
    ap.add_argument('--dpi',type=int,default=600)
    ap.add_argument('--photo-only',action='store_true',help='Allow a verified pure photograph, never a flattened chart')
    a=ap.parse_args()
    if a.dpi<=0:ap.error('DPI must be positive')
    raise SystemExit(run(a.results,a.out,a.dpi,a.photo_only))
