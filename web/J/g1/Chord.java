package g1;

import java.text.DecimalFormat;
//import java.util.Collection;
import java.util.Iterator;
import java.util.TreeMap;

public class Chord {
    public int a; // index to initial vertex
    public int z; // index to final vertex
    public FrPt ptA;
    public FrPt ptZ;
    public double width;
    public double height;
    public double totD2;
    public double A; // linear equation factor on x
    public double B; // linear equation factor on y
    public double C; // linear equation constant (opposite side)
    public TreeMap/*<Fr, FrPt>*/ mptT; // middle point tree
    public FrPt[] mptA; // middle point list

    public String toString() {
        DecimalFormat df = new DecimalFormat("####.##");

        return "C:" + a + "," + z + ";" + df.format(totD2) + ";"
            + ptA + "~" + ptZ + "; "
            + df.format(A) + "x + " + df.format(B) + "y = " + df.format(C)
            + "[" + df.format(width) + "," + df.format(height) + "]";
    }

    public double d2(FrPt o) {
        return ptA.d2(o);
    }

    Chord(int i, int j, FrPt pti, FrPt ptj) {
        if (i < j) {
            this.a = i;
            this.ptA = pti;
            this.z = j;
            this.ptZ = ptj;
        } else {
            this.a = j;
            this.ptA = ptj;
            this.z = i;
            this.ptZ = pti;
        }
        this.totD2 = d2(ptZ);
        this.width = ptZ.x - ptA.x;
        this.height = ptZ.y - ptA.y;
        this.A = height;
        this.B = -width;
        this.C = A * ptA.x + B * ptA.y;
        this.mptT = new TreeMap/*<Fr, FrPt>*/();
        add(0.0, ptA);
        add(totD2, ptZ);
    }

    public FrPt add(double d2, FrPt m) {
        m.addChord(this);
        FrPt m0 = (FrPt)mptT.get(new Double(d2));
        if (m0 == null) {
            mptT.put(new Double(d2), m);
            return m;
        } else {
            for (int h = 0; h < m.C.length; h++) {
                if (m.C[h] != null) {
                    m0.C[h] = m.C[h];
                }
            }
            return m0;
        }
    }
    
    public FrPt[] mptS () {
        if (mptA == null) {
            int i = 0;
            mptA = new FrPt[mptT.size()];
            Iterator/*<FrPt>*/ iter = mptT.values().iterator();
            while (iter.hasNext()) {
                mptA[i++] = (FrPt) iter.next();
            }
        }
        return mptA;
    }
}
