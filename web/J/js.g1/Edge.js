
function Edge(u, v) {
  this.a = Math.min(u, v);
  this.z = Math.max(u, v);
}

function toggleEdge() {
  if (S.length == 2) {
    if (E[S[0]][S[1]]) {
      removeSvgEdge(E[S[0]][S[1]]);
      E[S[0]][S[1]] = null;
      E[S[1]][S[0]] = null;
    } else {
      E[S[0]][S[1]] = new Edge(S[0], S[1]);
      E[S[1]][S[0]] = E[S[0]][S[1]];
      setSvgEdge("add", E[S[0]][S[1]], ctr, C, P, ept);
    }
    updateSvg(order, E, S, ctr, C, P, ept, V, elb);
    paint();
  }
}

function listEdges() {
  var msg1 = " ";
  msg = "o" + order + " E ";
  for (var i = 0; i < order; i++) {
    msg += i + ":";
    msg1 += V[i] + ":";
    for (var j = i + 1; j < order; j++) {
      if (E[V[i]][V[j]]) {
        msg += j + ",";
        msg1 += V[j] + ",";
      }
    }
    msg += ";";
    msg1 += ";";
  }
  msg += msg1;
  updateSvgMessage(msg);
  paint();
}
