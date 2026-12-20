  var gctx; // Graphic Context to perform drawing operations
  var gcanvas; // Canvas element to draw onto

function initCanvas() { log(":: initCanvas()");
  if (!gctx) {
    var canvasref = document.createElement('canvas');
    canvasref.setAttribute("id","RBTCanvas");
    canvasref.setAttribute("width", width);
    canvasref.setAttribute("height", height);
    canvasref.innerHTML = "Canvas is not supported!";
    if (typeof canvasref != "undefined") {
      document.getElementById("js.canvas").appendChild(canvasref);    
    }

    gcanvas = document.getElementById("RBTCanvas");
    gctx = gcanvas.getContext("2d");
  }
}

function paintCanvas() { log(":: paintCanvas()");
  gctx.fillStyle = "white";
  gctx.fillRect(0, 0, width, height);
  gctx.strokeRect(0, 0, width, height); // StrokeStyle is black by default
  gctx.fillStyle = "black";

  paintTree(rbt.root, 0, 0, width - 40);
  printTraversal(rbt, width, height);
}

function xy(x, y) {
  this.x = x;
  this.y = y;
}

function printTraversal(rbt, width, height) { log("::printTraversal()");
  var preOrder = rbt.getPreOrder(rbt.root);
  var inOrder = rbt.getInOrder(rbt.root);
  
  gctx.fillStyle = "green";
  gctx.fillText("Pr: " + preOrder.toString(), 4, 10);
  gctx.fillText("In: " + inOrder.toString(), 4, 20);

  var madeRoot = rbt.makeFromOrders(preOrder, inOrder);
  preOrder = rbt.getPreOrder(madeRoot);
  inOrder = rbt.getInOrder(madeRoot);
  
  paintTree(madeRoot, 2.5, 30, width - 10);

  gctx.fillStyle = "blue";
  gctx.fillText("Pr: " + preOrder.toString(), 4, height - 20);
  gctx.fillText("In: " + inOrder.toString(), 4, height - 10);
}
  
function paintTree(node, depth, x1, x2) { log(":: paintTree()");
  log(node, "node"); log(depth, "depth"); //log(x1, "x1"); log(x2, "x2");
  var x = 0;
  var y = 0;  
  if (node) {
    x = (x1 + x2) / 2; // right in the horizontal middle
    y = depth * 40 + 40; // locate vertically by depth
    gctx.beginPath(); // start a path of 'drawing' elements
    gctx.fillStyle = node.color; // node has its own red or black color
    gctx.arc(x, y, 4, 0, 2 * Math.PI); // circle with radius 4
    gctx.fill(); // once path is complete, proceed with drawing
    gctx.fillText(node.key, x + 4, y);

    if (node.left) {
      var xyl = paintTree(node.left, depth + 1, x1, x);
      gctx.beginPath();
      gctx.moveTo(x, y); // start next line from current node 
      gctx.lineTo(xyl.x, xyl.y); // build line to the left child node
      gctx.stroke();
    }
    if (node.right) {
      var xyr = paintTree(node.right, depth + 1, x, x2);
      gctx.beginPath();
      gctx.moveTo(x, y); // start next line from current node
      gctx.lineTo(xyr.x, xyr.y); // build line to the right child node
      gctx.stroke();
    }
    if (node == goldenNode) { // specially selected node
      gctx.beginPath();
      gctx.moveTo(x, y); // start next line from current node
      gctx.lineTo(width / 2, height); // build line to the bottom center
      gctx.stroke();
    }
    return new xy(x, y); // return (x,y) of the current node
  } else {
    return null;
  }
}
