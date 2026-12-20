
function initAction() { log(":: initAction()");
  if (!actionReady) {
    document.getElementById("show_log")
      .setAttribute("onclick","showLog()");    
    actionReady = true;
    initGraph(); // intiate graph abstract data
    dijkstra(); // run algorithm to find graph shortest path
    initCanvas(); // initiate drawing Canvas
    paintCanvas(); // paint Canvas contents
  }
}



