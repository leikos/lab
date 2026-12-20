
package g1;

import java.util.ArrayList;

public class Log {
    static ArrayList/*<String>*/ buffer = new ArrayList/*<String>*/();
    static int lastIdx = -1;

    static void log(String entry) {
	buffer.add(entry);
    }

    static String getEntry() {
	if (buffer.size() == 0) {
            return "";
	}
	if (++lastIdx == buffer.size()) {
	    lastIdx = 0;
	}
	return getEntry(lastIdx);
    }

    static String getEntry(int idx) {
	return "[" + idx + "]\t" + buffer.get(idx);
    }
}

