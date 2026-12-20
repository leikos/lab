 
function RBT() { log(":: RBT()");
  this.insert = RBT_insert;
  this.search = RBT_search;
  this.remove = RBT_remove;
  this.makeFromOrders = RBT_makeFromOrders;
  this.getPreOrder = RBT_getPreOrder;
  this.getInOrder = RBT_getInOrder;
  this.rotateKey = RBT_rotateKey;
  this.root = null;
}

function initRBT() {
  var a = [
    'A','B','C','D','E','F',
    'G','H','I','J','K','L','M',
    'N','O','P','Q','R','S','T',
    'U','V','W','X','Y','Z'
	  ];
  for (var i =0; i < a.length; i++) {
    var j = Math.floor(Math.random() * a.length);
    var b = a[j];
    a[j] = a[i];
    a[i] = b; 
  } log(a, "a");	  
  for (var i =0; i < a.length; i++) {
    rbt.insert(a[i]);	  
  }	  
}

function RBT_makeFromOrders(preOrder, inOrder) { log(":: RBT_makeFromOrders()");
  log(preOrder, "preOrder"); log(inOrder, "inOrder");
  var isLeft = true;
  var isOdd = true;
  var superNode = new RbtNode("");
  var superTrace = new NodeTrace(superNode, null);
  superTrace.lastOpen = superTrace;
  var preOrderIdx = 0;
  var inOrderIdx = 0;
  var lastOpen = superTrace;
  var newNode;
  
  while (preOrderIdx < preOrder.length) { log(preOrderIdx, "preOrderIdx");
    newNode = new RbtNode(preOrder[preOrderIdx++]);
	newNode.color = (isOdd)? "green" : "blue";
	isOdd = !isOdd;
	log(newNode, "newNode"); log(isLeft, "isLeft");
    if (isLeft) {
      lastOpen.node.left = newNode;
    } else {
      lastOpen.node.right = newNode; log(lastOpen, "lastOpen=");
      lastOpen = lastOpen.lastOpen;
	  isLeft = true;
    } log(lastOpen, "lastOpen"); log(isLeft, "isLeft");
    if (newNode.key == inOrder[inOrderIdx]) {
      isLeft = false;
      inOrderIdx++; log(inOrderIdx, "inOrderIdx");
    } log(isLeft, "isLeft");
    lastOpen = new NodeTrace(newNode, lastOpen); log(lastOpen, "new lastOpen");
    while (inOrderIdx < inOrder.length
        && lastOpen.lastOpen.node.key == inOrder[inOrderIdx]) {
      isLeft = false;
      inOrderIdx++; log(inOrderIdx, "inOrderIdx");
      lastOpen = lastOpen.lastOpen; log(lastOpen, "lastOpen-move");
    } log(isLeft, "isLeft");
  }
  return superNode.left;
}

function RBT_getPreOrder(node) { log(":: RBT_getPreOrder()");
  var order = [];
  if (node == null) {
    return order;
  } log(node, "node");
  order.push(node.key);
  return order
    .concat(RBT_getPreOrder(node.left))
	.concat(RBT_getPreOrder(node.right));
}

function RBT_getInOrder(node) { log(":: RBT_getInOrder()");
  var order = [];
  if (node == null) {
    return order;
  } log(node, "node");
  order.push(node.key);
  return RBT_getInOrder(node.left)
    .concat(order)
    .concat(RBT_getInOrder(node.right));
}

function RBT_search(key, byNode) { log(":: RBT_search()");
  log(key, "key"); log(byNode, "byNode");
  if (!byNode) { log("no match!");
    return null;
  } else {
    if (key == byNode.key) { log("matched!");
      return byNode; 
    } else { 
      var branch = (key < byNode.key)? "left" :"right"; log("go " + branch);
      return RBT_search(key, byNode[branch]);
    }
  }
}

function RBT_insert(key, newNode, byNode) { log(":: RBT_insert()");
  log(key, "key"); log(newNode, "newNode"); log(byNode, "byNode");
  if (!newNode) { //log("dreaming newNode");
    newNode = new RbtNode(key);
  }  //log(newNode, "newNode");
  if (!byNode) {
    if (!this.root) { //log("new root");
      this.root = newNode;
      RBT_insertFixup(newNode);
    } else { //log("go by root");
      RBT_insert(key, newNode, this.root);
    }
  } else {
    var branch = (key < byNode.key)? "left" : "right";
    if (!byNode[branch]) { //log("new " + branch);
      byNode[branch] = newNode;
      newNode.parent = byNode;
      RBT_insertFixup(newNode);
    } else { //log("go " + branch);
      RBT_insert(key, newNode, byNode[branch]);
    }
  }
}

function RBT_insertFixup(node) {
  while (node.parent && node.parent.color == "red") {
    var grandparentBranch = 
      (node.parent.parent.left == node.parent)? "left" : "right";
    var opposite = (grandparentBranch == "left")? "right" : "left";
    var uncleNode = node.parent.parent[opposite];
    if (uncleNode && uncleNode.color == "red") {
      node.parent.color = "black";
      uncleNode.color = "black";
      node.parent.parent.color = "red";
      node = node.parent.parent;
    } else {
      var parentBranch = (node.parent.left == node)? "left" : "right";
      if (parentBranch == opposite) {
        node = node.parent;
        RBT_rotate(node, grandparentBranch);
      }
      node.parent.color = "black";
      node.parent.parent.color = "red";
      RBT_rotate(node.parent.parent, opposite);
    }
  }
  if (rbt.root) {
    rbt.root.color = "black";
  }
}

