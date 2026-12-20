
package g1;

public class FrPt {
    public double x;
    public double y;
    public int ix;
    public int iy;
    public Chord[] C;
    public FrPt[] nb;

    FrPt(double x, double y) {
        this.x = x;
        this.y = y;
        this.ix = Math.round((float) x);
        this.iy = Math.round((float) y);
        this.C = null;
        this.nb = null;
    }

    FrPt(double x, double y, int order) {
        this.x = x;
        this.y = y;
        this.ix = Math.round((float) x);
        this.iy = Math.round((float) y);
        this.C = new Chord[order];
        this.nb = new FrPt[order];
    }

    public String toString() {
        return "(" + ix + "," + iy + ")";
    }

    public double d2(FrPt o) {
        double dx = o.x - (this.x);
        double dy = o.y - (this.y);
        return (dx * dx) + (dy * dy);
    }

    public void addChord(Chord c) {
        C[c.a] = c; 
        C[c.z] = c; 
    }

}

