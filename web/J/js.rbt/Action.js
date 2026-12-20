
function initAction() { log(":: initAction()");
  if (!actionReady) {
    document.getElementById("insert_value")
      .setAttribute("onclick","insert_value()");    
    document.getElementById("search_value")
      .setAttribute("onclick","search_value()");    
    document.getElementById("remove_value")
      .setAttribute("onclick","remove_value()");    
    document.getElementById("rotate_right")
      .setAttribute("onclick","rotate_value('right')");    
    document.getElementById("rotate_left")
      .setAttribute("onclick","rotate_value('left')");    
    document.getElementById("show_log")
      .setAttribute("onclick","showLog()");    
    actionReady = true;
    rbt = new RBT();
    initRBT();
    initCanvas();
    paintCanvas();
  }
}

function insert_value() { log(":: insert_value()");
  var newNumber = document.getElementById("new_value").value;
  log(newNumber, "newNumber"); log(rbt, "rbt");
  var N = newNumber.split(",");
  for (var i = 0; i < N.length; i++) {
    rbt.insert(N[i]);
  }
  paintCanvas();
}

function search_value() { log(":: search_value()");
  var newNumber = document.getElementById("new_value").value;
  log(new_value, "new_value"); log(rbt, "rbt");
  goldenNode = rbt.search(newNumber, rbt.root);
  paintCanvas();
}

function rotate_value(direction) { log(":: rotate_value()");
  var newNumber = document.getElementById("new_value").value;
  log(new_value, "new_value"); log(rbt, "rbt");
  goldenNode = rbt.rotateKey(newNumber, direction);
  paintCanvas();
}

function remove_value() { log(":: remove_value()");
  var newNumber = document.getElementById("new_value").value;
  log(new_value, "new_value"); log(rbt, "rbt");
  rbt.remove(newNumber);
  paintCanvas();
}
