# -*- coding: utf-8 -*-
"""
Script to generate Interview Preparation Data and Company Information Data.
"""
import json
import os

# ==========================================
# 1. INTERVIEW PREPARATION DATA
# ==========================================
interview_data = {
    "hr": {
        "title": "HR Interview Questions",
        "description": "Essential behavioral, cultural, and situational questions with high-scoring sample answers using the STAR method.",
        "icon": "user-check",
        "questions": [
            {
                "id": "hr_001",
                "question": "Tell me about yourself.",
                "category": "HR",
                "answer": "Follow the Present-Past-Future framework:\n1. Present: State your current status ('I am a final-year Computer Science Engineering student passionate about backend systems and scalable software...').\n2. Past: Highlight your academic journey, pivotal projects, and hands-on internship experiences ('During my engineering coursework, I built a full-stack e-commerce app and interned where I optimized SQL query latency by 25%...').\n3. Future: Connect your ambitions to the company ('I am excited about this role because your engineering team tackles high-concurrency challenges that align directly with my career goals.').",
                "tips": "Keep your answer between 90 and 120 seconds. Avoid reciting your resume line-by-line; focus on impact and passion."
            },
            {
                "id": "hr_002",
                "question": "Why do you want to join our company?",
                "category": "HR",
                "answer": "Demonstrate thorough company research:\n1. Mention a recent project, product, or technological initiative launched by the company.\n2. Explain how the company's engineering culture, mentorship, and scale will accelerate your professional growth.\n3. Show how your personal values and tech competencies match their mission statement.",
                "tips": "Never say 'because you are an MNC' or 'for salary and perks'. Emphasize the learning curve and contribution."
            },
            {
                "id": "hr_003",
                "question": "What are your greatest strengths and weaknesses?",
                "category": "HR",
                "answer": "Strengths: Pick 2-3 genuine professional strengths supported by evidence ('My greatest strength is systematic debugging and adaptability under pressure. For example, during a 24-hour hackathon...').\nWeakness: Choose a genuine, non-fatal weakness with concrete proactive remedies ('Earlier, I found it hard to say no to new tasks, leading to packed schedules. I now use time-blocking tools like Trello and communicate bandwidth proactively to manage expectations.').",
                "tips": "Never give cliché fake weaknesses like 'I am too much of a perfectionist' or 'I work too hard'."
            },
            {
                "id": "hr_004",
                "question": "Where do you see yourself in 5 years?",
                "category": "HR",
                "answer": "'In 5 years, I envision myself as a seasoned software engineer who possesses deep domain expertise in distributed architecture. I aim to take ownership of end-to-end module lifecycles, mentor junior developers, and contribute directly to high-impact technical initiatives within the organization.'",
                "tips": "Show commitment to a realistic engineering trajectory without sounding presumptuous or expressing immediate plans for higher studies (unless asked)."
            },
            {
                "id": "hr_005",
                "question": "Describe a conflict you had with a team member and how you resolved it.",
                "category": "HR",
                "answer": "Use STAR:\n• Situation: In our college capstone project, my teammate and I disagreed on whether to use React or vanilla JS with Django.\n• Task: We needed to decide quickly to meet the Sprint deadline.\n• Action: Instead of arguing preferences, I scheduled a 30-minute benchmark discussion where we listed our team's existing skillset, build complexity, and load times. We compromised on React for modularity and divided components evenly.\n• Result: We delivered the project two days ahead of deadline with zero regression bugs.",
                "tips": "Focus on objective communication and empathy rather than proving who was right or wrong."
            },
            {
                "id": "hr_006",
                "question": "Why should we hire you over other candidates?",
                "category": "HR",
                "answer": "'You should hire me because I combine strong core computer science foundations with a proven bias for practical execution. Beyond coursework, I have built real-world projects, consistently solved problems on competitive platforms, and demonstrated grit in team settings. I am quick to learn and eager to deliver value from day one.'",
                "tips": "Be confident without belittling other applicants. Connect your skills to the specific job description."
            },
            {
                "id": "hr_007",
                "question": "Are you willing to relocate or work night/rotational shifts?",
                "category": "HR",
                "answer": "'Yes, absolutely. As a fresher embarking on my software career, I am eager to embrace learning opportunities regardless of geographical location or shift schedules. Flexibility is key to professional growth.'",
                "tips": "For campus recruitments, flexibility regarding location and shifts is often an explicit eligibility filter."
            },
            {
                "id": "hr_008",
                "question": "Do you have any questions for us?",
                "category": "HR",
                "answer": "Always ask 2-3 thoughtful questions:\n1. 'What does a typical onboarding trajectory look like for a graduate engineer joining your team?'\n2. 'What tech stack evolution or key engineering initiatives is the department focusing on in the coming year?'\n3. 'What feedback mechanisms exist for new hires during their first six months?'",
                "tips": "Never say 'No, I have no questions'. Asking questions proves genuine engagement and intellectual curiosity."
            }
        ]
    },
    "technical": {
        "title": "Core Technical Concepts",
        "description": "High-frequency cross-domain technical questions commonly asked in preliminary rounds.",
        "icon": "cpu",
        "questions": [
            {
                "id": "tech_001",
                "question": "Explain the four pillars of Object-Oriented Programming with real-world examples.",
                "category": "OOP",
                "answer": "1. Encapsulation: Bundling data and methods into a single unit and restricting direct access (e.g., A Capsule containing medicine, or a BankAccount class with private balance accessed only via deposit/withdraw methods).\n2. Abstraction: Hiding internal implementation complexities and revealing only essential interfaces (e.g., Driving a car using accelerator/brake pedals without needing internal combustion engine mechanics).\n3. Inheritance: Mechanism where a child class inherits properties and behaviors from a parent class (e.g., Vehicle -> Car -> ElectricCar, promoting code reusability).\n4. Polymorphism: Ability of a single interface or method name to take multiple forms (e.g., Method overloading at compile time, and method overriding at runtime like Shape.draw() behaving differently for Circle vs Rectangle).",
                "tips": "Give code snippets or tangible physical examples for each pillar."
            },
            {
                "id": "tech_002",
                "question": "What happens under the hood when you enter a URL (e.g., https://www.google.com) into your browser and press Enter?",
                "category": "Computer Networks & OS",
                "answer": "1. URL Parsing & HSTS check.\n2. DNS Resolution: Browser cache -> OS cache -> Router cache -> ISP DNS Resolver -> Root/TLD/Authoritative Nameservers to resolve IP address.\n3. TCP 3-Way Handshake: SYN -> SYN-ACK -> ACK to establish reliable connection.\n4. TLS/SSL Handshake: Certificate validation, asymmetric key exchange, session key generation for HTTPS encryption.\n5. HTTP Request: Browser transmits HTTP GET request with headers and cookies.\n6. Server Processing: Web server/load balancer routes to reverse proxy / application server which queries DB.\n7. HTTP Response: Server sends back HTTP 200 OK with HTML payload.\n8. Browser Rendering: DOM tree construction -> CSSOM tree -> Render Tree -> Layout (reflow) -> Painting pixels on screen.",
                "tips": "This is one of the most famous interview questions; structure it step-by-step from Network to OS to Browser Engine."
            },
            {
                "id": "tech_003",
                "question": "What is the difference between Synchronous and Asynchronous execution?",
                "category": "Architecture",
                "answer": "• Synchronous: Blocking execution. The program executes tasks sequentially; each operation must finish before the next begins. The thread is halted while waiting for I/O or network responses.\n• Asynchronous: Non-blocking execution. A long-running task (e.g., file read, API call) is initiated, and execution continues immediately on subsequent instructions. When the async task finishes, a callback, promise, or event loop notifies the application.",
                "tips": "Use the restaurant analogy: Synchronous is standing in line at a counter until food is handed to you; Asynchronous is taking a buzzer and sitting at a table while food is prepared."
            }
        ]
    },
    "c_interview": {
        "title": "C Programming Interview",
        "description": "Pointers, memory management, storage classes, and compilation pipeline.",
        "icon": "code",
        "questions": [
            {
                "id": "c_int_001",
                "question": "What is the difference between malloc(), calloc(), realloc(), and free()?",
                "category": "C Programming",
                "answer": "• malloc(size_t size): Allocates uninitialized memory of specified byte size. Leaves garbage values in allocated block.\n• calloc(size_t num, size_t size): Allocates memory for an array of `num` elements of `size` bytes each and initializes all bytes to zero.\n• realloc(void *ptr, size_t new_size): Resizes previously allocated block, preserving existing content up to minimum of old and new sizes.\n• free(void *ptr): Deallocates previously heap-allocated memory and returns it to the OS. Does not reset `ptr` to NULL.",
                "tips": "Always mention checking for NULL after allocation and setting pointer to NULL after calling free() to avoid dangling pointers."
            },
            {
                "id": "c_int_002",
                "question": "What are the four Storage Classes in C?",
                "category": "C Programming",
                "answer": "1. auto: Default for local variables. Stored on Stack; lifetime is within enclosing block; initial value is garbage.\n2. register: Hints compiler to store variable in CPU register for fast access. Cannot use `&` address-of operator.\n3. static: Stored in Data Segment; retains value between function calls; initialized to zero by default; lifetime is entire program run.\n4. extern: Declares a global variable defined in another file, providing global visibility across translation units.",
                "tips": "Emphasize scope, storage location, lifetime, and default initial value for each."
            },
            {
                "id": "c_int_003",
                "question": "Explain the difference between a Pointer to Constant and a Constant Pointer.",
                "category": "C Programming",
                "answer": "• Pointer to Constant (`const int *ptr;` or `int const *ptr;`): The data being pointed to is constant and cannot be modified through the pointer (*ptr = 20 is ILLEGAL). However, the pointer itself can point to another memory address.\n• Constant Pointer (`int * const ptr = &x;`): The pointer itself is constant and cannot change the address it holds (ptr = &y is ILLEGAL). However, the value at the address can be changed (*ptr = 20 is LEGAL).",
                "tips": "Read from right to left: `const int *` -> pointer to const int; `int * const` -> const pointer to int."
            }
        ]
    },
    "cpp_interview": {
        "title": "C++ & OOP Interview",
        "description": "Virtual functions, vtable, smart pointers, destructors, and modern C++.",
        "icon": "layers",
        "questions": [
            {
                "id": "cpp_int_001",
                "question": "How does dynamic polymorphism work under the hood in C++ (vptr and vtable)?",
                "category": "C++",
                "answer": "1. When a class declares or inherits a `virtual` function, the compiler generates a static Virtual Method Table (vtable) containing pointers to the class's virtual functions.\n2. Every instance of that class is invisibly augmented with a Virtual Table Pointer (vptr) pointing to the corresponding class's vtable.\n3. When a virtual function is called via base pointer `basePtr->func()`, the runtime looks up `basePtr->vptr`, finds the vtable, and calls the resolved function offset at runtime.",
                "tips": "Mention that this runtime lookup introduces a minor indirection overhead compared to direct static dispatch."
            },
            {
                "id": "cpp_int_002",
                "question": "What is the Diamond Problem and how is it resolved in C++?",
                "category": "C++",
                "answer": "The Diamond Problem occurs when two classes B and C inherit from base class A, and class D inherits from both B and C. D inherits two copies of class A's members, creating ambiguity (`D.a` refers to B::a or C::a?).\nResolution: Use `virtual inheritance`: `class B : virtual public A {}; class C : virtual public A {};`. This guarantees only a single shared instance of A exists in D.",
                "tips": "Draw the ASCII diamond: A at top, B and C in middle, D at bottom."
            },
            {
                "id": "cpp_int_003",
                "question": "What are Smart Pointers in C++11 and how do unique_ptr and shared_ptr differ?",
                "category": "C++",
                "answer": "Smart pointers manage dynamic heap memory using RAII (Resource Acquisition Is Initialization), deallocating memory automatically when leaving scope.\n• std::unique_ptr: Exclusive ownership model. Cannot be copied, only moved (`std::move`). Zero runtime overhead compared to raw pointer.\n• std::shared_ptr: Shared ownership model using atomic reference counting. When the reference count drops to 0, the managed object is destroyed.\n• std::weak_ptr: Non-owning observer of a shared_ptr, used to break circular reference cycles.",
                "tips": "Always prefer `std::make_unique` and `std::make_shared` over raw `new`."
            }
        ]
    },
    "java_interview": {
        "title": "Java Interview",
        "description": "JVM memory model, Garbage Collection, Collections, and Thread synchronization.",
        "icon": "coffee",
        "questions": [
            {
                "id": "java_int_001",
                "question": "Explain the internal working of HashMap in Java.",
                "category": "Java",
                "answer": "1. A HashMap is backed by an array of Node buckets (Node<K,V>[] table).\n2. When `put(key, value)` is called, Java computes `hash = key.hashCode() ^ (hash >>> 16)`. The bucket index is `(n - 1) & hash`.\n3. If collision occurs, nodes are linked in a Singly Linked List.\n4. Treeification: In Java 8+, if a bucket's collision chain exceeds 8 elements (TREEIFY_THRESHOLD) and total table capacity >= 64, the linked list is converted into a balanced Red-Black Tree, improving worst-case search from O(N) to O(log N).",
                "tips": "Highlight the significance of the `equals()` and `hashCode()` contract."
            },
            {
                "id": "java_int_002",
                "question": "What is the JVM Architecture (Classloader, Memory Areas, Execution Engine)?",
                "category": "Java",
                "answer": "1. ClassLoader Subsystem: Loads, Links (Verify, Prepare, Resolve), and Initializes .class bytecode.\n2. JVM Memory Area:\n   • Method Area/Metaspace: Stores class metadata, bytecode, static variables.\n   • Heap: Shared memory where all objects and instance variables reside.\n   • Java Stack: Thread-private; stores frames with local variables and partial results.\n   • PC Registers: Stores address of next JVM instruction per thread.\n   • Native Method Stack: For native C/C++ library invocations.\n3. Execution Engine: JIT (Just-In-Time) compiler + Interpreter + Garbage Collector (Generational GC).",
                "tips": "Mention that Heap is shared among threads, while Stack is thread-private."
            },
            {
                "id": "java_int_003",
                "question": "Explain Generational Garbage Collection in Java (Young, Old, Metaspace).",
                "category": "Java",
                "answer": "Based on the Weak Generational Hypothesis (most objects die shortly after creation):\n1. Young Generation: Divided into Eden and two Survivor spaces (S0, S1). Newly created objects live in Eden. When full, a fast 'Minor GC' runs, copying live objects to Survivor space.\n2. Tenured / Old Generation: Objects that survive multiple Minor GC cycles (threshold age, typically 15) are promoted to Old Gen. Collected by 'Major GC / Full GC'.\n3. Metaspace: Stores class definitions in native memory (replaced PermGen in Java 8).",
                "tips": "Mention modern GC collectors like G1GC and ZGC."
            }
        ]
    },
    "python_interview": {
        "title": "Python Interview",
        "description": "Memory management, GIL, Generators, Decorators, and Comprehensions.",
        "icon": "terminal",
        "questions": [
            {
                "id": "py_int_001",
                "question": "What is a Decorator in Python and how does it work?",
                "category": "Python",
                "answer": "A decorator is a design pattern in Python used to modify or extend the behavior of a function or class without modifying its source code. In Python, functions are first-class citizens, so they can be passed as arguments.\nSyntax: `@my_decorator` placed above a function definition is syntactic sugar for `my_func = my_decorator(my_func)`.\nCommon uses: Logging, authentication checks, performance timing, caching (@lru_cache).",
                "tips": "Provide a simple timer decorator example in 5 lines."
            },
            {
                "id": "py_int_002",
                "question": "What is the difference between Generators and Iterators in Python?",
                "category": "Python",
                "answer": "• Iterator: Any object implementing the iterator protocol (`__iter__()` and `__next__()`). You must manually keep track of state and raise `StopIteration`.\n• Generator: A convenient way to implement an iterator using a function with the `yield` statement. Python automatically handles saving execution state, resuming on `next()`, and raising `StopIteration` when completed. Generators are memory-efficient because they produce items on-demand (lazy evaluation).",
                "tips": "Contrast `[x for x in range(1000000)]` (eager, consumes memory) with `(x for x in range(1000000))` (lazy generator expression)."
            },
            {
                "id": "py_int_003",
                "question": "How does Python manage memory (Reference Counting & Cyclic GC)?",
                "category": "Python",
                "answer": "1. Reference Counting: Every Python object has an internal reference counter (`ob_refcnt`). When a reference is created, count increments; when deleted or goes out of scope, count decrements. When count reaches 0, memory is immediately reclaimed.\n2. Generational Cyclic Garbage Collector: Handles circular references (Object A -> Object B -> Object A) that reference counting alone cannot resolve. It tracks container objects across 3 generations (Gen 0, 1, 2) based on allocation frequency.",
                "tips": "Mention that PyObject header stores `ob_refcnt` and `ob_type`."
            }
        ]
    },
    "dbms_sql_interview": {
        "title": "DBMS & SQL Interview",
        "description": "ACID properties, Normalization, Clustered Indexing, and Complex Queries.",
        "icon": "database",
        "questions": [
            {
                "id": "db_int_001",
                "question": "Explain ACID properties with a Banking Transfer example.",
                "category": "DBMS",
                "answer": "Suppose Alice transfers Rs. 1000 to Bob:\n• Atomicity: Either both steps (debit Alice Rs. 1000 and credit Bob Rs. 1000) succeed together, or the entire operation is rolled back if power fails.\n• Consistency: Database constraints remain valid (e.g., Alice's balance cannot go negative, and total money in system remains invariant).\n• Isolation: Concurrent transactions cannot see partial transfer states. Another query will see Alice's money before the transfer or after, never in-between.\n• Durability: Once the transaction commits, changes are written to disk / write-ahead log (WAL) and will survive any subsequent system crash.",
                "tips": "Always use the banking transfer example because interviewers instantly relate to it."
            },
            {
                "id": "db_int_002",
                "question": "What is the difference between Clustered and Non-Clustered Indexes?",
                "category": "DBMS",
                "answer": "• Clustered Index: Determines the physical order of data rows on the disk. Leaf nodes contain actual data records. A table can have ONLY ONE clustered index (typically the Primary Key).\n• Non-Clustered Index: Stored separately from physical data rows. Leaf nodes contain index keys and row pointers (bookmarks / primary key values) pointing to actual data. A table can have multiple non-clustered indexes.",
                "tips": "Analogy: A clustered index is like pages of a dictionary arranged alphabetically; a non-clustered index is like the index at the back of a textbook."
            },
            {
                "id": "db_int_003",
                "question": "Explain Normalization forms (1NF, 2NF, 3NF, BCNF) simply.",
                "category": "DBMS",
                "answer": "• 1NF: Atomic values only in columns; no repeating groups or arrays; primary key defined.\n• 2NF: 1NF + No Partial Dependency (every non-key column must depend on the WHOLE candidate key, not just a subset of composite key).\n• 3NF: 2NF + No Transitive Dependency (non-key columns must not depend on other non-key columns; X -> Y and Y -> Z is eliminated).\n• BCNF (Boyce-Codd): Stricter 3NF; for every functional dependency X -> Y, X MUST be a Super Key.",
                "tips": "Mnemonic: 'Every attribute must depend on the key [1NF], the whole key [2NF], and nothing but the key [3NF], so help me Codd'."
            }
        ]
    },
    "os_cn_interview": {
        "title": "OS & Computer Networks Interview",
        "description": "Process vs Thread, Deadlocks, Paging, TCP vs UDP, and HTTP/HTTPS.",
        "icon": "hard-drive",
        "questions": [
            {
                "id": "os_int_001",
                "question": "What is Virtual Memory and Paging in Operating Systems?",
                "category": "Operating Systems",
                "answer": "• Virtual Memory: A memory management technique that gives an application the illusion of contiguous, dedicated RAM larger than physical hardware, mapping virtual addresses to physical frames.\n• Paging: A non-contiguous memory allocation scheme where virtual memory is broken into fixed-size blocks called 'Pages', and physical memory into same-sized blocks called 'Frames'.\n• MMU (Memory Management Unit) uses a Page Table and TLB (Translation Lookaside Buffer cache) to translate virtual addresses into physical addresses. When a requested page is not in RAM, a 'Page Fault' trap occurs to bring it from disk.",
                "tips": "Mention TLB hit ratio and Thrashing prevention."
            },
            {
                "id": "os_int_002",
                "question": "What is the difference between TCP and UDP?",
                "category": "Computer Networks",
                "answer": "• TCP (Transmission Control Protocol): Connection-oriented (3-way handshake), reliable (guarantees packet delivery via ACKs & retransmissions), ordered (sequences packets), includes flow & congestion control. Used for HTTP, HTTPS, FTP, SSH, Email.\n• UDP (User Datagram Protocol): Connectionless, unreliable (fire-and-forget, no ACKs), unordered, lightweight with minimal overhead. Used for VoIP, video streaming, DNS lookups, online multiplayer gaming.",
                "tips": "Highlight the trade-off: TCP prioritizes accuracy and reliability; UDP prioritizes low latency and speed."
            },
            {
                "id": "os_int_003",
                "question": "Explain the difference between Mutex and Semaphore.",
                "category": "Operating Systems",
                "answer": "• Mutex (Mutual Exclusion Object): A locking mechanism used to synchronize access to a single resource. Ownership exists: only the thread that locked the mutex can unlock it (strictly binary 0 or 1).\n• Counting Semaphore: A signaling mechanism that maintains an integer counter tracking available units of a shared resource. Any thread can signal (release) or wait (acquire). When counter = 0, subsequent threads block.",
                "tips": "Remember: A Mutex is a lock owned by one thread; a Semaphore is a signal shared among multiple threads."
            }
        ]
    },
    "dsa_interview": {
        "title": "Data Structures & Algorithms Interview",
        "description": "Time/Space complexity, sorting trade-offs, graph traversals, and dynamic programming.",
        "icon": "git-branch",
        "questions": [
            {
                "id": "dsa_int_001",
                "question": "Compare MergeSort and QuickSort. When would you choose one over the other?",
                "category": "Algorithms",
                "answer": "• MergeSort: Time complexity is ALWAYS O(N log N) in best, average, and worst cases. Stable sort. Requires O(N) auxiliary memory for merging. Ideal for sorting Linked Lists and external sorting of large disk files.\n• QuickSort: Time complexity is O(N log N) average, but O(N^2) worst case (e.g. sorted array with bad pivot). In-place sort requiring O(log N) stack memory. Cache-friendly with small constant factors. Standard choice for general in-memory array sorting.",
                "tips": "Mention randomized pivot selection or median-of-three to avoid worst-case QuickSort performance."
            },
            {
                "id": "dsa_int_002",
                "question": "What is Dynamic Programming and how does it differ from Divide and Conquer?",
                "category": "Algorithms",
                "answer": "• Divide and Conquer: Splits a problem into independent subproblems, solves them recursively, and combines results (e.g., MergeSort). Does not store intermediate results because subproblems do not overlap.\n• Dynamic Programming (DP): Used when problems exhibit 'Overlapping Subproblems' and 'Optimal Substructure'. It solves each subproblem once and stores the solution in a lookup table (Memoization [Top-Down] or Tabulation [Bottom-Up]) to avoid redundant recomputations (e.g., Fibonacci, Knapsack, Longest Common Subsequence).",
                "tips": "Emphasize Memoization vs Tabulation."
            }
        ]
    }
};


