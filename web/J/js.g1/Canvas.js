  var gctx; // Graphic Context to perform drawing operations
  var gcanvas; // Canvas element to draw onto

function init() { log(":: init()");
  if (gctx) return; // no need for init since there is a gctx to use
  flushLog();
  var canvasref = document.createElement('canvas');
  canvasref.setAttribute("id", "NPGcanvas");
  canvasref.setAttribute("width", width);
  canvasref.setAttribute("height", height);
  canvasref.innerHTML = "Canvas is not supported!";
  if (typeof canvasref != "undefined") {
    document.getElementById("js.NPG").appendChild(canvasref);    
  }
  gcanvas = document.getElementById("NPGcanvas");
  if (gcanvas.getContext
      && typeof(gcanvas.getContext) == "function") {
    gctx = gcanvas.getContext("2d");

    radius = Math.min(width, height);
    ctr = new Pt(width - radius / 2, height - radius / 2);
    radius = radius / (3 * SCALE);

    setVertices(order, new Pt(0,0), radius,
      V, P, ept, elb);
    setChords(order, C, E, ept);
    mptCeil = order;
    mptCeil += findJoins(order, C);
    linkJoins(order, C);
    Pg = new Polygon();
    findHint();
    initAction();
    initSvg();
  }
}
function paint() { log(":: paint()");
  init();
  if (gctx == null) return;
  gctx.fillStyle = "black";
  gctx.fillRect(0, 0, width, height); // fill black background

  paintPolygon(); // Polygon is first so as to overlay with everything else
  paintVertices();
  paintChords();
  paintEdges();
  gctx.fillStyle = "white";
  gctx.fillText(msg, 0, height - 40);
}
function paintVertices() {
  var gept;  // graphical end point (int coordinates)
  var gept1; // additional graphical end point
  for (var i = 0; i < order; i++) { // iterate over vertices
    gept = ptByScale(ctr, ept[i].x, ept[i].y, 0, 0);
    gctx.strokeStyle = "cyan";
    gctx.fillStyle = "cyan";
    gctx.beginPath(); // start a path of 'drawing' elements
    gctx.arc(gept.x, gept.y, bWidth / 2.0, 0, 2 * Math.PI);
    gctx.stroke();
    var dx = (ept[i].x < 0)? -65 : 20; // delta to offset label
    gept1 = ptByScale(ctr, elb[i].x, elb[i].y, dx, 0);
    gctx.fillText(V[i] + "(" + ept[i].ix + "," + ept[i].iy + ")",
      gept1.x, gept1.y);
  }
  for (var h = 0; h < S.length; h++) { // iterate over selection
    gctx.fillStyle = col[h]; log(col[h], "col[h]"); // color by selection order
    gept = ptByScale(ctr, elb[P[S[h]]].x, elb[P[S[h]]].y,
      -bWidth, -3 * bHeight); // offset selection highlight
    gctx.fillRect(gept.x, gept.y, 3 * bWidth, 4 * bHeight);
  }
}
function paintEdges() { log(":: paintEdges()");
  var gept;  // graphical end point (int coordinates)
  var gept1; // additional graphical end point
  gctx.strokeStyle = "red";
  for (var i = 0; i < order; i++) { // iterate over starting vertex A
    for (var j = i + 1; j < order; j++) { // iterate over end vertex Z
      var e = E[i][j]; //log("E " + i + "," + j);
      if (!e) continue; // skip if miss to find edge
      var c = C[P[e.a]][P[e.z]]; // Chord to draw edge around
      var pa = ept[P[e.a]]; // index to point A of the chord
      var pz = ept[P[e.z]]; // index to point Z of the chord
      var d = Math.sqrt(c.totD2) / 4.0; // 1/4 of chord distance
      gept = ptByScale(ctr, pa.ix, pa.iy, c.A/d, c.B/d); // one side
      gept1 = ptByScale(ctr, pz.ix, pz.iy, c.A/d, c.B/d);
      gctx.beginPath();
      gctx.moveTo(gept.x, gept.y);
      gctx.lineTo(gept1.x, gept1.y);
      gept = ptByScale(ctr, pa.ix, pa.iy, -c.A/d, -c.B/d); // other side
      gept1 = ptByScale(ctr, pz.ix, pz.iy, -c.A/d, -c.B/d);
      gctx.moveTo(gept.x, gept.y);
      gctx.lineTo(gept1.x, gept1.y);
      gctx.stroke();
    }
  }
}
function paintChords() { log(":: paintChords()");
  var gept;  // graphical end point (int coordinates)
  var gept1; // additional graphical end point
  var k = 0; // Chords - allowed edge locations
  for (var i = 0; i < order; i++) { // iterate over starting vertex A
    for (var j = i + 1; j < order; j++) { // iterate over end vertex Z
      c = C[i][j]; // Chord to draw
      gctx.beginPath();
      gctx.strokeStyle = "cyan";
      gept = ptByScale(ctr, c.ptA.ix, c.ptA.iy, 0, 0);
      gept1 = ptByScale(ctr, c.ptZ.ix, c.ptZ.iy, 0, 0);
      gctx.moveTo(gept.x, gept.y); // From A
      gctx.lineTo(gept1.x, gept1.y); // To Z
      gctx.stroke();
      if (logLevel > 0) {
        var mptS = c.mptS();
        for (var l = 1; l < mptS.length - 1; l++) {
          gctx.strokeStyle = col[(++k % col.length)]; 
          var m = mptS[l];
          if (m == null) continue;
          gept = ptByScale(ctr, m.ix, m.iy, 0, 0);
          gctx.beginPath();
          gctx.arc(gept.x, gept.y, bWidth / 2.0, 0, 2 * Math.PI);
          gctx.stroke();
          log("about to loop on nb"); log(m.nb.length, "m.nb.length");
          {
            for (var h = 0;
                m.nb.length > 2
                && h < m.nb.length;
                h++) {
              var nb = m.nb[h];
              log(h, "h"); log(nb, "nb");
              if (nb) {
                var x1 = Math.round((m.x + nb.x) / 2.0);
                var y1 = Math.round((m.y + nb.y) / 2.0);
                gept1 = ptByScale(ctr, x1, y1, 0, 0);
                gctx.beginPath();
                gctx.moveTo(gept.x, gept.y);
                gctx.lineTo(gept1.x, gept1.y);
                gctx.stroke();
              }
            }
          }  
        }
      }
//...
    }
  }
}

function paintPolygon() { log(":: paintPolygon()");
  findArea(); // prepare underlying polygon data
  var k = 0; log(Pg.npoints, "Pg.npoints"); // iterate over Pg points
  log(Pg.xpoints, "xpoints"); log(Pg.ypoints, "ypoints"); log(Pg.pts);
  if (Pg.npoints > 2) {
    gctx.beginPath();
    gctx.fillStyle = "yellow"; // for point labels
    for (var k0 = 0; k0 < Pg.npoints; k0++) { 
      gctx.lineTo(Pg.xpoints[k0], Pg.ypoints[k0]);
      gctx.fillText("" + makeLabel(k0 /*++k*/), // point label
        Pg.xpoints[k0], Pg.ypoints[k0]);
      log(makeLabel(k0 /*k*/)
        + "(" + Pg.xpoints[k0] + "," + Pg.ypoints[k0] + ")");
    }
    gctx.fillStyle = "green"; // polygon area to be green
    gctx.fill();
  }
}


function makeLabel(l) {
  var alpha = "abcdefghijklmnopqrstuvwxyz";
  var li = l % alpha.length;
  return alpha[li];
}
