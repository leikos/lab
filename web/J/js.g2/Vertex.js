
function Vertex(i, x, y) {
  this.id = i;
  this.x = x;
  this.y = y;
  this.d = -1;
  this.pi = -1;
  this.hi = 0;
  this.e = [];
  this.toString = function() {
    return "vertex i,hi,d,pi " + this.id + "," + this.hi 
      + "," + this.d + "," + this.pi + " " + this.e.toString() + "\n";
  }
  log(this.toString());  
}

function Pt(x, y) {
  this.x = x;
  this.y = y;
}

function setVertices(order) {
  for (var i = 0; i < order; i++) {
    var p = ptOnLine(order, i);
    V[i] = new Vertex(i, p.x, p.y);
  }
}
