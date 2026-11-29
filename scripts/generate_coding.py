# -*- coding: utf-8 -*-
"""
Script to generate Subject-Wise Coding Question Bank:
C, C++, Java, Python, DBMS, Additional CSE Subjects, SQL Practice.
Includes both MCQs and Programming Challenges with sample inputs, outputs, solutions.
"""
import json
import os

coding_subjects = {}

def create_subject(sub_key, title, icon, description):
    coding_subjects[sub_key] = {
        "id": sub_key,
        "title": title,
        "icon": icon,
        "description": description,
        "mcqs": [],
        "challenges": []
    }

def add_mcq(sub_key, topic, difficulty, question, options, answer_idx, explanation):
    mid = len(coding_subjects[sub_key]["mcqs"]) + 1
    coding_subjects[sub_key]["mcqs"].append({
        "id": f"{sub_key}_mcq_{mid:03d}",
        "topic": topic,
        "difficulty": difficulty,
        "question": question,
        "options": options,
        "answer": answer_idx,
        "explanation": explanation
    })

def add_challenge(sub_key, title, difficulty, topic, problem, sample_in, sample_out, approach, code_snippet):
    cid = len(coding_subjects[sub_key]["challenges"]) + 1
    coding_subjects[sub_key]["challenges"].append({
        "id": f"{sub_key}_code_{cid:03d}",
        "title": title,
        "difficulty": difficulty,
        "topic": topic,
        "problem": problem,
        "sampleInput": sample_in,
        "sampleOutput": sample_out,
        "approach": approach,
        "code": code_snippet
    })

# ==========================================
# 1. C PROGRAMMING
# ==========================================
create_subject("c_programming", "C Programming", "code", "Master foundational procedural programming, memory management, pointers, and structs.")

# MCQs
add_mcq("c_programming", "Basics and Data Types", "Easy", "What is the size of an 'int' data type on a standard 32-bit/64-bit GCC compiler?", ["2 bytes", "4 bytes", "8 bytes", "Depends strictly on RAM"], 1, "In standard 32-bit and 64-bit GCC compilers (ILP32/LP64 models), the size of an int is 4 bytes (32 bits).")
add_mcq("c_programming", "Operators", "Easy", "What is the output of `printf(\"%d\", 5 + 2 * 3);`?", ["21", "11", "16", "15"], 1, "Multiplication has higher precedence than addition: 2 * 3 = 6; 5 + 6 = 11.")
add_mcq("c_programming", "Conditional Statements", "Easy", "Which of the following data types cannot be used in a C `switch` statement expression?", ["int", "char", "enum", "float"], 3, "In C, `switch` case expressions only evaluate integer or enumeration types. Float and double are illegal.")
add_mcq("c_programming", "Loops", "Easy", "What is the minimum number of times a `do-while` loop executes?", ["0", "1", "2", "Infinite"], 1, "A `do-while` loop evaluates its condition at the end (exit-controlled), so its body executes at least once.")
add_mcq("c_programming", "Arrays", "Easy", "In C, what is the index of the first element in an array?", ["-1", "0", "1", "Undefined"], 1, "C uses zero-based indexing; the initial element is at index 0.")
add_mcq("c_programming", "Strings", "Easy", "Which character automatically terminates strings in C?", ["\\n", "\\0", "\\t", "$"], 1, "In C, strings are null-terminated arrays of characters terminated by '\\0' (ASCII 0).")
add_mcq("c_programming", "Functions", "Medium", "What happens when a function without a return statement is declared with return type `int` in C?", ["Compile time error", "Returns garbage value or undefined behaviour", "Returns 0 by default", "Runtime exception"], 1, "In C, failing to return a value from a non-void function results in undefined behavior (often a garbage value in the return register).")
add_mcq("c_programming", "Pointers", "Medium", "What does `int *ptr = NULL;` mean?", ["ptr points to memory address 0", "ptr points to address 1", "ptr points to a random address", "Syntax error"], 0, "A null pointer in C typically points to virtual memory address 0, signifying it points to no valid memory location.")
add_mcq("c_programming", "Pointers", "Medium", "If `int arr[5] = {10, 20, 30, 40, 50};`, what is `*(arr + 2)`?", ["10", "20", "30", "40"], 2, "Array name `arr` decays to pointer to its first element. `*(arr + 2)` dereferences element at index 2, which is 30.")
add_mcq("c_programming", "Structures", "Medium", "What is the difference between `struct` and `union` in C?", ["struct cannot hold pointers", "union allocates memory equal to the sum of all members", "union allocates memory equal to its largest member", "struct members share memory"], 2, "In a `union`, all members share the same memory location, so the total size equals the size of its largest member.")
add_mcq("c_programming", "Recursion", "Medium", "What is the outcome of a recursive function that lacks a base case?", ["Infinite compilation", "Stack Overflow runtime error", "Returns 0", "Automatic memory reallocation"], 1, "Without a base case, recursion pushes frames onto the call stack continuously until stack memory is exhausted (Stack Overflow).")
add_mcq("c_programming", "Pointers", "Hard", "What does the declaration `int (*fp)(int, int);` define?", ["A function returning an array of pointers", "A pointer to a function taking two ints and returning an int", "A pointer to an int variable", "An array of function calls"], 1, "Parentheses around `*fp` bind it as a pointer. It declares `fp` as a pointer to a function accepting two integer arguments and returning an integer.")
add_mcq("c_programming", "Basics and Data Types", "Hard", "What is the output of `printf(\"%d\", sizeof('a'));` in standard C?", ["1", "4", "2", "8"], 1, "In standard C, character literals like 'a' are of type `int`, so `sizeof('a')` is equivalent to `sizeof(int)`, which is 4 bytes.")
add_mcq("c_programming", "Pointers", "Hard", "What is a 'dangling pointer' in C?", ["A pointer initialized to NULL", "A pointer that points to a deallocated/freed memory location", "A pointer that points to another pointer", "A void pointer"], 1, "A dangling pointer arises when an allocated memory block is freed (`free(ptr)`) without resetting `ptr` to `NULL`.")
add_mcq("c_programming", "Operators", "Hard", "What is the value of `x` after: `int a=5; int x = a++ + ++a;`?", ["10", "12", "11", "Undefined Behavior in C standard"], 3, "Modifying variable `a` multiple times between sequence points causes Undefined Behavior in ANSI C.")

