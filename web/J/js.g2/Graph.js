
function initGraph() {
  order = 3 + Math.floor(Math.random() * 7);
  radius = 0.75 * Math.min(width, height);
  setVertices(order);
  setEdges(order);
}

function initSource(s, order) {
  for (var i = 0; i < order; i++) {
    V[i].d = BIG;
    V[i].pi = -1;
  }
  V[s].d = 0;  log(V.toString());
}

function dijkstra() {
  initSource(0, order);
  initHeap(V, order);
  while (H.length > 1) {
    var u = extractHeapMin(); log("min u " + u);
    for (var k = 0; k < V[u].e.length; k++) {
      relax(u, V[u].e[k], E[u][V[u].e[k]].w);
    }
  }
}

function relax(u, v, w) { log("relax " + u + "," + v + "," + w);
  var newKey = V[u].d + w; log("V[v].d " + V[v].d + " newKey " + newKey); 
  if (V[v].d > newKey) {
    V[v].pi = u;
    decreaseHeapKey(V, V[v].hi, newKey);
  }
}