// Subject Coding Data: C++ & OOP
window.Coding_cpp = {
  "id": "cpp",
  "title": "C++ & OOP",
  "icon": "layers",
  "description": "Object-Oriented Programming, Polymorphism, Virtual Functions, and Standard Template Library (STL).",
  "mcqs": [
    {
      "id": "cpp_mcq_001",
      "topic": "OOP Concepts",
      "difficulty": "Easy",
      "question": "Which pillar of OOP binds data and functions together into a single unit?",
      "options": [
        "Inheritance",
        "Polymorphism",
        "Encapsulation",
        "Abstraction"
      ],
      "answer": 2,
      "explanation": "Encapsulation is the bundling of data and the methods that operate on that data into a single unit (class)."
    },
    {
      "id": "cpp_mcq_002",
      "topic": "Constructors",
      "difficulty": "Easy",
      "question": "What is the return type of a constructor in C++?",
      "options": [
        "void",
        "int",
        "No return type",
        "Object reference"
      ],
      "answer": 2,
      "explanation": "Constructors in C++ do not have any return type, not even void."
    },
    {
      "id": "cpp_mcq_003",
      "topic": "Polymorphism",
      "difficulty": "Easy",
      "question": "Which keyword is used to achieve runtime polymorphism in C++?",
      "options": [
        "static",
        "virtual",
        "friend",
        "inline"
      ],
      "answer": 1,
      "explanation": "Declaring a member function `virtual` enables dynamic dispatch via the virtual method table (vtable)."
    },
    {
      "id": "cpp_mcq_004",
      "topic": "Inheritance",
      "difficulty": "Easy",
      "question": "Which type of inheritance occurs when a derived class inherits from multiple base classes?",
      "options": [
        "Single",
        "Multilevel",
        "Multiple",
        "Hierarchical"
      ],
      "answer": 2,
      "explanation": "Multiple inheritance occurs when one class inherits directly from more than one base class."
    },
    {
      "id": "cpp_mcq_005",
      "topic": "STL",
      "difficulty": "Easy",
      "question": "Which STL container guarantees O(1) average time complexity for insertions and lookups?",
      "options": [
        "std::vector",
        "std::map",
        "std::unordered_map",
        "std::list"
      ],
      "answer": 2,
      "explanation": "`std::unordered_map` is implemented as a hash table, providing O(1) average time complexity."
    },
    {
      "id": "cpp_mcq_006",
      "topic": "Classes and Objects",
      "difficulty": "Medium",
      "question": "What is the size of an empty class in C++?",
      "options": [
        "0 bytes",
        "1 byte",
        "4 bytes",
        "Compiler error"
      ],
      "answer": 1,
      "explanation": "To ensure that two distinct objects have different memory addresses, an empty class has a size of 1 byte in C++."
    },
    {
      "id": "cpp_mcq_007",
      "topic": "Polymorphism",
      "difficulty": "Medium",
      "question": "What problem arises when two base classes share a common ancestor in multiple inheritance?",
      "options": [
        "Liskov problem",
        "Diamond Problem",
        "Deadlock",
        "Memory leak"
      ],
      "answer": 1,
      "explanation": "The Diamond Problem occurs when a class inherits from two classes that both inherit from one common base class. Solved using `virtual base class`."
    },
    {
      "id": "cpp_mcq_008",
      "topic": "Constructors",
      "difficulty": "Medium",
      "question": "When is the Copy Constructor called in C++?",
      "options": [
        "When an object is initialized with another existing object",
        "When an object is passed by value to a function",
        "When an object is returned by value from a function",
        "All of the above"
      ],
      "answer": 3,
      "explanation": "The copy constructor is invoked whenever a new object is initialized as a copy of an existing object, passed by value, or returned by value."
    },
    {
      "id": "cpp_mcq_009",
      "topic": "STL",
      "difficulty": "Medium",
      "question": "What is the underlying data structure of `std::map` in C++?",
      "options": [
        "Hash Table",
        "Red-Black Tree",
        "Binary Heap",
        "Doubly Linked List"
      ],
      "answer": 1,
      "explanation": "In standard C++ implementations, `std::map` and `std::set` are implemented as self-balancing Red-Black Trees (O(log N))."
    },
    {
      "id": "cpp_mcq_010",
      "topic": "Function Overloading",
      "difficulty": "Medium",
      "question": "Can two functions in C++ be overloaded solely on the basis of return type?",
      "options": [
        "Yes",
        "No",
        "Only if static",
        "Only if inline"
      ],
      "answer": 1,
      "explanation": "No. Function overloading in C++ requires a difference in parameter count, parameter types, or ordering. Return type alone is insufficient."
    },
    {
      "id": "cpp_mcq_011",
      "topic": "Polymorphism",
      "difficulty": "Hard",
      "question": "Why should a base class destructor always be declared `virtual` if derived objects are deleted via base pointers?",
      "options": [
        "To increase execution speed",
        "To prevent memory leaks by ensuring the derived destructor is invoked",
        "To allow multiple constructors",
        "C++ compiler enforces it"
      ],
      "answer": 1,
      "explanation": "Without a virtual destructor, deleting a derived object via a base pointer only invokes the base destructor, leaking derived resources."
    },
    {
      "id": "cpp_mcq_012",
      "topic": "STL",
      "difficulty": "Hard",
      "question": "What is iterator invalidation in `std::vector` when `push_back()` causes a reallocation?",
      "options": [
        "Only end() is invalidated",
        "All existing iterators and references are invalidated",
        "No iterators are invalidated",
        "Only begin() is invalidated"
      ],
      "answer": 1,
      "explanation": "When `vector` capacity is exceeded, memory is reallocated and elements are moved, invalidating ALL preexisting iterators and references."
    },
    {
      "id": "cpp_mcq_013",
      "topic": "OOP Concepts",
      "difficulty": "Hard",
      "question": "What does the keyword `mutable` signify when applied to a class member variable?",
      "options": [
        "It can be modified even within a `const` member function",
        "It is stored in read-only memory",
        "It cannot be inherited",
        "It is thread-safe"
      ],
      "answer": 0,
      "explanation": "`mutable` allows a member variable to be altered even if the containing object is `const` or inside a `const` member function."
    }
  ],
  "challenges": [
    {
      "id": "cpp_code_001",
      "title": "Two Sum with std::unordered_map",
      "difficulty": "Easy",
      "topic": "STL",
      "problem": "Given an array of integers nums and an integer target, return indices of two numbers that add up to target in O(N) time.",
      "sampleInput": "Input: nums = [2, 7, 11, 15], target = 9",
      "sampleOutput": "Output: [0, 1]",
      "approach": "Iterate through nums. For each element x, check if (target - x) exists in the hash map. If yes, return indices; otherwise insert x with its index.",
      "code": "#include <iostream>\n#include <vector>\n#include <unordered_map>\n\nstd::vector<int> twoSum(const std::vector<int>& nums, int target) {\n    std::unordered_map<int, int> seen;\n    for (int i = 0; i < (int)nums.size(); i++) {\n        int complement = target - nums[i];\n        if (seen.find(complement) != seen.end()) {\n            return {seen[complement], i};\n        }\n        seen[nums[i]] = i;\n    }\n    return {};\n}\n\nint main() {\n    std::vector<int> nums = {2, 7, 11, 15};\n    int target = 9;\n    std::vector<int> res = twoSum(nums, target);\n    std::cout << \"Indices: [\" << res[0] << \", \" << res[1] << \"]\\n\";\n    return 0;\n}"
    },
    {
      "id": "cpp_code_002",
      "title": "Custom String Class with Deep Copy",
      "difficulty": "Medium",
      "topic": "OOP & Rule of Three",
      "problem": "Implement a simple CustomString class managing dynamic char buffer, demonstrating copy constructor and destructor.",
      "sampleInput": "Input: CustomString s1(\"Placement\"); CustomString s2 = s1;",
      "sampleOutput": "Output: s1 and s2 have identical content but separate heap buffers.",
      "approach": "Allocate `new char[len + 1]` in constructor. In copy constructor, allocate new buffer and `strcpy` so modifications to one don't affect the other.",
      "code": "#include <iostream>\n#include <cstring>\n\nclass CustomString {\nprivate:\n    char* data;\npublic:\n    CustomString(const char* str = \"\") {\n        data = new char[strlen(str) + 1];\n        strcpy(data, str);\n    }\n    // Deep Copy Constructor\n    CustomString(const CustomString& other) {\n        data = new char[strlen(other.data) + 1];\n        strcpy(data, other.data);\n    }\n    ~CustomString() {\n        delete[] data;\n    }\n    void print() const {\n        std::cout << data << std::endl;\n    }\n};\n\nint main() {\n    CustomString a(\"Hello Placement\");\n    CustomString b = a; // invokes deep copy\n    a.print();\n    b.print();\n    return 0;\n}"
    }
  ]
};
