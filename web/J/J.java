import java.util.Collection;
import java.util.Iterator;
import java.util.TreeMap;

public class J {
    public static void main(String args[]) {
        System.out.println("J is here!");
        int i = 0;
        TreeMap<String, Integer> T = new TreeMap<String, Integer>();
        for (String a : args) {
            System.out.println(a);
            i++;
            T.put(a, i);
        }

        Collection<Integer> c = T.values();
        Iterator<Integer> iter = c.iterator();
        while (iter.hasNext()) {
            System.out.print(" "  + iter.next());
        }
        System.out.println(" !");
    }
}
