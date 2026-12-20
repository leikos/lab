  var svgport;
  
function initSvg() {
  svgport = document.getElementById('svgport');
//  if (!svgport || !svgport.viewport //
//     || typeof(svgport.viewport) == "undefined") return;
  svgport.setAttribute("width", width);
  svgport.setAttribute("height", height);
  appendSvgElement( svgport, "rect", 
    { id:"backgroundRect",
      style:"stroke:none; fill:black; fill-opacity: 0.8;",
      x:0, y:0, height:height, width:width });
  addSvgVertices(order, ctr, ept, V, elb);  
  addSvgChords(order, ctr, C);
  addSvgEdges(order, ctr, C, E, P, ept);
  updateSvgPolygon(Pg);
  addSvgMessage(msg);
}
function updateSvg(order, E, S, ctr, C, P, ept, V, elb) {      
  svgport = document.getElementById('svgport');
  updateSvgEdges(order, E, S[0], ctr, C, P, ept);
  updateSvgEdges(order, E, S[1], ctr, C, P, ept);
  updateSvgLabel(P[S[0]], ept, V);
  updateSvgLabel(P[S[1]], ept, V);
  updateSvgSelection(S, ctr, elb, P);
  updateSvgPolygon();
  updateSvgMessage(msg);
}      

function removeSvgElement(svgport, id) {
  var element = document.getElementById(id);
  svgport.removeChild(element);
}

function appendSvgElement(svgport, elementName, obj) {
  var element = document.createElementNS(svgport.namespaceURI, //
    elementName);
  setSvgAttributes(element, obj);
  svgport.appendChild(element);
}
function setSvgAttributes(element, obj) {
  for (var p in obj) {
    if (obj.hasOwnProperty(p)) {
      if (p === "innerText") {
	var textContent = document.createTextNode(obj[p]);
	var childElement = element.firstChild;
	if (childElement && childElement.textContent) {
	  element.removeChild(childElement);
	}
        element.appendChild(textContent);
      } else {
        element.setAttribute(p, obj[p]);
      }
    }
  }
}
function showInnerHtml(obj) {
  var msg = "";
  if (obj.firstChild && obj.firstChild.textContent) {
    msg += "textContent: " + obj.firstChild.textContent + "\n";
  }
  for (var p in obj.attributes) {
    if (obj.attributes.hasOwnProperty(p) 
        && typeof(obj.attributes[p].value) != "undefined") {
      msg += obj.attributes[p].name + ":";
      msg += obj.attributes[p].value + "\n";
    }
  }
  alert(msg);
}

function addSvgMessage(msg) {
  appendSvgElement(svgport, "text", 
    { id:"message",
      style:"stroke:none; fill:white;", onclick:"showInnerHtml(this)",
      x:0, y:height - 40, innerText:msg });    
}

function updateSvgMessage(msg) {
  var svgElement = document.getElementById("message");
  if (!svgElement) return;
  setSvgAttributes(svgElement, { innerText:msg });    
}

function addSvgVertices(order, ctr, ept, V, elb) {
  var gept;  // graphical end point (int coordinates)
  var gept1; // additional graphical end point
  for (var i = 0; i < order; i++) { // iterate over vertices
    gept = ptByScale(ctr, ept[i].x, ept[i].y, 0, 0);
    appendSvgElement(svgport, "circle", 
      { id:("v-" + i),
        style:"stroke:none; fill:cyan;", onclick:"showInnerHtml(this)",
        cx:gept.x, cy:gept.y, r:(bWidth / 2.0) });    
    var dx = (ept[i].x < 0)? -65 : 20; // delta to offset label
    gept1 = ptByScale(ctr, elb[i].x, elb[i].y, dx, 0);
    appendSvgElement(svgport, "text", 
      { id:("vlb-" + i),
        style:"stroke:none; fill:cyan;", onclick:"showInnerHtml(this)",
        x:gept1.x, y:gept1.y, 
        innerText:(V[i] + "(" + ept[i].ix + "," + ept[i].iy + ")") });    
  }
}

function updateSvgLabel(i, ept, V) {
  var svgElement = document.getElementById("vlb-" + i);
  if (!svgElement) return;
  setSvgAttributes(svgElement,
    { innerText:(V[i] + "(" + ept[i].ix + "," + ept[i].iy + ")") });    
}

function updateSvgSelection(S, ctr, elb, P) {
  var gept;  // graphical end point (int coordinates)
  var svgElement; // rectangle for selection
  for (var h = 0; h < S.length; h++) { // iterate over selection
    gept = ptByScale(ctr, elb[P[S[h]]].x, elb[P[S[h]]].y,
      -bWidth, -3 * bHeight); // offset selection highlight
    svgElement = document.getElementById("s-" + h);
    if (svgElement) { // change properties
      setSvgAttributes(svgElement,
        { style:"stroke:none; fill:" + col[h] + "; fill-opacity: 0.8;",
          x:gept.x, y:gept.y });    
    } else { // no such element found -> create it
      appendSvgElement( svgport, "rect", 
        { id:("s-" + h), onclick:"showInnerHtml(this)",
          style:"stroke:none; fill:" + col[h] + "; fill-opacity: 0.8;",
          x:gept.x, y:gept.y, width:(3 * bWidth), height:(4 * bHeight)
        });    
    }
  }
}