# ==========================================
# 2. COMPANY INFORMATION DATA
# ==========================================
companies_data = [
    {
        "id": "tcs",
        "name": "Tata Consultancy Services (TCS)",
        "tagline": "Building on Belief",
        "logo": "briefcase",
        "category": "IT Services & Consulting",
        "roles": ["Ninja (3.36 - 3.6 LPA)", "Digital (7.0 - 7.5 LPA)", "Prime (9.0 - 11.5 LPA)"],
        "eligibility": {
            "cgpa": "60% or 6.0 CGPA throughout (10th, 12th/Diploma, UG/PG)",
            "backlogs": "Max 1 active backlog permitted at test time (must clear before joining)",
            "gaps": "Overall education gap not exceeding 24 months",
            "disciplines": "B.E. / B.Tech / M.E. / M.Tech / MCA / M.Sc (All Branches)"
        },
        "selectionProcess": [
            {"round": 1, "title": "TCS National Qualifier Test (NQT)", "type": "Online Test", "desc": "Foundational Section (Numerical, Verbal, Reasoning) + Advanced Section (Advanced Quant & Reasoning + 2 Coding Problems)."},
            {"round": 2, "title": "Technical Interview", "type": "Virtual / In-Person", "desc": "Projects, C/Java/Python fundamentals, DBMS, SQL, and OOP concepts."},
            {"round": 3, "title": "HR & Managerial Round", "type": "Interview", "desc": "Behavioral questions, relocation willingness, night shift acceptance, background verification."}
        ],
        "examPattern": {
            "duration": "165 - 180 Minutes",
            "sections": [
                {"name": "Numerical Ability", "questions": 20, "time": "25 mins"},
                {"name": "Verbal Ability", "questions": 25, "time": "25 mins"},
                {"name": "Reasoning Ability", "questions": 20, "time": "25 mins"},
                {"name": "Advanced Quantitative & Reasoning", "questions": 15, "time": "25 mins"},
                {"name": "Advanced Coding (2 Problems)", "questions": 2, "time": "65 mins"}
            ]
        },
        "technicalPrep": [
            "Strings and Array manipulation in C / Python / Java",
            "Matrix operations, Number theory (GCD, Primes, Base conversions)",
            "OOP pillars with practical code demonstrations",
            "SQL queries involving JOINs, GROUP BY, and aggregate functions",
            "Deep architectural knowledge of your final-year college project"
        ],
        "hrPrep": [
            "Why do you want to join TCS over competitors?",
            "Are you ready to relocate anywhere in India and accept shifts?",
            "How do you handle team conflicts during high-pressure sprints?"
        ],
        "disclaimer": "Recruitment criteria, test patterns, and compensation bands are subject to revision per official TCS Campus Hiring notices."
    },
    {
        "id": "infosys",
        "name": "Infosys",
        "tagline": "Navigate your next",
        "logo": "globe",
        "category": "IT Services & Consulting",
        "roles": ["Systems Engineer (3.6 LPA)", "Digital Specialist Engineer - DSE (6.25 LPA)", "Specialist Programmer - SP (9.5 LPA)"],
        "eligibility": {
            "cgpa": "60% or 6.0 CGPA throughout (10th, 12th, and Degree)",
            "backlogs": "Zero active backlogs at time of selection",
            "gaps": "Up to 2 years education gap permitted with valid justification",
            "disciplines": "All engineering streams eligible for Systems Engineer; CS/IT preferred for DSE/SP"
        },
        "selectionProcess": [
            {"round": 1, "title": "Infosys Online Test (InfyTQ / Campus Exam)", "type": "Online Test", "desc": "Reasoning Ability, Technical Mathematical Ability, Verbal Ability, Pseudocode, and Puzzle Solving."},
            {"round": 2, "title": "Technical + HR Interview", "type": "Combined Interview", "desc": "Discussion of coding solutions, OOP concepts, DBMS, and behavioral cultural fit."}
        ],
        "examPattern": {
            "duration": "100 Minutes",
            "sections": [
                {"name": "Reasoning Ability", "questions": 15, "time": "25 mins"},
                {"name": "Technical Mathematical Ability", "questions": 10, "time": "35 mins"},
                {"name": "Verbal Ability", "questions": 20, "time": "20 mins"},
                {"name": "Pseudocode", "questions": 5, "time": "10 mins"},
                {"name": "Numerical Puzzle Solving", "questions": 4, "time": "10 mins"}
            ]
        },
        "technicalPrep": [
            "Data structures: Linked Lists, Binary Trees, Stacks, Queues",
            "Pseudocode tracing and bitwise operator questions",
            "SQL normalization, transactions, and index mechanics",
            "C++/Java/Python syntax and memory behavior"
        ],
        "hrPrep": [
            "Why Infosys? Knowledge about the Mysore Training Campus",
            "Tell me about a time you adapted to a completely unfamiliar technology",
            "Willingness to sign service agreements / training commitments"
        ],
        "disclaimer": "Information subject to periodic updates per official Infosys Careers portal."
    },
    {
        "id": "wipro",
        "name": "Wipro",
        "tagline": "Ambition Realized",
        "logo": "cpu",
        "category": "IT Services",
        "roles": ["Project Engineer - Elite (3.5 LPA)", "Turbo (6.5 LPA)"],
        "eligibility": {
            "cgpa": "60% or 6.0 CGPA in 10th, 12th, and Graduation",
            "backlogs": "Max 1 backlog allowed at test; 0 backlogs at joining",
            "gaps": "Maximum 3 years education gap allowed",
            "disciplines": "B.E./B.Tech/5-year Integrated M.Tech (All engineering branches)"
        },
        "selectionProcess": [
            {"round": 1, "title": "National Talent Hunt (NTH) Online Assessment", "type": "Online Test", "desc": "Aptitude + Written Communication (Essay) + Coding (2 problems)."},
            {"round": 2, "title": "Technical Interview", "type": "Virtual Interview", "desc": "Fundamental computer science concepts, project Q&A, and resume walk-through."},
            {"round": 3, "title": "HR Interview", "type": "Virtual Interview", "desc": "Communication, personality, career goals, shift and relocation agreement."}
        ],
        "examPattern": {
            "duration": "128 Minutes",
            "sections": [
                {"name": "Aptitude (Quant, Logical, Verbal)", "questions": 48, "time": "48 mins"},
                {"name": "Written Communication (Essay Writing)", "questions": 1, "time": "20 mins"},
                {"name": "Coding Round (2 Problems)", "questions": 2, "time": "60 mins"}
            ]
        },
        "technicalPrep": [
            "Basic and intermediate coding problems (arrays, string reversals, patterns)",
            "Pointers, structures, and memory allocation in C",
            "Basic SQL and DBMS terminology",
            "Project architecture and individual contributions"
        ],
        "hrPrep": [
            "Essay writing guidelines: Structure in Intro-Body-Conclusion with high grammar accuracy",
            "Why Wipro? Do you know the Five Wipro Values (Spirit of Wipro)?",
            "Handling relocation to major hubs (Bangalore, Hyderabad, Pune, Chennai)"
        ],
        "disclaimer": "Recruitment details should be verified against active Wipro Elite NTH notifications."
    },
    {
        "id": "accenture",
        "name": "Accenture",
        "tagline": "Let there be change",
        "logo": "zap",
        "category": "Management & Technology Consulting",
        "roles": ["Associate Software Engineer - ASE (4.5 LPA)", "Advanced ASE - FSE (6.5 - 11.0 LPA)"],
        "eligibility": {
            "cgpa": "65% or 6.5 CGPA throughout (10th, 12th, and Engineering)",
            "backlogs": "No active backlogs at time of recruitment process",
            "gaps": "Maximum 1 year education gap",
            "disciplines": "All streams of B.E./B.Tech/M.E./M.Tech/MCA/M.Sc"
        },
        "selectionProcess": [
            {"round": 1, "title": "Cognitive and Technical Assessment", "type": "Online Elimination Test", "desc": "English Ability, Critical Thinking, Abstract Reasoning, Common Application & MS Office, Pseudocode, Networking & Cloud Security."},
            {"round": 2, "title": "Coding Assessment", "type": "Online Test", "desc": "2 Coding problems (45 minutes) - Mandatory to pass to qualify for interview."},
            {"round": 3, "title": "Communication Assessment", "type": "Automated AI Speaking Test", "desc": "Reading, listening, repeating sentences, storytelling (non-elimination but factored into final score)."},
            {"round": 4, "title": "HR & Technical Interview", "type": "Virtual Interview", "desc": "Project deep-dive, situational questions, adaptability."}
        ],
        "examPattern": {
            "duration": "90 mins (Cognitive) + 45 mins (Coding)",
            "sections": [
                {"name": "Cognitive Ability (English, Critical Reasoning, Abstract)", "questions": 50, "time": "50 mins"},
                {"name": "Technical Assessment (Pseudocode, Cloud, Security)", "questions": 40, "time": "40 mins"},
                {"name": "Coding (2 Problems)", "questions": 2, "time": "45 mins"}
            ]
        },
        "technicalPrep": [
            "Strong command of Pseudocode tracing (bitwise, loops, recursion)",
            "Cloud fundamentals (SaaS, PaaS, IaaS) and basic cybersecurity terms",
            "MS Office and common productivity tool shortcuts/features",
            "Coding in C++, Java, or Python with optimal time complexity"
        ],
        "hrPrep": [
            "Tell me about a difficult problem you resolved during your academic projects",
            "How do you stay abreast of rapid technology shifts (AI, Cloud)?",
            "Flexibility with rotational shifts and cross-functional teams"
        ],
        "disclaimer": "Accenture criteria and role packages fluctuate per academic hiring season."
    },
    {
        "id": "cognizant",
        "name": "Cognizant",
        "tagline": "Intuition engineered",
        "logo": "terminal",
        "category": "IT Services & Consulting",
        "roles": ["GenC (4.0 LPA)", "GenC Elevate (4.25 - 5.5 LPA)", "GenC Next (6.75 - 9.0 LPA)"],
        "eligibility": {
            "cgpa": "60% or 6.0 CGPA throughout 10th, 12th, and Engineering",
            "backlogs": "Zero active backlogs at recruitment",
            "gaps": "Maximum 2 years gap in education",
            "disciplines": "B.E. / B.Tech / M.E. / M.Tech / MCA (CSE, IT, ECE, EEE, Mechanical, Civil etc.)"
        },
        "selectionProcess": [
            {"round": 1, "title": "Cognitive Aptitude & Communication", "type": "Online Assessment", "desc": "Quantitative, Analytical, English Comprehension, and Communication."},
            {"round": 2, "title": "Technical Assessment / Skill-based Coding", "type": "Online Test", "desc": "Data Structures, Algorithms, SQL, and Web Technologies (for Elevate/Next tracks)."},
            {"round": 3, "title": "Technical and HR Interview", "type": "Interview", "desc": "Programming, database concepts, project demonstration, and HR queries."}
        ],
        "examPattern": {
            "duration": "100 - 120 Minutes",
            "sections": [
                {"name": "Quantitative Aptitude", "questions": 25, "time": "35 mins"},
                {"name": "Logical Reasoning", "questions": 25, "time": "35 mins"},
                {"name": "Verbal Ability", "questions": 20, "time": "20 mins"},
                {"name": "Coding (Skill-based)", "questions": 2, "time": "40 mins"}
            ]
        },
        "technicalPrep": [
            "Mastering arrays, strings, hash maps, and linked lists",
            "SQL aggregate queries and schema design",
            "Object-Oriented Programming principles",
            "Web fundamentals: HTML, CSS, JavaScript, REST APIs"
        ],
        "hrPrep": [
            "Why Cognizant? What domains do you know Cognizant operates in?",
            "How do you adapt when project priorities change abruptly?",
            "Location preferences and willingness to relocate"
        ],
        "disclaimer": "Official recruitment announcements supersede these guidelines."
    },
    {
        "id": "capgemini",
        "name": "Capgemini",
        "tagline": "Get the future you want",
        "logo": "award",
        "category": "Consulting, Tech Services & Digital Transformation",
        "roles": ["Analyst (4.0 - 4.25 LPA)", "Senior Analyst (5.75 - 7.5 LPA)"],
        "eligibility": {
            "cgpa": "60% throughout (10th, 12th, and UG)",
            "backlogs": "No active backlogs allowed",
            "gaps": "Max 1 year education gap between 12th and college",
            "disciplines": "All engineering disciplines"
        },
        "selectionProcess": [
            {"round": 1, "title": "Technical Assessment (Pseudocode)", "type": "Online Test", "desc": "30 questions testing data structures, algorithms, bitwise logic, and code tracing."},
            {"round": 2, "title": "English Communication", "type": "Online Test", "desc": "30 MCQ questions covering grammar, vocabulary, sentence correction."},
            {"round": 3, "title": "Game-Based Aptitude", "type": "Interactive Games", "desc": "4 interactive cognitive games evaluating deductive reasoning, spatial memory, multitasking."},
            {"round": 4, "title": "Coding Round (for Higher Package)", "type": "Online Test", "desc": "2 coding problems (45 minutes)."},
            {"round": 5, "title": "Technical + HR Interview", "type": "Virtual Interview", "desc": "Resume-based discussion, basic coding, and behavioral fit."}
        ],
        "examPattern": {
            "duration": "140 Minutes",
            "sections": [
                {"name": "Pseudocode", "questions": 30, "time": "30 mins"},
                {"name": "English Communication", "questions": 30, "time": "30 mins"},
                {"name": "Game-Based Aptitude", "questions": 4, "time": "24 mins"},
                {"name": "Behavioral Profiling", "questions": 100, "time": "20 mins"},
                {"name": "Coding (Elevated track)", "questions": 2, "time": "45 mins"}
            ]
        },
        "technicalPrep": [
            "Pseudocode problem solving (tracing loops, conditional blocks, bitwise shifts)",
            "Cognitive memory and focus games practice",
            "Core C++/Java OOP concepts and collections",
            "Clean explanations of resume projects"
        ],
        "hrPrep": [
            "Why Capgemini? What sets Capgemini apart in European and global tech?",
            "Handling cross-cultural collaboration",
            "Comfort with shifts and relocations"
        ],
        "disclaimer": "Verify criteria with official Capgemini India campus notifications."
    },
    {
        "id": "ibm",
        "name": "IBM",
        "tagline": "Let's create",
        "logo": "layers",
        "category": "Cloud & Cognitive Enterprise",
        "roles": ["Associate System Engineer (4.5 - 5.5 LPA)", "Software Engineer (7.5 - 11.0 LPA)"],
        "eligibility": {
            "cgpa": "65% or 6.5 CGPA in 10th, 12th, and B.Tech",
            "backlogs": "0 active backlogs at time of application",
            "gaps": "Up to 1 year gap permitted with documentation",
            "disciplines": "B.E./B.Tech/M.E./M.Tech/MCA (CS, IT, ECE preferred)"
        },
        "selectionProcess": [
            {"round": 1, "title": "Cognitive Ability Assessment", "type": "Online Game Test", "desc": "Cognitive and problem-solving mini-games on IBM portal."},
            {"round": 2, "title": "English Language Test", "type": "Online Test", "desc": "Verbal ability, listening, and grammar."},
            {"round": 3, "title": "Coding Assessment (HackerRank)", "type": "Online Test", "desc": "Data structures and algorithm problems (typically 2-3 questions)."},
            {"round": 4, "title": "Technical Interview", "type": "Video Interview", "desc": "System design basics, OS, DB, Networks, and programming fundamentals."},
            {"round": 5, "title": "HR Interview", "type": "Video Interview", "desc": "Cultural fit, behavioral questions, IBM core principles."}
        ],
        "examPattern": {
            "duration": "120 Minutes",
            "sections": [
                {"name": "Cognitive Games", "questions": 5, "time": "30 mins"},
                {"name": "English Fluency", "questions": 25, "time": "20 mins"},
                {"name": "Coding Round (HackerRank)", "questions": 2, "time": "60 mins"}
            ]
        },
        "technicalPrep": [
            "Solid algorithm skills: binary search, trees, dynamic programming, two pointers",
            "Familiarity with cloud concepts (Red Hat OpenShift, Hybrid Cloud, Containers)",
            "DBMS indexing, ACID properties, and relational schema normalization",
            "Operating system concepts: processes, threads, virtual memory"
        ],
        "hrPrep": [
            "Demonstrate familiarity with IBM's focus on Hybrid Cloud and Enterprise AI (watsonx)",
            "Discuss leadership in group projects and overcoming academic hurdles",
            "STAR method responses for teamwork and resilience"
        ],
        "disclaimer": "Guidelines subject to change based on IBM University Relations policies."
    },
    {
        "id": "hcl",
        "name": "HCLTech",
        "tagline": "Supercharging Progress",
        "logo": "server",
        "category": "Next-Gen IT Services",
        "roles": ["Graduate Trainee / Software Engineer (3.65 - 4.75 LPA)"],
        "eligibility": {
            "cgpa": "65% or 6.5 CGPA in 10th, 12th, and Degree",
            "backlogs": "Zero standing arrears at interview time",
            "gaps": "Maximum 1 year gap permitted",
            "disciplines": "B.E. / B.Tech / MCA (All streams)"
        },
        "selectionProcess": [
            {"round": 1, "title": "Aptitude and Technical Test", "type": "Online Test", "desc": "Quantitative, Logical, Verbal, and Basic Technical MCQs."},
            {"round": 2, "title": "Technical Interview", "type": "Virtual Interview", "desc": "Assessment of programming languages, DBMS, data structures, and mini-projects."},
            {"round": 3, "title": "HR Round", "type": "Interview", "desc": "Verification of credentials, communication, shift preferences."}
        ],
        "examPattern": {
            "duration": "90 Minutes",
            "sections": [
                {"name": "Quantitative Aptitude", "questions": 15, "time": "20 mins"},
                {"name": "Reasoning Ability", "questions": 15, "time": "20 mins"},
                {"name": "Verbal Ability", "questions": 15, "time": "20 mins"},
                {"name": "Technical Basics (C/Java/DB)", "questions": 15, "time": "30 mins"}
            ]
        },
        "technicalPrep": [
            "C and Java fundamental syntax, loops, and conditional statements",
            "Basics of SQL queries and primary key constraints",
            "Object-Oriented Programming (encapsulation, inheritance)",
            "Clarity on resume academic projects"
        ],
        "hrPrep": [
            "Why choose HCLTech over other service providers?",
            "Confidence in spoken English and situational responses",
            "Readiness for rotational shifts and 24x7 support environments"
        ],
        "disclaimer": "Subject to official announcements by HCLTech Talent Acquisition."
    },
    {
        "id": "tech_mahindra",
        "name": "Tech Mahindra",
        "tagline": "Connected World. Connected Experiences.",
        "logo": "terminal",
        "category": "Digital Consulting & IT Services",
        "roles": ["Associate Software Engineer (3.25 - 4.5 LPA)", "SuperCoder (5.5 - 7.0 LPA)"],
        "eligibility": {
            "cgpa": "60% or 6.0 CGPA throughout 10th, 12th, and B.Tech",
            "backlogs": "No active arrears",
            "gaps": "Maximum 1 year education gap",
            "disciplines": "All Engineering Streams"
        },
        "selectionProcess": [
            {"round": 1, "title": "Online Aptitude Assessment", "type": "Online Test", "desc": "Quant, English, and Analytical reasoning."},
            {"round": 2, "title": "Story Writing / Essay & Psychometric Test", "type": "Online Test", "desc": "Image-based narrative writing to evaluate creativity and English syntax."},
            {"round": 3, "title": "Conversational & Speech Evaluation", "type": "Automated Audio Test", "desc": "Listening, repeat sentences, speaking fluency."},
            {"round": 4, "title": "Technical and HR Interview", "type": "Virtual Interview", "desc": "Technical evaluation followed by HR screening."}
        ],
        "examPattern": {
            "duration": "105 Minutes",
            "sections": [
                {"name": "General Aptitude", "questions": 75, "time": "50 mins"},
                {"name": "Story Writing (Image prompt)", "questions": 1, "time": "15 mins"},
                {"name": "Technical Test & Coding", "questions": 26, "time": "40 mins"}
            ]
        },
        "technicalPrep": [
            "Good command of basic data structures (arrays, strings, stacks)",
            "SQL fundamentals and basic joins",
            "C and Python syntax questions",
            "Final year project presentation"
        ],
        "hrPrep": [
            "Story writing practice: Describe character, conflict, and positive resolution clearly",
            "Spoken clarity and proper tone for automated conversational round",
            "General background and willingness to relocate"
        ],
        "disclaimer": "Consult official Tech Mahindra placement circulars for current criteria."
    },
    {
        "id": "deloitte",
        "name": "Deloitte",
        "tagline": "Making an impact that matters",
        "logo": "check-circle",
        "category": "Audit, Consulting, Advisory & Tech",
        "roles": ["Analyst - Deloitte USI (4.5 - 7.6 LPA)", "Associate Analyst (4.0 - 5.5 LPA)"],
        "eligibility": {
            "cgpa": "60% or 6.5 CGPA throughout (no active backlogs)",
            "backlogs": "Zero active backlogs at time of interview",
            "gaps": "Maximum 1 year education gap",
            "disciplines": "B.E. / B.Tech / MCA (All branches eligible)"
        },
        "selectionProcess": [
            {"round": 1, "title": "Online Assessment (AMCAT / Custom)", "type": "Online Test", "desc": "Quantitative Ability, Logical Reasoning, Verbal Ability, and Computer Programming fundamentals."},
            {"round": 2, "title": "Versant English Speaking Assessment", "type": "Automated Test", "desc": "Evaluates pronunciation, vocabulary, fluency, sentence mastery."},
            {"round": 3, "title": "Technical Interview", "type": "Virtual Interview", "desc": "In-depth questions on projects, DSA, SQL, cloud, and problem-solving."},
            {"round": 4, "title": "Managerial & HR Interview", "type": "Virtual Interview", "desc": "Business case scenarios, client management scenarios, leadership capabilities."}
        ],
        "examPattern": {
            "duration": "95 Minutes",
            "sections": [
                {"name": "Quantitative Ability", "questions": 20, "time": "25 mins"},
                {"name": "Logical Reasoning", "questions": 20, "time": "25 mins"},
                {"name": "Verbal Ability", "questions": 20, "time": "20 mins"},
                {"name": "Computer Programming Basics", "questions": 20, "time": "25 mins"}
            ]
        },
        "technicalPrep": [
            "Structured problem-solving and algorithmic logic",
            "Advanced SQL queries and database design fundamentals",
            "Web architecture and API fundamentals (REST, JSON)",
            "System design basics and case study thinking"
        ],
        "hrPrep": [
            "Why Deloitte? Knowledge about USI (United States-India) vs Deloitte India",
            "Handling ethical dilemmas and high-stakes client deadlines",
            "Demonstrated leadership in student committees and hackathons"
        ],
        "disclaimer": "Hiring standards and compensation bands vary across business service lines (Advisory vs Consulting vs Tech)."
    }
]

# ==========================================
# EXPORT
# ==========================================
os.makedirs("data/interview", exist_ok=True)
os.makedirs("data/companies", exist_ok=True)

# Export Interview Data
interview_js = f"// Interview Preparation Data\nwindow.InterviewData = {json.dumps(interview_data, indent=2)};\n"
with open("data/interview/interview_data.js", "w", encoding="utf-8") as f:
    f.write(interview_js)
with open("data/interview/interview_data.json", "w", encoding="utf-8") as f:
    json.dump(interview_data, f, indent=2)
print("Exported data/interview/interview_data.js and .json")

# Export Companies Data
companies_js = f"// Top 10 Recruiters Placement Preparation Guide\nwindow.CompaniesData = {json.dumps(companies_data, indent=2)};\n"
with open("data/companies/companies_data.js", "w", encoding="utf-8") as f:
    f.write(companies_js)
with open("data/companies/companies_data.json", "w", encoding="utf-8") as f:
    json.dump(companies_data, f, indent=2)
print("Exported data/companies/companies_data.js and .json")

print("All Interview & Company data successfully generated!")
