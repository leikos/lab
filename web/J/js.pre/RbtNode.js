function NodeTrace(newNode, newLastOpen) { log(":: NodeTrace()");
  log(newNode, "newNode");
  this.toString = NodeTrace_toString;
  this.node = newNode;
  this.lastOpen = newLastOpen;
}

function NodeTrace_toString() {
  return this.node.toString()
    + ((this.lastOpen)? (":" + this.lastOpen.node.toString()) : "");
}

function RbtNode(newKey) { log(":: RbtNode()");
  log(newKey, "newKey");
  this.toString = RbtNode_toString;
  this.key = newKey;
  this.color = "red";
  this.parent = null;
  this.left = null;
  this.right = null;
}

function RbtNode_toString() {
  return "{" 
    + ((this.parent)? this.parent.key : "-")
    + ":" + this.key   
    + ":" + ((this.color == "red")? "!" : "*")   
    + "," + ((this.left)? this.left.key : "-")
    + "," + ((this.right)? this.right.key : "-")
    + "}";
}
