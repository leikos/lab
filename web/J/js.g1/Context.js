var logLevel = 0;

var SCALE = 8; // scale to map small coordinates to big canvas pixels
var bWidth = 4; // ball (used for vertices) width
var bHeight = 4; // ball height

var width = 600; // default canvas width
var height = 440; // default canvas height
var order = 7; // graph order (i.e., number of vertices)
var mptCeil = 0; // ceiling on middle points to avoid inifinite cycles

var ctr; // reference for the graph 'circunference'
var radius; // radius for the graph 'circunference'

var V = []; // index to map to a vertex
var P = []; // index to map to a canvas point
var ept = []; // actual end (vertex) point
var elb = []; // end point label coordinates

var C = []; // actual circunference chord for all potential edge placement
var E = []; // reference to actual edge by end points

var S = []; // selected end points
var Sh = [ -1, -1 ]; // potential selection for hint in minimum direction
var SH = [ -1, -1 ]; // potential selection for hint in maximum direction
var Hn = 0; // Number of hints used so far

var Pg; // Polygon delimited by actual edges and vertices

var msg = "..."; // bottom message
var actionReady = false; // ready for action

var col = [
"yellow",
"white",
"light_gray",
"orange",
"dark_gray",
"pink",
"gray",
"magenta",
"black",
"green"
];

