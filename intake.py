"""Inspect local artwork and stage a new Illustrator job without changing the source."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
from types import SimpleNamespace
from xml.etree import ElementTree as ET
from zipfile import ZipFile, is_zipfile
from prepare import IMAGE_EXT, name, prepare

SLIDES={'.ppt','.pptx','.pptm','.odp'}
DOCS={'.doc','.docx','.docm','.odt','.rtf'}
RASTER=set(IMAGE_EXT)
W='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
R='{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
P='{http://schemas.openxmlformats.org/presentationml/2006/main}'
A='{http://schemas.openxmlformats.org/drawingml/2006/main}'

def related(z,part):
    parent,base=part.rsplit('/',1)
    key=parent+'/_rels/'+base+'.rels'
    if key not in z.namelist():return {}
    return {v.get('Id'):v.get('Target') for v in ET.fromstring(z.read(key))
            if v.get('TargetMode')!='External'}

def office_parts(path):
    if not is_zipfile(path):return {}
    data={}
    with ZipFile(path) as z:
        names=z.namelist()
        data['media']=[n for n in names if n.startswith(('word/media/','ppt/media/','Pictures/'))]
        data['objects']=[n for n in names if n.startswith(('word/embeddings/','ppt/embeddings/','ppt/charts/','word/charts/'))]
        if 'word/document.xml' in names:
            doc=ET.fromstring(z.read('word/document.xml'))
            rel=related(z,'word/document.xml')
            records=[]
            for k,para in enumerate(doc.iter(W+'p'),1):
                text=''.join(v.text or '' for v in para.iter(W+'t')).strip()
                ids={v for node in para.iter() for attr,v in node.attrib.items()
                     if attr in (R+'embed',R+'id') and v in rel}
                if ids or re.match(r'^(?:图|Fig(?:ure)?\.?)\s*[\d一二三四五六七八九十]',text,re.I):
                    records.append(dict(paragraph=k,caption=text[:200],parts=[rel[v] for v in sorted(ids)]))
            data['figure_candidates']=records
        if 'ppt/presentation.xml' in names:
            root=ET.fromstring(z.read('ppt/presentation.xml'))
            rel=related(z,'ppt/presentation.xml')
            slides=[]
            for k,ref in enumerate(root.findall('./'+P+'sldIdLst/'+P+'sldId'),1):
                f=rel[ref.get(R+'id')]
                f=f.lstrip('/') if f.startswith('/') else 'ppt/'+f
                pg=ET.fromstring(z.read(f))
                slides.append(dict(slide=k,hidden=pg.get('show') in ('0','false'),
                    text=' '.join(v.text or '' for v in pg.iter(A+'t'))[:200],
                    groups=len(list(pg.iter(P+'grpSp'))),pictures=len(list(pg.iter(P+'pic'))),
                    ole=list({e.get(R+'id',str(k)):e.get('progId','unknown') for k,e in enumerate(pg.iter(P+'oleObj'))}.values())))
            data['slides']=slides
    return data

def get_pdf(source,base,cli):
    tool=cli or shutil.which('soffice') or shutil.which('libreoffice')
    if not tool:
        tool=next((str(s) for s in (
            Path(os.environ.get('ProgramFiles','C:/Program Files'))/'LibreOffice/program/soffice.com',
            Path('/Applications/LibreOffice.app/Contents/MacOS/soffice')) if s.is_file()),None)
    if not tool:raise ValueError("Provide an accurate local --reference PDF or --soffice path; the Office inventory is in scan.json")
    # Private profile, no automation of a live session. Keep macros disabled.
    profile=base/'lo-profile'
    user=profile/'user'
    user.mkdir(parents=True)
    (user/'registrymodifications.xcu').write_text(
        '<oor:items xmlns:oor="http://openoffice.org/2001/registry">'
        '<item oor:path="/org.openoffice.Office.Common/Security/Scripting">'
        '<prop oor:name="MacroSecurityLevel" oor:op="fuse"><value>3</value></prop></item></oor:items>',
        encoding='utf8')
    folder=base/'layout'
    folder.mkdir()
    copy=folder/('input'+source.suffix)
    shutil.copyfile(source,copy)
    filt='pdf:impress_pdf_Export' if source.suffix.lower() in SLIDES else 'pdf:writer_pdf_Export'
    filt+=':{"UseLosslessCompression":{"type":"boolean","value":"true"},"ReduceImageResolution":{"type":"boolean","value":"false"},"ExportHiddenSlides":{"type":"boolean","value":"true"}}'
    proc=subprocess.run([tool,'-env:UserInstallation='+profile.as_uri(),'--headless','--norestore',
        '--convert-to',filt,'--outdir',str(folder),str(copy)],capture_output=True,timeout=240)
    pdf=folder/'input.pdf'
    if proc.returncode or not pdf.is_file():raise RuntimeError("Office conversion failed. Inspect the file and use --reference instead. "+repr(proc.stdout[-350:]))
    return pdf

def select(raw,n):
    if not raw or raw=='all':return list(range(1,n+1))
    values=[]
    for tok in raw.split(','):
        if not re.fullmatch(r'\d+(?:-\d+)?',tok):raise ValueError("Expected --pages 2,4-6 or all")
        a,b=int(tok.split('-')[0]),int(tok.split('-')[-1])
        if not 1<=a<=b<=n:raise ValueError(f"Page {tok} outside 1-{n}")
        values.extend(range(a,b+1))
    return list(dict.fromkeys(values))

def split_pdf(source,folder,stem,opts,report):
    import pypdfium2 as pdf
    doc=pdf.PdfDocument(str(source))
    try:
        if report.get('slides') and len(report['slides'])!=len(doc):
            raise ValueError("PDF page count differs from Office slides. Match the visible pages and use the verified PDF directly.")
        allpages=select(opts.pages,len(doc))
        report.update(total_pages=len(doc),pages=[])
        if not opts.scan:folder.mkdir()
        for i in allpages:
            page=doc[i-1]
            kinds=[obj.type for obj in page.get_objects()]
            t=page.get_textpage()
            sample=t.get_text_bounded()[:200].replace('\r',' ').replace('\n',' ')
            t.close()
            record=dict(page=i,pt=page.get_size(),text=kinds.count(1),paths=kinds.count(2),images=kinds.count(3),sample=sample)
            record['review']=('no live text or paths' if not set(kinds)&{1,2} else 'no live text' if 1 not in kinds else '')
            report['pages'].append(record)
            page.close()
            if opts.scan:continue
            target=folder/(stem+(f'_p{i:03}' if len(doc)>1 else '')+'.pdf')
            if len(doc)==1:shutil.copyfile(source,target)
            else:
                out=pdf.PdfDocument.new()
                try:
                    out.import_pages(doc,pages=[i-1])
                    out.save(str(target))
                finally:out.close()
            record['staged']=target.name
    finally:doc.close()

def picture(src,folder,stem,opt,info):
    from PIL import Image
    with Image.open(src) as im:
        w,h=im.size
        exif=im.getexif().get(274,1)
        n=getattr(im,'n_frames',1)
        dpi=im.info.get('dpi',[None])[0]
        info['raster']=dict(width_px=w,height_px=h,source_dpi=dpi,format=im.format,frames=n,orientation=exif)
    if opt.scan:return
    if n!=1 or exif!=1:raise ValueError("Check multi-frame content or orientation before placing this photo.")
    width=opt.width_mm*72/25.4 if opt.width_mm else w*72/(dpi if dpi and 72<=dpi<=2400 else 300)
    height=width*h/w
    if not (0<width<=16348 and 0<height<=16348):raise ValueError("Set a valid --width-mm for the artboard")
    (folder/'data').mkdir(parents=True)
    (folder/'images').mkdir()
    key='source'+src.suffix.lower()
    shutil.copyfile(src,folder/'images'/key)
    (folder/'data'/(stem+'.txt')).write_text(
        f'{width:.7f}\t{height:.7f}\nlayer\tImage\ni\t{key}\t0\t0\t{width:.7f}\t{height:.7f}\n',encoding='utf8')
    info.update(artboard_pt=[width,height],warning="Embedded raster. Rebuild labels and axes in the model before preparing a chart. Never infer physical calibration.")

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('source',type=Path)
    ap.add_argument('--out',required=True,type=Path)
    ap.add_argument('--name',help="Simple unique output stem")
    ap.add_argument('--pages',help="1-based physical pages, e.g. 2,4-5 or all")
    ap.add_argument('--scan',action='store_true',help="Inspect only. For Office, read OOXML inventory unless --reference or --pages is supplied.")
    ap.add_argument('--reference',type=Path,help="Matching vector PDF already exported from Office")
    ap.add_argument('--soffice',help="Path to LibreOffice executable")
    ap.add_argument('--media',help="One exact embedded image part from the Office inventory")
    ap.add_argument('--width-mm',type=float,help="Physical width for a placed raster")
    ap.add_argument('--photo',action='store_true',help="Prepare an unedited, single-raster AI job for an actual photo")
    ap.add_argument('--dpi',default=600,type=int)
    ap.add_argument('--keep-workfiles',action='store_true',help='Also retain staging files for PPT or review')
    a=ap.parse_args()
    src=a.source.resolve(strict=True)
    if not src.is_file():ap.error("Use a single file per intake")
    suf=src.suffix.lower()
    office=suf in SLIDES|DOCS
    if not office and suf not in RASTER|{'.pdf','.ai'}:ap.error("Use a supported Office document, PDF, AI, PNG, JPEG or TIFF")
    if (a.reference or a.media) and not office:ap.error("--reference and --media are Office options")
    if a.media and (a.reference or a.pages):ap.error("--media selects one image, not a page")
    if a.pages and suf in RASTER|{'.ai'}:ap.error("--pages applies to Office and PDF")
    if (a.photo or a.width_mm is not None) and suf not in RASTER and not a.media:ap.error("Use --photo/--width-mm only for raster input")
    dest=a.out.resolve()
    if a.name:stem=name(a.name)
    else:
        try:stem=name(src.stem)
        except ValueError:stem='Figure'
    dest.mkdir(parents=True,exist_ok=False)
    digest=hashlib.sha256()
    with src.open('rb') as f:
        for block in iter(lambda:f.read(1<<20),b''):digest.update(block)
    info=dict(source=src.name,sha256=digest.hexdigest())
    def save():
        (dest/'scan.json').write_text(json.dumps(info,ensure_ascii=False,indent=2,default=float),encoding='utf8')
    plan=SimpleNamespace(out=dest/'job',pdf=None,ai=None,drawings=None,dpi=a.dpi,keep_workfiles=a.keep_workfiles)
    try:
        if office:
            info.update(office_parts(src))
            if a.scan and not a.media and not a.reference and not a.pages and ('slides' in info or 'figure_candidates' in info):return
            if a.media:
                if a.media not in info.get('media',[]):ap.error("Pick an exact media part in scan.json")
                suf=Path(a.media).suffix.lower()
                if suf not in RASTER:ap.error("Preserve vector media through its native format or --reference")
                target=dest/('asset'+suf)
                with ZipFile(src) as z, z.open(a.media) as f, target.open('xb') as out:shutil.copyfileobj(f,out)
                info['asset']=a.media
                src=target
            else:
                if a.reference and a.reference.suffix.lower()!='.pdf':ap.error("Expected --reference in PDF")
                src=a.reference.resolve(strict=True) if a.reference else get_pdf(src,dest,a.soffice)
                suf='.pdf'
                info['pdf_origin']='provided' if a.reference else 'LibreOffice'
        if suf in RASTER:
            picture(src,dest/'drawing',stem,a,info)
            if not a.photo:
                if not a.scan:print("Raster model staged. Add editable artwork to drawing/ then run prepare.py --drawings.")
                return
            plan.drawings=dest/'drawing'
        elif suf=='.pdf':
            plan.pdf=dest/'pages'
            split_pdf(src,plan.pdf,stem,a,info)
        elif suf=='.ai':
            info['review']='Check one artboard and embedded assets in Illustrator.'
            if not a.scan:
                target=dest/(stem+'.ai')
                shutil.copyfile(src,target)
                plan.ai=target
        if not a.scan:prepare(plan)
    finally:
        save()
        print("Inventory:",dest/'scan.json')

if __name__=='__main__':main()
