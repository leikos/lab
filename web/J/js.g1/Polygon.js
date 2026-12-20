
function Polygon() {
  this.addPoint = Polygon_addPoint;
  this.setSubPolygon = Polygon_setSubPolygon;
  this.xpoints = [];
  this.ypoints = [];
  this.pts = [];
  this.npoints = 0;
}

function Polygon_addPoint(p) {
  //log(":: Polygon_addPoint()"); log(p, "p");
  var gp = ptByScale(ctr, p.ix, p.iy, 0, 0);
  var i = this.npoints++; //log(this.npoints,"npoints"); 
  this.xpoints[i] = gp.x; //log(this.xpoints,"xpoints"); 
  this.ypoints[i] = gp.y; //log(this.ypoints, "ypoints");
/*  
  if (p.visited) {
    this.setSubPolygon(p);
  }
  p.visited = true;
  this.pts.push(p);
  log(this.pts, "this.pts"); log(p, "p");
*/  
}

function Polygon_setSubPolygon(p) {
  var i;
  do {
    var pj = this.pts.pop();
    pj.visited = false;
    var gp = ptByScale(ctr, pj.ix, pj.iy, 0, 0);
    i = this.npoints++;
    this.xpoints[i] = gp.x;
    this.ypoints[i] = gp.y;
  } while (this.pts.length > 0 && pj != p);
  i = this.npoints++;
  this.xpoints[i] = null;
  this.ypoints[i] = null;
}

function findArea() {
  log(":: findArea()");
  var a = 0.0;
  var i0 = order - 1; // starting end point index
  var i = 0; // next end point target index
  var h = 0; // inner middle point index
  var h1 = 0; // evaluation count to avoid cycles
  var h2 = 0; // evaluation count to avoid cycles
  var BIG = height * width;
  var p0 = new FrPt(BIG, BIG); // First polygon point
  var p1 = new FrPt(BIG, BIG); // Last polygon point
  var p2 = new FrPt(BIG, BIG); // New polygon point
  var curr = ept[i0]; // starting end point
  Pg = new Polygon();
  log(Pg);
  while (i <= i0) {
    for (var h = i, h1 = 0; // look for lowest index target
      h1 < order
      && (curr.nb[h] == null // non-empty neighbor on edge
        || E[V[curr.C[h].a]][V[curr.C[h].z]] == null);
      h1++, h = ((h + 1) % order));
    log("towards i " + i + " using h " + h);
    if (h1 == order || h2++ == mptCeil * 2) {
      log("Weak Polygon");
      break;
    } else {
      curr = curr.nb[h];
      p1 = p2;
      p2 = curr;
      Pg.addPoint(p2);
      log("(" + p2.ix + "," + p2.iy + ")");
      if (p1.x < BIG && p1.y < BIG) { // triangle area add
        a = a +  p1.x * p2.y
          - p2.x * p1.y;
      } else { // save first point for final wrapping
        p0 = p2;
      }
    }
    if (h == i  // reached end point target
        && curr.x == ept[i].x
        && curr.y == ept[i].y) {
      i++;
    }
  }
  if (p0.x < BIG && p0.y < BIG) { // final wrapping
    a = a + p2.x * p0.y
      - p0.x * p2.y;
    Pg.addPoint(p0);
    //Pg.setSubPolygon(null);
  }
  return a / 2.0;
}

function findHint() {
  //if (Pg.npoints > 0) {
    //Pg = new Polygon();
    //return;
  //}
  var S0 = S;
  var aij;
  var am = findArea();
  var aM = am;
  var a0 = am;
  var Pg0 = Pg;

  Sh = [ -1, -1 ];
  SH = [ -1, -1 ];
  S = [ -1, -1 ];
  for (var i = 0; i < order; i++) {
    S[0] = i;
    for (var j = i + 1; j < order; j++) {
      S[1] = j;
      swapEnds(true);
      aij = findArea();
      if (aij < am) {
        am = aij;
        Sh[0] = i;
        Sh[1] = j;
      }
      if (aij > aM) {
        aM = aij;
        SH[0] = i;
        SH[1] = j;
      }
      swapEnds(true);
    }
  }
  msg = "Hint: Swap " + Sh[0] + "~" + Sh[1]
    + " area: " + a0 + "->" + am
    + " or " + SH[0] + "~" + SH[1]
    + " area: " + a0 + "->" + aM;
  S = S0;
  Pg = Pg0;
  log(msg);
}

