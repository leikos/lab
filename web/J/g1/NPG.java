
package g1;
/*</applet code="NPG" width = 600 height = 480 />
*/

import java.text.DecimalFormat;
import java.awt.*;
import java.awt.event.*;
import java.applet.*;
//import javax.swing.*;


public class NPG extends Applet implements ActionListener
{
    final int MAX_LOG_LEVEL = 3;

    final int SCALE = 8;
    final int bWidth = 4;
    final int bHeight = 4;
    
    final Color bgColor =
        Color.DARK_GRAY;
        //Color.PINK;
        //Color.YELLOW;
        //Color.WHITE;
        //Color.BLACK;

    final Color[] col = 
    {
            Color.YELLOW,
            Color.LIGHT_GRAY,
            Color.ORANGE,
            Color.WHITE,
            Color.PINK,
            Color.GRAY,
            Color.MAGENTA,
            Color.BLACK,
            Color.GREEN
            //Color.DARK_GRAY,  // overall background
            //Color.RED  // real edge
            //Color.CYAN // placement for edge
            //Color.BLUE, // too dark to see
    };

    final String SHOW_LOG = "*?";
    final String LIST = "list";
    //final String USE_HINT = "use hint";
    final String AREA = "area";
    final String GROW = "grow";
    final String SHRINK = "shrink";
    final String LINK = "link";
    final String SWAP_ENDS = "swap ends";
    final DecimalFormat df = new DecimalFormat("####.##");

    String msg = "...";
    int logLevel = 0;
    int order = 0;
    int width = 0;
    int height = 0;
    float radius;
    Pt ctr;
    int[] V;
    int[] P;
    Pt[] elb;
    FrPt[] ept;
    Chord[][] C;
    Edge[][] E;
    int Sn = 0;
    int[] S = new int[2];
    int[] Sh = { -1, -1 };
    int[] SH = { -1, -1 };
    int Hn = 0; // count on used hints
    Polygon Pg = new Polygon();
    int mptCeil = 0; // Upper bound on all mid points count

    private void getParams() {
        Rectangle BB = getBounds();
        order = Integer.parseInt(getParameter("order"));
        width = BB.width;
        height = BB.height;

        radius = Math.min(width, height);
        ctr = new Pt(width - (int) (radius) / 2, 
            height - (int) (radius) / 2);
        radius = radius / (3f * SCALE);
    }

    public void init()
    {
        //JRootPane rootPane = this.getRootPane();    
        //rootPane.putClientProperty("defeatSystemEventQueueCheck",
        // Boolean.TRUE);
    
        setLayout (new BorderLayout());
        getParams();
        msg = "" + this.hashCode() + "[" + order + "]";
    
        Panel p = new Panel();
        p.setBackground(Color.LIGHT_GRAY);
        addButton(SHOW_LOG, p);
        addButton(LIST, p);
        addButton(GROW, p);
        addButton(SHRINK, p);
        addButton(AREA, p);
        Panel p1 = new Panel();
        p1.setBackground(Color.LIGHT_GRAY);
        addButton(SWAP_ENDS, p1);
        addButton(LINK, p1);
    
        V = new int[order];
        P = new int[order];
        elb = new Pt[order];
        ept = new FrPt[order];
        C = new Chord[order][order];
        E = new Edge[order][order];
    
        setVertices(order, new Pt(0, 0), radius, 
            V, P, ept, elb, p1);
        setChords(order, C, E, ept);
        mptCeil = order;
        mptCeil += findJoins(order, C);
        linkJoins(order, C);
    
        add(p, BorderLayout.NORTH);
        add(p1, BorderLayout.SOUTH);
        setBackground(bgColor);
        findHint();
    }

    private void addButton(String label, Panel p) {
        Button btn = new Button(label);
        btn.addActionListener(this);
        p.add(btn);
    }

    private void setVertices(int order, Pt ctr, float radius,
            int[] V, int[] P, FrPt[] ept, Pt[] elb, Panel p) {
        double ai = 2 * Math.PI / (float) order;
    
        for (int i = 0; i < order; i++) {
            V[i] = i;
            P[i] = i;
            ept[i] = ptByAngle(ctr, ai * i, 1.0f, order);
            //Log.log("Pt " + i + " is " + ept[i].toString());
            FrPt elbfp = ptByAngle(ctr, ai * i, 1.1f, order);
            elb[i] = new Pt(elbfp.ix, elbfp.iy);
            Button b = new Button("" + i);
            p.add(b);
            b.addActionListener(this);
        }
    }
    
