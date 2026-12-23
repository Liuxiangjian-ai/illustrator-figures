// Create a one-slide draft from the exact drawing in a prepared Illustrator job.
import path from 'node:path';
import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {PresentationFile,Presentation}=require('@oai/artifact-tool');
const [root,stem,outDir,settings]=process.argv.slice(2);
const safe=n=>n && n!=='.' && n!=='..' && !/[\\/:*?"<>|\x00-\x1f]/.test(n);
if(!root || !safe(stem) || !outDir || !settings)throw Error("usage: node slide.mjs job drawing_stem new_build_dir options.json");
const opts=JSON.parse(await fs.readFile(settings,'utf8'));
if(!opts.notes?.trim() || !opts.sources?.length)throw Error("Supply concise notes and an array of verified sources");
const dir=path.resolve(root);
const folder=path.resolve(outDir);
const fonts={ArialMT:{name:'Arial'},'Arial-BoldMT':{name:'Arial',bold:true},
 'Arial-ItalicMT':{name:'Arial',italic:true},...opts.fonts};
const lines=async file=>(await fs.readFile(file,'utf8')).replace(/^\uFEFF/,'').split(/\r?\n/).filter(x=>x.length);
const spec=await lines(path.join(dir,'data',stem+'.txt'));
const [wp,hp]=spec.shift().split('\t').map(Number);
let groups;
try{groups=await lines(path.join(dir,'groups',stem+'.txt'));}
catch(e){if(e.code!=='ENOENT')throw e;groups=spec.map(()=>'-');}
if(spec.length!==groups.length || !(wp>0&&hp>0))throw Error('Invalid drawing or groups');
const u=4/3,cx=Math.round(wp*12700),cy=Math.round(hp*12700);
const deck=Presentation.create({slideSize:{width:wp*u,height:hp*u}});
const s=deck.slides.add();s.background.fill='#ffffff';
const nl={style:'solid',fill:'none',width:0};
const stats={},items=[],panels=[];
let panel='',gp='',ix=0;
function position(x,y,w,h,rot=0){return {left:x*u,top:y*u,width:w*u,height:h*u,...(rot?{rotation:rot}:{})}}
function record(type,lab,box,extra={}){
  const label=panel+' · '+lab+' ['+String(++ix).padStart(3,'0')+']';
  items.push({type,lab,box,panel,gp,label,...extra});
  stats[type]=(stats[type]??0)+1;
  return label;
}
function drawLabel(row){
  let [,x,y,copy,pt,face,theta,col,tw]=row;
  x=+x;y=+y;pt=+pt;theta=+theta;tw=+tw;
  const rad=-theta*Math.PI/180,dx=Math.cos(rad),dy=Math.sin(rad);
  const baseline=pt*.400;
  const family=fonts[face];
  if(!family || !family.name)throw Error('Add a verified PostScript name to the fonts option: '+face);
  const measured=tw>0;
  if(!measured)tw=Math.min(wp,Math.max(pt,Array.from(copy).length*pt));
  const centerx=x+dx*tw/2+dy*baseline;
  const centery=y+dy*tw/2-dx*baseline;
  const sw=tw+.48,sh=pt*1.11;
  let box=position(centerx-sw/2,centery-sh/2,sw,sh,theta?360-theta:0);
  const name=record('text',copy,box,{base:[x,y],size:pt,theta,face,color:col,tw});
  const shape=s.shapes.add({name,geometry:'textbox',position:box,fill:'none',line:nl});
  shape.text=copy;
  const ps=Math.round(pt*100)/100;
  shape.text.style={typeface:family.name,fontSize:ps+'pt',bold:!!family.bold,italic:!!family.italic,color:'#'+col,alignment:measured?'center':'left',verticalAlignment:'middle',insets:0,autoFit:'none',wrap:'none'};
}
async function drawPhoto(row){
  let [,key,x,y,w,h]=row;let box=position(+x,+y,+w,+h);
  const label=record('photo',key,box);
  const fn=/\.(png|jpe?g|tiff?)$/i.test(key)?key:key+'.png';
  if(!safe(fn))throw Error("Unsafe media name");
  const mime=/\.png$/i.test(fn)?'image/png':/\.jpe?g$/i.test(fn)?'image/jpeg':'';
  if(!mime)throw Error('For PPT, provide a lossless PNG of this TIFF in the shared model');
  const photo=s.images.add({name:label,blob:await fs.readFile(path.join(dir,'images',fn)),contentType:mime,alt:key,position:box,fit:'contain'});
  photo.name=label;photo.lockAspectRatio=true;
}
function drawPath(row){
  const [,pts,fc,sc,weight,alpha,closed]=row;
  const xy=pts.split(' ').map(str=>str.split(',').map(Number));
  const x0=Math.min(...xy.map(p=>p[0])),x1=Math.max(...xy.map(p=>p[0])),y0=Math.min(...xy.map(p=>p[1])),y1=Math.max(...xy.map(p=>p[1]));
  const w=Math.max(x1-x0,.002),h=Math.max(y1-y0,.002);
  const position0=position(x0,y0,w,h);
  const name=record('path',gp,position0,{n:xy.length,fc,sc,lw:+weight,alpha:+alpha,closed:+closed});
  const commands=[];
  const local=([x,y])=>({x:(x-x0)*u,y:(y-y0)*u});
  for(let j=0;j<xy.length;j++){
    if(!j) commands.push({moveTo:local(xy[j])});
    else if(xy[j].length===3){
      const t1=local(xy[j]),t2=local(xy[j+1]),end=local(xy[j+2]);
      commands.push({cubicBezTo:{x1:t1.x,y1:t1.y,x2:t2.x,y2:t2.y,...end}});j+=2;
    } else commands.push({lineTo:local(xy[j])});
  }
  if(+closed)commands.push({close:{}});
  const fill=fc?('#'+fc+(+alpha<1?'/'+Math.round(+alpha*100):'')):'none';
  const line=sc?{style:'solid',fill:'#'+sc+(+alpha<1?'/'+Math.round(+alpha*100):''),width:+weight*u}:nl;
  // Intentional co-registration of scientific traces and axes, markers and uncertainty bands is inherited from the Illustrator artwork.
  s.shapes.add({geometry:'custom',name,position:position0,fill,line,customPaths:[{width:w*u,height:h*u,commands}]});
}
for(let j=0;j<spec.length;j++){
 const r=spec[j].split('\t');gp=groups[j];
 if(r[0]==='layer'){panel=r[1];panels.push(panel);continue}
 if(r[0]==='p') drawPath(r);
 else if(r[0]==='t')drawLabel(r);
 else if(r[0]==='i')await drawPhoto(r);
 else throw Error('Unknown object '+r[0]);
}

if(!items.length || new Set(panels).size!==panels.length)throw Error('Use unique layer names and nonempty artwork.');
s.speakerNotes.text=['Notes',opts.notes.trim(),'','','Sources',...opts.sources].join('\n');
await fs.mkdir(folder,{recursive:false});
await fs.writeFile(path.join(folder,'items.json'),JSON.stringify({items,stats,cx,cy,wp,hp,panels}));
const ppt=await PresentationFile.exportPptx(deck);
await ppt.save(path.join(folder,'draft.pptx'));
console.log('Slide draft',stats,cx,cy);
