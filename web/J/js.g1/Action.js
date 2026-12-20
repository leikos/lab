function appendHtmlElem(parentId, elemName, obj) {
  var elem = document.createElement(elemName);
  var p
  for (p in obj) {
    if (obj.hasOwnProperty(p)) {
      elem.setAttribute(p, obj[p]);
    }
  }
  if (typeof elem != "undefined") {
    document.getElementById(parentId).appendChild(elem);
  }
}

function initAction() { log(":: initAction()");
  if (!actionReady) {
    appendHtmlElem("js.NPG.panel", "input", 
      { type:"button", onclick:"showLog()", value:"*?" });
    appendHtmlElem("js.NPG.panel", "input", 
      { type:"button", onclick:"listEdges()", value:"list" });
    appendHtmlElem("js.NPG.panel", "input",
      { type:"button", onclick:"useHint(1)", value:"grow" });
    appendHtmlElem("js.NPG.panel", "input", 
      { type:"button", onclick:"useHint(0)", value:"shrink" });
    appendHtmlElem("js.NPG.panel", "input", 
      { type:"button", onclick:"toggleEdge()", value:"link" });
    appendHtmlElem("js.NPG.panel", "input", 
      { type:"button", onclick:"swapEnds()", value:"swap ends" });
    for (var i = 0; i < order; i++) {
      appendHtmlElem("js.NPG.panel", "input", 
        { type:"button", onclick:("saveVertex('" + i + "')"), value:i });
    }
    actionReady = true;
  }
}

function saveVertex(i) { // push selected vertex into the 2 vertices buffer
  var Sn = S.push(i);
  if (Sn > 2) {
    S.shift();
  }
  msg = "On " + i + " [" + S.length + "]:" + S[0] + " " + S[S.length - 1];
  paint();
  updateSvgSelection(S, ctr, elb, P);
  updateSvgMessage(msg);
}

function useHint(hintType) {
  if (Sh[0] == -1 && hintType == 0) return; // no hint to use
  if (SH[0] == -1 && hintType == 1) return; // no hint to use
  findHint();
  if (hintType == 0) {
    S[0] = Sh[0];
    S[1] = Sh[1];
  } else {
    S[0] = SH[0];
    S[1] = SH[1];
    log("SH " + SH[0] + "~" + SH[1]);
  }
  swapEnds();
  findHint();
  Hn++;
  msg += " Used hints: " + Hn;
  updateSvg(order, E, S, ctr, C, P, ept, V, elb);
  paint();
}

