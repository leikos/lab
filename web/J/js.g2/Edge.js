
function Edge(u, v) {
  this.u = u;
  this.v = v;
  this.w = Math.floor(Math.random() * 10);
  this.toString = function() {
    return "edge (" + this.u + "," + this.v + ") " + this.w;
  }
  log(this.toString());
}

function setEdges(order) {
  for (var i = 0; i < order; i++) {
    E[i] = [];
    for (var j = 0; j < order; j++) {
      if (Math.random() < 0.5) {
        E[i][j] = new Edge(i, j);
	V[i].e.push(j);
      }
    }
  }
}
