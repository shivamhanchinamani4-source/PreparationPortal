// Subject Coding Data: Java & Enterprise
window.Coding_java = {
  "id": "java",
  "title": "Java & Enterprise",
  "icon": "coffee",
  "description": "Core Java, JVM architecture, Collections framework, Multithreading, and Exception Handling.",
  "mcqs": [
    {
      "id": "java_mcq_001",
      "topic": "Java Basics",
      "difficulty": "Easy",
      "question": "Why is Java platform-independent?",
      "options": [
        "Because of the compiler only",
        "Because byte code is executed by the JVM on any OS",
        "Because it uses pointers directly",
        "Because it is written in C"
      ],
      "answer": 1,
      "explanation": "Java compiles source code into platform-neutral Bytecode (.class), which is executed by any OS-specific Java Virtual Machine (JVM)."
    },
    {
      "id": "java_mcq_002",
      "topic": "Strings",
      "difficulty": "Easy",
      "question": "What is the difference between `String`, `StringBuilder`, and `StringBuffer`?",
      "options": [
        "String is mutable; others immutable",
        "String is immutable; StringBuffer is thread-safe; StringBuilder is not thread-safe",
        "StringBuilder is thread-safe; StringBuffer is not",
        "All are mutable and identical"
      ],
      "answer": 1,
      "explanation": "`String` is immutable. `StringBuffer` is mutable and synchronized (thread-safe). `StringBuilder` is mutable and non-synchronized (faster)."
    },
    {
      "id": "java_mcq_003",
      "topic": "OOP Concepts",
      "difficulty": "Easy",
      "question": "Can an interface in Java have concrete methods with implementations?",
      "options": [
        "No, never",
        "Yes, starting with Java 8 using `default` and `static` keywords",
        "Only private methods in Java 7",
        "Only if declared final"
      ],
      "answer": 1,
      "explanation": "Java 8 introduced `default` and `static` methods with implementations inside interfaces."
    },
    {
      "id": "java_mcq_004",
      "topic": "Exception Handling",
      "difficulty": "Easy",
      "question": "Which block is ALWAYS executed whether an exception occurs or not in Java?",
      "options": [
        "catch",
        "try",
        "finally",
        "throws"
      ],
      "answer": 2,
      "explanation": "The `finally` block always executes upon leaving the try-catch block, ensuring resource cleanup."
    },
    {
      "id": "java_mcq_005",
      "topic": "Collections",
      "difficulty": "Medium",
      "question": "What is the underlying data structure of an `ArrayList` in Java?",
      "options": [
        "Singly Linked List",
        "Dynamic Array",
        "Red-Black Tree",
        "Hash Table"
      ],
      "answer": 1,
      "explanation": "`ArrayList` is backed by a resizable dynamic array that grows by roughly 50% when capacity is exceeded."
    },
    {
      "id": "java_mcq_006",
      "topic": "Collections",
      "difficulty": "Medium",
      "question": "What does the contract between `equals()` and `hashCode()` require in Java?",
      "options": [
        "If two objects are equal by equals(), they MUST have identical hashCodes",
        "If two objects have identical hashCodes, they must be equal",
        "No relationship exists",
        "They must return booleans"
      ],
      "answer": 0,
      "explanation": "If `o1.equals(o2)` is true, `o1.hashCode() == o2.hashCode()` MUST be true."
    },
    {
      "id": "java_mcq_007",
      "topic": "Multithreading",
      "difficulty": "Medium",
      "question": "How can you create a thread in Java?",
      "options": [
        "By extending Thread class",
        "By implementing Runnable interface",
        "By implementing Callable interface",
        "All of the above"
      ],
      "answer": 3,
      "explanation": "Threads can be created by subclassing `Thread`, or implementing `Runnable` or `Callable` interfaces."
    },
    {
      "id": "java_mcq_008",
      "topic": "Multithreading",
      "difficulty": "Medium",
      "question": "What does the `synchronized` keyword do in Java?",
      "options": [
        "Prevents garbage collection",
        "Acquires an intrinsic monitor lock on an object, permitting only one thread at a time",
        "Allocates thread-local memory",
        "Stops deadlocks automatically"
      ],
      "answer": 1,
      "explanation": "`synchronized` ensures mutually exclusive execution of critical sections by acquiring the object's intrinsic monitor lock."
    },
    {
      "id": "java_mcq_009",
      "topic": "Java Basics",
      "difficulty": "Hard",
      "question": "Where are objects allocated in Java memory management?",
      "options": [
        "Stack Memory",
        "Heap Memory",
        "Method Area / Metaspace",
        "Native Register"
      ],
      "answer": 1,
      "explanation": "All Java objects are dynamically allocated on the Garbage-Collected Heap. References to them reside on the stack."
    },
    {
      "id": "java_mcq_010",
      "topic": "Java Basics",
      "difficulty": "Hard",
      "question": "What is the difference between `==` and `.equals()` when comparing two String objects in Java?",
      "options": [
        "`==` compares content, `.equals()` compares references",
        "`==` compares memory references; `.equals()` compares character sequence/content",
        "Both are identical",
        "`==` is for numbers only"
      ],
      "answer": 1,
      "explanation": "`==` tests reference equality (address in memory), whereas `String.equals()` compares actual character contents."
    },
    {
      "id": "java_mcq_011",
      "topic": "JDBC",
      "difficulty": "Hard",
      "question": "Why is `PreparedStatement` preferred over standard `Statement` in JDBC?",
      "options": [
        "Precompiled SQL avoids re-parsing and prevents SQL Injection attacks",
        "It does not need database credentials",
        "It uses less RAM",
        "It bypasses database transactions"
      ],
      "answer": 0,
      "explanation": "`PreparedStatement` is precompiled on the DB server, improving performance and escaping parameter values to prevent SQL injection."
    }
  ],
  "challenges": [
    {
      "id": "java_code_001",
      "title": "Valid Parentheses Checker",
      "difficulty": "Easy",
      "topic": "Collections & Stack",
      "problem": "Given a string `s` containing just characters '(', ')', '{', '}', '[' and ']', determine if input string is valid.",
      "sampleInput": "Input: \"{[()]}\"",
      "sampleOutput": "Output: true",
      "approach": "Push opening brackets onto a `Stack<Character>`. When a closing bracket arrives, verify stack is non-empty and top matches. If end of string is reached with empty stack, it's valid.",
      "code": "import java.util.Stack;\n\npublic class Solution {\n    public static boolean isValid(String s) {\n        Stack<Character> stack = new Stack<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '{' || c == '[') {\n                stack.push(c);\n            } else {\n                if (stack.isEmpty()) return false;\n                char top = stack.pop();\n                if (c == ')' && top != '(') return false;\n                if (c == '}' && top != '{') return false;\n                if (c == ']' && top != '[') return false;\n            }\n        }\n        return stack.isEmpty();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isValid(\"{[()]}\")); // true\n        System.out.println(isValid(\"{[(])}\")); // false\n    }\n}"
    },
    {
      "id": "java_code_002",
      "title": "LRU Cache Implementation",
      "difficulty": "Hard",
      "topic": "Collections & Design",
      "problem": "Design a data structure that follows the constraints of a Least Recently Used (LRU) Cache with get(key) and put(key, value) in O(1) time.",
      "sampleInput": "Input: capacity = 2, put(1, 1), put(2, 2), get(1), put(3, 3)",
      "sampleOutput": "Output: key 2 evicted, get(2) returns -1",
      "approach": "Use a Hash Map paired with a Doubly Linked List. The Map stores key -> Node. Move accessed node to head; evict from tail when capacity exceeded.",
      "code": "import java.util.HashMap;\nimport java.util.Map;\n\nclass LRUCache {\n    class Node {\n        int key, val;\n        Node prev, next;\n        Node(int k, int v) { key = k; val = v; }\n    }\n\n    private int capacity;\n    private Map<Integer, Node> map = new HashMap<>();\n    private Node head = new Node(0, 0), tail = new Node(0, 0);\n\n    public LRUCache(int cap) {\n        capacity = cap;\n        head.next = tail;\n        tail.prev = head;\n    }\n\n    private void remove(Node node) {\n        node.prev.next = node.next;\n        node.next.prev = node.prev;\n    }\n\n    private void insertToHead(Node node) {\n        node.next = head.next;\n        node.prev = head;\n        head.next.prev = node;\n        head.next = node;\n    }\n\n    public int get(int key) {\n        if (!map.containsKey(key)) return -1;\n        Node node = map.get(key);\n        remove(node);\n        insertToHead(node);\n        return node.val;\n    }\n\n    public void put(int key, int val) {\n        if (map.containsKey(key)) {\n            remove(map.get(key));\n        }\n        if (map.size() == capacity) {\n            map.remove(tail.prev.key);\n            remove(tail.prev);\n        }\n        Node node = new Node(key, val);\n        insertToHead(node);\n        map.put(key, node);\n    }\n}"
    }
  ]
};
