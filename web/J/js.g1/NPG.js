function loadjscssfile(filename, filetype){ // helper to load other JS scripts
//alert("loading " + filename);
  if (filetype == "js"){ //if filename is a external JavaScript file
    var fileref = document.createElement('script');
    fileref.setAttribute("type","text/javascript");
    fileref.setAttribute("src", filename);
  } else if (filetype == "css"){ //if filename is an external CSS file
    var fileref = document.createElement("link");
    fileref.setAttribute("rel", "stylesheet");
    fileref.setAttribute("type", "text/css");
    fileref.setAttribute("href", filename);
  }
  if (typeof fileref != "undefined") {
    document.getElementsByTagName("head")[0].appendChild(fileref);    
  }
}

loadjscssfile("js.g1/Log.js", "js");
loadjscssfile("js.g1/Context.js", "js");
loadjscssfile("js.g1/Action.js", "js");
loadjscssfile("js.g1/Canvas.js", "js");
loadjscssfile("js.g1/SVG.js", "js");
loadjscssfile("js.g1/Pt.js", "js");
loadjscssfile("js.g1/FrPt.js", "js");
loadjscssfile("js.g1/Chord.js", "js");
loadjscssfile("js.g1/Edge.js", "js");
loadjscssfile("js.g1/Polygon.js", "js");