# Challenges
add_challenge("c_programming", "Reverse a String in Place", "Easy", "Strings",
"Write a C program that reverses a null-terminated string in place without allocating a second array.",
"Input: \"placement\"", "Output: \"tnemecalp\"",
"Use two pointers (or indices): one at start (0) and one at end (strlen - 1). Swap characters moving inwards until start >= end.",
"""#include <stdio.h>
#include <string.h>

void reverseString(char str[]) {
    int left = 0;
    int right = strlen(str) - 1;
    while (left < right) {
        char temp = str[left];
        str[left] = str[right];
        str[right] = temp;
        left++;
        right--;
    }
}

int main() {
    char s[] = "placement";
    reverseString(s);
    printf("Reversed: %s\\n", s);
    return 0;
}""")

add_challenge("c_programming", "Check Palindrome Number", "Easy", "Basics and Loops",
"Given an integer N, return 1 if it is a palindrome, or 0 otherwise without using string conversions.",
"Input: 1221", "Output: 1 (Palindrome)",
"Extract digits using modulo 10 and construct the reversed integer. Compare reversed with original.",
"""#include <stdio.h>

int isPalindrome(int n) {
    if (n < 0) return 0;
    int original = n;
    long reversed = 0;
    while (n > 0) {
        reversed = (reversed * 10) + (n % 10);
        n /= 10;
    }
    return original == reversed;
}

int main() {
    int num = 1221;
    if (isPalindrome(num)) printf("%d is Palindrome\\n", num);
    else printf("%d is Not Palindrome\\n", num);
    return 0;
}""")

add_challenge("c_programming", "Dynamic Matrix Multiplication", "Medium", "Pointers and Arrays",
"Allocate two 2D matrices dynamically using `malloc` and compute their matrix product.",
"Input: 2x2 Matrix A and B", "Output: 2x2 Product Matrix C",
"Verify columns of A match rows of B. Allocate rows using pointers to pointers (`int**`). Compute C[i][j] = sum(A[i][k] * B[k][j]).",
"""#include <stdio.h>
#include <stdlib.h>

int main() {
    int r1 = 2, c1 = 2, r2 = 2, c2 = 2;
    int A[2][2] = {{1, 2}, {3, 4}};
    int B[2][2] = {{5, 6}, {7, 8}};
    int C[2][2] = {0};

    for (int i = 0; i < r1; i++) {
        for (int j = 0; j < c2; j++) {
            for (int k = 0; k < c1; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    printf("Product Matrix:\\n");
    for (int i = 0; i < r1; i++) {
        for (int j = 0; j < c2; j++) {
            printf("%d ", C[i][j]);
        }
        printf("\\n");
    }
    return 0;
}""")


# ==========================================
# 2. C++ PROGRAMMING
# ==========================================
create_subject("cpp", "C++ & OOP", "layers", "Object-Oriented Programming, Polymorphism, Virtual Functions, and Standard Template Library (STL).")

