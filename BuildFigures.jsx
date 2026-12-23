// Standalone Illustrator script. Use File > Scripts > Other Script.
// Only generated copies are opened, saved or closed. Requires no adjacent files.
(function () {
    var root,output,coords,report,firstDoc=null,slot=null,dpi=600;
    var colors={},fonts={},palette={},created=[],errors=[],converted=[],jobs=[],pngFailures=[];
    var assets={},stage="launch";
    // Filled in by the compiler. The runtime only reads the JSX being run.
    function plan() {
        // @PLAN@
    }
    function resources() {
        // @ASSETS@
    }
    function artwork(index) {
        switch(index) {
            // @MODELS@
        }
        throw Error("Missing drawing "+index);
    }
    function log(message) {
        report.encoding="UTF-8";
        if(!report.open("a"))throw Error("Cannot write "+report.fsName);
        try{if(report.writeln(message)===false)throw Error("Log write failed");}finally{report.close();}
    }
    function step(s){stage=s;log("STEP "+s);}
    function describe(e){return String(e.message||e)+(e.line?" [line "+e.line+"]":"")+(e.number?" ["+e.number+"]":"");}

    // Embedded data is never evaluated. Decode in bounded blocks into this run's new directory.
    function unpack(entries) {
        if (!entries.length) return;
        var folder=new Folder(output.fsName+"/input");
        if(!folder.create())throw Error("Cannot create "+folder.fsName);
        var source=new File($.fileName);
        source.encoding="BINARY";
        if(!source.open("r"))throw Error("Cannot read embedded assets");
        var alpha="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",bits=[],j;
        for(j=0;j<64;j++)bits[alpha.charCodeAt(j)]=j;
        function decode(s) {
            var bytes=[],n=0,v,i;
            for(i=0;i<s.length;i+=4){
                v=(bits[s.charCodeAt(i)]<<18)|(bits[s.charCodeAt(i+1)]<<12)|
                  (bits[s.charCodeAt(i+2)]<<6)|bits[s.charCodeAt(i+3)];
                bytes[n++]=String.fromCharCode((v>>16)&255,(v>>8)&255,v&255);
            }
            var data=bytes.join("");
            return s.charAt(s.length-1)=="="?data.slice(0,s.charAt(s.length-2)=="="?-2:-1):data;
        }
        try{
            var line="",key,entry,dest,remaining,part;
            while(!source.eof && line!="/*__ILLUSTRATOR_ASSETS_V1__")line=source.readln();
            if(line!="/*__ILLUSTRATOR_ASSETS_V1__")throw Error("Asset section missing");
            for(j=0;j<entries.length;j++){
                entry=entries[j];key=entry[0];
                if(!/^asset_[0-9]+\.(png|jpe?g|tiff?|ai|pdf)$/i.test(entry[1]))throw Error("Invalid asset");
                dest=new File(folder.fsName+"/"+entry[1]);
                if(dest.exists || !dest.open("w"))throw Error("Cannot stage "+key);
                dest.encoding="BINARY";
                remaining=Math.ceil(entry[2]/3)*4;
                try{
                    while(remaining>0){
                        part="";
                        while(part.length<12288 && remaining>0){
                            if(source.eof)throw Error("Truncated asset "+key);
                            line=source.readln();
                            if(!line || line.length%4 || line.length>remaining || !/^[A-Za-z0-9+\/]+={0,2}$/.test(line))throw Error("Invalid asset "+key);
                            part+=line;remaining-=line.length;
                        }
                        if(dest.write(decode(part))===false)throw Error("Cannot write "+key);
                    }
                }finally{dest.close();}
                if(dest.length!=entry[2])throw Error("Asset size mismatch "+key);
                assets["k_"+key]=dest;
            }
            if(source.readln()!="*/")throw Error("Incomplete asset section");
        }finally{source.close();}
    }
    function asset(key){
        var f=assets["k_"+key];
        if(!f || !f.exists)throw Error("Missing embedded resource "+key);
        return f;
    }
    function linkSeriesSwatches(doc,swatches){
        palette={};
        for(var j=0;j<swatches.length;j++){
            var s=swatches[j],ink,tones=[[s[1],100]].concat(s[2]);
            try{
                ink=doc.spots.add();ink.name=s[0];ink.colorType=ColorModel.PROCESS;ink.color=rgb(s[1]);
                for(var k=0;k<tones.length;k++){
                    var tint=new SpotColor();
                    tint.spot=ink;tint.tint=tones[k][1];palette[tones[k][0].toUpperCase()]=tint;
                }
            }catch(err){log("RGB swatch fallback "+s[0]+" "+describe(err));}
        }
    }
    function paint(hex){return palette[hex.toUpperCase()] || rgb(hex);}
    function placeInGroup(obj){
        if(slot)obj.move(slot,ElementPlacement.PLACEATBEGINNING);
    }
    function writePng(doc,aiFile){
        var name=File.decode(aiFile.name).replace(/\.ai$/i,"");
        var dest=new File(output.fsName+"/"+name+".png");
        if(dest.exists)throw Error("PNG already exists");
        var opt=new ExportOptionsPNG24();
        opt.artBoardClipping=true;opt.transparency=false;opt.antiAliasing=true;
        opt.horizontalScale=opt.verticalScale=100*dpi/72;
        doc.exportFile(dest,ExportType.PNG24,opt);
        if(!dest.exists || dest.length<50)throw Error("PNG was not created");
        log("PNG "+name+" requested dpi="+dpi+" bytes="+dest.length);
    }
    function check(m,doc,source){
        var board=doc.artboards[0].artboardRect;
        var bounds=doc.visibleBounds;
        var w=board[2]-board[0],h=board[1]-board[3];
        var dx=Math.min(bounds[2],board[2])-Math.max(bounds[0],board[0]);
        var dy=Math.min(bounds[1],board[1])-Math.max(bounds[3],board[3]);
        var paths=doc.pathItems.length, texts=doc.textFrames.length, images=doc.rasterItems.length;
        var summary="paths="+paths+", text="+texts+", raster="+images+", layers="+doc.layers.length+
        ", artboard="+w.toFixed(2)+"x"+h.toFixed(2)+" pt, overlap="+dx.toFixed(2)+"x"+dy.toFixed(2)+" pt";
        if(Math.abs(w-m.w)>1 || Math.abs(h-m.h)>1 || !(dx>0 && dy>0) || !(paths+texts+images>0))
            throw Error("图形和画板范围异常。"+summary);
        if(source=="direct" && (paths<m.p*.95||texts<m.t*.96||images<m.i||doc.layers.length<m.layers))
            throw Error("对象数量异常。"+summary);
        if(source=="pdf" && ((m.p>0 && paths<1) || (m.t>0 && texts<1) || (m.i>0 && images<1)))
            throw Error("PDF 导入后缺少可编辑对象。"+summary);
        if(doc.placedItems.length>0)throw Error("仍有未嵌入的图像。");
        if(m.before && (paths<m.before[0]*.95 || texts<m.before[1]*.96 || images<m.before[2] || dx<m.before[3]*.95 || dy<m.before[4]*.95))
            throw Error("重新打开后可见覆盖或对象数量下降。"+summary);
        m.before=[paths,texts,images,dx,dy];
        return summary;
    }
    function rgb(hex) {
        if(!colors[hex]){
            var color=new RGBColor();
            color.red=parseInt(hex.substr(0,2),16);color.green=parseInt(hex.substr(2,2),16);
            color.blue=parseInt(hex.substr(4,2),16); colors[hex]=color;
        }
        return colors[hex];
    }
    function embed(doc,layer,element,H){
        var key=element[1];
        var file=asset("images/"+key+(/\.(png|jpe?g|tiff?)$/i.test(key)?"":".png"));
        var pic=doc.placedItems.add();
        pic.file=file;pic.width=element[4];pic.height=element[5];
        pic.position=[element[2],H-element[3]];
        pic.name=key;placeInGroup(pic);pic.embed();
    }
    function drawPath(layer,el,H,meta) {
        var a=el[1], pts=[],curves=[],j=0, v,curve,idx;
        while(j<a.length){
            v=a[j];
            if(v.length==3){
                idx=pts.length;
                curves.push([idx,[v[0],H-v[1]],[a[j+1][0],H-a[j+1][1]]]);
                pts.push([a[j+2][0],H-a[j+2][1]]);j+=3;
            }else{pts.push([v[0],H-v[1]]);j++;}
        }
        var last=pts.length-1;
        if(el[6] && pts.length>2 && pts[0][0]==pts[last][0] && pts[0][1]==pts[last][1]){
            pts.pop();
        }
        var item=layer.pathItems.add();
        try { item.setEntirePath(pts); }
        catch(longPath) {
            if(pts.length<900)throw longPath;
            // Retry without one large argument. Do not resample the data.
            item.remove();
            item=layer.pathItems.add();
            for(var n=0;n<pts.length;n++){item.pathPoints.add().anchor=pts[n];}
        }
        item.closed=!!el[6];item.filled=!!el[2];item.stroked=!!el[3];
        if(meta && meta[0])item.name=meta[0];
        if(el[2]) item.fillColor=paint(el[2]);
        if(el[3]) {
            item.strokeColor=paint(el[3]);item.strokeWidth=el[4];
            try{
                var preset=meta?meta[1]:"";
                item.strokeCap=(!preset || (preset=="curve" && !meta[2].length))?StrokeCap.ROUNDENDCAP:StrokeCap.BUTTENDCAP;
                item.strokeJoin=(preset=="square")?StrokeJoin.MITERENDJOIN:StrokeJoin.ROUNDENDJOIN;
            }catch(ignoreCap){}
            if(meta && meta[2].length){
                try {item.strokeDashes=meta[2];item.strokeDashOffset=0;}
                catch(dashError){log("Dash issue: "+meta[0]+" "+describe(dashError));}
            }
        }
        item.opacity=100*el[5];
        for(j=0;j<curves.length;j++){
            curve=curves[j];
            item.pathPoints[curve[0]-1].rightDirection=curve[1];
            item.pathPoints[curve[0]%pts.length].leftDirection=curve[2];
        }
        placeInGroup(item);
    }
    function label(layer,el,H,meta) {
        var anchor=[el[1],H-el[2]],t=layer.textFrames.pointText(anchor);
        t.contents=el[3];if(meta && meta[0])t.name=meta[0];
        var a=t.textRange.characterAttributes;
        if(!fonts["F_"+el[5]]) fonts["F_"+el[5]]=app.textFonts.getByName(el[5]);
        a.textFont=fonts["F_"+el[5]];a.size=el[4];a.fillColor=paint(el[7]);
        a.strokeColor=new NoColor();a.horizontalScale=100;a.verticalScale=100;a.tracking=0;
        t.textRange.paragraphAttributes.justification=Justification.LEFT;
        placeInGroup(t);
        if(!el[6])return;
        t.rotate(el[6]);
        var here=t.anchor;
        t.translate(anchor[0]-here[0],anchor[1]-here[1]);
    }
    function draw(index,m,doc){
        var k=0,v,layer=null,H=m.h,prev='-',title;
        slot=null;
        doc.artboards[0].artboardRect=[0,H,m.w,0];
        doc.artboards[0].name=index;
        try {
            for(k=0;k<m.obj.length;k++){
                v=m.obj[k];
                title=m.groups.length?m.groups[k]:"-";
                if(v[0]=="layer"||title=="-"){slot=null;prev="-";}
                else if(title!=prev){
                    slot=layer.groupItems.add();slot.name=title;prev=title;
                }
                if(v[0]=="layer"){
                    layer=layer===null?doc.layers[0]:doc.layers.add();
                    layer.name=v[1];doc.activeLayer=layer;step("layer "+v[1]);
                }else if(v[0]=="p"){drawPath(layer,v,H,m.tags[k]);}
                else if(v[0]=="t"){label(layer,v,H,m.tags[k]);}
                else if(v[0]=="i"){embed(doc,layer,v,H);}
            }
        }catch(e){throw Error("对象 "+k+" ("+v[0]+") "+describe(e));}
    }
    function editCopy(doc,job) {
        // Optional task-specific edits go here in a generated copy only.
    }
    function createOne(job,m,mode) {
        var base=job[0], index=base;
        m.before=null;
        var outputFile=new File(output.fsName+"/"+base+(mode=="pdf" && job[3]!="-"?"_PDF":"")+".ai");
        if(outputFile.exists)throw Error("目标已存在，跳过。");
        var doc=null,copyFile,stage="create",ok=false;
        try{
            step(mode+" "+base);
            if(mode=="direct"){
                doc=app.documents.add(DocumentColorSpace.RGB,m.w,m.h);
                linkSeriesSwatches(doc,m.swatches);
                draw(index,m,doc);
            }else{
                // Work on a private copy so no existing open PDF is used or closed.
                var inputName=job[2]=="-"?job[3]:job[2];
                copyFile=asset("sources/"+inputName);
                doc=app.open(copyFile);
                if(doc.artboards.length!==1)throw Error("当前只支持单画板。");
                if(mode=="ai"){
                    var rect=doc.artboards[0].artboardRect;
                    m.w=rect[2]-rect[0];m.h=rect[1]-rect[3];
                }
                while(doc.placedItems.length){
                    var oldCount=doc.placedItems.length;
                    doc.placedItems[0].embed();
                    if(doc.placedItems.length>=oldCount)throw Error("检查外部链接。");
                }
            }
            step("edit "+base);
            editCopy(doc,job);
            doc.selection=null;
            app.redraw();
            stage="check";step(stage+" "+base);
            log(base+" "+mode+" before save: "+check(m,doc,mode));
            stage="save";step(stage+" "+base);
            var options=new IllustratorSaveOptions();
            options.pdfCompatible=true;options.compressed=true;options.embedLinkedFiles=true;
            doc.saveAs(outputFile,options);
            doc.close(SaveOptions.DONOTSAVECHANGES);doc=null;
            outputFile=new File(outputFile.fsName);
            if(!outputFile.exists||outputFile.length<1000)throw Error("未生成有效的本机文件。");
            stage="reopen";step(stage+" "+base);
            doc=app.open(outputFile);
            app.redraw();
            log(base+" "+mode+" reopened: "+check(m,doc,mode));
            log("Audit groups="+doc.groupItems.length+" links="+doc.placedItems.length+" bounds="+doc.visibleBounds.join(","));
            step("PNG "+base);
            try{writePng(doc,outputFile);}
            catch(pngError){
                pngFailures.push(base);log("PNG review "+base+" "+describe(pngError));
            }
            ok=true;
            created.push(outputFile.name);
            if(mode=="pdf" && job[3]!="-")converted.push(base);
            if(!firstDoc){firstDoc=doc;doc=null;}
        }catch(err){
            log(base+" "+mode+" "+stage+" FAILED "+describe(err));
            // Keep a failed intermediate clearly separated from the verified files.
            if(doc){try{doc.close(SaveOptions.DONOTSAVECHANGES);doc=null;}catch(closeErr){}}
            if(outputFile.exists){try{outputFile.rename("CHECK_"+outputFile.name);}catch(nameErr){}}
            throw err;
        }finally{
            if(doc){try{doc.close(SaveOptions.DONOTSAVECHANGES);}catch(closeErr2){}}
        }
        return ok;
    }
    try{
        root=(new File($.fileName)).parent;
        output=new Folder(root.fsName+"/AI_output");
        var suffix=1;
        while(output.exists){suffix++;output=new Folder(root.fsName+"/AI_output_"+suffix);}
        if(!output.create())throw Error("Cannot create "+output.fsName);
        report=new File(output.fsName+"/check.txt");
        log("START standalone JSX "+String(new Date()));
        step("plan");
        // @DPI@
        jobs=plan();
        if(!jobs || !jobs.length)throw Error("Run a generated BuildFigures.jsx");
        log("DPI "+dpi);
        for(var h=0;h<jobs.length;h++)log("PLAN\t"+jobs[h].join("\t"));
        step("assets");
        unpack(resources());
        step("create document");
        coords=app.coordinateSystem;
        app.coordinateSystem=CoordinateSystem.DOCUMENTCOORDINATESYSTEM;
        for(var f=0;f<jobs.length;f++){
            var job=jobs[f],m;
            try{
                step("load "+job[0]);
                m={w:Number(job[4]),h:Number(job[5]),p:0,t:0,i:0,layers:0};
                if(job[1]!="-"){
                    try{
                        m=artwork(f);
                        m.w=Number(job[4]);m.h=Number(job[5]);
                        if(m.obj.length!=m.p+m.t+m.i+m.layers)throw Error("Object count mismatch");
                        createOne(job,m,"direct");
                    }catch(eDirect){
                        if(job[3]=="-")throw eDirect;
                        log(job[0]+" PDF fallback: "+describe(eDirect));
                        m.w=Number(job[4]);m.h=Number(job[5]);
                        createOne(job,m,"pdf");
                    }
                }else{
                    createOne(job,m,/\.ai$/i.test(job[2])?"ai":"pdf");
                }
            }catch(e){
                errors.push(job[0]+"  "+describe(e));
                log(job[0]+" FAILED "+describe(e));
            }
        }
    }catch(err){
        errors.push(stage+" FAILED "+describe(err));
        if(report){try{log(errors[errors.length-1]);}catch(noLog){}}
    }finally{
        if(typeof coords!="undefined"){try{app.coordinateSystem=coords;}catch(restoreErr){}}
        if(firstDoc){try{firstDoc.activate();app.redraw();}catch(activateErr){}}
    }
    var message="已生成并复开检查 "+created.length+" / "+(jobs?jobs.length:0)+" 份 AI 文件。";
    if(created.length)message+="\n"+output.fsName;
    if(converted.length)message+="\nPDF 导入："+converted.join("、")+"，请核对文字与分组。";
    if(errors.length)message+="\n"+errors.join("\n");
    if(pngFailures.length)message+="\nPNG 需从已复开的 AI 另行渲染："+pngFailures.join("、");
    if(report){try{log((errors.length?"FINISHED WITH ERRORS ":"DONE ")+created.length);}catch(ignore){}}
    alert(message);
}());