    private FrPt ptByAngle(Pt ctr, double angle, float rScale,
            int order) {
        double x = ctr.x + ( Math.cos(angle) * radius * rScale);
        double y = ctr.y + ( Math.sin(angle) * radius * rScale);
        return new FrPt(x, y, order);
    }

    private void setChords(int order, Chord[][] C, Edge[][] E, FrPt[] ept) {
        for (int i = 0; i < order; i++) {
            for (int j = i + 1; j < order; j++) {
                C[i][j] = new Chord(i, j, ept[i], ept[j]);
                C[j][i] = C[i][j];
                //Log.log("C " + C[i][j].a + "," + C[i][j].z);
                if (Math.random() < 0.5) {
                    E[i][j] = new Edge(i, j);
                    E[j][i] = E[i][j];
                }
            }
        }
    }

    private int findJoins(int order, Chord[][] C) {
        double p; // numerator
        double q; // denominator
        int ptCeil = 0; // upper bound on join count
    
        for (int i1 = 0; i1 < order; i1++) {
            for (int j1 = i1 + 2; j1 < order; j1++) {
                for (int i2 = i1 + 1; i2 < j1; i2++) {
                    for (int j2 = j1 + 1; j2 < order; j2++) {
                        Chord c1 = C[i1][j1]; //Log.log(c1.toString());
                        Chord c2 = C[i2][j2]; //Log.log(c2.toString());
                        p = c1.C * c2.B - c2.C * c1.B;
                        q = c1.A * c2.B - c2.A * c1.B;
                        if (Math.abs(q) < (1 / radius))
                            continue; // parallel lines
                        double mx = (p / q);
                        p = c1.C * c2.A - c2.C * c1.A;
                        q = c1.B * c2.A - c2.B * c1.A;
                        double my = (p / q);
                        FrPt mpt = new FrPt(mx, my, order);
                        //Log.log("mpt " + mpt.toString());
                        double mc1d2 = c1.d2(mpt);
                        double mc2d2 = c2.d2(mpt);
                        //Log.log("mc1d2 " + mc1d2);
                        //Log.log("mc2d2 " + mc2d2);
                        if (mc1d2 < c1.totD2
                                && mc2d2 < c2.totD2) {
                            mpt = c1.add(mc1d2, mpt);
                            mpt = c2.add(mc2d2, mpt);
                            ptCeil++;
                        }
                    } // j2
                } // i2
            } // j1
        } // i1
        return ptCeil;
    }

    private void linkJoins(int order, Chord[][] C) {
        FrPt curr;
        FrPt prior;
        for (int i = 0; i < order; i++) {
            for (int j = i + 1; j < order; j++) {
                Chord c = C[i][j];
                FrPt[] mptS = c.mptS();
                prior = null;
                for (int l = 0; l < mptS.length; l++) {
                    curr = (FrPt)mptS[l];
                    if (curr != null) {
                        if (prior != null && curr != null) {
                            prior.nb[j] = curr;
                            curr.nb[i] = prior;
                        }
                    prior = curr;
                    }
                }
            }
        }
    }

    public void start() { }
    
    public void stop() { }
    
    private Pt ptByScale(Pt ctr, int x, int y, double dx, double dy) {
        int x1 = ctr.x + SCALE * x + Math.round((float)dx);
        int y1 = ctr.y + SCALE * y + Math.round((float)dy);
        return new Pt(x1, y1);
    }

    public void paint(Graphics g) {
        boolean isWeak = false;
        
        //Overall bounding box
        Rectangle BB = getBounds();
        g.drawRect(BB.x, BB.y, BB.width, BB.height);
        
        Color normalColor = g.getColor();

        paintLog(g);
        paintVertices(g);
        paintChords(g);
        paintEdges(g);
        paintPolygon(g);
    
        for (int i = 0; i < order; i++) {
            int deg = 0;
            for (int j = 0; j < order; j++) {
                Edge e = E[i][j];
                if (e != null) {
                    deg++;
                }
            }
            if (deg < 2) {
                isWeak = true;
            }
        }

        if (isWeak && !msg.startsWith("Weak")) {
            msg = "Weak - " + msg;
        }
        g.setColor(Color.WHITE); // Message
        g.drawString(msg, 0, height - 40);
        g.setColor(normalColor);
    }

