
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
