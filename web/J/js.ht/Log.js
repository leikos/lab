var logContent = "\n" + Date();
var logContentBuffer = "\n";
var logWindow = null;
var logLine = 1;
var logWindowLineCount = 1000;

function flushLog() {
  logContent = "\n" + Date();
  logContentBuffer = "\n";
  logWindow = null;
  logLine = 1;
}

function showLog() {
/*
  logWindow = window.open('', 'logWindow', 
      'width=600,height=400,resizable=yes,scrollbars=yes');
  logWindow.close();
*/
  logWindow = window.open('', 'logWindow', 
      'width=600,height=400,resizable=yes,scrollbars=yes');
  logWindow.document.write('<html><body><pre>');
  logWindow.document.write(logContentBuffer);
  logWindow.document.write(logContent);
  logWindow.document.write('</pre></body></html>');
}

function log(text, label) {
  if ((logLine % logWindowLineCount) == 0) { //rotate buffer to control length
    logContentBuffer = logContent;
    logContent = "\n";
  }
  logContent += '\n' + logLine + '\t';  // line number
  if (text && (typeof(text) == "object")) {
    logContent += '@';
  }
  logContent += typeof(text) + '\t';    // value type
  if (label && label.toString && typeof(label.toString) == "function") {
    logContent += '"' + label.toString() + '"\t'; // label
  }
  if (text == null) { // null values
    logContent += 'NULL';
  }
  if (typeof(text) == "number" && text == 0) { // zero value
    logContent += '0';
  }
  if (typeof(text) == "boolean" && text == false) { // false value
    logContent += 'false';
  }
  if (text && text.toString && typeof(text.toString) == "function") { // format
    var token = text.toString().split("<");
    var changedText = token.join(">"); // replace < to avoid html hiding
    token = changedText.toString().split("{");
    changedText = token.join("\n{"); // break long lines for json text
    logContent += changedText;    
  }
  if (text // object size when dealing with complex JS objects
      && typeof(text.length) == "number" 
      && typeof(text) == "object"
      && (!label || label != "parentNode")) {
    logContent += '[';
    logContent += text.length;
    logContent += ']';
    //showProps(text);
  }
  logLine++;
}  

function displayDate(text, style) {
  if (!text) {
    text = " ";
  }
  text = Date() + " " + text;
  window.defaultStatus = text;
  document.getElementById("time").innerHTML = text;
  if (!style) {
    style = "plain";
  }
  document.getElementById("time").className = style;
  log(document.getElementById("time").innerHTML);
}

function showProps(a, label) { // list properties on complex JS item
  log(typeof(a),"typeof(a)");
  if (label) {
    log(label);
  }
  var pIdx = 0;
  log("\\......");
  for (v in a) {
    log("\t" + pIdx + ".\t " + v);
    if (v != "fileUpdatedDate" 
        && v != "selectionStart"
        && v != "selectionEnd"
	&& pIdx < 1040) {
      log(a[v], v);
    }
    pIdx++
  }
  log("\/......");
}

function showValue(selectObject) { // selected value from a list
  window.defaultStatus = selectObject.selectedIndex;
    alert(selectObject.options[selectObject.selectedIndex].value);
}
function getXmlChildren(nodes) {
  for (var i = 0; i < nodes.length; i++) {
    alert(nodes[i].baseName 
        + "\n" + nodes[i].nodeName
        + "\n" + nodes[i].nodeTypeString
        + "\n" + nodes[i].parsed
        + "\n" + nodes[i].hasChildNodes
        + "\n" + nodes[i].xml
        );
    var subNodes = nodes[i].childNodes;
    //alert(subNodes)
    if (subNodes) {
      getChildren(subNodes);
    }
  }
}
