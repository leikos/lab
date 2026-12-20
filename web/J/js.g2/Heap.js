
function initHeap(V, order) { log(":: initHeap()");
  for (var i = 0; i < order; i++) {
    H[i + 1] = i;
    V[i].hi = i + 1;
  } log(V.toString());   log(H.toString());
  for (var i = Math.floor(order / 2); i > 0; i--) {
    heapify(V, i);
  } log(H.toString());
}

function heapify(V, i) { 
  var l = 2 * i;
  var r = l + 1;
  var t; log(":: heapify()" + i + " " + l + " " + r);
  var min = (l < H.length && V[H[l]].d < V[H[i]].d)? l : i;
      min = (r < H.length && V[H[r]].d < V[H[min]].d)? r : min;
  if (min != i) {
    t = H[min];
    H[min] = H[i];
    H[i] = t;
    V[H[min]].hi = min;
    V[H[i]].hi = i;
    heapify(V, min);
  }
}

function extractHeapMin() {
  if (H.length == 1) return null;
  var min = H[1];
  V[min].hi = 0;
  H[1] = H[H.length - 1];
  V[H[1]].hi = 1;
  H.pop();
  heapify(V, 1);
  log(V.toString());
  log(H.toString());
  return min;
}

function decreaseHeapKey(V, i, key) { log(":: decreaseHeapKey()");
  log("i:key " + i + ":" + key);
  var t;
  var Pi;
  if (key >= V[H[i]].d) return;
  V[H[i]].d = key;
  while (i > 1 && V[H[Math.floor(i / 2)]].d > V[H[i]].d) {
    Pi = Math.floor(i / 2);
    t = H[Pi];
    H[Pi] = H[i];
    H[i] = t;
    V[H[Pi]].hi = Pi;
    V[H[i]].hi = i;
    i = Pi;
  } log(V.toString()); log(H.toString());
}

