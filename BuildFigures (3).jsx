// Standalone Illustrator script. Use File > Scripts > Other Script.
// Only generated copies are opened, saved or closed. Requires no adjacent files.
(function () {
    var root,output,coords,report,firstDoc=null,slot=null,dpi=600;
    var colors={},fonts={},palette={},created=[],errors=[],converted=[],jobs=[],pngFailures=[];
    var assets={},stage="launch";
    // Filled in by the compiler. The runtime only reads the JSX being run.
    function plan() {
        return [["Museum_Route_v1","Museum_Route_v1.txt","-","-","481.889764","141.732283",26,4,0,2]];
    }
    function resources() {
        return [];
    }
    function artwork(index) {
        switch(index) {
            case 0:
return {obj:[["layer","Route arrows"],["p",[[107.149606,70.866142],[130.96063,70.866142]],"","153451",1.65,1.0,0.0],
["p",[[123.817323,64.40315],[130.96063,70.866142],[123.817323,77.329134]],"","153451",1.65,1.0,0.0],
["p",[[229.03937,70.866142],[252.850394,70.866142]],"","153451",1.65,1.0,0.0],
["p",[[245.707087,64.40315],[252.850394,70.866142],[245.707087,77.329134]],"","153451",1.65,1.0,0.0],
["p",[[350.929134,70.866142],[374.740157,70.866142]],"","153451",1.65,1.0,0.0],
["p",[[367.59685,64.40315],[374.740157,70.866142],[367.59685,77.329134]],"","153451",1.65,1.0,0.0],["layer","Museum stops"],
["p",
[[14.173228,62.362205],[14.173228,41.227528,1.0],[33.844497,24.094488,1.0],[58.110236,24.094488,1.0],[82.375976,24.094488,1.0],
[102.047244,41.227528,1.0],[102.047244,62.362205,1.0],[102.047244,113.811024],[102.047244,115.924491,1.0],[100.33394,117.637795,1.0],
[98.220472,117.637795,1.0],[18.0,117.637795],[15.886532,117.637795,1.0],[14.173228,115.924491,1.0],[14.173228,113.811024,1.0]],
"F1E5CE","",0.0,1.0,1.0],
["p",[[42.519685,55.84252],[58.110236,46.488189],[73.700787,55.84252]],"","153451",1.27,1.0,1.0],
["p",[[46.771654,58.96063],[46.771654,69.590551]],"","153451",1.27,1.0,0.0],["p",[[54.311811,58.96063],[54.311811,69.590551]],"","153451",1.27,1.0,0.0],
["p",[[61.908661,58.96063],[61.908661,69.590551]],"","153451",1.27,1.0,0.0],["p",[[69.448819,58.96063],[69.448819,69.590551]],"","153451",1.27,1.0,0.0],
["p",[[44.220472,69.590551],[72.0,69.590551]],"","153451",1.27,1.0,0.0],["p",[[42.094488,73.984252],[74.125984,73.984252]],"","153451",1.27,1.0,0.0],
["t",31.166266,96.994035,"Entrance",13.5,"SegoeUI-Semibold",0.0,"153451"],
["p",
[[136.062992,62.362205],[136.062992,41.227528,1.0],[155.734261,24.094488,1.0],[180.0,24.094488,1.0],[204.265739,24.094488,1.0],
[223.937008,41.227528,1.0],[223.937008,62.362205,1.0],[223.937008,113.811024],[223.937008,115.924491,1.0],[222.223704,117.637795,1.0],
[220.110236,117.637795,1.0],[139.889764,117.637795],[137.776296,117.637795,1.0],[136.062992,115.924491,1.0],[136.062992,113.811024,1.0]],
"F1E5CE","",0.0,1.0,1.0],
["p",[[164.692913,48.897638],[195.307087,48.897638],[195.307087,72.425197],[164.692913,72.425197]],"","153451",1.27,1.0,1.0],
["p",[[164.692913,67.606299],[172.346457,60.094488],[179.574803,67.03937],[187.228346,58.053543],[195.307087,66.614173]],"","153451",1.27,1.0,0.0],
["p",
[[179.149606,55.218898],[179.149606,56.471323,1.0],[178.134315,57.486614,1.0],[176.88189,57.486614,1.0],[175.629465,57.486614,1.0],
[174.614173,56.471323,1.0],[174.614173,55.218898,1.0],[174.614173,53.966472,1.0],[175.629465,52.951181,1.0],[176.88189,52.951181,1.0],
[178.134315,52.951181,1.0],[179.149606,53.966472,1.0],[179.149606,55.218898,1.0]],
"153451","",0.0,1.0,1.0],
["t",158.458008,96.994035,"Gallery",13.5,"SegoeUI-Semibold",0.0,"153451"],
["p",
[[257.952756,62.362205],[257.952756,41.227528,1.0],[277.624024,24.094488,1.0],[301.889764,24.094488,1.0],[326.155503,24.094488,1.0],
[345.826772,41.227528,1.0],[345.826772,62.362205,1.0],[345.826772,113.811024],[345.826772,115.924491,1.0],[344.113468,117.637795,1.0],
[342.0,117.637795,1.0],[261.779528,117.637795],[259.66606,117.637795,1.0],[257.952756,115.924491,1.0],[257.952756,113.811024,1.0]],
"F1E5CE","",0.0,1.0,1.0],
["p",[[290.381102,54.87874],[313.398425,54.87874],[315.382677,74.012598],[288.39685,74.012598]],"","153451",1.27,1.0,1.0],
["p",
[[295.937008,58.705512],[295.937008,52.696063],[295.937008,44.645669,1.0],[307.84252,44.645669,1.0],[307.84252,52.696063,1.0],[307.84252,58.705512]],"",
"153451",1.27,1.0,0.0],
["t",286.109002,96.994035,"Shop",13.5,"SegoeUI-Semibold",0.0,"153451"],
["p",
[[379.84252,62.362205],[379.84252,41.227528,1.0],[399.513788,24.094488,1.0],[423.779528,24.094488,1.0],[448.045267,24.094488,1.0],
[467.716535,41.227528,1.0],[467.716535,62.362205,1.0],[467.716535,113.811024],[467.716535,115.924491,1.0],[466.003231,117.637795,1.0],
[463.889764,117.637795,1.0],[383.669291,117.637795],[381.555824,117.637795,1.0],[379.84252,115.924491,1.0],[379.84252,113.811024,1.0]],
"F1E5CE","",0.0,1.0,1.0],
["p",[[412.63937,72.510236],[412.63937,47.622047],[434.919685,47.622047],[434.919685,72.510236]],"","153451",1.27,1.0,0.0],
["p",[[408.64252,72.510236],[412.63937,72.510236],[427.634646,75.770079],[427.634646,50.910236],[412.63937,47.622047]],"","153451",1.27,1.0,0.0],
["p",[[427.634646,72.510236],[438.916535,72.510236]],"","153451",1.27,1.0,0.0],
["p",
[[425.19685,63.212598],[425.19685,63.838811,1.0],[424.689205,64.346457,1.0],[424.062992,64.346457,1.0],[423.436779,64.346457,1.0],
[422.929134,63.838811,1.0],[422.929134,63.212598,1.0],[422.929134,62.586386,1.0],[423.436779,62.07874,1.0],[424.062992,62.07874,1.0],
[424.689205,62.07874,1.0],[425.19685,62.586386,1.0],[425.19685,63.212598,1.0]],
"153451","",0.0,1.0,1.0],
["t",412.280138,96.994035,"Exit",13.5,"SegoeUI-Semibold",0.0,"153451"]],
groups:["-","Arrow 01 - Entrance to Gallery","Arrow 01 - Entrance to Gallery","Arrow 02 - Gallery to Shop","Arrow 02 - Gallery to Shop",
"Arrow 03 - Shop to Exit","Arrow 03 - Shop to Exit","-","Stop 01 - Entrance","Stop 01 - Entrance","Stop 01 - Entrance","Stop 01 - Entrance",
"Stop 01 - Entrance","Stop 01 - Entrance","Stop 01 - Entrance","Stop 01 - Entrance","Stop 01 - Entrance","Stop 02 - Gallery","Stop 02 - Gallery",
"Stop 02 - Gallery","Stop 02 - Gallery","Stop 02 - Gallery","Stop 03 - Shop","Stop 03 - Shop","Stop 03 - Shop","Stop 03 - Shop","Stop 04 - Exit",
"Stop 04 - Exit","Stop 04 - Exit","Stop 04 - Exit","Stop 04 - Exit","Stop 04 - Exit"],
tags:[],
swatches:[],
p:26,t:4,i:0,layers:2};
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
            throw Error("\u56fe\u5f62\u548c\u753b\u677f\u8303\u56f4\u5f02\u5e38\u3002"+summary);
        if(source=="direct" && (paths<m.p*.95||texts<m.t*.96||images<m.i||doc.layers.length<m.layers))
            throw Error("\u5bf9\u8c61\u6570\u91cf\u5f02\u5e38\u3002"+summary);
        if(source=="pdf" && ((m.p>0 && paths<1) || (m.t>0 && texts<1) || (m.i>0 && images<1)))
            throw Error("PDF \u5bfc\u5165\u540e\u7f3a\u5c11\u53ef\u7f16\u8f91\u5bf9\u8c61\u3002"+summary);
        if(doc.placedItems.length>0)throw Error("\u4ecd\u6709\u672a\u5d4c\u5165\u7684\u56fe\u50cf\u3002");
        if(m.before && (paths<m.before[0]*.95 || texts<m.before[1]*.96 || images<m.before[2] || dx<m.before[3]*.95 || dy<m.before[4]*.95))
            throw Error("\u91cd\u65b0\u6253\u5f00\u540e\u53ef\u89c1\u8986\u76d6\u6216\u5bf9\u8c61\u6570\u91cf\u4e0b\u964d\u3002"+summary);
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
        }catch(e){throw Error("\u5bf9\u8c61 "+k+" ("+v[0]+") "+describe(e));}
    }
    function editCopy(doc,job) {
        // Optional task-specific edits go here in a generated copy only.
    }
    function createOne(job,m,mode) {
        var base=job[0], index=base;
        m.before=null;
        var outputFile=new File(output.fsName+"/"+base+(mode=="pdf" && job[3]!="-"?"_PDF":"")+".ai");
        if(outputFile.exists)throw Error("\u76ee\u6807\u5df2\u5b58\u5728\uff0c\u8df3\u8fc7\u3002");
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
                if(doc.artboards.length!==1)throw Error("\u5f53\u524d\u53ea\u652f\u6301\u5355\u753b\u677f\u3002");
                if(mode=="ai"){
                    var rect=doc.artboards[0].artboardRect;
                    m.w=rect[2]-rect[0];m.h=rect[1]-rect[3];
                }
                while(doc.placedItems.length){
                    var oldCount=doc.placedItems.length;
                    doc.placedItems[0].embed();
                    if(doc.placedItems.length>=oldCount)throw Error("\u68c0\u67e5\u5916\u90e8\u94fe\u63a5\u3002");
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
            if(!outputFile.exists||outputFile.length<1000)throw Error("\u672a\u751f\u6210\u6709\u6548\u7684\u672c\u673a\u6587\u4ef6\u3002");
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
        dpi=300;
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
    var message="\u5df2\u751f\u6210\u5e76\u590d\u5f00\u68c0\u67e5 "+created.length+" / "+(jobs?jobs.length:0)+" \u4efd AI \u6587\u4ef6\u3002";
    if(created.length)message+="\n"+output.fsName;
    if(converted.length)message+="\nPDF \u5bfc\u5165\uff1a"+converted.join("\u3001")+"\uff0c\u8bf7\u6838\u5bf9\u6587\u5b57\u4e0e\u5206\u7ec4\u3002";
    if(errors.length)message+="\n"+errors.join("\n");
    if(pngFailures.length)message+="\nPNG \u9700\u4ece\u5df2\u590d\u5f00\u7684 AI \u53e6\u884c\u6e32\u67d3\uff1a"+pngFailures.join("\u3001");
    if(report){try{log((errors.length?"FINISHED WITH ERRORS ":"DONE ")+created.length);}catch(ignore){}}
    alert(message);
}());