    public void paintLog(Graphics g) {
        g.setColor(Color.GRAY); // Log entries
        if (logLevel > 0) {
            for (int l = 0; l < 19; l++) {
                g.drawString(Log.getEntry(),
                    2, 50 + l * height / 24);
            }
        }
    }

    public void paintVertices(Graphics g) {
        Pt gept;

        g.setColor(Color.CYAN); // Vertices
        for (int i = 0; i < order; i++) {
            gept = ptByScale(ctr, ept[i].ix, ept[i].iy,
                -bWidth / 2, -bHeight / 2);
            g.drawOval(gept.x, gept.y, bWidth, bHeight);
            int dx = (ept[i].x < 0)? -65 : 20;
            gept = ptByScale(ctr, elb[i].x, elb[i].y, dx, 0);
            g.drawString(
                "" + V[i] + "(" + ept[i].ix + "," + ept[i].iy + ")", 
                gept.x, gept.y);
        }
        g.setXORMode(Color.CYAN);
        for (int h = 0; h < Sn; h++) {
            g.setColor(col[h]);
            gept = ptByScale(ctr, elb[P[S[h]]].x, elb[P[S[h]]].y,
                -bWidth, -3 * bHeight);
            g.fillRect(gept.x, gept.y, 3 * bWidth, 4 * bHeight);
        }
        g.setPaintMode(); 
    }

    public void paintEdges(Graphics g) {
        Pt gept;
        Pt gept1;

        g.setColor(Color.RED); // Actual edges
        for (int i = 0; i < order; i++) {
            for (int j = i + 1; j < order; j++) {
                Edge e = E[i][j];
                if (e == null) continue; // no edge to draw
                Chord c = C[P[e.a]][P[e.z]];
                Pt pa = new Pt(ept[P[e.a]]);
                Pt pz = new Pt(ept[P[e.z]]);
                double d = Math.sqrt(c.totD2) / 4.0;
                gept = ptByScale(ctr, pa.x, pa.y, c.A/d, c.B/d);
                gept1 = ptByScale(ctr, pz.x, pz.y, c.A/d, c.B/d);
                g.drawLine(gept.x, gept.y, gept1.x, gept1.y);
                gept = ptByScale(ctr, pa.x, pa.y, -c.A/d, -c.B/d);
                gept1 = ptByScale(ctr, pz.x, pz.y, -c.A/d, -c.B/d);
                g.drawLine(gept.x, gept.y, gept1.x, gept1.y);
            }
        }
    }

    public void paintChords(Graphics g) {
        Pt gept;
        Pt gept1;
        int k = 0; // Chords - allowed edge locations
        for (int i = 0; i < order; i++) {
            for (int j = i + 1; j < order; j++) {
                Chord c = C[i][j];
                g.setColor(Color.CYAN);
                gept = ptByScale(ctr, c.ptA.ix, c.ptA.iy, 0, 0);
                gept1 = ptByScale(ctr, c.ptZ.ix, c.ptZ.iy, 0, 0);
                g.drawLine(gept.x, gept.y, gept1.x, gept1.y);
                if (logLevel > 0) {
                    FrPt[] mptS = c.mptS();
                    for (int l = 1; l < mptS.length - 1; l++) {
                        g.setColor(col[(++k % col.length)]);
                        FrPt m = mptS[l];
                        if (m == null) continue;
                        gept = ptByScale(ctr, m.ix, m.iy,
                            -bWidth / 2, -bHeight / 2);
                        g.drawOval(gept.x, gept.y, bWidth, bHeight);
                        if (logLevel == 2) { // Middle points
                            double d = 1.05f * radius 
                                / Math.sqrt(1.0 + m.x * m.x + m.y * m.y);
                            double ai = k * 2.0 * Math.PI / 11.0;
                            gept1 = ptByScale(ctr,
                                Math.round((float)(d * m.x)),
                                Math.round((float)(d * m.y)),
                                -bWidth / 2
                                    + ((Math.sin(ai) * (k % 11 + 11))),
                                -bHeight / 2
                                    + ((Math.cos(ai) * (k % 11 + 11))));
                            g.drawString("" + makeLabel(k), // + ":" + d2,
                                gept1.x, gept1.y);
                            int dx = gept1.x - gept.x;
                            int dy = gept1.y - gept.y;
                            g.drawArc(
                                Math.min(gept1.x, gept.x)
                                    - ((dx > 0)? dx : 0), 
                                Math.min(gept1.y, gept.y)
                                    + ((dy <= 0)? dy : 0), 
                                2 * Math.abs(dx), 
                                2 * Math.abs(dy),
                                ((dx > 0)? 
                                    ((dy > 0)? 0 : 270) :
                                    ((dy > 0)? 90 : 180)
                                ),
                                90);
                        } else if (logLevel == 1) { // Neighbors
                            for (int h = 0; 
                                    m.nb.length > 2
                                    && h < m.nb.length; 
                                    h++) {
                                FrPt nb = m.nb[h];
                                if (nb != null) {
                                    int x1 = Math.round(
                                        (float)((m.x + nb.x) / 2.0));
                                    int y1 = Math.round(
                                        (float)((m.y + nb.y) / 2.0));
                                    gept1 = ptByScale(ctr, x1, y1, 0, 0);
                                    g.drawLine(gept.x, gept.y,
                                        gept1.x, gept1.y);
                                }
                            }
                        }
                    } // for (int l = 1; l < mptS.length - 1; l++) 
                } // if (logLevel > 0) 
            } // for (int j = i + 1; j < order; j++) 
        } // for (int i = 0; i < order; i++) 
    }