add_mcq("cpp", "OOP Concepts", "Easy", "Which pillar of OOP binds data and functions together into a single unit?", ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"], 2, "Encapsulation is the bundling of data and the methods that operate on that data into a single unit (class).")
add_mcq("cpp", "Constructors", "Easy", "What is the return type of a constructor in C++?", ["void", "int", "No return type", "Object reference"], 2, "Constructors in C++ do not have any return type, not even void.")
add_mcq("cpp", "Polymorphism", "Easy", "Which keyword is used to achieve runtime polymorphism in C++?", ["static", "virtual", "friend", "inline"], 1, "Declaring a member function `virtual` enables dynamic dispatch via the virtual method table (vtable).")
add_mcq("cpp", "Inheritance", "Easy", "Which type of inheritance occurs when a derived class inherits from multiple base classes?", ["Single", "Multilevel", "Multiple", "Hierarchical"], 2, "Multiple inheritance occurs when one class inherits directly from more than one base class.")
add_mcq("cpp", "STL", "Easy", "Which STL container guarantees O(1) average time complexity for insertions and lookups?", ["std::vector", "std::map", "std::unordered_map", "std::list"], 2, "`std::unordered_map` is implemented as a hash table, providing O(1) average time complexity.")
add_mcq("cpp", "Classes and Objects", "Medium", "What is the size of an empty class in C++?", ["0 bytes", "1 byte", "4 bytes", "Compiler error"], 1, "To ensure that two distinct objects have different memory addresses, an empty class has a size of 1 byte in C++.")
add_mcq("cpp", "Polymorphism", "Medium", "What problem arises when two base classes share a common ancestor in multiple inheritance?", ["Liskov problem", "Diamond Problem", "Deadlock", "Memory leak"], 1, "The Diamond Problem occurs when a class inherits from two classes that both inherit from one common base class. Solved using `virtual base class`.")
add_mcq("cpp", "Constructors", "Medium", "When is the Copy Constructor called in C++?", ["When an object is initialized with another existing object", "When an object is passed by value to a function", "When an object is returned by value from a function", "All of the above"], 3, "The copy constructor is invoked whenever a new object is initialized as a copy of an existing object, passed by value, or returned by value.")
add_mcq("cpp", "STL", "Medium", "What is the underlying data structure of `std::map` in C++?", ["Hash Table", "Red-Black Tree", "Binary Heap", "Doubly Linked List"], 1, "In standard C++ implementations, `std::map` and `std::set` are implemented as self-balancing Red-Black Trees (O(log N)).")
add_mcq("cpp", "Function Overloading", "Medium", "Can two functions in C++ be overloaded solely on the basis of return type?", ["Yes", "No", "Only if static", "Only if inline"], 1, "No. Function overloading in C++ requires a difference in parameter count, parameter types, or ordering. Return type alone is insufficient.")
add_mcq("cpp", "Polymorphism", "Hard", "Why should a base class destructor always be declared `virtual` if derived objects are deleted via base pointers?", ["To increase execution speed", "To prevent memory leaks by ensuring the derived destructor is invoked", "To allow multiple constructors", "C++ compiler enforces it"], 1, "Without a virtual destructor, deleting a derived object via a base pointer only invokes the base destructor, leaking derived resources.")
add_mcq("cpp", "STL", "Hard", "What is iterator invalidation in `std::vector` when `push_back()` causes a reallocation?", ["Only end() is invalidated", "All existing iterators and references are invalidated", "No iterators are invalidated", "Only begin() is invalidated"], 1, "When `vector` capacity is exceeded, memory is reallocated and elements are moved, invalidating ALL preexisting iterators and references.")
add_mcq("cpp", "OOP Concepts", "Hard", "What does the keyword `mutable` signify when applied to a class member variable?", ["It can be modified even within a `const` member function", "It is stored in read-only memory", "It cannot be inherited", "It is thread-safe"], 0, "`mutable` allows a member variable to be altered even if the containing object is `const` or inside a `const` member function.")

add_challenge("cpp", "Two Sum with std::unordered_map", "Easy", "STL",
"Given an array of integers nums and an integer target, return indices of two numbers that add up to target in O(N) time.",
"Input: nums = [2, 7, 11, 15], target = 9", "Output: [0, 1]",
"Iterate through nums. For each element x, check if (target - x) exists in the hash map. If yes, return indices; otherwise insert x with its index.",
"""#include <iostream>
#include <vector>
#include <unordered_map>

std::vector<int> twoSum(const std::vector<int>& nums, int target) {
    std::unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int complement = target - nums[i];
        if (seen.find(complement) != seen.end()) {
            return {seen[complement], i};
        }
        seen[nums[i]] = i;
    }
    return {};
}

int main() {
    std::vector<int> nums = {2, 7, 11, 15};
    int target = 9;
    std::vector<int> res = twoSum(nums, target);
    std::cout << "Indices: [" << res[0] << ", " << res[1] << "]\\n";
    return 0;
}""")

add_challenge("cpp", "Custom String Class with Deep Copy", "Medium", "OOP & Rule of Three",
"Implement a simple CustomString class managing dynamic char buffer, demonstrating copy constructor and destructor.",
"Input: CustomString s1(\"Placement\"); CustomString s2 = s1;", "Output: s1 and s2 have identical content but separate heap buffers.",
"Allocate `new char[len + 1]` in constructor. In copy constructor, allocate new buffer and `strcpy` so modifications to one don't affect the other.",
"""#include <iostream>
#include <cstring>

class CustomString {
private:
    char* data;
public:
    CustomString(const char* str = "") {
        data = new char[strlen(str) + 1];
        strcpy(data, str);
    }
    // Deep Copy Constructor
    CustomString(const CustomString& other) {
        data = new char[strlen(other.data) + 1];
        strcpy(data, other.data);
    }
    ~CustomString() {
        delete[] data;
    }
    void print() const {
        std::cout << data << std::endl;
    }
};

int main() {
    CustomString a("Hello Placement");
    CustomString b = a; // invokes deep copy
    a.print();
    b.print();
    return 0;
}""")


# ==========================================
# 3. JAVA PROGRAMMING
# ==========================================
create_subject("java", "Java & Enterprise", "coffee", "Core Java, JVM architecture, Collections framework, Multithreading, and Exception Handling.")

add_mcq("java", "Java Basics", "Easy", "Why is Java platform-independent?", ["Because of the compiler only", "Because byte code is executed by the JVM on any OS", "Because it uses pointers directly", "Because it is written in C"], 1, "Java compiles source code into platform-neutral Bytecode (.class), which is executed by any OS-specific Java Virtual Machine (JVM).")
add_mcq("java", "Strings", "Easy", "What is the difference between `String`, `StringBuilder`, and `StringBuffer`?", ["String is mutable; others immutable", "String is immutable; StringBuffer is thread-safe; StringBuilder is not thread-safe", "StringBuilder is thread-safe; StringBuffer is not", "All are mutable and identical"], 1, "`String` is immutable. `StringBuffer` is mutable and synchronized (thread-safe). `StringBuilder` is mutable and non-synchronized (faster).")
add_mcq("java", "OOP Concepts", "Easy", "Can an interface in Java have concrete methods with implementations?", ["No, never", "Yes, starting with Java 8 using `default` and `static` keywords", "Only private methods in Java 7", "Only if declared final"], 1, "Java 8 introduced `default` and `static` methods with implementations inside interfaces.")
add_mcq("java", "Exception Handling", "Easy", "Which block is ALWAYS executed whether an exception occurs or not in Java?", ["catch", "try", "finally", "throws"], 2, "The `finally` block always executes upon leaving the try-catch block, ensuring resource cleanup.")
add_mcq("java", "Collections", "Medium", "What is the underlying data structure of an `ArrayList` in Java?", ["Singly Linked List", "Dynamic Array", "Red-Black Tree", "Hash Table"], 1, "`ArrayList` is backed by a resizable dynamic array that grows by roughly 50% when capacity is exceeded.")
add_mcq("java", "Collections", "Medium", "What does the contract between `equals()` and `hashCode()` require in Java?", ["If two objects are equal by equals(), they MUST have identical hashCodes", "If two objects have identical hashCodes, they must be equal", "No relationship exists", "They must return booleans"], 0, "If `o1.equals(o2)` is true, `o1.hashCode() == o2.hashCode()` MUST be true.")
add_mcq("java", "Multithreading", "Medium", "How can you create a thread in Java?", ["By extending Thread class", "By implementing Runnable interface", "By implementing Callable interface", "All of the above"], 3, "Threads can be created by subclassing `Thread`, or implementing `Runnable` or `Callable` interfaces.")
add_mcq("java", "Multithreading", "Medium", "What does the `synchronized` keyword do in Java?", ["Prevents garbage collection", "Acquires an intrinsic monitor lock on an object, permitting only one thread at a time", "Allocates thread-local memory", "Stops deadlocks automatically"], 1, "`synchronized` ensures mutually exclusive execution of critical sections by acquiring the object's intrinsic monitor lock.")
add_mcq("java", "Java Basics", "Hard", "Where are objects allocated in Java memory management?", ["Stack Memory", "Heap Memory", "Method Area / Metaspace", "Native Register"], 1, "All Java objects are dynamically allocated on the Garbage-Collected Heap. References to them reside on the stack.")
add_mcq("java", "Java Basics", "Hard", "What is the difference between `==` and `.equals()` when comparing two String objects in Java?", ["`==` compares content, `.equals()` compares references", "`==` compares memory references; `.equals()` compares character sequence/content", "Both are identical", "`==` is for numbers only"], 1, "`==` tests reference equality (address in memory), whereas `String.equals()` compares actual character contents.")
add_mcq("java", "JDBC", "Hard", "Why is `PreparedStatement` preferred over standard `Statement` in JDBC?", ["Precompiled SQL avoids re-parsing and prevents SQL Injection attacks", "It does not need database credentials", "It uses less RAM", "It bypasses database transactions"], 0, "`PreparedStatement` is precompiled on the DB server, improving performance and escaping parameter values to prevent SQL injection.")

add_challenge("java", "Valid Parentheses Checker", "Easy", "Collections & Stack",
"Given a string `s` containing just characters '(', ')', '{', '}', '[' and ']', determine if input string is valid.",
"Input: \"{[()]}\"", "Output: true",
"Push opening brackets onto a `Stack<Character>`. When a closing bracket arrives, verify stack is non-empty and top matches. If end of string is reached with empty stack, it's valid.",
"""import java.util.Stack;

public class Solution {
    public static boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if (c == ')' && top != '(') return false;
                if (c == '}' && top != '{') return false;
                if (c == ']' && top != '[') return false;
            }
        }
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        System.out.println(isValid("{[()]}")); // true
        System.out.println(isValid("{[(])}")); // false
    }
}""")

add_challenge("java", "LRU Cache Implementation", "Hard", "Collections & Design",
"Design a data structure that follows the constraints of a Least Recently Used (LRU) Cache with get(key) and put(key, value) in O(1) time.",
"Input: capacity = 2, put(1, 1), put(2, 2), get(1), put(3, 3)", "Output: key 2 evicted, get(2) returns -1",
"Use a Hash Map paired with a Doubly Linked List. The Map stores key -> Node. Move accessed node to head; evict from tail when capacity exceeded.",
"""import java.util.HashMap;
import java.util.Map;

class LRUCache {
    class Node {
        int key, val;
        Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }

    private int capacity;
    private Map<Integer, Node> map = new HashMap<>();
    private Node head = new Node(0, 0), tail = new Node(0, 0);

    public LRUCache(int cap) {
        capacity = cap;
        head.next = tail;
        tail.prev = head;
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void insertToHead(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }

    public int get(int key) {
        if (!map.containsKey(key)) return -1;
        Node node = map.get(key);
        remove(node);
        insertToHead(node);
        return node.val;
    }

    public void put(int key, int val) {
        if (map.containsKey(key)) {
            remove(map.get(key));
        }
        if (map.size() == capacity) {
            map.remove(tail.prev.key);
            remove(tail.prev);
        }
        Node node = new Node(key, val);
        insertToHead(node);
        map.put(key, node);
    }
}""")


# ==========================================
# 4. PYTHON PROGRAMMING
# ==========================================
create_subject("python", "Python & Data Science", "terminal", "Dynamic typing, List comprehensions, Dicts/Sets, Generators, and Pythonic OOP.")

add_mcq("python", "Python Basics", "Easy", "Is Python an interpreted or compiled language?", ["Purely compiled", "Purely interpreted", "Interpreted: source code is compiled to bytecode (.pyc) then interpreted by PVM", "Neither"], 2, "Python compiles source `.py` to bytecode `.pyc`, which is executed line-by-line by the Python Virtual Machine (PVM).")
add_mcq("python", "Variables and Data Types", "Easy", "Which of the following data types in Python is IMMUTABLE?", ["list", "dict", "set", "tuple"], 3, "`tuple`, `int`, `float`, `str`, and `frozenset` are immutable in Python.")
add_mcq("python", "Lists and Tuples", "Easy", "What is the output of `[x**2 for x in range(5) if x % 2 != 0]`?", ["[1, 9]", "[0, 4, 16]", "[1, 4, 9]", "[9, 25]"], 0, "Odd numbers in range(5) are 1 and 3. Squares are 1**2=1 and 3**2=9. Output = [1, 9].")
add_mcq("python", "Dictionaries and Sets", "Easy", "What is the time complexity of searching a key in a Python dictionary?", ["O(N)", "O(1) average", "O(log N)", "O(N^2)"], 1, "Python dictionaries are implemented with hash tables, offering O(1) average lookup time.")
add_mcq("python", "Functions", "Medium", "What do `*args` and `**kwargs` denote in a Python function definition?", ["Pointers to variables", "Arbitrary non-keyword arguments (as a tuple) and arbitrary keyword arguments (as a dict)", "Matrix multiplication", "Reference parameters"], 1, "`*args` passes variable positional arguments as a tuple; `**kwargs` passes keyword arguments as a dictionary.")
add_mcq("python", "OOP", "Medium", "What is the purpose of `__init__` in a Python class?", ["To destroy an object", "Constructor method invoked when a new instance is created to initialize attributes", "To import external modules", "To declare static methods"], 1, "`__init__` is the instance initializer (constructor) in Python, called when creating a new object.")
add_mcq("python", "Exception Handling", "Medium", "Which keyword is used to raise an exception manually in Python?", ["throw", "throws", "raise", "except"], 2, "In Python, the `raise` keyword is used to manually trigger an exception.")
add_mcq("python", "Modules", "Hard", "What is the Global Interpreter Lock (GIL) in CPython?", ["A lock preventing syntax errors", "A mutex that allows only one native thread to execute Python bytecode at a time", "A tool to compile C code", "A security firewall for networking"], 1, "The GIL is a mutex in CPython that prevents multi-core parallelism for CPU-bound Python bytecode threads.")
add_mcq("python", "Functions", "Hard", "What does the `yield` keyword do in Python?", ["Terminates the program", "Turns a function into a Generator that yields values one at a time without consuming memory all at once", "Allocates static memory", "Imports asynchronous libraries"], 1, "`yield` pauses execution and emits a value, resuming on the next `next()` call, creating memory-efficient generators.")

add_challenge("python", "Group Anagrams", "Medium", "Dictionaries and Strings",
"Given an array of strings `strs`, group the anagrams together in any order.",
"Input: [\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"]", "Output: [[\"bat\"], [\"nat\", \"tan\"], [\"ate\", \"eat\", \"tea\"]]",
"Use a dictionary where the key is the sorted string (or tuple of char counts) and value is list of matching words.",
"""from collections import defaultdict

def groupAnagrams(strs):
    anagram_map = defaultdict(list)
    for s in strs:
        sorted_key = "".join(sorted(s))
        anagram_map[sorted_key].append(s)
    return list(anagram_map.values())

words = ["eat", "tea", "tan", "ate", "nat", "bat"]
print(groupAnagrams(words))""")


# ==========================================
# 5. DBMS & SQL
# ==========================================
create_subject("dbms", "DBMS & SQL", "database", "Relational models, Normalization (1NF to BCNF), ACID transactions, Indexing, and Joins.")

add_mcq("dbms", "Database Fundamentals", "Easy", "What does DBMS stand for?", ["Data Base Management Software", "Database Management System", "Data Bank Modern System", "Distributed Base System"], 1, "DBMS = Database Management System.")
add_mcq("dbms", "Keys", "Easy", "What is a Primary Key?", ["A key that accepts duplicate values", "A unique identifier for a table record that CANNOT contain NULL values", "Any foreign key", "A key containing null values"], 1, "A primary key uniquely identifies each record in a relational table and strictly rejects NULLs.")
add_mcq("dbms", "ACID Properties", "Easy", "What does the 'A' in ACID properties stand for?", ["Accuracy", "Atomicity", "Availability", "Authentication"], 1, "Atomicity ensures 'all or nothing' transaction execution.")
add_mcq("dbms", "Normalization", "Medium", "Which normal form requires removing Partial Dependencies (non-prime attributes depending on part of candidate key)?", ["1NF", "2NF", "3NF", "BCNF"], 1, "2NF requires 1NF compliance + elimination of partial functional dependencies on composite keys.")
add_mcq("dbms", "Normalization", "Medium", "Which normal form removes Transitive Dependencies (X -> Y and Y -> Z)?", ["1NF", "2NF", "3NF", "4NF"], 2, "3NF requires 2NF compliance + no non-prime attribute being transitively dependent on candidate keys.")
add_mcq("dbms", "Indexing", "Medium", "What tree data structure is most widely used in relational database indexes (MySQL InnoDB, Postgres)?", ["Binary Search Tree", "AVL Tree", "B+ Tree", "Trie"], 2, "B+ Trees store all records in leaf nodes connected by pointers, optimizing high-fanout disk I/O and range scans.")
add_mcq("dbms", "Joins", "Medium", "Which JOIN returns all rows from the left table even if there is no match in the right table?", ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"], 1, "A LEFT JOIN returns all records from the left table, with NULLs for unmatched right table columns.")
add_mcq("dbms", "Transactions", "Hard", "What is a 'Dirty Read' in database concurrency?", ["A transaction reads data updated by an uncommitted transaction", "A transaction reads duplicate keys", "Reading data from damaged disk sectors", "A query with syntax warnings"], 0, "A dirty read occurs when Transaction A reads modifications made by Transaction B before B has committed (avoided in READ COMMITTED level).")
add_mcq("dbms", "SQL", "Hard", "What is the difference between `DELETE`, `TRUNCATE`, and `DROP`?", ["DELETE is DDL; TRUNCATE is DML", "DELETE removes specific rows and can be rolled back; TRUNCATE empties table fast (DDL); DROP removes table structure entirely", "TRUNCATE deletes column by column; DELETE deletes whole disk", "They are identical aliases"], 1, "DELETE is DML (logged per row, can have WHERE, can be rolled back). TRUNCATE is DDL (deallocates pages rapidly). DROP removes schema and data.")

add_challenge("dbms", "Second Highest Salary Query", "Medium", "SQL",
"Write a standard SQL query to find the second highest salary from an Employee table without using subqueries longer than 1 level.",
"Input: Employee (id, salary)", "Output: Second highest salary or NULL if none exists",
"Use DENSE_RANK() window function, or MAX(salary) WHERE salary < (SELECT MAX(salary) FROM Employee).",
"""-- Method 1: Subquery with MAX
SELECT MAX(salary) AS SecondHighestSalary
FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);

-- Method 2: Dense Rank (Window Function)
WITH RankedSalaries AS (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rnk
    FROM Employee
)
SELECT salary AS SecondHighestSalary
FROM RankedSalaries
WHERE rnk = 2
LIMIT 1;""")


# ==========================================
# 6. ADDITIONAL CSE SUBJECTS
# ==========================================
create_subject("cse_subjects", "Core CSE Subjects", "cpu", "Operating Systems, Computer Networks, Data Structures, Algorithms, and Software Engineering.")

# OS
add_mcq("cse_subjects", "Operating Systems", "Easy", "What is the primary difference between a Process and a Thread?", ["Threads do not execute code", "A process has its own address space; threads of a process share the same memory space", "Processes are faster to switch than threads", "OS only supports 1 process"], 1, "A process is an executing program with isolated address space. Threads within a process share code, data, and heap.")
add_mcq("cse_subjects", "Operating Systems", "Medium", "Which of the following is NOT one of Coffman's 4 conditions required for a Deadlock?", ["Mutual Exclusion", "Hold and Wait", "Preemption allowed", "Circular Wait"], 2, "Deadlock requires NO PREEMPTION. If resources can be preempted, deadlock cannot occur.")
add_mcq("cse_subjects", "Operating Systems", "Medium", "What is 'Thrashing' in an Operating System?", ["A CPU overheating state", "A state where the CPU spends more time swapping pages in and out than executing processes", "A type of virus infection", "Disk formatting"], 1, "Thrashing occurs when high degree of multiprogramming exhausts physical RAM, causing continuous page faults.")

# CN
add_mcq("cse_subjects", "Computer Networks", "Easy", "How many layers are in the OSI Reference Model?", ["4", "5", "7", "8"], 2, "The OSI reference model consists of 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.")
add_mcq("cse_subjects", "Computer Networks", "Medium", "Which transport layer protocol provides connection-oriented, reliable, in-order byte stream delivery?", ["UDP", "IP", "TCP", "ICMP"], 2, "TCP (Transmission Control Protocol) is connection-oriented, reliable, and guarantees in-order delivery via handshakes and ACKs.")
add_mcq("cse_subjects", "Computer Networks", "Hard", "What happens during the 3-Way Handshake in TCP connection establishment?", ["SYN -> SYN-ACK -> ACK", "ACK -> SYN -> FIN", "PING -> PONG -> OK", "SYN -> ACK -> RST"], 0, "Client sends SYN; Server responds with SYN-ACK; Client replies with ACK.")

# DSA & Algorithms
add_mcq("cse_subjects", "Algorithms", "Easy", "What is the average time complexity of QuickSort?", ["O(N)", "O(N log N)", "O(N^2)", "O(log N)"], 1, "QuickSort has an average time complexity of O(N log N). Its worst case (when pivot is poorly chosen) is O(N^2).")
add_mcq("cse_subjects", "Data Structures", "Medium", "Which data structure is used for Breadth-First Search (BFS) graph traversal?", ["Stack", "Queue", "Priority Queue", "Binary Search Tree"], 1, "BFS explores level by level and relies on a First-In-First-Out (FIFO) Queue.")
add_mcq("cse_subjects", "Algorithms", "Hard", "What algorithm finds the Single-Source Shortest Path in a weighted graph with non-negative edge weights?", ["Bellman-Ford", "Dijkstra's Algorithm", "Floyd-Warshall", "Prim's Algorithm"], 1, "Dijkstra's algorithm efficiently computes single-source shortest paths on non-negative weighted graphs using a min-heap in O((V + E) log V).")

# Software Engineering
add_mcq("cse_subjects", "Software Engineering", "Easy", "Which software lifecycle model follows a strict linear, non-iterative sequential phase order?", ["Agile", "Scrum", "Waterfall Model", "DevOps"], 2, "The Waterfall model is a sequential, phase-by-phase development lifecycle.")
add_mcq("cse_subjects", "Software Engineering", "Medium", "Which design pattern ensures that a class has only ONE instance and provides a global access point to it?", ["Factory Pattern", "Singleton Pattern", "Observer Pattern", "Adapter Pattern"], 1, "The Singleton design pattern restricts instantiation to a single object across the entire application runtime.")

add_challenge("cse_subjects", "Detect Cycle in a Linked List", "Medium", "Data Structures",
"Given head, the head of a linked list, determine if the linked list contains a cycle using O(1) memory.",
"Input: 3 -> 2 -> 0 -> -4 -> (points back to 2)", "Output: true",
"Use Floyd's Cycle-Finding Algorithm (Tortoise and Hare). Slow pointer moves 1 step; Fast pointer moves 2 steps. If they meet, a cycle exists.",
"""class ListNode:
    def __init__(self, x):
        self.val = x
        self.next = None

def hasCycle(head):
    slow = head
    fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False""")


# ==========================================
# 7. SQL PRACTICE
# ==========================================
create_subject("sql_practice", "Interactive SQL Practice", "code", "Hands-on SQL challenges: SELECT, GROUP BY, HAVING, Subqueries, Aggregate Functions, and Constraints.")

add_mcq("sql_practice", "SELECT Queries", "Easy", "Which clause is used to eliminate duplicate rows from a query result?", ["UNIQUE", "DISTINCT", "DIFFERENT", "ISOLATE"], 1, "`SELECT DISTINCT column_name FROM table;` filters out duplicate rows.")
add_mcq("sql_practice", "WHERE vs HAVING", "Medium", "What is the primary difference between `WHERE` and `HAVING` clauses in SQL?", ["WHERE filters rows before aggregation; HAVING filters aggregated groups after GROUP BY", "WHERE is only for numbers; HAVING is for strings", "HAVING can only be used with SELECT *", "They are identical"], 0, "`WHERE` applies row-level filters before grouping. `HAVING` filters group-level results after `GROUP BY`.")
add_mcq("sql_practice", "Aggregate Functions", "Easy", "Which aggregate function ignores NULL values when calculating the count?", ["COUNT(*)", "COUNT(column_name)", "SUM()", "Both COUNT(col) and SUM() ignore NULLs"], 3, "`COUNT(column)` and mathematical aggregates like `SUM()` automatically disregard NULL entries.")
add_mcq("sql_practice", "Constraints", "Easy", "Which constraint ensures that all values in a column are different?", ["CHECK", "UNIQUE", "NOT NULL", "DEFAULT"], 1, "The `UNIQUE` constraint ensures all entries in a specified column are distinct.")
add_mcq("sql_practice", "Joins", "Medium", "What is a CROSS JOIN in SQL?", ["Returns Cartesian product of all rows from both tables", "Matches identical keys only", "Returns rows with null values", "A join between 3 tables"], 0, "A CROSS JOIN produces the Cartesian product: each row of Table A paired with every row of Table B (M * N rows).")

add_challenge("sql_practice", "Department Highest Salary", "Medium", "GROUP BY & Joins",
"Find employees who have the highest salary in each of the departments.\nSchema: Employee(id, name, salary, departmentId), Department(id, name)",
"Employee: [(1, 'Joe', 70000, 1), (2, 'Jim', 90000, 1), (3, 'Henry', 80000, 2)], Department: [(1, 'IT'), (2, 'Sales')]",
"Department: IT | Employee: Jim | Salary: 90000\nDepartment: Sales | Employee: Henry | Salary: 80000",
"Join Employee with Department, and filter where (departmentId, salary) IN (SELECT departmentId, MAX(salary) FROM Employee GROUP BY departmentId).",
"""SELECT d.name AS Department, e.name AS Employee, e.salary AS Salary
FROM Employee e
JOIN Department d ON e.departmentId = d.id
WHERE (e.departmentId, e.salary) IN (
    SELECT departmentId, MAX(salary)
    FROM Employee
    GROUP BY departmentId
);""")

add_challenge("sql_practice", "Consecutive Numbers", "Hard", "Self-Join / Window Functions",
"Find all numbers that appear at least three times consecutively in a Logs table (id, num).",
"Logs: [(1, 1), (2, 1), (3, 1), (4, 2), (5, 1), (6, 2), (7, 2)]",
"ConsecutiveNums: 1",
"Use LEAD() and LAG() window functions to check if current num matches both previous and next rows, or perform three self-joins.",
"""-- Window Function approach
WITH NumberFlags AS (
    SELECT num,
           LAG(num, 1) OVER (ORDER BY id) AS prev_num,
           LEAD(num, 1) OVER (ORDER BY id) AS next_num
    FROM Logs
)
SELECT DISTINCT num AS ConsecutiveNums
FROM NumberFlags
WHERE num = prev_num AND num = next_num;""")


# ==========================================
# EXPORT FILES
# ==========================================
os.makedirs("data/coding", exist_ok=True)

for sub_key, sub_data in coding_subjects.items():
    js_content = f"// Subject Coding Data: {sub_data['title']}\n"
    js_content += f"window.Coding_{sub_key} = {json.dumps(sub_data, indent=2)};\n"
    with open(f"data/coding/{sub_key}.js", "w", encoding="utf-8") as f:
        f.write(js_content)
    with open(f"data/coding/{sub_key}.json", "w", encoding="utf-8") as f:
        json.dump(sub_data, f, indent=2)
    print(f"Exported data/coding/{sub_key}.js ({len(sub_data['mcqs'])} MCQs, {len(sub_data['challenges'])} Challenges)")

# Master index file
coding_index_js = """// Master Coding Subjects loader
(function() {
  window.CodingSubjects = {
    c_programming: window.Coding_c_programming,
    cpp: window.Coding_cpp,
    java: window.Coding_java,
    python: window.Coding_python,
    dbms: window.Coding_dbms,
    cse_subjects: window.Coding_cse_subjects,
    sql_practice: window.Coding_sql_practice
  };
  console.log('Loaded Coding Subjects:', Object.keys(window.CodingSubjects));
})();
"""
with open("data/coding/index.js", "w", encoding="utf-8") as f:
    f.write(coding_index_js)

with open("data/coding/all_coding.json", "w", encoding="utf-8") as f:
    json.dump(coding_subjects, f, indent=2)

print("Coding question bank generation complete!")
