// Subject Coding Data: C Programming
window.Coding_c_programming = {
  "id": "c_programming",
  "title": "C Programming",
  "icon": "code",
  "description": "Master foundational procedural programming, memory management, pointers, and structs.",
  "mcqs": [
    {
      "id": "c_programming_mcq_001",
      "topic": "Basics and Data Types",
      "difficulty": "Easy",
      "question": "What is the size of an 'int' data type on a standard 32-bit/64-bit GCC compiler?",
      "options": [
        "2 bytes",
        "4 bytes",
        "8 bytes",
        "Depends strictly on RAM"
      ],
      "answer": 1,
      "explanation": "In standard 32-bit and 64-bit GCC compilers (ILP32/LP64 models), the size of an int is 4 bytes (32 bits)."
    },
    {
      "id": "c_programming_mcq_002",
      "topic": "Operators",
      "difficulty": "Easy",
      "question": "What is the output of `printf(\"%d\", 5 + 2 * 3);`?",
      "options": [
        "21",
        "11",
        "16",
        "15"
      ],
      "answer": 1,
      "explanation": "Multiplication has higher precedence than addition: 2 * 3 = 6; 5 + 6 = 11."
    },
    {
      "id": "c_programming_mcq_003",
      "topic": "Conditional Statements",
      "difficulty": "Easy",
      "question": "Which of the following data types cannot be used in a C `switch` statement expression?",
      "options": [
        "int",
        "char",
        "enum",
        "float"
      ],
      "answer": 3,
      "explanation": "In C, `switch` case expressions only evaluate integer or enumeration types. Float and double are illegal."
    },
    {
      "id": "c_programming_mcq_004",
      "topic": "Loops",
      "difficulty": "Easy",
      "question": "What is the minimum number of times a `do-while` loop executes?",
      "options": [
        "0",
        "1",
        "2",
        "Infinite"
      ],
      "answer": 1,
      "explanation": "A `do-while` loop evaluates its condition at the end (exit-controlled), so its body executes at least once."
    },
    {
      "id": "c_programming_mcq_005",
      "topic": "Arrays",
      "difficulty": "Easy",
      "question": "In C, what is the index of the first element in an array?",
      "options": [
        "-1",
        "0",
        "1",
        "Undefined"
      ],
      "answer": 1,
      "explanation": "C uses zero-based indexing; the initial element is at index 0."
    },
    {
      "id": "c_programming_mcq_006",
      "topic": "Strings",
      "difficulty": "Easy",
      "question": "Which character automatically terminates strings in C?",
      "options": [
        "\\n",
        "\\0",
        "\\t",
        "$"
      ],
      "answer": 1,
      "explanation": "In C, strings are null-terminated arrays of characters terminated by '\\0' (ASCII 0)."
    },
    {
      "id": "c_programming_mcq_007",
      "topic": "Functions",
      "difficulty": "Medium",
      "question": "What happens when a function without a return statement is declared with return type `int` in C?",
      "options": [
        "Compile time error",
        "Returns garbage value or undefined behaviour",
        "Returns 0 by default",
        "Runtime exception"
      ],
      "answer": 1,
      "explanation": "In C, failing to return a value from a non-void function results in undefined behavior (often a garbage value in the return register)."
    },
    {
      "id": "c_programming_mcq_008",
      "topic": "Pointers",
      "difficulty": "Medium",
      "question": "What does `int *ptr = NULL;` mean?",
      "options": [
        "ptr points to memory address 0",
        "ptr points to address 1",
        "ptr points to a random address",
        "Syntax error"
      ],
      "answer": 0,
      "explanation": "A null pointer in C typically points to virtual memory address 0, signifying it points to no valid memory location."
    },
    {
      "id": "c_programming_mcq_009",
      "topic": "Pointers",
      "difficulty": "Medium",
      "question": "If `int arr[5] = {10, 20, 30, 40, 50};`, what is `*(arr + 2)`?",
      "options": [
        "10",
        "20",
        "30",
        "40"
      ],
      "answer": 2,
      "explanation": "Array name `arr` decays to pointer to its first element. `*(arr + 2)` dereferences element at index 2, which is 30."
    },
    {
      "id": "c_programming_mcq_010",
      "topic": "Structures",
      "difficulty": "Medium",
      "question": "What is the difference between `struct` and `union` in C?",
      "options": [
        "struct cannot hold pointers",
        "union allocates memory equal to the sum of all members",
        "union allocates memory equal to its largest member",
        "struct members share memory"
      ],
      "answer": 2,
      "explanation": "In a `union`, all members share the same memory location, so the total size equals the size of its largest member."
    },
    {
      "id": "c_programming_mcq_011",
      "topic": "Recursion",
      "difficulty": "Medium",
      "question": "What is the outcome of a recursive function that lacks a base case?",
      "options": [
        "Infinite compilation",
        "Stack Overflow runtime error",
        "Returns 0",
        "Automatic memory reallocation"
      ],
      "answer": 1,
      "explanation": "Without a base case, recursion pushes frames onto the call stack continuously until stack memory is exhausted (Stack Overflow)."
    },
    {
      "id": "c_programming_mcq_012",
      "topic": "Pointers",
      "difficulty": "Hard",
      "question": "What does the declaration `int (*fp)(int, int);` define?",
      "options": [
        "A function returning an array of pointers",
        "A pointer to a function taking two ints and returning an int",
        "A pointer to an int variable",
        "An array of function calls"
      ],
      "answer": 1,
      "explanation": "Parentheses around `*fp` bind it as a pointer. It declares `fp` as a pointer to a function accepting two integer arguments and returning an integer."
    },
    {
      "id": "c_programming_mcq_013",
      "topic": "Basics and Data Types",
      "difficulty": "Hard",
      "question": "What is the output of `printf(\"%d\", sizeof('a'));` in standard C?",
      "options": [
        "1",
        "4",
        "2",
        "8"
      ],
      "answer": 1,
      "explanation": "In standard C, character literals like 'a' are of type `int`, so `sizeof('a')` is equivalent to `sizeof(int)`, which is 4 bytes."
    },
    {
      "id": "c_programming_mcq_014",
      "topic": "Pointers",
      "difficulty": "Hard",
      "question": "What is a 'dangling pointer' in C?",
      "options": [
        "A pointer initialized to NULL",
        "A pointer that points to a deallocated/freed memory location",
        "A pointer that points to another pointer",
        "A void pointer"
      ],
      "answer": 1,
      "explanation": "A dangling pointer arises when an allocated memory block is freed (`free(ptr)`) without resetting `ptr` to `NULL`."
    },
    {
      "id": "c_programming_mcq_015",
      "topic": "Operators",
      "difficulty": "Hard",
      "question": "What is the value of `x` after: `int a=5; int x = a++ + ++a;`?",
      "options": [
        "10",
        "12",
        "11",
        "Undefined Behavior in C standard"
      ],
      "answer": 3,
      "explanation": "Modifying variable `a` multiple times between sequence points causes Undefined Behavior in ANSI C."
    }
  ],
  "challenges": [
    {
      "id": "c_programming_code_001",
      "title": "Reverse a String in Place",
      "difficulty": "Easy",
      "topic": "Strings",
      "problem": "Write a C program that reverses a null-terminated string in place without allocating a second array.",
      "sampleInput": "Input: \"placement\"",
      "sampleOutput": "Output: \"tnemecalp\"",
      "approach": "Use two pointers (or indices): one at start (0) and one at end (strlen - 1). Swap characters moving inwards until start >= end.",
      "code": "#include <stdio.h>\n#include <string.h>\n\nvoid reverseString(char str[]) {\n    int left = 0;\n    int right = strlen(str) - 1;\n    while (left < right) {\n        char temp = str[left];\n        str[left] = str[right];\n        str[right] = temp;\n        left++;\n        right--;\n    }\n}\n\nint main() {\n    char s[] = \"placement\";\n    reverseString(s);\n    printf(\"Reversed: %s\\n\", s);\n    return 0;\n}"
    },
    {
      "id": "c_programming_code_002",
      "title": "Check Palindrome Number",
      "difficulty": "Easy",
      "topic": "Basics and Loops",
      "problem": "Given an integer N, return 1 if it is a palindrome, or 0 otherwise without using string conversions.",
      "sampleInput": "Input: 1221",
      "sampleOutput": "Output: 1 (Palindrome)",
      "approach": "Extract digits using modulo 10 and construct the reversed integer. Compare reversed with original.",
      "code": "#include <stdio.h>\n\nint isPalindrome(int n) {\n    if (n < 0) return 0;\n    int original = n;\n    long reversed = 0;\n    while (n > 0) {\n        reversed = (reversed * 10) + (n % 10);\n        n /= 10;\n    }\n    return original == reversed;\n}\n\nint main() {\n    int num = 1221;\n    if (isPalindrome(num)) printf(\"%d is Palindrome\\n\", num);\n    else printf(\"%d is Not Palindrome\\n\", num);\n    return 0;\n}"
    },
    {
      "id": "c_programming_code_003",
      "title": "Dynamic Matrix Multiplication",
      "difficulty": "Medium",
      "topic": "Pointers and Arrays",
      "problem": "Allocate two 2D matrices dynamically using `malloc` and compute their matrix product.",
      "sampleInput": "Input: 2x2 Matrix A and B",
      "sampleOutput": "Output: 2x2 Product Matrix C",
      "approach": "Verify columns of A match rows of B. Allocate rows using pointers to pointers (`int**`). Compute C[i][j] = sum(A[i][k] * B[k][j]).",
      "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int r1 = 2, c1 = 2, r2 = 2, c2 = 2;\n    int A[2][2] = {{1, 2}, {3, 4}};\n    int B[2][2] = {{5, 6}, {7, 8}};\n    int C[2][2] = {0};\n\n    for (int i = 0; i < r1; i++) {\n        for (int j = 0; j < c2; j++) {\n            for (int k = 0; k < c1; k++) {\n                C[i][j] += A[i][k] * B[k][j];\n            }\n        }\n    }\n\n    printf(\"Product Matrix:\\n\");\n    for (int i = 0; i < r1; i++) {\n        for (int j = 0; j < c2; j++) {\n            printf(\"%d \", C[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}"
    }
  ]
};