function addSvgChords(order, ctr, C) {
  var gept;  // graphical end point (int coordinates)
  var gept1; // additional graphical end point
  var k = 0; // Chords - allowed edge locations
  for (var i = 0; i < order; i++) { // iterate over starting vertex A
    for (var j = i + 1; j < order; j++) { // iterate over end vertex Z
      c = C[i][j]; // Chord to draw
      gept = ptByScale(ctr, c.ptA.ix, c.ptA.iy, 0, 0);
      gept1 = ptByScale(ctr, c.ptZ.ix, c.ptZ.iy, 0, 0);
      appendSvgElement( svgport, "line", 
        { id:("ch-" + i + "-" + j), onclick:"showInnerHtml(this)", 
          style:"stroke:cyan; fill:cyan;",
          x1:gept.x, y1:gept.y, x2:gept1.x, y2:gept1.y });    
    }
  }
}

function addSvgEdges(order, ctr, C, E, P, ept) {
  var gept;  // graphical end point (int coordinates)
  var gept1; // additional graphical end point
  gctx.strokeStyle = "red";
  for (var i = 0; i < order; i++) { // iterate over starting vertex A
    for (var j = i + 1; j < order; j++) { // iterate over end vertex Z
      setSvgEdge("add", E[i][j], ctr, C, P, ept);
    }
  }
}

function updateSvgEdges(order, E, a, ctr, C, P, ept) {
  for (var z = 0; z < order; z++) {
    setSvgEdge("update", E[a][z], ctr, C, P, ept);
  }
}

function removeSvgEdge(e) {
  removeSvgElement(svgport, "e-" + e.a + "-" + e.z);
  removeSvgElement(svgport, "e-" + e.z + "-" + e.a);  
}      

function setSvgEdge(action, e, ctr, C, P, ept) {
  if (!e) return;
  var c = C[P[e.a]][P[e.z]]; // Chord to draw edge around
  var pa = ept[P[e.a]]; // index to point A of the chord
  var pz = ept[P[e.z]]; // index to point Z of the chord
  var d = Math.sqrt(c.totD2) / 4.0; // 1/4 of chord distance
  var svgElement;
  var gept = ptByScale(ctr, pa.ix, pa.iy, c.A/d, c.B/d); // one side
  var gept1 = ptByScale(ctr, pz.ix, pz.iy, c.A/d, c.B/d);
  var id = ("e-" + e.a + "-" + e.z);
  if (action == "add") {
    appendSvgElement(svgport, "line", 
      { id:id, onclick:"showInnerHtml(this)", 
        style:"stroke:red; fill:none;",
        x1:gept.x, y1:gept.y, x2:gept1.x, y2:gept1.y });    
  } else {
    svgElement = document.getElementById(id);
    setSvgAttributes(svgElement,
      { x1:gept.x, y1:gept.y, x2:gept1.x, y2:gept1.y });    
  }
  gept = ptByScale(ctr, pa.ix, pa.iy, -c.A/d, -c.B/d); // other side
  gept1 = ptByScale(ctr, pz.ix, pz.iy, -c.A/d, -c.B/d);
  id = ("e-" + e.z + "-" + e.a);
  if (action == "add") {
    appendSvgElement(svgport, "line", 
      { id:id, onclick:"showInnerHtml(this)", 
        style:"stroke:red; fill:none;",
        x1:gept.x, y1:gept.y, x2:gept1.x, y2:gept1.y });    
  } else {
    svgElement = document.getElementById(id);
    setSvgAttributes(svgElement,
      { x1:gept.x, y1:gept.y, x2:gept1.x, y2:gept1.y });    
  }
}      

function updateSvgPolygon() { 
  findArea(); // prepare underlying polygon data
  var k = 0; // iterate over Pg points
  var pointList = "";
  var space = "";
  if (Pg.npoints > 2) {
    for (var k0 = 0; k0 < Pg.npoints; k0++) {
      pointList += space + Pg.xpoints[k0] + "," + Pg.ypoints[k0];
      space = " ";
    }
  } log(pointList, "pointList");
  var svgElement = document.getElementById("polygon");
  if (svgElement) {
    setSvgAttributes(svgElement, { points:pointList });    
  } else {
    appendSvgElement(svgport, "polygon", 
      { id:"polygon", onclick:"showInnerHtml(this)",
        style:"stroke:none; fill:green; fill-opacity: 0.4;",
        points:pointList });    
  }
}