    public void paintPolygon(Graphics g) {
        g.setColor(Color.YELLOW); // Polygon area
        int k = 0;
        if (Pg.npoints > 2) {
            g.setXORMode(Color.RED);
            g.fillPolygon(Pg);
            for (int k0 = 0; k0 < Pg.npoints; k0++) {
                //g.setColor(col[k0 % col.length]);
                g.setColor(Color.PINK);
                g.drawString("" + makeLabel(++k),
                    Pg.xpoints[k0], Pg.ypoints[k0]);
                //Log.log(makeLabel(k) 
                    //+ "(" + Pg.xpoints[k0] + "," + Pg.ypoints[k0] + ")");
            }
            g.setPaintMode(); 
        }
    }
        
    private String makeLabel(int l) {
        byte bl = (byte) (l - 1);
        byte b26 = (byte) 26;
        byte ba = (byte) 'a';
        byte b = (byte) ((bl % b26) + (ba));
        char ch = (char) b;
        return "" + ch;
    }

    public void destroy() { }
    
    public void actionPerformed (ActionEvent e) {
        String str = e.getActionCommand();
        Log.log("===> Got [" + str + "]"); 
        if (SHOW_LOG.equals(str)) {
            logLevel = (++logLevel) % MAX_LOG_LEVEL;
            msg = "logging: " + logLevel;
        } else if (LINK.equals(str)) {
            toggleEdge();
        } else if (SWAP_ENDS.equals(str)) {
            swapEnds();
        } else if (AREA.equals(str)) {
            findHint();
        } else if (SHRINK.equals(str)) {
            useHint(0);
        } else if (GROW.equals(str)) {
            useHint(1);
        } else if (LIST.equals(str)) {
            listEdges();
        } else {
            saveVertex(str);
        }
        repaint();
    }

    private void listEdges() {
        String msg1 = " ";
        msg = "o" + order + " E " ;
        for (int i = 0; i < order; i++) {
            msg = msg + i + ":";
            msg1 = msg1 + V[i] + ":";
            for (int j = i + 1; j < order; j++) {
                if (E[V[i]][V[j]] != null) {
                    msg = msg + j + ",";
                    msg1 = msg1 + V[j] + ",";
                }
            }
            msg = msg + ";";
            msg1 = msg1 + ";";
        }
        msg = msg + msg1;
    }

    private void useHint(int hintType) {
        if (Sh[0] == -1 && hintType == 0) return;
        if (SH[0] == -1 && hintType == 1) return;
        findHint();
        if (hintType == 0) {
          S[0] = Sh[0];
          S[1] = Sh[1];
        } else {
          S[0] = SH[0];
          S[1] = SH[1];
          Log.log("SH " + SH[0] + "~" + SH[1]);
        }
        Sn = 2;
        swapEnds();
        findHint();
        Hn++;
        msg += " Used hints: " + Hn;
    }

    private void saveVertex(String str) {
        int iv = Integer.parseInt(str, 10);
        if (Sn == 2) {
            S[0] = S[1];
            S[1] = iv;
        } else {
            S[Sn++] = iv;
        }
        msg = "On " + str + " [" + Sn + "]:" + S[0] + " " + S[Sn - 1];
    }

