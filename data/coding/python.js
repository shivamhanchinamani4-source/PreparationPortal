// Subject Coding Data: Python & Data Science
window.Coding_python = {
  "id": "python",
  "title": "Python & Data Science",
  "icon": "terminal",
  "description": "Dynamic typing, List comprehensions, Dicts/Sets, Generators, and Pythonic OOP.",
  "mcqs": [
    {
      "id": "python_mcq_001",
      "topic": "Python Basics",
      "difficulty": "Easy",
      "question": "Is Python an interpreted or compiled language?",
      "options": [
        "Purely compiled",
        "Purely interpreted",
        "Interpreted: source code is compiled to bytecode (.pyc) then interpreted by PVM",
        "Neither"
      ],
      "answer": 2,
      "explanation": "Python compiles source `.py` to bytecode `.pyc`, which is executed line-by-line by the Python Virtual Machine (PVM)."
    },
    {
      "id": "python_mcq_002",
      "topic": "Variables and Data Types",
      "difficulty": "Easy",
      "question": "Which of the following data types in Python is IMMUTABLE?",
      "options": [
        "list",
        "dict",
        "set",
        "tuple"
      ],
      "answer": 3,
      "explanation": "`tuple`, `int`, `float`, `str`, and `frozenset` are immutable in Python."
    },
    {
      "id": "python_mcq_003",
      "topic": "Lists and Tuples",
      "difficulty": "Easy",
      "question": "What is the output of `[x**2 for x in range(5) if x % 2 != 0]`?",
      "options": [
        "[1, 9]",
        "[0, 4, 16]",
        "[1, 4, 9]",
        "[9, 25]"
      ],
      "answer": 0,
      "explanation": "Odd numbers in range(5) are 1 and 3. Squares are 1**2=1 and 3**2=9. Output = [1, 9]."
    },
    {
      "id": "python_mcq_004",
      "topic": "Dictionaries and Sets",
      "difficulty": "Easy",
      "question": "What is the time complexity of searching a key in a Python dictionary?",
      "options": [
        "O(N)",
        "O(1) average",
        "O(log N)",
        "O(N^2)"
      ],
      "answer": 1,
      "explanation": "Python dictionaries are implemented with hash tables, offering O(1) average lookup time."
    },
    {
      "id": "python_mcq_005",
      "topic": "Functions",
      "difficulty": "Medium",
      "question": "What do `*args` and `**kwargs` denote in a Python function definition?",
      "options": [
        "Pointers to variables",
        "Arbitrary non-keyword arguments (as a tuple) and arbitrary keyword arguments (as a dict)",
        "Matrix multiplication",
        "Reference parameters"
      ],
      "answer": 1,
      "explanation": "`*args` passes variable positional arguments as a tuple; `**kwargs` passes keyword arguments as a dictionary."
    },
    {
      "id": "python_mcq_006",
      "topic": "OOP",
      "difficulty": "Medium",
      "question": "What is the purpose of `__init__` in a Python class?",
      "options": [
        "To destroy an object",
        "Constructor method invoked when a new instance is created to initialize attributes",
        "To import external modules",
        "To declare static methods"
      ],
      "answer": 1,
      "explanation": "`__init__` is the instance initializer (constructor) in Python, called when creating a new object."
    },
    {
      "id": "python_mcq_007",
      "topic": "Exception Handling",
      "difficulty": "Medium",
      "question": "Which keyword is used to raise an exception manually in Python?",
      "options": [
        "throw",
        "throws",
        "raise",
        "except"
      ],
      "answer": 2,
      "explanation": "In Python, the `raise` keyword is used to manually trigger an exception."
    },
    {
      "id": "python_mcq_008",
      "topic": "Modules",
      "difficulty": "Hard",
      "question": "What is the Global Interpreter Lock (GIL) in CPython?",
      "options": [
        "A lock preventing syntax errors",
        "A mutex that allows only one native thread to execute Python bytecode at a time",
        "A tool to compile C code",
        "A security firewall for networking"
      ],
      "answer": 1,
      "explanation": "The GIL is a mutex in CPython that prevents multi-core parallelism for CPU-bound Python bytecode threads."
    },
    {
      "id": "python_mcq_009",
      "topic": "Functions",
      "difficulty": "Hard",
      "question": "What does the `yield` keyword do in Python?",
      "options": [
        "Terminates the program",
        "Turns a function into a Generator that yields values one at a time without consuming memory all at once",
        "Allocates static memory",
        "Imports asynchronous libraries"
      ],
      "answer": 1,
      "explanation": "`yield` pauses execution and emits a value, resuming on the next `next()` call, creating memory-efficient generators."
    }
  ],
  "challenges": [
    {
      "id": "python_code_001",
      "title": "Group Anagrams",
      "difficulty": "Medium",
      "topic": "Dictionaries and Strings",
      "problem": "Given an array of strings `strs`, group the anagrams together in any order.",
      "sampleInput": "Input: [\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"]",
      "sampleOutput": "Output: [[\"bat\"], [\"nat\", \"tan\"], [\"ate\", \"eat\", \"tea\"]]",
      "approach": "Use a dictionary where the key is the sorted string (or tuple of char counts) and value is list of matching words.",
      "code": "from collections import defaultdict\n\ndef groupAnagrams(strs):\n    anagram_map = defaultdict(list)\n    for s in strs:\n        sorted_key = \"\".join(sorted(s))\n        anagram_map[sorted_key].append(s)\n    return list(anagram_map.values())\n\nwords = [\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"]\nprint(groupAnagrams(words))"
    }
  ]
};
