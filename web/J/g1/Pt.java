
package g1;

public class Pt {
    public int x;
    public int y;

    Pt(int x, int y) {
        this.x = x;
        this.y = y;
    }

    Pt(FrPt fp) {
        this.x = fp.ix;
        this.y = fp.iy;
    }

    public int d2(Pt t) {
        int dx = t.x - this.x;
	int dy = t.y - this.y;

        return (dx * dx) + (dy * dy);
    }

    public String toString() {
	return "(" + x + "," + y + ")";
    }
}