function RBT_rotateKey(key, direction) { log(":: RBT_rotateKey()");
  log(key, "key"); log(direction, "direction");
  var mainNode = RBT_search(key, this.root);
  if (!mainNode) return;
  RBT_rotate(mainNode, direction);
  return mainNode;
}

function RBT_rotate(node, direction) { log(":: RBT_rorate");
  log(node, "node"); log(direction, "direction");
  var opposite = (direction == "right")? "left" : "right"; log(opposite);
  var parentNode = node.parent; log(parentNode, "parentNode");
  var ascendingChild = node[opposite]; log(ascendingChild, "ascending");
  if (!ascendingChild) return;
  var parentBranch = (parentNode && parentNode.left == node)?
    "left" : "right";  log(parentBranch, "parentBranch");
  ascendingChild.parent = parentNode;
  if (!parentNode) {
    rbt.root = ascendingChild;
  } else {
    parentNode[parentBranch] = ascendingChild;
  } 
  node[opposite] = ascendingChild[direction]; log(node, "node");
  if (node[opposite]) {
    node[opposite].parent = node; log(node[opposite], "opposite");
  }
  ascendingChild[direction] = node; log(ascendingChild, "ascended");
  node.parent = ascendingChild; log(node, "node");
}

function RBT_remove(key) { log(":: RBT_remove()");
  log(key, "key");
  var exitNode = RBT_search(key, this.root);
  if (!exitNode) return;
  var parentNode = exitNode.parent;
  var parentBranch = (parentNode && parentNode.left == exitNode)?
    "left" : "right";  log(parentBranch, "parentBranch");
  var childBranch = "both";
  if (!exitNode.left && !exitNode.right) {
    if (parentNode) {
      parentNode[parentBranch] = null;
    } else {
      rbt.root = null;	
    }
    childBranch = "none";
    if (exitNode.color == "black") {
      RBT_removeFixup(parentNode, parentBranch, null, "black");
    }
  }
  if (!exitNode.left &&  exitNode.right) {
	childBranch = "right";
  }
  if ( exitNode.left && !exitNode.right) {
	childBranch = "left";  
  } log(childBranch, "chilBranch");
  if (childBranch == "left" || childBranch == "right") {
    RBT_spliceOut(parentNode, exitNode, parentBranch, childBranch);
    if (exitNode.color == "black") {
      RBT_removeFixup(parentNode, parentBranch, exitNode[childBranch],
        (exitNode[childBranch])? exitNode[childBranch].color : "black");
    }
  }	  
  if (childBranch == "both") {
    var succ = exitNode.right;
    while (succ.left) {
      succ = succ.left;
    }
    exitNode.key = succ.key;
    var succParentBranch = (exitNode.right.left)? "left" : "right";
    RBT_spliceOut(succ.parent, succ, succParentBranch, "right");
    if (succ.color == "black") {
      RBT_removeFixup(succ.parent, succParentBranch, succ.right,
        (succ.right)? succ.right.color : "black");
    }
  }	  
}

function RBT_spliceOut(parentNode, exitNode, parentBranch, childBranch) {
  log(":: RBT_spliceOut"); log(parentNode, "parentNode"); log(exitNode,"exitNode");
  log(parentBranch, "parentBranch"); log(childBranch, "childBranch");
  if (exitNode[childBranch]) {
    exitNode[childBranch].parent = parentNode;
  }
  if (parentNode) {
    parentNode[parentBranch] = exitNode[childBranch];	
  } else {
    rbt.root = exitNode[childBranch];
  }
}

function RBT_removeFixup(node, direction, childNode, childColor) {
  log(":: RBT_removeFixup"); log(node, "node"); log(direction, "direction");
  log(childNode, "childNode"); log(childColor, "childColor");
  var opposite = (direction == "left")? "right" : "left";
  while (node && childColor == "black") {
    var otherChild = node[opposite];    log(otherChild, "otherChild");
    if (otherChild.color == "red") {
      otherChild.color = "black";
      node.color = "red";
      RBT_rotate(node, direction);
      otherChild = node[opposite];
    }    log(otherChild, "otherChild");
    if ((!otherChild.left || otherChild.left.color == "black") 
        && (!otherChild.right || otherChild.right.color == "black")) {
      otherChild.color = "red";
      childNode = node;
      childColor = childNode.color;
      node = node.parent;
      direction = (node && node.left == childNode)? "left" : "right";
      opposite = (direction == "left")? "right" : "left";
      log(node, "node"); log(direction, "direction");
      log(childNode, "childNode"); log(childColor, "childColor");
    } else {
      if (otherChild[direction] 
	  && (!otherChild[opposite] || otherChild[opposite].color == "black")) {
        otherChild[direction].color = "black";
        otherChild.color = "red";
        RBT_rotate(otherChild, opposite);
        otherChild = node[opposite];
      }    log(otherChild, "otherChild");
      otherChild.color = node.color;
      node.color = "black";
      otherChild[opposite].color = "black";
      RBT_rotate(node, direction);
      childNode = rbt.root;     log(childNode, "childNode");
      childColor = childNode.color;
      node = null;
    }
  }
  if (childNode) {
    childNode.color = "black";
  }
}
