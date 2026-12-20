
package g1;

public class Edge {
    public int a;
    public int z;

    Edge(int u, int v) {
        this.a = Math.min(u, v);
        this.z = Math.max(u, v);
    }
}

