
function Chord(i, j, pti, ptj ) {
  this.d2 = Chord_d2;
  this.add = Chord_add;
  this.mptS = Chord_mptS;
  this.toString = Chord_toString;
  if (i < j) {
    this.a = i;
    this.ptA = pti;
    this.z = j;
    this.ptZ = ptj;
  } else {
    this.a = j;
    this.ptA = ptj;
    this.z = i;
    this.ptZ = pti;
  }
  this.width = this.ptZ.x - this.ptA.x;
  this.height = this.ptZ.y - this.ptA.y;
  this.A = this.height;
  this.B = -this.width;
  this.C = this.A * this.ptA.x + this.B * this.ptA.y;
  this.totD2 = this.d2(this.ptZ);
  this.mptT = [];
  this.mptD2 = [];
  this.mptA = null;
  this.add(0, this.ptA);
  this.add(this.totD2, this.ptZ);
}

function Chord_toString() {
  return "{C:" + this.a + "," + this.z + ";" + this.totD2 + ";"
    + this.ptA + "~" + this.ptZ + "; "
    + this.A + "x + " + this.B + "y = " + this.C
    + "[" + this.width + "," + this.height + "]}";
}

function Chord_d2(o) {
  return this.ptA.d2(o);
}

function Chord_add(d2, m) { log(":: Chord_add()");
  log(this, "adding this");
  m.addChord(this);
  var m0 = this.mptT[d2];
  if (!m0) {
    this.mptT[d2] = m;
    this.mptD2.push(d2);
    log("added pt"); log(d2, "d2"); log(m, "m");
    return m;
  } else { log("found pt");
    for (var h = 0; h < m.C.length; h++) {
      if (m.C[h]) {
        m0.C[h] = m.C[h];
      }
    }
    return m0;
  }
}

function sortNumber(a, b) {
  return (a - b);
}

function Chord_mptS() {
  if (!this.mtpA) {
    log(this);
    log(this.mptD2.length, "mptD2.length");
    this.mptA = [];
    this.mptD2.sort(sortNumber);
    for (var i = 0; i < this.mptD2.length; i++) {
      this.mptA[i] = this.mptT[this.mptD2[i]];
      log(this.mptA[i], "mptA" + i);
    }
  }
  return this.mptA;
}

function setChords(order, C, E, ept) {
  for (var i = 0; i < order; i++) {
    C[i] = [];
    E[i] = [];
  }
  for (var i = 0; i < order; i++) {
    for (var j = i + 1; j < order; j++) {
      C[i][j] = new Chord(i, j, ept[i], ept[j]);
      C[j][i] = C[i][j];
      if (Math.random() < 0.50) {
        E[i][j] = new Edge(i, j);
        E[j][i] = E[i][j];
      }
    }
  }
}

function findJoins(order, C) {
  var p; // numerator
  var q; // denominator
  var ptCeil = 0; // upper bound on join count

  for (var i1 = 0; i1 < order; i1++) {
    for (var j1 = i1 + 2; j1 < order; j1++) {
      for (var i2 = i1 + 1; i2 < j1; i2++) {
        for (var j2 = j1 + 1; j2 < order; j2++) {
          c1 = C[i1][j1]; //Log.log(c1.toString());
          c2 = C[i2][j2]; //Log.log(c2.toString());
          p = c1.C * c2.B - c2.C * c1.B;
          q = c1.A * c2.B - c2.A * c1.B;
          if (Math.abs(q) < (1 / radius))
            continue; // parallel lines
          var mx = (p / q);
          p = c1.C * c2.A - c2.C * c1.A;
          q = c1.B * c2.A - c2.B * c1.A;
          var my = (p / q);
          var mpt = new FrPt(mx, my);
          //Log.log("mpt " + mpt.toString());
          var mc1d2 = c1.d2(mpt);
          var mc2d2 = c2.d2(mpt);
          //Log.log("mc1d2 " + mc1d2);
          //Log.log("mc2d2 " + mc2d2);
          if (mc1d2 < c1.totD2
              && mc2d2 < c2.totD2) {
            mpt = c1.add(mc1d2, mpt);
            mpt = c2.add(mc2d2, mpt);
            ptCeil++;
          }
        } // j2
      } // i2
    } // j1
  } // i1
  return ptCeil;
}

function linkJoins(order, C) { log(":: linkJoins()");
  var curr = null;
  var prior = null;
  for (var i = 0; i < order; i++) {
    for (var j = i + 1; j < order; j++) {
      var c = C[i][j];
      var mptS = c.mptS();
      log(c, "c"); log(mptS, "mptS");
      prior = null;
      for (l = 0; l < mptS.length; l++) {
        curr = mptS[l]; log(curr, "curr");
        if (curr != null) { log(prior, "prior");
          if (prior != null) {
            prior.nb[j] = curr;
            curr.nb[i] = prior;
          }
          prior = curr;
        }
      }
    }
  }
}


