
function initAction() { log(":: initAction()");
  if (!actionReady) {
    document.getElementById("show_log") // bind show_log with action
      .setAttribute("onclick", "showLog()");    
    actionReady = true;
    initHt(); // initiate Hash Table
    initCanvas(); // initiate drawing Canvas
    paintCanvas(); // paint Canvas contents
  }
}
