
function initHt() {
  inputSize = Math.floor((inputRows * (width / (3 * 30))) * Math.random());  
  for (var i = 0; i < inputSize; i++) {
    input[i] = Math.floor(p * Math.random());
  }
  log(input, "input");
  ht[(m - 1)] = null;
  log(ht, "ht")
  a = Math.floor(p * Math.random());
  b = Math.floor(p * Math.random());
  log(a, "a"); log(b, "b");
  
  for (var i = 0; i < inputSize; i++) {
    HT_insert(input[i]);	  
  }
  
}

function HT_hash(key) {
  return (((a * key + b) % p) % m);
}

function HT_insert(key) {
  var h = HT_hash(key);
  log("inserting " + key + " @ " + h);
  if (!ht[h]) {
    ht[h] = "" + key + ",";	  
  } else {
    ht[h] += key + ",";	  
  }
}