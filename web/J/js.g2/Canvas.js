  var gctx; // Graphic Context to perform drawing operations
  var gcanvas; // Canvas element to draw onto

function initCanvas() { log(":: initCanvas()");
  if (!gctx) {
    var canvasref = document.createElement('canvas');
    canvasref.setAttribute("id", "SPGCanvas");
    canvasref.setAttribute("width", width);
    canvasref.setAttribute("height", height);
    canvasref.innerHTML = "Canvas is not supported!";
    if (typeof canvasref != "undefined") {
      document.getElementById("js.canvas").appendChild(canvasref);    
    }

    gcanvas = document.getElementById("SPGCanvas");
    gctx = gcanvas.getContext("2d");
  }
}

function paintCanvas() { log(":: paintCanvas()");
  gctx.fillStyle = "white";
  gctx.fillRect(0, 0, width, height);
  gctx.strokeRect(0, 0, width, height); // StrokeStyle is black by default
  gctx.fillStyle = "black";

  paintVertices();
  paintEdges();
}

var alpha = "abcdefghijklmnopqrstuvwxyz";

function makeLabel(i) {
  return alpha.charAt(i);
}

function paintVertices() {
  for (var i = 0; i < order; i++) { //iterate over vertices
    gctx.fillStyle = col[i % col.length]; // color based on vertex index
    gctx.beginPath(); // start a path of 'drawing' elements
    gctx.arc(V[i].x, V[i].y, 4, // center (x,y) and radius
      0, 2 * Math.PI); // start angle 0, end angle 2PI gives full circle
    gctx.fill(); // once path is complete, proceed with drawing
    gctx.fillText(makeLabel(i) + ":" + (V[i].d? V[i].d : "0"), 
      10 + V[i].x, 10 + V[i].y);      
  }
}

function paintEdges() {
  for (var i = 0; i < order; i++) { // iterate over source vertices
    var ilb = makeLabel(i); // source vertex label
    gctx.fillStyle = col[i % col.length]; // color based on source v
    gctx.strokeStyle = col[i % col.length];
    gctx.fillText(ilb + ":", // source vertex label on the right
      (width + radius) / 2 - 10, V[i].y); 
    gctx.fillText((V[i].pi == -1)? " " : makeLabel(V[i].pi), // predecessor
      (width + radius) / 2 - 10, V[i].y + 10); // is just 10pix below
    for (var j = 0; j < order; j++) { // iterate over destination vertices
      if (!E[i][j]) continue; // skip if there is no edge (i,j)
      var x1 = (V[i].x + V[j].x) / 2; // center of edge arc
      var y1 = (V[i].y + V[j].y) / 2; 
      var jlb = makeLabel(j); // destination vertex label
      gctx.beginPath(); // start a path of 'drawing' elements
      gctx.fillText(jlb, // destination vertex label on the right
        (width + radius) / 2 + j * 10, V[i].y);      
      gctx.fillText(E[i][j].w, // w (weight) is the edge capacity
        (width + radius) / 2 + j * 10, V[i].y + 10); // is just 10pix below
      if (i == j) { // self-loop
        gctx.arc(x1 + 8, y1 - 8, 4, // (8,-8) pix apart with radius 4
          -1 * Math.PI, Math.PI / 2);
        gctx.fillRect(V[j].x - 1, V[i].y - 1, 3, 3); // square 3pix side
      } else if (i < j) { // forward edge
        gctx.arc(x1, y1, sq2 * (x1 - V[i].x), // radius = sqrt(2) * delta x
          -3 * Math.PI / 4,      Math.PI / 4);
        gctx.fillRect(V[j].x, V[i].y, 3, 3);      
      } else { // backward edge
        gctx.arc(x1, y1, sq2 * (x1 - V[j].x), // radius = sqrt(2) * delta x
          Math.PI / 4, -3 * Math.PI / 4);
        gctx.fillRect(V[j].x - 2, V[i].y - 2, 3, 3);      
      }
      gctx.stroke(); // proceed with paiting once the path is complete
    }
  }
}

function ptOnLine(order, i) {
  var x = (height - radius) / 2 + i * (radius) / order;
  var y = (height - radius) / 2 + i * (radius) / order;
  return new Pt(x, y);
}

