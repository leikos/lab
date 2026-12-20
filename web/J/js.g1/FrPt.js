var FrPtU = [];

function FrPt(x, y) {
  this.addChord = FrPt_addChord;
  this.toString = FrPt_toString;
  this.d2 = FrPt_d2;
  this.x = x;
  this.y = y;
  this.ix = Math.round(x);
  this.iy = Math.round(y);
  this.C = [];
  this.nb = [];
  this.visited = false;
  FrPtU[this.toString()] = this;
}

function FrPt_toString() {
  return "(" + this.x + "," + this.y + ")"
    + ((this.visited)? "y" : "n");
}

function FrPt_d2(o) {
  var dx = o.x - this.x;
  var dy = o.y - this.y;
  return (dx * dx) + (dy * dy);
}

function FrPt_addChord(c) { log(this, ":: FrPt_addChord() adding to ");
  log(c);
  this.C[c.a] = c;
  this.C[c.z] = c;
  log(this.C.length, "C.length"); log(this.C, "C");
}
