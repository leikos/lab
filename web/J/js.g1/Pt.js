
function Pt(x, y) {
  this.x = x;
  this.y = y;
}

function ptByAngle(ctr, angle, rScale) {
  var x = ctr.x + (Math.cos(angle) * radius * rScale);
  var y = ctr.y + (Math.sin(angle) * radius * rScale);
  return new FrPt(x, y);
}

function ptByScale(ctr, x, y, dx, dy) {
  var x1 = ctr.x + SCALE * x + dx;
  var y1 = ctr.y + SCALE * y + dy;
  return new FrPt(x1, y1);
}

function setVertices(order, ctr, radius,
    V, P, ept, elb) {
  var ai = 2 * Math.PI / order;

  for (i = 0; i < order; i++) {
    V[i] = i;
    P[i] = i;
    ept[i] = ptByAngle(ctr, ai * i, 1.0);
    elb[i] = ptByAngle(ctr, ai * i, 1.1);
  }
}

function swapEnds(holdPaint) {
  if (S.length == 2) {
    var i = P[S[0]];
    P[S[0]] = P[S[1]];
    P[S[1]] = i;
    V[P[S[0]]] = S[0];
    V[P[S[1]]] = S[1];
    msg = "Swapped " + P[S[0]] + "~" + P[S[1]]
      + " " + V[P[S[0]]] + "~" + V[P[S[1]]];
    if (!holdPaint) {
      updateSvg(order, E, S, ctr, C, P, ept, V, elb);
      paint();
    }
  } else {
    msg = "No swap was done!";
  }
}