    private void swapEnds() {
        if (Sn == 2) {
            int i = P[S[0]];
            P[S[0]] = P[S[1]];
            P[S[1]] = i;
            V[P[S[0]]] = S[0];
            V[P[S[1]]] = S[1];
            msg = "Swapped " + P[S[0]] + "~" + P[S[1]] 
                + " " + V[P[S[0]]] + "~" + V[P[S[1]]];
            //Log.log(msg);
        } else {
            msg = "No swap done!";
            //Log.log(msg);
        }
    }

    private void toggleEdge() {
        if (Sn == 2) {
            if (E[S[0]][S[1]] != null) {
                E[S[0]][S[1]] = null;
                E[S[1]][S[0]] = null;
            } else {
                E[S[0]][S[1]] = new Edge(S[0], S[1]);
                E[S[1]][S[0]] = E[S[0]][S[1]];
            }
        }
    }

    private double findArea() {
        double a = 0.0d;
        int i0 = order - 1; // starting end point index
        int i = 0; // next end point target index
        int h = 0; // inner middle point index
        int h1 = 0; // evaluation count to avoid cycles
        int h2 = 0; // evaluation count to avoid cycles
        int BIG = height * width;
        FrPt p0 = new FrPt(BIG, BIG); // First polygon point
        FrPt p1 = new FrPt(BIG, BIG); // Last polygon point
        FrPt p2 = new FrPt(BIG, BIG); // New polygon point
        FrPt curr = ept[i0]; // starting end point
        Pg = new Polygon();

        while (i <= i0) {
            for (h = i, h1 = 0; // look for lowest index target
                h1 < order 
                && (curr.nb[h] == null // non-empty neighbor on edge
                    || E[V[curr.C[h].a]][V[curr.C[h].z]] == null);
                h1++, h = ((h + 1) % order));
            //Log.log("towards i " + i + " using h " + h);
            if (h1 == order || h2++ == mptCeil * 2) {
                Log.log("Weak Polygon");
                break;
            } else {
                curr = curr.nb[h];
                p1 = p2;
                p2 = curr;
                Pt gp = ptByScale(ctr, p2.ix, p2.iy, 0, 0);
                Pg.addPoint(gp.x, gp.y);
                //Log.log("(" + p2.ix + "," + p2.iy + ")"
                    //+ "=(" + gp.x + "," + gp.y + ")"); 
                if (p1.x < BIG && p1.y < BIG) { // triangle area add
                    a = a + (double) p1.x * (double) p2.y
                        - (double) p2.x * (double) p1.y;
                } else { // save first point for final wrapping
                    p0 = p2;
                }
            }
            if (h == i  // reached end point target
                    && curr.x == ept[i].x
                    && curr.y == ept[i].y) {
                i++;
            }
        }
        if (p0.x < BIG && p0.y < BIG) { // final wrapping
            a = a + (double) p2.x * (double) p0.y
                - (double) p0.x * (double) p2.y;
        }
        return a / 2.0;
    }

    private void findHint() {
        if (Pg.npoints > 0) {
            Pg = new Polygon();
            return;
        }
        int[] S0 = S;
        int Sn0 = Sn;
        double aij;
        double am = findArea();
        double aM = am;
        double a0 = am;
        Polygon Pg0 = Pg;
        
        Sh[0] = -1;
        Sh[1] = -1;
        SH[0] = -1;
        SH[1] = -1;
        S = new int[2];
        Sn = 2;
        for (int i = 0; i < order; i++) {
            S[0] = i;
            for (int j = i + 1; j < order; j++) {
                S[1] = j;
                swapEnds();
                aij = findArea();
                if (aij < am) {
                    am = aij;
                    Sh[0] = i;
                    Sh[1] = j;
                }
                if (aij > aM) {
                    aM = aij;
                    SH[0] = i;
                    SH[1] = j;
                }
                swapEnds();
            }
        }
        msg = "Hint: Swap " + Sh[0] + "~" + Sh[1] 
            + " area: " + df.format(a0) + "->" + df.format(am)
            + " or " + SH[0] + "~" + SH[1] 
            + " area: " + df.format(a0) + "->" + df.format(aM);
        S = S0;
        Sn = Sn0;
        Pg = Pg0;
        Log.log(msg);
    }
}
