// Standalone Illustrator script. Use File > Scripts > Other Script.
// Only generated copies are opened, saved or closed. Requires no adjacent files.
(function () {
    var root,output,coords,report,firstDoc=null,slot=null,dpi=600;
    var colors={},fonts={},palette={},created=[],errors=[],converted=[],jobs=[],pngFailures=[];
    var assets={},stage="launch";
    // Filled in by the compiler. The runtime only reads the JSX being run.
    function plan() {
        return [["Weather","Weather.txt","-","-","510.23622","178.58268",42,30,0,3]];
    }
    function resources() {
        return [];
    }
    function artwork(index) {
        switch(index) {
            case 0:
return {obj:[["layer","A - Daily high"],["t",12.0,20.0,"a",14.0,"Arial-BoldMT",0.0,"11293D",7.786],
["t",34.0,20.0,"Daily high (\u00b0C)",10.5,"Arial-BoldMT",0.0,"11293D",71.865],["p",[[34.0,108.5],[245.0,108.5]],"","D7E1E6",0.49,1.0,0.0],
["p",[[34.0,84.0],[245.0,84.0]],"","D7E1E6",0.49,1.0,0.0],["p",[[34.0,59.5],[245.0,59.5]],"","D7E1E6",0.49,1.0,0.0],
["p",[[34.0,35.0],[245.0,35.0]],"","D7E1E6",0.49,1.0,0.0],["p",[[34.0,35.0],[34.0,133.0],[245.0,133.0]],"","334A5D",0.76,1.0,0.0],
["t",18.768,135.7,"16",8.3,"ArialMT",0.0,"334A5D",9.232],["t",18.768,111.2,"20",8.3,"ArialMT",0.0,"334A5D",9.232],
["t",18.768,86.7,"24",8.3,"ArialMT",0.0,"334A5D",9.232],["t",18.768,62.2,"28",8.3,"ArialMT",0.0,"334A5D",9.232],
["t",18.768,37.7,"32",8.3,"ArialMT",0.0,"334A5D",9.232],["t",40.99843,146.0,"Mon",8.3,"ArialMT",0.0,"334A5D",16.146],
["t",72.21729,146.0,"Tue",8.3,"ArialMT",0.0,"334A5D",13.994],["t",100.89914,146.0,"Wed",8.3,"ArialMT",0.0,"334A5D",16.916],
["t",132.349,146.0,"Thu",8.3,"ArialMT",0.0,"334A5D",14.302],["t",164.80386,146.0,"Fri",8.3,"ArialMT",0.0,"334A5D",9.678],
["t",193.55671,146.0,"Sat",8.3,"ArialMT",0.0,"334A5D",12.458],["t",222.54457,146.0,"Sun",8.3,"ArialMT",0.0,"334A5D",14.768],
["p",[[49.07143,114.625],[79.21429,96.25],[109.35714,90.125],[139.5,108.5],[169.64286,84.0],[199.78571,71.75],[229.92857,96.25]],"","007E80",1.7,1.0,0.0],
["p",
[[51.97143,114.625],[51.97143,116.22663,1.0],[50.67305,117.525,1.0],[49.07143,117.525,1.0],[47.4698,117.525,1.0],[46.17143,116.22663,1.0],
[46.17143,114.625,1.0],[46.17143,113.02337,1.0],[47.4698,111.725,1.0],[49.07143,111.725,1.0],[50.67305,111.725,1.0],[51.97143,113.02337,1.0],
[51.97143,114.625,1.0]],
"007E80","FFFFFF",0.7,1.0,1.0],
["p",
[[82.11429,96.25],[82.11429,97.85163,1.0],[80.81591,99.15,1.0],[79.21429,99.15,1.0],[77.61266,99.15,1.0],[76.31429,97.85163,1.0],[76.31429,96.25,1.0],
[76.31429,94.64837,1.0],[77.61266,93.35,1.0],[79.21429,93.35,1.0],[80.81591,93.35,1.0],[82.11429,94.64837,1.0],[82.11429,96.25,1.0]],
"007E80","FFFFFF",0.7,1.0,1.0],
["p",
[[112.25714,90.125],[112.25714,91.72663,1.0],[110.95877,93.025,1.0],[109.35714,93.025,1.0],[107.75552,93.025,1.0],[106.45714,91.72663,1.0],
[106.45714,90.125,1.0],[106.45714,88.52337,1.0],[107.75552,87.225,1.0],[109.35714,87.225,1.0],[110.95877,87.225,1.0],[112.25714,88.52337,1.0],
[112.25714,90.125,1.0]],
"007E80","FFFFFF",0.7,1.0,1.0],
["p",
[[142.4,108.5],[142.4,110.10163,1.0],[141.10163,111.4,1.0],[139.5,111.4,1.0],[137.89837,111.4,1.0],[136.6,110.10163,1.0],[136.6,108.5,1.0],
[136.6,106.89837,1.0],[137.89837,105.6,1.0],[139.5,105.6,1.0],[141.10163,105.6,1.0],[142.4,106.89837,1.0],[142.4,108.5,1.0]],
"007E80","FFFFFF",0.7,1.0,1.0],
["p",
[[172.54286,84.0],[172.54286,85.60163,1.0],[171.24448,86.9,1.0],[169.64286,86.9,1.0],[168.04123,86.9,1.0],[166.74286,85.60163,1.0],[166.74286,84.0,1.0],
[166.74286,82.39837,1.0],[168.04123,81.1,1.0],[169.64286,81.1,1.0],[171.24448,81.1,1.0],[172.54286,82.39837,1.0],[172.54286,84.0,1.0]],
"007E80","FFFFFF",0.7,1.0,1.0],
["p",
[[202.68571,71.75],[202.68571,73.35163,1.0],[201.38734,74.65,1.0],[199.78571,74.65,1.0],[198.18409,74.65,1.0],[196.88571,73.35163,1.0],
[196.88571,71.75,1.0],[196.88571,70.14837,1.0],[198.18409,68.85,1.0],[199.78571,68.85,1.0],[201.38734,68.85,1.0],[202.68571,70.14837,1.0],
[202.68571,71.75,1.0]],
"007E80","FFFFFF",0.7,1.0,1.0],
["p",
[[232.82857,96.25],[232.82857,97.85163,1.0],[231.5302,99.15,1.0],[229.92857,99.15,1.0],[228.32695,99.15,1.0],[227.02857,97.85163,1.0],
[227.02857,96.25,1.0],[227.02857,94.64837,1.0],[228.32695,93.35,1.0],[229.92857,93.35,1.0],[231.5302,93.35,1.0],[232.82857,94.64837,1.0],
[232.82857,96.25,1.0]],
"007E80","FFFFFF",0.7,1.0,1.0],
["p",[[49.07143,96.25],[79.21429,65.625],[109.35714,53.375],[139.5,84.0],[169.64286,59.5],[199.78571,41.125],[229.92857,71.75]],"","D65B30",1.7,1.0,0.0],
["p",[[46.57143,93.75],[51.57143,93.75],[51.57143,98.75],[46.57143,98.75]],"D65B30","FFFFFF",0.7,1.0,1.0],
["p",[[76.71429,63.125],[81.71429,63.125],[81.71429,68.125],[76.71429,68.125]],"D65B30","FFFFFF",0.7,1.0,1.0],
["p",[[106.85714,50.875],[111.85714,50.875],[111.85714,55.875],[106.85714,55.875]],"D65B30","FFFFFF",0.7,1.0,1.0],
["p",[[137.0,81.5],[142.0,81.5],[142.0,86.5],[137.0,86.5]],"D65B30","FFFFFF",0.7,1.0,1.0],
["p",[[167.14286,57.0],[172.14286,57.0],[172.14286,62.0],[167.14286,62.0]],"D65B30","FFFFFF",0.7,1.0,1.0],
["p",[[197.28571,38.625],[202.28571,38.625],[202.28571,43.625],[197.28571,43.625]],"D65B30","FFFFFF",0.7,1.0,1.0],
["p",[[227.42857,69.25],[232.42857,69.25],[232.42857,74.25],[227.42857,74.25]],"D65B30","FFFFFF",0.7,1.0,1.0],["layer","B - Rainfall"],
["t",261.0,20.0,"b",14.0,"Arial-BoldMT",0.0,"11293D",8.552],["t",283.0,20.0,"Rainfall (mm)",10.5,"Arial-BoldMT",0.0,"11293D",66.507],
["p",[[283.0,108.5],[494.0,108.5]],"","D7E1E6",0.49,1.0,0.0],["p",[[283.0,84.0],[494.0,84.0]],"","D7E1E6",0.49,1.0,0.0],
["p",[[283.0,59.5],[494.0,59.5]],"","D7E1E6",0.49,1.0,0.0],["p",[[283.0,35.0],[494.0,35.0]],"","D7E1E6",0.49,1.0,0.0],
["p",[[283.0,35.0],[283.0,133.0],[494.0,133.0]],"","334A5D",0.76,1.0,0.0],["t",272.384,135.7,"0",8.3,"ArialMT",0.0,"334A5D",4.616],
["t",272.384,111.2,"5",8.3,"ArialMT",0.0,"334A5D",4.616],["t",267.768,86.7,"10",8.3,"ArialMT",0.0,"334A5D",9.232],
["t",267.768,62.2,"15",8.3,"ArialMT",0.0,"334A5D",9.232],["t",267.768,37.7,"20",8.3,"ArialMT",0.0,"334A5D",9.232],
["t",289.99843,146.0,"Mon",8.3,"ArialMT",0.0,"334A5D",16.146],["t",321.21729,146.0,"Tue",8.3,"ArialMT",0.0,"334A5D",13.994],
["t",349.89914,146.0,"Wed",8.3,"ArialMT",0.0,"334A5D",16.916],["t",381.349,146.0,"Thu",8.3,"ArialMT",0.0,"334A5D",14.302],
["t",413.80386,146.0,"Fri",8.3,"ArialMT",0.0,"334A5D",9.678],["t",442.55671,146.0,"Sat",8.3,"ArialMT",0.0,"334A5D",12.458],
["t",471.54457,146.0,"Sun",8.3,"ArialMT",0.0,"334A5D",14.768],
["p",[[288.82143,64.4],[297.42143,64.4],[297.42143,133.0],[288.82143,133.0]],"007E80","",0.0,1.0,1.0],
["p",[[318.96429,103.6],[327.56429,103.6],[327.56429,133.0],[318.96429,133.0]],"007E80","",0.0,1.0,1.0],
["p",[[349.10714,123.2],[357.70714,123.2],[357.70714,133.0],[349.10714,133.0]],"007E80","",0.0,1.0,1.0],
["p",[[379.25,44.8],[387.85,44.8],[387.85,133.0],[379.25,133.0]],"007E80","",0.0,1.0,1.0],
["p",[[409.39286,88.9],[417.99286,88.9],[417.99286,133.0],[409.39286,133.0]],"007E80","",0.0,1.0,1.0],
["p",[[439.53571,113.4],[448.13571,113.4],[448.13571,133.0],[439.53571,133.0]],"007E80","",0.0,1.0,1.0],
["p",[[469.67857,69.3],[478.27857,69.3],[478.27857,133.0],[469.67857,133.0]],"007E80","",0.0,1.0,1.0],
["p",[[298.72143,93.8],[307.32143,93.8],[307.32143,133.0],[298.72143,133.0]],"D65B30","",0.0,1.0,1.0],
["p",[[328.86429,113.4],[337.46429,113.4],[337.46429,133.0],[328.86429,133.0]],"D65B30","",0.0,1.0,1.0],
["p",[[359.00714,118.3],[367.60714,118.3],[367.60714,133.0],[359.00714,133.0]],"D65B30","",0.0,1.0,1.0],
["p",[[389.15,74.2],[397.75,74.2],[397.75,133.0],[389.15,133.0]],"D65B30","",0.0,1.0,1.0],
["p",[[419.29286,108.5],[427.89286,108.5],[427.89286,133.0],[419.29286,133.0]],"D65B30","",0.0,1.0,1.0],
["p",[[449.43571,123.2],[458.03571,123.2],[458.03571,133.0],[449.43571,133.0]],"D65B30","",0.0,1.0,1.0],
["p",[[479.57857,98.7],[488.17857,98.7],[488.17857,133.0],[479.57857,133.0]],"D65B30","",0.0,1.0,1.0],["layer","Shared legend"],
["p",
[[210.41811,162.6],[210.41811,164.42254,1.0],[208.94065,165.9,1.0],[207.11811,165.9,1.0],[205.29557,165.9,1.0],[203.81811,164.42254,1.0],
[203.81811,162.6,1.0],[203.81811,160.77746,1.0],[205.29557,159.3,1.0],[207.11811,159.3,1.0],[208.94065,159.3,1.0],[210.41811,160.77746,1.0],
[210.41811,162.6,1.0]],
"007E80","",0.0,1.0,1.0],
["t",215.11811,165.5,"Coast",8.6,"ArialMT",0.0,"11293D",22.466],
["p",[[262.11811,159.6],[268.11811,159.6],[268.11811,165.6],[262.11811,165.6]],"D65B30","",0.0,1.0,1.0],
["t",273.11811,165.5,"Inland",8.6,"ArialMT",0.0,"11293D",23.432]],
groups:["-","Panel heading","Panel heading","Grid","Grid","Grid","Grid","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks",
"Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Coast line",
"Coast line","Coast line","Coast line","Coast line","Coast line","Coast line","Coast line","Inland line","Inland line","Inland line","Inland line",
"Inland line","Inland line","Inland line","Inland line","-","Panel heading","Panel heading","Grid","Grid","Grid","Grid","Axes and ticks",
"Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks","Axes and ticks",
"Axes and ticks","Axes and ticks","Axes and ticks","Coast bars","Coast bars","Coast bars","Coast bars","Coast bars","Coast bars","Coast bars",
"Inland bars","Inland bars","Inland bars","Inland bars","Inland bars","Inland bars","Inland bars","-","Coast key","Coast key","Inland key","Inland key"],
tags:[],
swatches:[],
p:42,t:30,i:0,layers:3};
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
        dpi=600;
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
