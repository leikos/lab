  var gctx; // Graphic Context to perform drawing operations
  var gcanvas; // Canvas element to draw onto

function initCanvas() { log(":: initCanvas()");
  if (!gctx) {
    var canvasref = document.createElement('canvas');
    canvasref.setAttribute("id", "HashTableCanvas");
    canvasref.setAttribute("width", width);
    canvasref.setAttribute("height", height);
    canvasref.innerHTML = "Canvas is not supported!";
    if (typeof canvasref != "undefined") {
      document.getElementById("js.canvas").appendChild(canvasref);    
    }

    gcanvas = document.getElementById("HashTableCanvas");
    gctx = gcanvas.getContext("2d");
  }
}

function paintCanvas() { log(":: paintCanvas()");
  gctx.fillStyle = "white";
  gctx.fillRect(0, 0, width, height);
  gctx.strokeRect(0, 0, width, height); // StrokeStyle is black by default
  gctx.fillStyle = "black";

  paintInput(); // paint the random input list on the left
  paintTable(); // paint the table resulting from hashing the input
}

function makeLabel(text, textWidth) {
  var paddedText = ("____" + text);
  return paddedText.substr(paddedText.length - textWidth);
}

function paintInput() {
  var k = 0; // index over input entries
  for (var i = 0; k < input.length; i++) { // iterate over columns
    for (var j = 0; k < input.length && j < inputRows; j++) { // rows
      var h = HT_hash(input[k]);
      var color = col[h % col.length];  // pick color based on hash value
      gctx.fillStyle = color;
      gctx.fillText(makeLabel(input[k++], 4) + ",", // text to paint
        10 + i * 30, // horizontal offset of 10 plus 30 pixels per column
        10 + (j + Math.floor(j / 5)) * 10);  // vertical offset + 10 pix...
    }
  }
}

function paintTable() { log(ht.length, "ht.length ..");
  var k = 0; // index over hash table entries
  
  for (var i = 0; k < ht.length; i++) { // iterate over columns
    for (var j = 0; k < ht.length && j < tableRows; j++) { // rows
      gctx.fillStyle = col[k % col.length]; // color is based on hash index
      gctx.fillText(makeLabel(k, 2) + ":" + ((ht[k])? ht[k] : ""), 
        (width - (m / tableRows) * 120) + i * 120,  // offset + 120 pix...
        10 + (j + Math.floor(j / 5)) * 10); // vertical offset + 10 piz...
      k++;
    }
  }
}

