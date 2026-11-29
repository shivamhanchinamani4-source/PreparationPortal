// Interview Preparation Data
window.InterviewData = {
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
        "tips": "Never give clich\u00e9 fake weaknesses like 'I am too much of a perfectionist' or 'I work too hard'."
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
        "answer": "Use STAR:\n\u2022 Situation: In our college capstone project, my teammate and I disagreed on whether to use React or vanilla JS with Django.\n\u2022 Task: We needed to decide quickly to meet the Sprint deadline.\n\u2022 Action: Instead of arguing preferences, I scheduled a 30-minute benchmark discussion where we listed our team's existing skillset, build complexity, and load times. We compromised on React for modularity and divided components evenly.\n\u2022 Result: We delivered the project two days ahead of deadline with zero regression bugs.",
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
        "answer": "\u2022 Synchronous: Blocking execution. The program executes tasks sequentially; each operation must finish before the next begins. The thread is halted while waiting for I/O or network responses.\n\u2022 Asynchronous: Non-blocking execution. A long-running task (e.g., file read, API call) is initiated, and execution continues immediately on subsequent instructions. When the async task finishes, a callback, promise, or event loop notifies the application.",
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
        "answer": "\u2022 malloc(size_t size): Allocates uninitialized memory of specified byte size. Leaves garbage values in allocated block.\n\u2022 calloc(size_t num, size_t size): Allocates memory for an array of `num` elements of `size` bytes each and initializes all bytes to zero.\n\u2022 realloc(void *ptr, size_t new_size): Resizes previously allocated block, preserving existing content up to minimum of old and new sizes.\n\u2022 free(void *ptr): Deallocates previously heap-allocated memory and returns it to the OS. Does not reset `ptr` to NULL.",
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
        "answer": "\u2022 Pointer to Constant (`const int *ptr;` or `int const *ptr;`): The data being pointed to is constant and cannot be modified through the pointer (*ptr = 20 is ILLEGAL). However, the pointer itself can point to another memory address.\n\u2022 Constant Pointer (`int * const ptr = &x;`): The pointer itself is constant and cannot change the address it holds (ptr = &y is ILLEGAL). However, the value at the address can be changed (*ptr = 20 is LEGAL).",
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
        "answer": "Smart pointers manage dynamic heap memory using RAII (Resource Acquisition Is Initialization), deallocating memory automatically when leaving scope.\n\u2022 std::unique_ptr: Exclusive ownership model. Cannot be copied, only moved (`std::move`). Zero runtime overhead compared to raw pointer.\n\u2022 std::shared_ptr: Shared ownership model using atomic reference counting. When the reference count drops to 0, the managed object is destroyed.\n\u2022 std::weak_ptr: Non-owning observer of a shared_ptr, used to break circular reference cycles.",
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
        "answer": "1. ClassLoader Subsystem: Loads, Links (Verify, Prepare, Resolve), and Initializes .class bytecode.\n2. JVM Memory Area:\n   \u2022 Method Area/Metaspace: Stores class metadata, bytecode, static variables.\n   \u2022 Heap: Shared memory where all objects and instance variables reside.\n   \u2022 Java Stack: Thread-private; stores frames with local variables and partial results.\n   \u2022 PC Registers: Stores address of next JVM instruction per thread.\n   \u2022 Native Method Stack: For native C/C++ library invocations.\n3. Execution Engine: JIT (Just-In-Time) compiler + Interpreter + Garbage Collector (Generational GC).",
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
        "answer": "\u2022 Iterator: Any object implementing the iterator protocol (`__iter__()` and `__next__()`). You must manually keep track of state and raise `StopIteration`.\n\u2022 Generator: A convenient way to implement an iterator using a function with the `yield` statement. Python automatically handles saving execution state, resuming on `next()`, and raising `StopIteration` when completed. Generators are memory-efficient because they produce items on-demand (lazy evaluation).",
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
        "answer": "Suppose Alice transfers Rs. 1000 to Bob:\n\u2022 Atomicity: Either both steps (debit Alice Rs. 1000 and credit Bob Rs. 1000) succeed together, or the entire operation is rolled back if power fails.\n\u2022 Consistency: Database constraints remain valid (e.g., Alice's balance cannot go negative, and total money in system remains invariant).\n\u2022 Isolation: Concurrent transactions cannot see partial transfer states. Another query will see Alice's money before the transfer or after, never in-between.\n\u2022 Durability: Once the transaction commits, changes are written to disk / write-ahead log (WAL) and will survive any subsequent system crash.",
        "tips": "Always use the banking transfer example because interviewers instantly relate to it."
      },
      {
        "id": "db_int_002",
        "question": "What is the difference between Clustered and Non-Clustered Indexes?",
        "category": "DBMS",
        "answer": "\u2022 Clustered Index: Determines the physical order of data rows on the disk. Leaf nodes contain actual data records. A table can have ONLY ONE clustered index (typically the Primary Key).\n\u2022 Non-Clustered Index: Stored separately from physical data rows. Leaf nodes contain index keys and row pointers (bookmarks / primary key values) pointing to actual data. A table can have multiple non-clustered indexes.",
        "tips": "Analogy: A clustered index is like pages of a dictionary arranged alphabetically; a non-clustered index is like the index at the back of a textbook."
      },
      {
        "id": "db_int_003",
        "question": "Explain Normalization forms (1NF, 2NF, 3NF, BCNF) simply.",
        "category": "DBMS",
        "answer": "\u2022 1NF: Atomic values only in columns; no repeating groups or arrays; primary key defined.\n\u2022 2NF: 1NF + No Partial Dependency (every non-key column must depend on the WHOLE candidate key, not just a subset of composite key).\n\u2022 3NF: 2NF + No Transitive Dependency (non-key columns must not depend on other non-key columns; X -> Y and Y -> Z is eliminated).\n\u2022 BCNF (Boyce-Codd): Stricter 3NF; for every functional dependency X -> Y, X MUST be a Super Key.",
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
        "answer": "\u2022 Virtual Memory: A memory management technique that gives an application the illusion of contiguous, dedicated RAM larger than physical hardware, mapping virtual addresses to physical frames.\n\u2022 Paging: A non-contiguous memory allocation scheme where virtual memory is broken into fixed-size blocks called 'Pages', and physical memory into same-sized blocks called 'Frames'.\n\u2022 MMU (Memory Management Unit) uses a Page Table and TLB (Translation Lookaside Buffer cache) to translate virtual addresses into physical addresses. When a requested page is not in RAM, a 'Page Fault' trap occurs to bring it from disk.",
        "tips": "Mention TLB hit ratio and Thrashing prevention."
      },
      {
        "id": "os_int_002",
        "question": "What is the difference between TCP and UDP?",
        "category": "Computer Networks",
        "answer": "\u2022 TCP (Transmission Control Protocol): Connection-oriented (3-way handshake), reliable (guarantees packet delivery via ACKs & retransmissions), ordered (sequences packets), includes flow & congestion control. Used for HTTP, HTTPS, FTP, SSH, Email.\n\u2022 UDP (User Datagram Protocol): Connectionless, unreliable (fire-and-forget, no ACKs), unordered, lightweight with minimal overhead. Used for VoIP, video streaming, DNS lookups, online multiplayer gaming.",
        "tips": "Highlight the trade-off: TCP prioritizes accuracy and reliability; UDP prioritizes low latency and speed."
      },
      {
        "id": "os_int_003",
        "question": "Explain the difference between Mutex and Semaphore.",
        "category": "Operating Systems",
        "answer": "\u2022 Mutex (Mutual Exclusion Object): A locking mechanism used to synchronize access to a single resource. Ownership exists: only the thread that locked the mutex can unlock it (strictly binary 0 or 1).\n\u2022 Counting Semaphore: A signaling mechanism that maintains an integer counter tracking available units of a shared resource. Any thread can signal (release) or wait (acquire). When counter = 0, subsequent threads block.",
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
        "answer": "\u2022 MergeSort: Time complexity is ALWAYS O(N log N) in best, average, and worst cases. Stable sort. Requires O(N) auxiliary memory for merging. Ideal for sorting Linked Lists and external sorting of large disk files.\n\u2022 QuickSort: Time complexity is O(N log N) average, but O(N^2) worst case (e.g. sorted array with bad pivot). In-place sort requiring O(log N) stack memory. Cache-friendly with small constant factors. Standard choice for general in-memory array sorting.",
        "tips": "Mention randomized pivot selection or median-of-three to avoid worst-case QuickSort performance."
      },
      {
        "id": "dsa_int_002",
        "question": "What is Dynamic Programming and how does it differ from Divide and Conquer?",
        "category": "Algorithms",
        "answer": "\u2022 Divide and Conquer: Splits a problem into independent subproblems, solves them recursively, and combines results (e.g., MergeSort). Does not store intermediate results because subproblems do not overlap.\n\u2022 Dynamic Programming (DP): Used when problems exhibit 'Overlapping Subproblems' and 'Optimal Substructure'. It solves each subproblem once and stores the solution in a lookup table (Memoization [Top-Down] or Tabulation [Bottom-Up]) to avoid redundant recomputations (e.g., Fibonacci, Knapsack, Longest Common Subsequence).",
        "tips": "Emphasize Memoization vs Tabulation."
      }
    ]
  }
};
