/**
 * General Real-World Use Case Interview Questions — Part 2 (50 Questions)
 * Categories:
 * 6. Java and Python Scenarios (10)
 * 7. Data Structures and Algorithms Scenarios (10)
 * 8. Debugging and Error Handling (10)
 * 9. Teamwork and Project Management (10)
 * 10. HR and Situational Interview Questions (10)
 */

const makeUseCase = (
  questionId,
  category,
  topic,
  difficulty,
  title,
  scenario,
  problemStatement,
  question,
  interviewerExpects,
  suggestedApproach,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
) => ({
  questionId,
  section: 'Real-World Use Case Questions',
  category,
  topic,
  questionType: 'use_case',
  difficulty,
  title,
  question,
  scenario,
  problemStatement,
  interviewerExpects,
  suggestedApproach,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
});

module.exports = [
  // =========================================================================
  // 6. JAVA AND PYTHON SCENARIOS (UC-JP-001 to UC-JP-010)
  // =========================================================================
  makeUseCase(
    'UC-JP-001',
    'Java and Python Scenarios',
    'Java String Performance',
    'Easy',
    'Fixing Slow Report Building Using String Concatenation in a Loop',
    'A Java program builds an HTML table of 25,000 student rows using += string joining inside a loop and takes 18 seconds.',
    'Explain why immutable String joining gets slow in loops and replace it with a fast approach.',
    'A Java program constructing a large report using `+=` inside a loop becomes dramatically slower as rows grow. Why, and how do you fix it?',
    'Explains Java String immutability causing O(N²) copying and fixes it with StringBuilder or BufferedWriter.',
    [
      'Remember that Java String objects are immutable, so each += creates a brand-new String copy.',
      'Repeating this across 25,000 rows turns simple work into O(N²) time and creates heavy garbage collection.',
      'Use a single StringBuilder with append inside the loop, or write chunks directly with BufferedWriter.',
      'Prefer StringBuilder over StringBuffer for local single-threaded loops because it skips locking overhead.'
    ],
    'In Java, String objects are immutable, so using += inside a loop creates a new String and copies all previous text on every step. Across 25,000 rows, that turns linear work into quadratic O(N²) time and puts heavy pressure on garbage collection. Switching to a single StringBuilder with append updates a resizable buffer in place, cutting the runtime from seconds to a few milliseconds. For very large files, writing chunks directly to a BufferedWriter is even better for memory.',
    'Spring Boot JSON builders and CSV exporters use StringBuilder or streaming writers to generate large outputs quickly.',
    [
      'Joining immutable strings in a loop turns O(N) work into O(N²) time.',
      'Use StringBuilder instead of StringBuffer when only one thread accesses it.',
      'Stream huge reports directly with BufferedWriter instead of holding everything in RAM.'
    ],
    ['String Immutability', 'StringBuilder', 'Time Complexity', 'Garbage Collection']
  ),
  makeUseCase(
    'UC-JP-002',
    'Java and Python Scenarios',
    'Python Mutable Default Arguments',
    'Easy',
    'Fixing Cross-Student Data Leaks From Python Default List Parameters',
    'In a Python web app, a function using skills=[] as a default argument causes skills added by Student A to appear in Student B profile.',
    'Spot when Python creates default arguments and rewrite the function safely.',
    'A Python function with a default list argument `def register(item, items=[]):` retains previous callers items across requests. Why?',
    'Knows Python evaluates default values once when the function is defined, not on every call, and uses None instead.',
    [
      'Python builds default parameter values once at function definition time, so every call shares the same list.',
      'Change the default argument from an empty list to None.',
      'Inside the function, check if items is None and create a brand-new empty list.',
      'Use linters like pylint or ruff to catch mutable default lists, dicts, or sets automatically.'
    ],
    'Python creates default parameter values only once when the function is defined, not every time the function runs. So using skills=[] reuses the exact same list object across every call that omits it, mixing data between students. The standard fix is to set the default value to None. Inside the function, check if skills is None and assign a fresh empty list so each caller gets its own copy.',
    'Python linters like ruff automatically flag mutable default arguments so web apps do not leak data between user requests.',
    [
      'Never use empty lists, dicts, or sets as Python default arguments.',
      'Use None as the default and create the fresh list inside the function.',
      'Use default_factory when defining mutable defaults in Python dataclasses.'
    ],
    ['Python Binding', 'Mutable Defaults', 'None Sentinel', 'FastAPI / Flask']
  ),
  makeUseCase(
    'UC-JP-003',
    'Java and Python Scenarios',
    'Java HashMap Key Contracts',
    'Medium',
    'Debugging Missing Keys in a Java HashMap When Custom Objects Change',
    'A custom student object is stored as a key in a Java HashMap. Later someone changes its roll number with a setter, and map.get returns null.',
    'Explain how changing key fields breaks hashCode lookup and design safe HashMap keys.',
    'If you insert a custom object as a key into a Java `HashMap` and then modify one of its fields used in `hashCode()`, what goes wrong?',
    'Explains how HashMap uses hashCode to pick a bucket and why keys should be immutable.',
    [
      'HashMap picks a storage bucket using the key hashCode when put is called.',
      'If a key field changes later, get computes a new hashCode, checks the wrong bucket, and returns null.',
      'Make custom Map key classes immutable with final fields and no setters, or use a Java record.',
      'Always override both equals and hashCode consistently using the same fields.'
    ],
    'A Java HashMap chooses which bucket to store an entry in using hashCode when you call put. If you change a field used in hashCode afterward, calling get or remove calculates a different bucket index and searches the wrong place. That makes the map return null even though the entry is still stuck inside taking up memory. The best fix is to make key objects immutable, for example by using a Java record, and always keep equals and hashCode consistent.',
    'Java caching code often uses immutable record classes for composite keys so their bucket hash can never change.',
    [
      'Always override hashCode whenever you override equals.',
      'Keep objects used as HashMap or HashSet keys immutable.',
      'Java record types generate final fields, equals, and hashCode automatically.'
    ],
    ['HashMap Contract', 'equals & hashCode', 'Immutability', 'Java Records']
  ),
  makeUseCase(
    'UC-JP-004',
    'Java and Python Scenarios',
    'Python Memory & Generators',
    'Medium',
    'Processing a 12 GB Log CSV in Python Without Crashing an 8 GB Server',
    'A Python script loads a 12 GB log file into a list comprehension all at once and crashes with MemoryError.',
    'Process huge files line by line using very little memory.',
    'Reading a massive multi-gigabyte file into a Python list crashes with `MemoryError`. How do you rewrite the pipeline to keep RAM flat?',
    'Replaces full list loading with lazy file iteration, generators with yield, or chunked reads.',
    [
      'Avoid read, readlines, or full list comprehensions on multi-gigabyte files.',
      'Open the file with a with block and loop over it line by line using a generator or yield.',
      'Process and write out each line right away so Python frees its memory immediately.',
      'For heavy analytics tables, read in fixed chunks using pandas read_csv with chunksize.'
    ],
    'A list comprehension tries to load every single row of the 12 GB file into RAM at once, which crashes an 8 GB server. Instead, I open the file with a context manager and read it lazily line by line using Python generators with yield. Each line gets parsed, processed, and written out before reading the next line. That keeps memory usage tiny and constant no matter how big the file grows.',
    'Python data pipelines process massive server logs on small machines by streaming lines through generators or reading fixed-size chunks.',
    [
      'List comprehensions load everything into RAM; generators produce one item at a time.',
      'Always use with open so file handles close safely when done.',
      'Use yield or chunksize when handling files larger than available RAM.'
    ],
    ['Python Generators', 'Lazy Evaluation', 'Streaming I/O', 'Memory Efficiency']
  ),
  makeUseCase(
    'UC-JP-005',
    'Java and Python Scenarios',
    'Python GIL & Concurrency',
    'Medium',
    'Why Python threading Did Not Speed Up Image Compression Tasks',
    'A developer adds 8 Python threads to speed up compressing 1,000 student photos, yet total runtime stays about the same.',
    'Explain the Python GIL and pick multiprocessing for CPU-heavy jobs.',
    'You added Python multi-threading to parallelize CPU-heavy image processing, yet total runtime stayed nearly identical. Why, and how do you speed it up?',
    'Explains the Global Interpreter Lock and distinguishes I/O-bound threads from CPU-bound multiprocessing.',
    [
      'In standard CPython, the GIL lets only one thread run Python bytecode at a time in a process.',
      'For CPU-heavy Python work, multiple threads still take turns on one core and do not run in parallel.',
      'Use ProcessPoolExecutor or multiprocessing so each worker gets its own process and CPU core.',
      'Keep using threading or asyncio for I/O-bound work like web calls and database queries.'
    ],
    'Standard CPython has a Global Interpreter Lock, called the GIL, which allows only one thread to execute Python bytecode at a time inside a process. Threads work great for I/O-bound tasks like HTTP calls or database waits because the GIL pauses while waiting. For CPU-heavy work in Python, however, threads cannot run across multiple cores at once. Switching to ProcessPoolExecutor creates separate OS processes so all CPU cores compress images in parallel.',
    'Python web servers handle many I/O requests with asyncio or threads, while background workers spawn separate processes for heavy CPU jobs.',
    [
      'Use threading or asyncio for I/O work and multiprocessing for CPU-heavy Python work.',
      'Some C-based libraries like NumPy release the GIL for heavy math kernels.',
      'Avoid sending huge objects back and forth between separate processes.'
    ],
    ['Python GIL', 'ProcessPoolExecutor', 'CPU vs I/O Bound', 'Multiprocessing']
  ),
  makeUseCase(
    'UC-JP-006',
    'Java and Python Scenarios',
    'Java NullPointerException Prevention',
    'Easy',
    'Eliminating Frequent Production NullPointerException Crashes in Java APIs',
    'Chained getter calls like user.getProfile().getUniversity().getCity() crash with NullPointerException whenever a student leaves university blank.',
    'Read optional nested fields safely without crashing the API.',
    'Nested getters like `student.getProfile().getCollege().getName()` keep throwing `NullPointerException` in production. What modern Java patterns prevent this?',
    'Uses Optional chains, API boundary validation, safe constant-first equals checks, and empty collections instead of null.',
    [
      'Validate required fields early at the controller layer so missing data returns HTTP 400.',
      'Use Optional.ofNullable with map and orElse to walk safely through optional nested objects.',
      'Write constant-first comparisons like ACTIVE.equals(status) so null status never crashes.',
      'Return empty lists instead of null from methods that return collections.'
    ],
    'Long getter chains crash with NullPointerException as soon as any optional object in the middle is missing. I prevent this by validating required fields early at the API controller with Bean Validation annotations. For optional nested fields, I wrap the chain in Optional.ofNullable using map and provide a clean default with orElse. I also put constants first in equals checks and return empty collections instead of null.',
    'Spring Boot services pair request DTO validation with Java Optional pipelines so missing optional profile fields never trigger 500 crashes.',
    [
      'Return empty lists instead of null from collection methods.',
      'Use Optional mainly for return values, not for class fields or parameters.',
      'Validate incoming API inputs early before business logic runs.'
    ],
    ['NullPointerException', 'Java Optional', 'Defensive Coding', 'Bean Validation']
  ),
  makeUseCase(
    'UC-JP-007',
    'Java and Python Scenarios',
    'Java Pass-by-Value Confusion',
    'Easy',
    'Fixing a Swap / Reassign Helper That Did Not Update Caller Variables in Java',
    'A Java method reassigns list = new ArrayList<>(), expecting the caller list to become empty, but the caller list stays unchanged.',
    'Explain how Java passes copies of references by value and fix the helper method.',
    'Why does reassigning an object parameter inside a Java method (`obj = new Something()`) NOT change the caller variable, whereas `obj.add(...)` DOES?',
    'Explains Java is always pass-by-value, passing a copy of the object reference address.',
    [
      'Java is always pass-by-value; for objects, it passes a copy of the reference address.',
      'Reassigning list = new ArrayList only changes the local copy to point to a new object.',
      'Calling list.clear or list.add changes the actual shared object that both references point to.',
      'If you want a brand-new list for the caller, return it from the method.'
    ],
    'Java is strictly pass-by-value, even for objects. When you pass an object to a method, Java passes a copy of the reference pointing to that object in memory. Reassigning the parameter inside the method only updates the local copy, so the caller variable still points to the old object. Calling a mutating method like clear or add modifies the shared object itself, which is why the caller sees that change.',
    'JDK methods like Collections.sort modify the passed list in place, while List.copyOf returns a brand-new list.',
    [
      'Java does not have pass-by-reference for reassigning caller variables.',
      'Reassigning a parameter changes only the local copy, not the caller.',
      'Python works the same way: rebinding a list name is local, while clear mutates the list.'
    ],
    ['Pass-by-Value', 'Object References', 'Heap vs Stack', 'Mutability']
  ),
  makeUseCase(
    'UC-JP-008',
    'Java and Python Scenarios',
    'Python Dictionary & Set Performance',
    'Easy',
    'Speeding Up Duplicate Roll-Number Check From 14 Seconds to 20 Milliseconds',
    'A Python script checks if each roll number is inside a list of 80,000 IDs inside a loop of 80,000 submissions, taking 14 seconds.',
    'Remove the slow quadratic lookup with a simple data structure change.',
    'Checking `if student_id in student_list` inside a loop takes 14 seconds for 80,000 students. What one-line data structure change fixes it?',
    'Spots O(N) list search inside an O(N) loop and converts the list to a set for O(1) average lookups.',
    [
      'Checking membership in a Python list scans items one by one in O(N) time.',
      'Doing that inside another loop of size N turns the whole script into O(N²) work.',
      'Convert the list to a set once before the loop so each lookup takes O(1) average time.',
      'Use dict.fromkeys if you also need to keep the original insertion order.'
    ],
    'Checking if an item is inside a Python list scans from the start every time, which is O(N). Doing that inside an 80,000-step loop creates O(N²) work and takes 14 seconds. Converting the list to a Python set once before the loop lets each lookup use a hash table in O(1) average time. That simple one-line change drops the runtime from 14 seconds down to milliseconds.',
    'Duplicate checkers and allowlist filters load IDs into a Python set or Java HashSet before checking large datasets.',
    [
      'In Python, checking membership in a list is O(N), while in a set or dict it is O(1) on average.',
      'In Java, make the same swap from ArrayList.contains to HashSet.',
      'Use dict if you need fast lookups while keeping insertion order.'
    ],
    ['Hash Set', 'Time Complexity O(N^2) vs O(N)', 'Python Internals']
  ),
  makeUseCase(
    'UC-JP-009',
    'Java and Python Scenarios',
    'Thread-Safe Singleton Initialization',
    'Medium',
    'Fixing Race Conditions in a Java Config Manager Loaded by Multiple Threads',
    'At startup, two threads call getInstance at the exact same time when instance is null, creating two separate config objects.',
    'Make sure only one singleton instance is ever created safely across threads.',
    'Why is `if (instance == null) { instance = new Config(); }` unsafe across multiple threads in Java, and how do you implement a clean thread-safe Singleton?',
    'Explains the check-then-act race, why volatile is needed for double-checked locking, and recommends the Holder class or enum.',
    [
      'Two threads can both see instance as null at the same time and create two separate objects.',
      'If using Double-Checked Locking, mark the instance field volatile to prevent unsafe instruction reordering.',
      'Use the cleaner Bill Pugh static inner Holder class or a single-value enum Singleton.',
      'In Spring Boot apps, simply let the framework manage singleton beans.'
    ],
    'A plain null check is not thread-safe because two threads can pass the check together and create two objects. Double-Checked Locking can fix it, but only if the field is marked volatile so no thread sees a half-built object. The cleanest Java approaches are the static inner Holder class, which relies on thread-safe class loading with no lock overhead, or a single-element enum Singleton. In Spring apps, letting the framework manage beans is even simpler.',
    'Java frameworks like Spring manage services and config loaders as singletons automatically so initialization happens safely once.',
    [
      'Mark the field volatile if you ever use Double-Checked Locking in Java.',
      'The static inner Holder class gives safe lazy creation without extra locking.',
      'Prefer dependency injection over global singletons when writing testable code.'
    ],
    ['Thread-Safe Singleton', 'Volatile', 'Double-Checked Locking', 'JVM Classloading']
  ),
  makeUseCase(
    'UC-JP-010',
    'Java and Python Scenarios',
    'Dependency Isolation & Packaging',
    'Easy',
    'Preventing Python Package Version Conflicts Between Two Projects on One Server',
    'Installing pandas 2.2 for a new analytics script breaks an older scraper that requires pandas 1.5 because both share global Python packages.',
    'Keep each project dependencies separated safely on the same machine.',
    'Two Python apps on the same server require incompatible versions of the same library. How do you deploy and manage both cleanly?',
    'Uses separate virtual environments or containers with pinned dependency files for each project.',
    [
      'Avoid installing app packages into the global system Python.',
      'Create a separate virtual environment for each project using venv or uv.',
      'Pin exact package versions in requirements.txt or a lockfile.',
      'Run each app with its own virtual environment Python, or put each app in its own Docker container.'
    ],
    'Installing packages globally means upgrading a library for one app can instantly break another app on the same server. I solve this by creating a separate Python virtual environment for each project using venv or uv, so each app gets its own isolated package folder. I pin exact versions in requirements.txt or a lockfile and run each script with its own environment interpreter. If the apps also need different OS libraries, Docker containers isolate them completely.',
    'Cloud platforms and CI pipelines always build Python projects inside isolated virtual environments or Docker containers.',
    [
      'Never install project dependencies into the OS system Python.',
      'Pin exact library versions so builds stay repeatable.',
      'Use Docker when apps also need different operating system packages.'
    ],
    ['Virtual Environments', 'Dependency Isolation', 'venv / pip', 'Reproducible Builds']
  ),

  // =========================================================================
  // 7. DATA STRUCTURES AND ALGORITHMS SCENARIOS (UC-DSA-001 to UC-DSA-010)
  // =========================================================================
  makeUseCase(
    'UC-DSA-001',
    'Data Structures and Algorithms Scenarios',
    'LRU Cache Design',
    'Medium',
    'Designing an O(1) Profile Cache With Eviction in Limited Memory',
    'A portal keeps the 1,000 most recently viewed company profiles in RAM and drops the oldest unused one when memory is full.',
    'Support both get and put operations in constant O(1) time.',
    'Which data structures would you combine to build an in-memory cache that evicts the Least Recently Used item in O(1) time?',
    'Pairs a HashMap for fast key lookup with a Doubly Linked List to track usage order in O(1).',
    [
      'A HashMap alone has no usage order, and an array alone is slow to reorder.',
      'Combine a HashMap mapping keys to nodes with a Doubly Linked List ordered from most recent to least recent.',
      'On get, find the node in the HashMap and move it to the front in O(1).',
      'On put when full, remove the tail node, delete its key from the HashMap, and insert the new node at the front.'
    ],
    'I would combine a HashMap with a Doubly Linked List. The HashMap gives O(1) lookup by mapping each key straight to its list node. The Doubly Linked List keeps items ordered by recency so moving a used item to the front or removing the least recently used tail node takes only O(1) pointer changes. In Java, LinkedHashMap can even do this out of the box.',
    'Redis LRU eviction, CPU caches, and browser caches use LRU ideas to keep frequently used items in fast memory.',
    [
      'HashMap plus Doubly Linked List supports both get and put in O(1) time.',
      'A singly linked list cannot remove a middle node in O(1) without its previous node.',
      'Dummy head and tail nodes make insertion and removal code simpler.'
    ],
    ['LRU Cache', 'HashMap', 'Doubly Linked List', 'O(1) Operations']
  ),
  makeUseCase(
    'UC-DSA-002',
    'Data Structures and Algorithms Scenarios',
    'Tries (Prefix Trees)',
    'Medium',
    'Fast Autocomplete Suggestions for Programming Skills & Company Names',
    'A resume builder needs instant prefix suggestions across 50,000 skill tags as the user types.',
    'Choose a data structure built specifically for fast prefix matching.',
    'How would you design an autocomplete engine that quickly finds matching words starting with a typed prefix?',
    'Uses a Trie so search time depends only on prefix length, and caches top suggestions per node.',
    [
      'In a Trie, each step represents one character and words with the same prefix share nodes.',
      'Walking a prefix of length L takes O(L) time, no matter how many total words are stored.',
      'Store the top 5 popular matches at each node so suggestions return instantly with no full search.',
      'Use fuzzy matching as a backup when a user makes a spelling mistake.'
    ],
    'A Trie, or Prefix Tree, is ideal for autocomplete because each node represents a character and shared prefixes share the same path. Walking a prefix of length L takes O(L) time regardless of whether the dictionary has 1,000 or 1 million words. To make suggestions instant, I can store the top 5 most popular words at each Trie node ahead of time. Then typing three letters takes just three steps to return suggestions.',
    'VS Code IntelliSense, phone contact search, and search-bar autocomplete commonly use Tries or compressed Radix Trees.',
    [
      'Trie lookup depends on prefix length L, not total word count N.',
      'Storing top suggestions per node trades a little RAM for instant responses.',
      'Radix Trees shrink long single-child chains to save memory.'
    ],
    ['Trie', 'Prefix Search', 'Radix Tree', 'Top-K Precomputation']
  ),
  makeUseCase(
    'UC-DSA-003',
    'Data Structures and Algorithms Scenarios',
    'Stacks & Undo/Redo Systems',
    'Easy',
    'Implementing Multi-Step Undo & Redo in a Resume Editor',
    'Users editing a resume want Ctrl+Z to undo edits and Ctrl+Y to redo them, while a new edit clears the old redo steps.',
    'Model undo and redo cleanly with O(1) push and pop steps.',
    'How do rich-text editors and design apps implement multi-step Undo (`Ctrl+Z`) and Redo (`Ctrl+Y`) using data structures?',
    'Uses two LIFO stacks called undoStack and redoStack, clearing redoStack on every new edit.',
    [
      'Keep two stacks: an undo stack for past actions and a redo stack for undone actions.',
      'On any new edit, push it onto the undo stack and clear the redo stack.',
      'On Undo, pop from the undo stack, revert the edit, and push it onto the redo stack.',
      'On Redo, pop from the redo stack, apply it again, and push it back onto the undo stack.'
    ],
    'I would use two LIFO stacks: an undo stack and a redo stack. Whenever the user makes a new edit, we push the change onto the undo stack and clear the redo stack because the future history has changed. Pressing Undo pops from the undo stack and pushes onto the redo stack, while Redo moves it back. All of these steps run in O(1) time, and storing small change deltas saves memory compared to full document copies.',
    'Google Docs, VS Code, and Figma use dual-stack undo and redo histories with a limit on maximum stored steps.',
    [
      'Always clear the redo stack when a new edit happens after an Undo.',
      'Store small diffs or commands instead of copying the whole document each time.',
      'Limit history depth so memory does not grow forever.'
    ],
    ['Two Stacks', 'LIFO', 'Command Pattern', 'Undo/Redo']
  ),
  makeUseCase(
    'UC-DSA-004',
    'Data Structures and Algorithms Scenarios',
    'Heaps / Priority Queues',
    'Medium',
    'Streaming Live Top 10 Coding Contest Leaderboard Without Re-Sorting Everything',
    'In a 5,000-student coding contest, scores update constantly and sorting the entire list every time wastes CPU.',
    'Track the top 10 highest scores efficiently as live updates arrive.',
    'How do you find and continuously maintain the Top 10 highest scores from millions of live score updates without sorting the entire dataset?',
    'Uses a Min-Heap of fixed size K to get O(N log K) time and O(K) space.',
    [
      'Use a Min-Heap of size 10 so the smallest score inside the current Top 10 sits at the top.',
      'When a new score arrives, insert it if the heap has fewer than 10 items, or replace the root if it beats the minimum.',
      'Reading the Top 10 only needs sorting those 10 items, which is effectively constant time.',
      'For full rank lookups across all students, mention Redis Sorted Sets.'
    ],
    'To track the Top 10 highest scores efficiently without sorting everyone, I use a Min-Heap of fixed size 10. It sounds opposite, but a Min-Heap keeps the lowest score of the Top 10 right at the root for instant O(1) comparison. Whenever a new score beats that root, I replace it in O(log 10) time. That lowers time complexity from O(N log N) sorting to O(N log K) using only O(K) memory.',
    'Trending topic trackers and live game leaderboards use fixed-size Min-Heaps or Redis Sorted Sets to avoid constant full re-sorting.',
    [
      'To track the Top K largest values, use a Min-Heap of size K.',
      'Use Redis Sorted Sets when you also need exact rank lookups like rank 1,420.',
      'Memory stays O(K) no matter how many total scores arrive.'
    ],
    ['Min-Heap', 'Top-K Streaming', 'Priority Queue', 'O(N log K)']
  ),
  makeUseCase(
    'UC-DSA-005',
    'Data Structures and Algorithms Scenarios',
    'Topological Sort (DAG)',
    'Medium',
    'Validating University Course Prerequisites & Detecting Circular Loops',
    'Students take courses where CS301 needs CS201 and CS201 needs CS101; admins need a valid order and must catch circular mistakes.',
    'Find a valid course order and reject impossible circular prerequisites.',
    'How would you model university course prerequisites to find a valid enrollment order and detect circular dependencies?',
    'Models courses as a Directed Acyclic Graph and uses Kahn BFS topological sort to order and detect cycles.',
    [
      'Model each course as a node and each prerequisite pair as a directed edge pointing from prerequisite to next course.',
      'Start a queue with all courses that have zero prerequisites, meaning in-degree equals 0.',
      'Pop courses one by one into the final order and reduce the in-degree of dependent courses, queueing any that reach 0.',
      'If fewer than all courses were placed in the order, a circular prerequisite loop exists.'
    ],
    'This is a topological sorting problem on a directed graph. Each course is a node, and an edge points from a prerequisite to the course that requires it. Using Kahn algorithm, I start with courses that have zero prerequisites, add them to the order one by one, and lower the remaining counts of courses that depend on them. If the final list contains fewer courses than the total, there is a circular dependency and we reject the invalid setup.',
    'Build tools like npm and Maven, plus workflow schedulers like Airflow, use topological sort to order tasks and spot circular dependencies.',
    [
      'Topological order only exists for Directed Acyclic Graphs with no cycles.',
      'If scheduled count is less than total nodes, a cycle exists.',
      'Kahn algorithm runs in linear O(V + E) time.'
    ],
    ['Topological Sort', 'Kahn Algorithm', 'DAG', 'Cycle Detection']
  ),
  makeUseCase(
    'UC-DSA-006',
    'Data Structures and Algorithms Scenarios',
    'Sliding Window Rate Limiter',
    'Hard',
    'Enforcing Accurate "Max 100 Requests Per Minute Per User" Limits',
    'A simple per-minute counter lets someone send 100 requests at 12:00:59 and another 100 at 12:01:01, doubling the allowed rate.',
    'Prevent traffic bursts across minute boundaries.',
    'A naive fixed-window rate limiter allows double traffic across minute boundaries. What algorithm and data structure fix this?',
    'Replaces fixed-window counters with a Sliding Window Log using a queue or Sorted Set, or Token Bucket at scale.',
    [
      'Show how a fixed window resets at the minute mark and allows 200 requests in 2 seconds.',
      'Use a Sliding Window Log with a queue or Redis Sorted Set storing each request timestamp per user.',
      'Before allowing a request, drop timestamps older than 60 seconds and allow only if count is below 100.',
      'For huge scale, consider Sliding Window Counter or Token Bucket to save memory and return HTTP 429.'
    ],
    'Fixed-window counters reset suddenly on the minute mark, so attackers can squeeze two full limits across the boundary. A Sliding Window Log fixes this by keeping a per-user queue or Redis Sorted Set of request timestamps. On each request, we remove timestamps older than 60 seconds and allow the call only if fewer than 100 remain. At massive scale where storing every timestamp uses too much RAM, Token Bucket or Sliding Window Counter gives smooth control in O(1) memory.',
    'Stripe and GitHub APIs use Token Bucket and Sliding Window limiters with Retry-After headers to stop burst abuse.',
    [
      'Fixed-window counters suffer from boundary bursts.',
      'A queue or Redis Sorted Set gives exact sliding-window tracking.',
      'Token Bucket allows brief bursts while enforcing the average rate.'
    ],
    ['Sliding Window', 'Queue / ZSET', 'Token Bucket', 'Rate Limiting']
  ),
  makeUseCase(
    'UC-DSA-007',
    'Data Structures and Algorithms Scenarios',
    'BFS Shortest Path',
    'Easy',
    'Calculating "Degrees of Connection" Between Alumni & Students',
    'An alumni network shows whether someone is a 1st, 2nd, or 3rd degree connection along with the shortest introduction path.',
    'Find the minimum number of hops between two people in an unweighted graph.',
    'How do you compute the shortest connection path ("1st, 2nd, 3rd degree") between two people on a social network?',
    'Uses Breadth-First Search with a visited set and parent map to find shortest unweighted paths.',
    [
      'Model users as graph nodes and friendships as unweighted edges.',
      'Do not use DFS here because it can take a long winding path before finding a short 2-hop link.',
      'Run Breadth-First Search level by level while tracking visited users and parent links.',
      'For huge graphs, mention Bidirectional BFS searching from both users at once.'
    ],
    'Because every friendship step has the same weight, Breadth-First Search guarantees finding the shortest degree of connection the first time it reaches the target user. I mark each user as visited as soon as I add them to the queue to avoid cycles and duplicate work. Tracking a parent map also lets me rebuild the exact introduction chain. On massive networks, Bidirectional BFS searches from both ends at once to explore far fewer users.',
    'LinkedIn uses BFS-style graph search to show 2nd and 3rd degree connection badges quickly.',
    [
      'BFS finds shortest paths in unweighted graphs in O(V + E) time; DFS does not.',
      'Mark nodes visited when adding them to the queue, not when removing them.',
      'Bidirectional BFS shrinks the search area dramatically on huge networks.'
    ],
    ['Breadth-First Search', 'Social Graph', 'Shortest Path', 'Bidirectional BFS']
  ),
  makeUseCase(
    'UC-DSA-008',
    'Data Structures and Algorithms Scenarios',
    'Balanced Trees & Intervals',
    'Medium',
    'Detecting Overlapping Interview Time Slots on a Placement Calendar',
    'Scheduling 200 interviews by comparing every pair of slots takes O(N²) time and risks missing overlapping meetings.',
    'Detect overlapping interview slots quickly and allow back-to-back meetings.',
    'Given existing interview slots `(start, end)` on a panel calendar, how do you check whether a new slot overlaps in better than O(N²)?',
    'Sorts intervals in O(N log N) for batch checks, or uses a TreeMap for O(log N) live booking checks.',
    [
      'Two half-open slots overlap only when start1 is less than end2 and start2 is less than end1.',
      'To check a full list, sort slots by start time and compare each slot only with its neighbor.',
      'For live bookings, store slots in a TreeMap by start time and check only the previous and next slots.',
      'Make sure back-to-back meetings like 10:00 to 10:30 and 10:30 to 11:00 do not count as conflicts.'
    ],
    'If I already have the full list of slots, I sort them by start time in O(N log N) and check adjacent pairs in one scan to see if the next slot starts before the previous one ends. For a live calendar where new bookings arrive continuously, I store slots in a TreeMap sorted by start time. Then checking a new slot only requires inspecting the closest earlier and later bookings in O(log N) time. Using strict less-than comparisons allows back-to-back meetings without false conflicts.',
    'Google Calendar and Calendly use sorted interval structures to check meeting conflicts instantly.',
    [
      'Half-open intervals prevent false conflicts for back-to-back meetings.',
      'Two intervals overlap when start1 < end2 and start2 < end1.',
      'A TreeMap checks live calendar conflicts in O(log N) time.'
    ],
    ['Interval Scheduling', 'Binary Search Tree', 'Sorting', 'Range Overlap']
  ),
  makeUseCase(
    'UC-DSA-009',
    'Data Structures and Algorithms Scenarios',
    'Bloom Filters',
    'Hard',
    'Checking Whether a Username Is Taken Across 100 Million Users Fast',
    'You want a tiny fast check in RAM across 100 million existing usernames before querying the database on every signup keystroke.',
    'Skip unnecessary database lookups for clearly free usernames using little RAM.',
    'How can you test whether a username or malicious URL is already present in a 100-million-entry dataset using very little RAM before querying the database?',
    'Uses a Bloom Filter bit array with multiple hash functions, explaining zero false negatives and tiny false positives.',
    [
      'Holding 100 million full username strings in a HashSet takes gigabytes of memory.',
      'Use a Bloom Filter made of a compact bit array and k independent hash functions.',
      'If any checked bit is 0, the username is definitely available without touching the database.',
      'If all checked bits are 1, verify once against the database unique index in case of a rare false positive.'
    ],
    'A Bloom Filter uses a compact bit array and several hash functions to test membership for 100 million usernames in roughly 100 MB of RAM. When checking a new username, if even one hashed bit is 0, we know for certain the username is not taken and can skip the database query. Only when all bits are 1, meaning it is probably taken, do we check the real database. That cuts out most unnecessary database reads while keeping the database unique index as the final truth.',
    'Chrome Safe Browsing and databases like Cassandra and RocksDB use Bloom Filters to skip unnecessary disk and server lookups.',
    [
      'Bloom Filters never produce false negatives, so a 0 bit means 100% absent.',
      'Standard Bloom Filters do not support deleting items cleanly.',
      'Always confirm possible matches against the real database unique constraint.'
    ],
    ['Bloom Filter', 'Probabilistic Data Structure', 'Bit Array', 'Hashing']
  ),
  makeUseCase(
    'UC-DSA-010',
    'Data Structures and Algorithms Scenarios',
    'Disjoint Set Union (Union-Find)',
    'Medium',
    'Detecting Fraudulent Referral Rings & Connected User Clusters',
    'Investigators suspect rings of dummy accounts sharing devices, IPs, and referrals to abuse placement rewards.',
    'Group connected accounts quickly as new links arrive and check if two accounts belong to the same group.',
    'As millions of pairwise links `(userA shares device/referral with userB)` stream in, how do you dynamically cluster connected rings and answer if two users belong to the same group in nearly O(1) time?',
    'Uses Disjoint Set Union with Path Compression and Union by Size or Rank.',
    [
      'Running BFS or DFS on every connection check is too slow at O(V + E) per query.',
      'Use Disjoint Set Union where each user points to a group root parent.',
      'Merge linked users with Union by Size or Rank so trees stay short.',
      'Use Path Compression inside find so group checks run in nearly O(1) amortized time.'
    ],
    'Disjoint Set Union, also called Union-Find, is built for grouping connected items as links arrive. Whenever two accounts share a device or referral, we merge their sets with union, attaching the smaller tree under the larger tree root. During find, we apply path compression so nodes point directly to the root. That lets us check whether two users sit in the same fraud ring in nearly O(1) time.',
    'Payment fraud detection, Kruskal minimum spanning tree algorithm, and image region grouping all use Union-Find.',
    [
      'Path Compression plus Union by Size makes connectivity checks nearly O(1).',
      'Storing component sizes helps flag unusually large shared-device clusters.',
      'Standard Union-Find handles adding links well, not removing them.'
    ],
    ['Union-Find', 'Disjoint Set Union', 'Path Compression', 'Graph Connectivity']
  ),

  // =========================================================================
  // 8. DEBUGGING AND ERROR HANDLING (UC-DBG-001 to UC-DBG-010)
  // =========================================================================
  makeUseCase(
    'UC-DBG-001',
    'Debugging and Error Handling',
    'Silent Try/Catch Swallowing',
    'Easy',
    'Why catch (err) {} Hid a Production Database Outage for 3 Days',
    'A payment webhook wrapped a database update inside a catch block that returned success ok true, hiding a schema typo for 3 days.',
    'Stop hiding real errors while keeping responses safe for users.',
    'What is wrong with empty `catch` blocks returning generic success, and how should errors be handled cleanly in backend APIs?',
    'Logs full safe context internally, passes failures to centralized error middleware, and returns honest HTTP error codes.',
    [
      'Swallowing errors hides data loss and makes bugs very hard to notice.',
      'Log structured error details internally with request ID and stack trace, excluding passwords and tokens.',
      'Send honest HTTP 4xx or 5xx error responses through a centralized error handler.',
      'Never leak raw stack traces or SQL queries to users in production responses.'
    ],
    'An empty catch block that still returns success lies to the caller and silently drops real data. Good error handling logs full error details and a request ID on the server while keeping passwords and tokens out of logs. Then it passes the error to a centralized Express error middleware so the API returns the right HTTP status code. Users get a safe, helpful message without exposing raw stack traces or database details.',
    'Express backends use a centralized error middleware paired with structured loggers like Winston or Pino so failures alert engineers immediately.',
    [
      'Never log passwords, OTPs, API keys, or Authorization headers.',
      'Show safe generic messages to users while logging full details internally.',
      'Fail loudly so monitoring alerts catch outages right away.'
    ],
    ['Error Handling', 'Centralized Middleware', 'Structured Logging', 'Security Hygiene']
  ),
  makeUseCase(
    'UC-DBG-002',
    'Debugging and Error Handling',
    'Async Floating-Point Bugs',
    'Easy',
    'Fixing 0.1 + 0.2 !== 0.3 Penny Rounding Discrepancies in Cart Totals',
    'A checkout page calculates decimals using normal JavaScript floats and displays 20.020000000000003, failing payment amount checks.',
    'Make money calculations exact with zero floating-point rounding drift.',
    'Why do floating-point prices sometimes produce `.000000000000004` bugs in JavaScript/Python/Java, and how do you avoid them in financial calculations?',
    'Explains IEEE-754 binary rounding and solves it using integer minor units or exact Decimal types.',
    [
      'Base-2 floating-point numbers cannot represent fractions like 0.1 and 0.2 exactly.',
      'In JavaScript, store and calculate money as integer paise or cents, and format to rupees only for display.',
      'In Java use BigDecimal with a String constructor, and in Python use the decimal module.',
      'Apply tax rounding rules consistently on the backend.'
    ],
    'Computers store normal floats in base-2 binary, so base-10 decimals like 0.1 and 0.2 cannot be represented exactly and create tiny rounding errors. For money, I store and calculate amounts as whole integers in the smallest unit, such as paise or cents. In Java, I use BigDecimal with String input, and in Python I use Decimal. Then I format back to rupees only when showing the total on screen.',
    'Stripe, Razorpay, and PayPal require API amounts in integer minor units, like 50000 paise for 500 rupees, to avoid float errors.',
    [
      'Never compare float or double currency totals directly with ==.',
      'Whole integers in paise or cents keep JavaScript money math exact.',
      'In Java, always pass strings to BigDecimal instead of raw floats.'
    ],
    ['IEEE-754 Floating Point', 'Integer Cents/Paise', 'BigDecimal', 'Precision']
  ),
  makeUseCase(
    'UC-DBG-003',
    'Debugging and Error Handling',
    'Unhandled Promise Rejections',
    'Medium',
    'Preventing Node.js Express Process Crashes When an Async Helper Fails',
    'An async email helper fails without await or .catch, triggering an unhandled promise rejection that crashes the whole Node.js server.',
    'Handle every async error cleanly so one failed helper cannot crash the backend.',
    'Why can a single missing `await` or unhandled Promise rejection crash a Node.js backend, and how do you structure async controllers safely?',
    'Always awaits inside try/catch or attaches .catch, uses async wrappers in Express 4, and monitors unhandledRejection.',
    [
      'Calling an async function without await or .catch leaves any thrown error unhandled.',
      'Await critical async calls inside try/catch and pass errors to Express error middleware.',
      'For fire-and-forget tasks like optional emails, attach an explicit .catch handler that logs the error.',
      'Add a global unhandledRejection listener to log alerts and restart safely if needed.'
    ],
    'In modern Node.js, an async function that rejects without await or .catch triggers an unhandled promise rejection and can crash the whole process. To stay safe, I await every important async call inside try/catch and forward errors to Express error middleware. For non-blocking side tasks, I attach an explicit .catch handler to log the failure. I also keep a global unhandledRejection listener for alerting and safe recovery.',
    'Express 5 added automatic forwarding for rejected async route promises so forgotten try/catch blocks no longer hang requests.',
    [
      'Every Promise should either be awaited in try/catch or have a .catch handler.',
      'Never ignore unhandledRejection silently and assume the server is fine.',
      'Log background failures clearly so they can be retried.'
    ],
    ['UnhandledPromiseRejection', 'Async/Await', 'Express Error Handling', 'Node.js Stability']
  ),
  makeUseCase(
    'UC-DBG-004',
    'Debugging and Error Handling',
    'Reproducing Intermittent Bugs',
    'Medium',
    'Tracking Down a "Flaky" Checkout Bug Reported by Only 1% of Students',
    'QA cannot reproduce a rare bug where clicking Pay Twice fast breaks checkout only for a small number of real users.',
    'Reproduce the rare bug reliably on a dev machine so you can prove the fix works.',
    'Users keep reporting a rare intermittent bug that never reproduces when you test manually on localhost. How do you debug "heisenbugs"?',
    'Uses request IDs and user action breadcrumbs, then reproduces slow networks or double-click races locally.',
    [
      'Add request correlation IDs and log basic details like browser type, status codes, and timestamps.',
      'Look for triggers missing on fast localhost, such as slow 3G, rapid double clicks, or missing profile fields.',
      'Throttle DevTools to Slow 3G or run parallel test requests to trigger the race condition locally.',
      'Once reproduced, fix the root cause and save an automated regression test.'
    ],
    'Rare bugs usually happen because of conditions missing on fast localhost, like slow mobile networks, rapid double-clicks, or empty optional fields. I start by checking correlation IDs and timestamps in logs to spot patterns shared by affected users. Next, I try to force the bug locally using DevTools Slow 3G throttling or a script sending parallel requests. Once I can reproduce it reliably, I fix the root cause and add a regression test.',
    'Error trackers like Sentry record user breadcrumbs, such as double-clicking Pay on Slow 3G, so developers can reproduce rare bugs fast.',
    [
      'If you cannot reproduce a bug, you cannot prove your fix truly worked.',
      'Test with slow networks, empty inputs, and rapid double-clicks.',
      'Request IDs connect frontend error reports straight to backend logs.'
    ],
    ['Root Cause Analysis', 'Correlation IDs', 'Race Reproduction', 'Observability']
  ),
  makeUseCase(
    'UC-DBG-005',
    'Debugging and Error Handling',
    'Git Bisect Debugging',
    'Easy',
    'Finding Which of the Last 200 Commits Broke Login Validation',
    'After 200 new commits on main, login validation broke sometime last week and nobody knows which commit caused it.',
    'Find the exact breaking commit quickly without reading all 200 diffs by hand.',
    'A feature worked two weeks ago and fails today after 200 commits. How would you locate the exact commit that introduced the bug in minutes?',
    'Uses git bisect binary search to cut 200 commits down to roughly 8 checks.',
    [
      'Start with git bisect start, mark HEAD as bad, and mark a known working commit as good.',
      'Git checks out the midpoint commit each time, using binary search in about 8 steps instead of 200.',
      'Run the quick test at each step and mark good or bad, or automate it with git bisect run.',
      'Inspect the found commit with git show and finish with git bisect reset.'
    ],
    'Reading 200 commits by hand takes hours, so I use git bisect instead. It runs binary search across Git history: you mark the current commit as bad and an older working commit as good, and Git checks out the middle commit each time. For 200 commits, it narrows down to the exact breaking commit in only about 8 steps. You can even pass a test command to git bisect run so it finds the bug automatically.',
    'Linux kernel and Chromium developers use automated git bisect run scripts to pinpoint regressions across thousands of commits overnight.',
    [
      'git bisect turns O(N) manual searching into O(log N) steps.',
      'Use git bisect run with a test command to automate the search.',
      'Always run git bisect reset when finished to return to your branch.'
    ],
    ['git bisect', 'Binary Search', 'Regression Isolation', 'Git Workflow']
  ),
  makeUseCase(
    'UC-DBG-006',
    'Debugging and Error Handling',
    'CORS vs Network vs Auth Triage',
    'Easy',
    'Triaging a Blank Page After Deploying Frontend Updates',
    'After deploying updated frontend files, opening the portal shows a blank white page or a stuck loading spinner.',
    'Use browser DevTools in order to spot asset errors, JS crashes, CORS blocks, or API errors.',
    'You open a deployed web page and see a blank screen or stuck "Loading..." spinner. Walk through your exact Chrome DevTools debugging checklist.',
    'Checks Console tab, Network tab, Application storage, and backend logs in a clear order.',
    [
      'Check the Console tab first for JavaScript syntax errors, undefined errors, or missing scripts.',
      'Check the Network tab for 404 static files, CORS errors, or failed API codes like 401, 403, or 500.',
      'Check the Application tab to make sure broken JSON in localStorage is not crashing page startup.',
      'Check backend logs at the same time to trace any 500 server errors.'
    ],
    'I check three Chrome DevTools tabs in order. First, I open Console to look for uncaught JavaScript errors or missing variables. Second, I check Network to confirm JS and CSS files returned 200 instead of 404 and inspect API responses for 401, CORS, or 500 errors. Third, I check Application storage to be sure corrupted localStorage data is not crashing JSON.parse on startup. Comparing that with backend logs usually pinpoints the issue within minutes.',
    'Corrupted localStorage data left over from an older version often breaks JSON.parse before the UI renders unless wrapped in try/catch.',
    [
      'Always check Console errors, Network status codes, and response bodies first.',
      'Wrap JSON.parse calls on localStorage inside try/catch with safe defaults.',
      'Stuck loading spinners often mean the loader is not hidden inside a finally block.'
    ],
    ['Chrome DevTools', 'Frontend Triage', 'HTTP Status Codes', 'Defensive Parsing']
  ),
  makeUseCase(
    'UC-DBG-007',
    'Debugging and Error Handling',
    'Retry Storms & Backoff',
    'Medium',
    'Stopping Client Retries From Keeping a Recovering Server Down',
    'After a short 10-second database reboot, 5,000 browsers retry failed requests every 100 ms and keep knocking the server down.',
    'Make client retries gentle so a recovering backend can stabilize.',
    'A temporary 10-second database blip happened, yet your servers stay crushed under traffic long after the DB recovers. Why, and how do you fix client retries?',
    'Explains retry storms and fixes them with exponential backoff, random jitter, and max retry caps.',
    [
      'Immediate tight retries multiply traffic right when the recovering server is weakest.',
      'Only retry temporary errors like timeouts, 429, 502, or 503; never retry 400, 401, or 403.',
      'Use exponential backoff like 1s, 2s, 4s with a small cap like 3 retries.',
      'Add random jitter so all 5,000 clients spread their retry times apart.'
    ],
    'When thousands of clients retry immediately after a brief outage, they create a retry storm that keeps crushing the server even after the database comes back. I fix this by retrying only safe temporary errors like 429, 502, and 503, and capping retries at around 3 attempts. Between retries, I use exponential backoff such as 1, 2, and 4 seconds plus random jitter so clients spread out smoothly instead of hitting the server together.',
    'AWS SDKs and Stripe client libraries use exponential backoff with random jitter by default for network retries.',
    [
      'Do not retry write POST requests unless they use an idempotency key.',
      'Exponential backoff without jitter still creates synchronized traffic waves.',
      'Follow the HTTP Retry-After header whenever the server sends one.'
    ],
    ['Retry Storm', 'Exponential Backoff', 'Jitter', 'Resilience']
  ),
  makeUseCase(
    'UC-DBG-008',
    'Debugging and Error Handling',
    'Off-by-One & Edge Cases',
    'Easy',
    'Catching Boundary Crashes in Exam Pagination & Scoring Logic',
    'Accuracy shows NaN percent when zero questions are attempted, and pagination breaks on edge counts like 0, 51, or limit 0.',
    'Guard division and pagination math cleanly against boundary inputs.',
    'A test summary page displays `NaN% accuracy` when a student submits 0 attempted questions, and page 6 crashes on 50 items. How do you systematically test boundaries?',
    'Checks zero, one, empty arrays, divide-by-zero, and exact page-size multiples.',
    [
      'Guard division by checking attempted is greater than 0 before calculating accuracy, otherwise return 0 percent.',
      'Compute totalPages as at least 1 using Math.max and Math.ceil, and clamp page numbers within valid bounds.',
      'Write unit tests for boundary counts like 0, 1, 9, 10, 11, and limit larger than total.',
      'Check array index limits before reading elements.'
    ],
    'Boundary bugs happen when code assumes normal happy-path values. For accuracy math, I explicitly return 0 percent when attempted questions equal zero so NaN never appears. For pagination, I validate limit is positive, ensure totalPages is at least 1 using Math.max, and clamp the requested page between 1 and totalPages. Testing counts like 0, 1, pageSize minus 1, pageSize, and pageSize plus 1 catches off-by-one bugs early.',
    'Grading systems and search APIs test empty inputs, single items, and exact multiples of page size to avoid edge-case crashes.',
    [
      'Always guard against dividing by zero before computing percentages.',
      'Test 0, 1, and numbers right around your page size.',
      'Always clamp page and limit query parameters on the backend.'
    ],
    ['Boundary Analysis', 'Division by Zero', 'Pagination Clamping', 'Edge Cases']
  ),
  makeUseCase(
    'UC-DBG-009',
    'Debugging and Error Handling',
    'Broken Validation Sync',
    'Medium',
    'Stopping Malformed Inputs When Client Validation Differs From Server Schema',
    'The frontend form allows values the backend rejects, causing confusing 500 ValidationError or CastError responses.',
    'Keep frontend and backend rules in sync and return clear 400 errors for bad input.',
    'A form passes frontend checks yet causes an unhandled 500 ValidationError on the backend. How should client and server validation cooperate?',
    'Treats frontend checks as UX and backend checks as security, returning HTTP 400 field errors instead of 500.',
    [
      'Frontend validation helps user experience, while backend validation protects the database and security.',
      'Catch Mongoose ValidationError and CastError in controllers and return HTTP 400 with clear messages.',
      'Load allowed dropdown options from a backend metadata endpoint so frontend and backend stay in sync.',
      'Display clear backend validation messages right beside the matching form fields.'
    ],
    'Frontend validation is great for quick user feedback, but it can always be bypassed, so backend validation is the real source of truth. Bad user input should never trigger a 500 error. I validate lengths, enums, and IDs on the backend and convert ValidationError or CastError into clear HTTP 400 responses. I also load dropdown options from a shared backend metadata endpoint so the UI never drifts out of sync.',
    'PrepLaunch loads aptitude categories, topics, and difficulty levels from its backend metadata endpoint so filters always match database rules.',
    [
      'Invalid user input should return HTTP 400 or 422, never HTTP 500.',
      'Share enum lists from one backend metadata endpoint or constant.',
      'Handle invalid ObjectId CastErrors cleanly in backend controllers.'
    ],
    ['Contract Validation', 'HTTP 400 vs 500', 'Mongoose CastError', 'Defense in Depth']
  ),
  makeUseCase(
    'UC-DBG-010',
    'Debugging and Error Handling',
    'External Timeout Handling',
    'Medium',
    'Preventing Hung Connections When a Third-Party API Drops Packets Silently',
    'An external API accepts a connection and never replies, leaving Express fetch calls hanging until the whole server freezes.',
    'Add strict timeouts on outbound HTTP requests so stuck external APIs fail fast.',
    'A third-party API accepts a TCP connection and never sends a response back, causing your entire backend to hang. Why, and how do you protect against it?',
    'Knows outbound HTTP clients need explicit timeouts with AbortSignal.timeout or AbortController and clean 503/504 responses.',
    [
      'Without an explicit timeout, hung external calls hold open sockets and slow down unrelated routes.',
      'Wrap every outbound fetch or axios call with a short timeout using AbortSignal.timeout or AbortController.',
      'Log the timeout and return HTTP 503 or 504 quickly to the client.',
      'Pair timeouts with a circuit breaker so failing services fail fast.'
    ],
    'If an external API drops packets silently, an outbound request with no timeout can hang until the OS TCP limit expires, tying up server connections across the app. To prevent this, I wrap every external HTTP call with an explicit timeout using AbortSignal.timeout or AbortController, such as 5 seconds. When time runs out, the request aborts cleanly, frees the socket, logs the failure, and returns a friendly HTTP 503 or 504 error.',
    'Production calls to payment gateways, code sandboxes, and AI APIs always set explicit timeouts so a hung provider cannot stall the app.',
    [
      'Never rely on default HTTP timeouts; always set explicit limits.',
      'Clean up manual AbortController timers inside finally blocks.',
      'Test timeout handling with a slow mock server during development.'
    ],
    ['Socket Timeout', 'AbortController', 'Connection Exhaustion', 'Fail-Fast']
  ),

  // =========================================================================
  // 9. TEAMWORK AND PROJECT MANAGEMENT (UC-TM-001 to UC-TM-010)
  // =========================================================================
  makeUseCase(
    'UC-TM-001',
    'Teamwork and Project Management',
    'API Contract First',
    'Easy',
    'Coordinating Frontend & Backend Engineers Working in Parallel',
    'In a 4-student project, the UI finishes early only to discover mismatched JSON field names like correctAnswer vs answer when connecting to the backend.',
    'Let frontend and backend teammates work in parallel without late integration surprises.',
    'How do you keep frontend and backend developers moving fast in parallel without painful integration surprises right before demo day?',
    'Agrees on the API contract first, uses mock JSON data, and integrates small features early.',
    [
      'Agree on endpoint URLs, status codes, and exact JSON field names before coding starts.',
      'Use mock JSON matching that contract so the frontend can build screens right away.',
      'Connect one small feature end-to-end early instead of waiting until the final week.',
      'Notify the team immediately in a shared pull request whenever a field name changes.'
    ],
    'Last-minute integration always reveals mismatched field names and missing checks. On day one, I sit down with frontend and backend teammates to agree on an API contract with exact URLs, request bodies, and response field names. Frontend builds smoothly against mock JSON matching that contract while backend builds the real routes. We also connect small features end-to-end every few days so surprises show up early when they are easy to fix.',
    'Product teams share OpenAPI specs or TypeScript types so frontend mocks and backend code always stay locked to the same contract.',
    [
      'Integrate small working slices early instead of everything on the last day.',
      'Lock down exact JSON keys like id versus _id before writing code.',
      'Tell teammates right away whenever an API field must change.'
    ],
    ['API Contract First', 'Vertical Slicing', 'Cross-Team Alignment', 'Mocking']
  ),
  makeUseCase(
    'UC-TM-002',
    'Teamwork and Project Management',
    'Scope Creep Under Deadline',
    'Easy',
    'Handling Last-Minute Feature Requests Two Days Before Final Review',
    'With 48 hours left before final demo, a stakeholder asks to add live video chat and an AI chatbot.',
    'Keep the core demo stable and on time while responding politely to new ideas.',
    'Two days before a major release deadline, someone asks to add complex new features. How do you respond and manage scope?',
    'Protects MVP stability, explains clear tradeoffs honestly, and offers a Phase 2 plan.',
    [
      'Thank them for the idea without sounding negative or defensive.',
      'Explain the tradeoff clearly: rushing big features in 2 days leaves no testing time and risks breaking working modules.',
      'Focus on keeping current core features stable for a smooth demo.',
      'Add the requested features cleanly to a Phase 2 roadmap for after the release.'
    ],
    'Shipping a broken app with half-done flashy features hurts the whole demo. I would thank them for the good idea and calmly explain the tradeoff: adding video chat in 48 hours leaves no time to test it properly and risks breaking core flows like login and exams. Instead, I would recommend freezing scope for a solid, bug-free release now and scheduling those new features clearly for Phase 2.',
    'Agile teams use a prioritized backlog and a code freeze 24 to 48 hours before releases to keep launches stable.',
    [
      'Avoid squeezing untested big features right before a deadline.',
      'Frame saying not now around protecting quality and planning Phase 2.',
      'A reliable tested core demo always beats rushed unfinished extras.'
    ],
    ['Scope Management', 'MVP Stability', 'Stakeholder Communication', 'Code Freeze']
  ),
  makeUseCase(
    'UC-TM-003',
    'Teamwork and Project Management',
    'Constructive Code Reviews',
    'Easy',
    'Reviewing a Teammate Pull Request That Works Functionality-Wise but Has Security Bugs',
    'A teammate submits a big pull request with a great-looking admin UI, but the backend routes miss role checks and contain hardcoded passwords.',
    'Give kind, clear feedback that catches security issues without hurting team trust.',
    'A teammate submits code that works visually but misses security checks and exposes sensitive fields. How do you handle the code review without causing friction?',
    'Reviews the code instead of the person, marks security blockers clearly, explains why, and offers a fix or pairing.',
    [
      'Start by praising what is already done well, such as clean layout or clear naming.',
      'Mark security problems clearly as blockers separate from small style suggestions.',
      'Explain the risk objectively and share a short example of how to fix it.',
      'Offer a quick pairing call if they want help resolving it quickly.'
    ],
    'Good code reviews focus on the code and risks, never on blaming the person. I start by noting what works well, like the clean UI layout. Then I clearly label the missing admin check and hardcoded password as security blockers, separate from minor style notes. I explain why they matter, share a quick example fix, and offer a 10-minute pairing call so we can get the PR safely merged together.',
    'Engineering guidelines at Google and GitHub encourage labeling comments as blocker or nit so authors know what must be fixed first.',
    [
      'Critique the code behavior, never the teammate personally.',
      'Separate security and bug blockers from optional style suggestions.',
      'Jump on a quick call when back-and-forth comments start getting long.'
    ],
    ['Code Review Etiquette', 'Security Gatekeeping', 'Team Communication', 'Mentorship']
  ),
  makeUseCase(
    'UC-TM-004',
    'Teamwork and Project Management',
    'Unresponsive Teammate Risk',
    'Medium',
    'Managing Risk When a Teammate Falls Behind on a Critical Module',
    'Five days before submission, the teammate owning Resume PDF export has missed standups and has not pushed any code.',
    'Unblock the teammate respectfully and make sure the project still ships on time.',
    'A teammate has missed checkpoints for an important feature and the deadline is 5 days away. How do you handle this professionally?',
    'Checks in privately with empathy first, pairs to unblock, reallocates critical tasks if needed, and keeps mentors informed.',
    [
      'Check in privately with empathy first, because they may be stuck technically or facing personal issues.',
      'Review what is left and offer a short pairing session to help them get unstuck.',
      'If they cannot finish in time, split the critical parts across the team or use a simpler fallback like print-to-PDF.',
      'Update the mentor or team lead calmly about any risk to the deadline.'
    ],
    'I would reach out privately first instead of calling them out in a group chat, because delays often come from being stuck or dealing with personal issues. After understanding what is blocking them, I would offer to pair for an hour to get things moving. If they still do not have time to finish, we would transparently divide the remaining work or use a simpler reliable fallback like browser print-to-PDF so the team hits the deadline.',
    'Daily standups in Agile teams exist to spot blockers within a day rather than finding out right before submission.',
    [
      'Check in privately first with empathy before assuming neglect.',
      'Keep a simpler fallback option ready for risky features.',
      'Share schedule risks early with leads or mentors calmly.'
    ],
    ['Risk Mitigation', 'Conflict Resolution', 'Task Reallocation', 'Ownership']
  ),
  makeUseCase(
    'UC-TM-005',
    'Teamwork and Project Management',
    'Handling Merge Conflicts',
    'Easy',
    'Preventing Painful Git Merge Conflicts Across 5 Developers Editing Shared Files',
    'Every time two teammates push code, huge merge conflicts happen in shared giant files like server.js, style.css, and data.js.',
    'Split up giant files and improve Git habits so conflicts become rare and tiny.',
    'Your team wastes hours every week fixing Git merge conflicts in massive shared files. How do you prevent this structurally?',
    'Modularizes big files into feature folders and uses short-lived branches merged frequently.',
    [
      'Split giant files into separate modules per feature so teammates edit different files.',
      'Keep branches short-lived, around 1 to 2 days, instead of working solo for weeks.',
      'Pull or rebase from main often so any conflict stays tiny.',
      'Assign clear module ownership during planning so two people do not rewrite the same file at once.'
    ],
    'Frequent painful merge conflicts usually mean files are too big and branches stay open too long. First, I split giant files into smaller feature-based modules for routes, styles, and data so developers naturally work in separate files. Second, we keep feature branches short and merge every day or two after pulling the latest main. That keeps any leftover conflict small and quick to resolve.',
    'Large codebases split code into separate routers, components, and data files specifically to avoid constant merge conflicts.',
    [
      'Splitting giant files prevents most team merge conflicts.',
      'Do not let feature branches drift far behind main.',
      'Always re-run tests after resolving a merge conflict.'
    ],
    ['Git Hygiene', 'Modular Architecture', 'Trunk-Based Workflow', 'Merge Conflicts']
  ),
  makeUseCase(
    'UC-TM-006',
    'Teamwork and Project Management',
    'Technical Debt Prioritization',
    'Medium',
    'Balancing Quick Hackathon-Style Code vs Clean Maintainable Refactoring',
    'A feature built quickly with duplicated code now breaks often whenever the team adds anything new.',
    'Clean up messy code steadily without stopping new feature work.',
    'Your team built features quickly with messy duplicated code, and now every new feature breaks something. How do you convince stakeholders to prioritize refactoring?',
    'Links tech debt to slower delivery and bug counts, adds tests first, and refactors incrementally.',
    [
      'Explain refactoring in terms of fewer bugs and faster future delivery, not just cleaner code.',
      'Show concrete facts, like how much sprint time went into fixing bugs in duplicated code.',
      'Write tests around the messy code first, then extract shared helpers step by step.',
      'Spend about 15 to 20 percent of each sprint paying down tech debt steadily.'
    ],
    'Stakeholders rarely pause everything just to make code look prettier, so I tie technical debt directly to slower feature delivery and repeated bugs. Instead of asking for a full stop, I suggest spending 15 to 20 percent of each sprint cleaning up the riskiest areas. First, I add tests around the messy module so nothing breaks, then I clean helpers bit by bit whenever we touch those files.',
    'Engineering teams track how much sprint time goes to bug fixes to justify targeted cleanup alongside normal feature releases.',
    [
      'Connect technical debt to real bug rates and delivery delays.',
      'Always add tests before refactoring fragile code.',
      'Small steady cleanup is safer than a risky complete rewrite.'
    ],
    ['Technical Debt', 'Boy Scout Rule', 'Incremental Refactoring', 'Engineering Velocity']
  ),
  makeUseCase(
    'UC-TM-007',
    'Teamwork and Project Management',
    'Blameless Postmortems',
    'Medium',
    'Running a Post-Incident Review After Accidental Database Data Wipe in Staging',
    'A teammate accidentally runs a reset script on the shared staging database and wipes QA accounts right before a client review.',
    'Restore data quickly, avoid blaming people, and add guardrails so it cannot happen again.',
    'Someone accidentally wiped the staging database right before a client review. How would you lead the response and postmortem?',
    'Fixes the outage first, runs a blameless review focused on missing safety checks, and adds automated guardrails.',
    [
      'Restore staging data from the latest backup right away without wasting time on blame.',
      'Tell QA and stakeholders honestly how long recovery will take.',
      'Hold a blameless review asking why the script allowed an accidental wipe without a warning.',
      'Add guardrails like safe non-destructive defaults and blocking force resets on shared databases.'
    ],
    'First, recovery comes before everything else: I restore the staging database from the latest backup and give QA and stakeholders a clear time estimate. Afterward, I run a blameless postmortem because blaming one person does not fix a risky tool. We look at why the script made a wipe so easy, then add real guardrails like making seed scripts non-destructive by default and blocking destructive flags on staging or production.',
    'Google SRE teams popularized blameless postmortems so human mistakes lead to stronger automated safety checks instead of fear.',
    [
      'Fix the outage first and review the process afterward.',
      'Blaming people discourages honest early reporting of mistakes.',
      'Replace reminders to be careful with real code guardrails.'
    ],
    ['Blameless Postmortem', 'Guardrails', 'Backup Recovery', 'SRE Culture']
  ),
  makeUseCase(
    'UC-TM-008',
    'Teamwork and Project Management',
    'Task Estimation & Planning',
    'Easy',
    'Breaking Down a Vague Requirement ("Add Analytics Page") Into Realistic Estimates',
    'A task simply says Build Progress Analytics in 2 days, but it actually needs backend queries, charts, empty states, and mobile layout.',
    'Break vague work into smaller clear tasks so estimates stay realistic.',
    'Why do developers frequently underestimate vague tasks like "Build Progress Page", and how do you estimate software tasks more accurately?',
    'Breaks tasks into sub-tasks, includes testing and edge cases, and flags unknowns early.',
    [
      'Break a broad task into backend query, API route with auth, tests, UI states, mobile layout, and review.',
      'Remember hidden work like loading states, empty states, error handling, and QA.',
      'Spend a short time-box checking unknown tools before promising a final date.',
      'Split large tasks taking over 2 or 3 days into smaller milestones.'
    ],
    'Developers often estimate only the happy-path coding time and forget error states, empty states, mobile layout, testing, and code review. To estimate accurately, I break a vague task into small concrete steps across backend, frontend, and testing. When something is unfamiliar, I take a couple of hours to check it first before giving a firm estimate. Adding a realistic buffer keeps commitments dependable.',
    'Scrum teams use a clear Definition of Done covering tests, responsive UI, and reviews before finalizing task estimates.',
    [
      'Include testing, error handling, and review time in every estimate.',
      'Break multi-day tasks into small, easy-to-track steps.',
      'Flag technical unknowns early instead of guessing blindly.'
    ],
    ['Task Decomposition', 'Sprint Estimation', 'Definition of Done', 'Timeboxing']
  ),
  makeUseCase(
    'UC-TM-009',
    'Teamwork and Project Management',
    'Disagree & Commit',
    'Medium',
    'Handling Technical Disagreement Over Architecture Choices Within the Team',
    'Two developers spend two days debating REST vs GraphQL for a simple 6-endpoint college portal, stalling progress.',
    'End long technical debates fairly using project facts and move forward together.',
    'Two teammates disagree strongly on a technical choice (such as GraphQL vs REST or Tailwind vs plain CSS), delaying the project. How would you resolve it?',
    'Uses objective project constraints, distinguishes reversible decisions, and applies Disagree and Commit.',
    [
      'Judge both options using clear criteria like team skill, timeline, performance needs, and maintenance.',
      'Write a quick pros-and-cons note in 20 minutes focused on the actual project size.',
      'Avoid over-debating choices that are easy to change later.',
      'Once the team decides, commit fully to making that choice succeed.'
    ],
    'Long debates over personal preference slow down the whole team. I would guide a quick 20-minute comparison using clear criteria like our team experience, deadline, and maintenance effort. For a simple 6-endpoint portal, REST is faster to build and debug than GraphQL. Once the team makes a decision, even if it was not my first pick, I follow Disagree and Commit and support it completely.',
    'Amazon uses the principle Disagree and Commit so teams debate honestly using facts and then move forward united after deciding.',
    [
      'Choose tools based on project needs and team skills, not hype.',
      'Spend less time debating decisions that are easy to reverse later.',
      'Once decided, support the team choice completely.'
    ],
    ['Decision Matrix', 'Disagree and Commit', 'Tradeoff Analysis', 'Engineering Leadership']
  ),
  makeUseCase(
    'UC-TM-010',
    'Teamwork and Project Management',
    'Documentation & Onboarding',
    'Easy',
    'Making Setup Painless When Two New Interns Join Mid-Project',
    'New interns waste three days asking for .env keys, seed commands, and ports because setup steps live only in one developer head.',
    'Document setup clearly so a new developer can run the app in minutes.',
    'New developers joining your codebase take days just to get the app running locally. What documentation and scripts solve this permanently?',
    'Maintains a tested README, updated .env.example, simple npm scripts, and helpful missing-env errors.',
    [
      'Keep a clear step-by-step README tested from a fresh clone.',
      'Update .env.example with every required variable name and zero real secrets.',
      'Provide simple scripts like npm run dev and clear startup messages if a config variable is missing.',
      'Ask each new developer to fix any confusing setup line they spot on day one.'
    ],
    'Slow onboarding happens when setup knowledge lives only in someone’s head instead of the repo. I fix that with a short, tested README quickstart, an up-to-date .env.example file with safe placeholders, and simple npm scripts to seed and start the app. I also print helpful warnings when an environment variable is missing. Asking every new joiner to update any confusing doc step keeps it accurate over time.',
    'Good open-source projects let new contributors clone, configure, and run tests in under five minutes using clear README steps.',
    [
      'Update .env.example whenever you add a new environment variable.',
      'Clear startup error messages save hours of repeated questions.',
      'Keep a short accurate setup guide instead of long outdated docs.'
    ],
    ['Developer Onboarding', 'README Quickstart', 'Environment Templates', 'Knowledge Sharing']
  ),

  // =========================================================================
  // 10. HR AND SITUATIONAL INTERVIEW QUESTIONS (UC-HR-001 to UC-HR-010)
  // =========================================================================
  makeUseCase(
    'UC-HR-001',
    'HR and Situational Interview Questions',
    'Handling Tight Pressure',
    'Easy',
    'Debugging an Unseen Crash Live Five Minutes Before Project Presentation',
    'Five minutes before a faculty presentation, the portal login stops working right after pulling a quick UI update on campus Wi-Fi.',
    'Stay calm, find the problem fast, recover safely, and learn from it.',
    'Tell me about a time (or situation) where a technical demo or project broke right before evaluation. How did you handle the pressure?',
    'Uses a clear STAR story showing calmness, quick debugging, honest communication, and prevention.',
    [
      'Tell the story clearly using Situation, Task, Action, and Result.',
      'Stay calm and check logs or DevTools instead of making random panicked edits.',
      'Switch to a working backup commit if needed while fixing the root issue.',
      'Share the prevention step you added afterward, like a code freeze before demos.'
    ],
    'Right before a mock demo, pulling a quick UI edit broke our login button on campus Wi-Fi. Instead of panicking, I stayed calm and opened the Chrome DevTools Network tab to see what failed. I spotted that a test API URL was blocked and switched back to our verified local server config within a minute. Everything worked smoothly during the presentation, and afterward our team adopted a strict 24-hour code freeze before demos.',
    'Incident response teams stay calm during outages, follow checklists, and keep verified rollback versions ready.',
    [
      'Use a clear STAR story instead of only saying I stay calm.',
      'Always mention what lesson or guardrail you added afterward.',
      'Keep a tested backup commit ready before every live demo.'
    ],
    ['STAR Method', 'Crisis Composure', 'Rollback Readiness', 'Accountability']
  ),
  makeUseCase(
    'UC-HR-002',
    'HR and Situational Interview Questions',
    'Admitting Mistakes & Ownership',
    'Easy',
    'Discovering a Bug You Wrote Shipped to Users Without Being Caught',
    'You notice after deployment that a scoring change you pushed yesterday miscalculates bonus marks for today’s test submissions.',
    'Take responsibility quickly, fix the issue, repair affected scores, and inform stakeholders honestly.',
    'What would you do if you realized a bug you wrote quietly went live and affected user data or test scores?',
    'Shows honesty, ownership, zero cover-up, and a clear recovery plan.',
    [
      'Never hide the bug or quietly patch it hoping nobody notices.',
      'Inform your lead right away with facts about which users and times were affected.',
      'Ship a tested fix with a unit test, then recalculate affected scores safely from raw answers.',
      'Add automated test coverage so the same formula mistake cannot return.'
    ],
    'Integrity matters much more than pretending to be perfect. I would immediately check how many submissions were affected after my change and tell my mentor or team lead right away with those facts. Then I would push a tested fix with a unit test and safely recalculate the affected scores from the saved raw answers. Taking quick ownership protects users and builds lasting trust.',
    'Respectable engineering teams send transparent updates and fix affected records quickly whenever billing or grading bugs happen.',
    [
      'Own mistakes quickly; hiding a bug damages trust far more.',
      'Come to your lead with both the facts and a recovery plan.',
      'Explain the test you added so the mistake cannot happen again.'
    ],
    ['Ownership', 'Integrity', 'Data Remediation', 'Professional Ethics']
  ),
  makeUseCase(
    'UC-HR-003',
    'HR and Situational Interview Questions',
    'Working With Ambiguous Requirements',
    'Medium',
    'Starting Your First Internship Task When Instructions Are Brief and Open-Ended',
    'Your mentor messages you to improve dashboard performance and is then unavailable in meetings all day.',
    'Make smart progress with evidence without doing nothing or rewriting the whole app blindly.',
    'If your manager gives you a very vague task ("Improve dashboard performance") and is unavailable for hours, what do you do?',
    'Measures baseline performance first, prepares clear findings and options, and starts safe small wins.',
    [
      'Avoid both extremes: sitting idle all day or making huge unapproved redesigns.',
      'Measure current speed first using DevTools, API response times, and database query logs.',
      'Write a short summary of the top 2 or 3 bottlenecks found and simple fixes to try.',
      'Share that concise update with your mentor and draft a safe low-risk fix like a missing index.'
    ],
    'I would neither sit idle waiting nor rewrite the whole page blindly. First, I would measure the current dashboard using Chrome DevTools and server logs to find what is actually slow, such as big payloads or unindexed queries. Next, I would list the top two or three bottlenecks with proposed fixes in a short message for my mentor. While waiting for approval on bigger changes, I could prepare a safe draft fix for the clearest bottleneck.',
    'Good junior developers turn vague tasks into measured numbers, making reviews fast and easy for busy mentors.',
    [
      'Measure real bottlenecks before guessing what to optimize.',
      'Send busy mentors short options instead of open-ended questions.',
      'Take safe initiative while checking in before making major changes.'
    ],
    ['Proactiveness', 'Ambiguity Handling', 'Profiling First', 'Clear Communication']
  ),
  makeUseCase(
    'UC-HR-004',
    'HR and Situational Interview Questions',
    'Receiving Critical Feedback',
    'Easy',
    'Responding When a Senior Reviewer Leaves 25 Critical Comments on Your First PR',
    'You worked hard on your first pull request, and a senior developer leaves 25 comments about naming, nesting, and error handling.',
    'Accept tough feedback calmly and use it to grow faster.',
    'How do you react when a senior developer or faculty reviewer rejects your hard work with extensive critical feedback?',
    'Separates code from ego, groups feedback into lessons, asks clear questions, and improves future PRs.',
    [
      'Remember that code review feedback is about improving the code, not attacking you.',
      'Read all comments carefully, look for repeating patterns, and thank the reviewer.',
      'Ask polite clarifying questions about anything that is unclear.',
      'Fix the items cleanly and add the key lessons to your own checklist for future pull requests.'
    ],
    'Getting 25 comments on a first pull request can sting for a moment, so I take a step back and remind myself that thorough reviews are great mentorship. I read every comment carefully to spot repeating themes like deep nesting or missing error checks. I thank the reviewer, ask polite questions where anything is unclear, and apply every fix cleanly. Afterward, I save those lessons in my personal checklist so my next pull request is much stronger.',
    'Strong engineering teams see detailed code reviews as a practical way for senior engineers to share real-world experience.',
    [
      'Never react defensively to valid review comments.',
      'Look for broader lessons behind repeated feedback.',
      'Show growth by avoiding those same issues in future pull requests.'
    ],
    ['Growth Mindset', 'Ego-Free Coding', 'Mentorship', 'Self-Review']
  ),
  makeUseCase(
    'UC-HR-005',
    'HR and Situational Interview Questions',
    'Prioritizing Conflicting Deadlines',
    'Easy',
    'Handling Two Urgent Requests From Different Mentors at the Same Time',
    'At 2:00 PM, Manager A needs an urgent CSV bug fix by 5:00 PM and Manager B needs client slides updated by 4:30 PM.',
    'Handle competing urgent tasks honestly without silently missing either deadline.',
    'Two different stakeholders give you urgent tasks due the same afternoon, and you cannot realistically finish both in time. How do you handle this?',
    'Estimates realistically, weighs impact, communicates early, and agrees on a clear priority order.',
    [
      'Estimate how long each task truly takes instead of blindly saying yes to both.',
      'Compare impact: a live bug affecting users usually comes before slide formatting.',
      'Message both managers early with a proposed order and realistic finish times.',
      'Focus calmly on the agreed priority and confirm when each task is done.'
    ],
    'Saying yes to both silently almost guarantees letting someone down at 5:00 PM. Instead, I quickly estimate both tasks and compare their real impact. Then I message my lead and both managers right away with a clear plan, such as fixing the live CSV bug first and finishing the slides right after, or asking if someone can help with the slides. Raising the conflict early lets the team adjust smoothly without surprises.',
    'Reliable engineers flag conflicting deadlines early in the afternoon while plans can still shift, not minutes before the deadline.',
    [
      'Do not overpromise just to avoid a quick honest conversation.',
      'Always bring a suggested priority order when asking for help choosing.',
      'Live production bugs usually outrank cosmetic tasks.'
    ],
    ['Prioritization', 'Time Management', 'Expectation Setting', 'Communication']
  ),
  makeUseCase(
    'UC-HR-006',
    'HR and Situational Interview Questions',
    'Learning New Tech Fast',
    'Easy',
    'Getting Productive When Assigned to a Stack Not Taught in College',
    'You join a team using TypeScript, Redis, and Docker, which were not covered in your college classes, and need to contribute quickly.',
    'Learn unfamiliar tools fast using hands-on code reading and focused questions.',
    'Suppose your first project uses frameworks and tools you have never used before. How do you ramp up quickly without feeling overwhelmed?',
    'Connects new tools to core CS basics, reads working repo code, ships a small starter task, and timeboxes blockers.',
    [
      'Start with official quickstart docs and read one existing clean feature inside the project repo.',
      'Trace one real request from frontend click to API route to database to understand how pieces connect.',
      'Pick up a small starter ticket right away to learn by building.',
      'Timebox struggling alone to about 30 to 45 minutes before asking a teammate a focused question.'
    ],
    'I start by linking the new tools to fundamentals I already know, like seeing TypeScript as types on top of JavaScript and Redis as a fast shared hash map. On day one, I read official quickstart docs and trace one working feature end-to-end inside the repo. Then I grab a small starter ticket so I learn by shipping real code. If I get stuck for more than 30 to 45 minutes, I ask a focused question showing what I already tried.',
    'New graduates learn enterprise stacks like Go, Kafka, or Kubernetes faster by tracing one real feature than watching long tutorials.',
    [
      'Learn faster by reading and updating real working code early.',
      'Timebox getting stuck so you do not lose a whole day silently.',
      'Strong CS basics transfer easily across languages and frameworks.'
    ],
    ['Adaptability', 'Rapid Ramp-Up', 'Code Reading', 'Transferable Skills']
  ),
  makeUseCase(
    'UC-HR-007',
    'HR and Situational Interview Questions',
    'Ethical Data Privacy',
    'Medium',
    'Refusing Unsafe Shortcut Using Real Student PII in a Public Demo Dataset',
    'A teammate wants to export 500 real student phone numbers and emails from production into a public GitHub demo repo.',
    'Protect student privacy firmly while offering a safe fake dataset alternative.',
    'A teammate wants to use real student phone numbers and emails in public test data to make a demo look authentic. How would you respond?',
    'Stands firm on protecting personal data and offers a practical synthetic data generator instead.',
    [
      'Politely and firmly explain why real emails, phones, and grades must never go into public repos.',
      'Offer a helpful alternative by creating realistic fake names and example.edu emails with a seed script.',
      'Confirm that .env files and real exports stay excluded from Git.',
      'Clean up any temporary test records after testing.'
    ],
    'Real student phone numbers, emails, and scores are private personal data and must never be copied into public test repos. Instead of just saying no, I would explain the privacy risk clearly and offer a better solution right away. I would write a quick seed script using realistic fake names and example.edu email addresses so the demo still looks genuine with zero privacy risk.',
    'Edtech and fintech companies strictly ban real user data in test environments and generate fake synthetic datasets instead.',
    [
      'Never commit real emails, phone numbers, or passwords to Git or screenshots.',
      'Always offer a safe working alternative when saying no to a risky shortcut.',
      'Respecting user privacy is a basic duty for every software engineer.'
    ],
    ['Data Privacy', 'PII Protection', 'Synthetic Test Data', 'Engineering Ethics']
  ),
  makeUseCase(
    'UC-HR-008',
    'HR and Situational Interview Questions',
    'Handling Technical Failure',
    'Easy',
    'Explaining a Feature You Built That Needed Complete Redesign After User Testing',
    'After building a simple aptitude view for small question sets, testing showed users needed pagination, filters, and page jump once the bank reached 5,000 questions.',
    'Listen to real user feedback and improve the design without clinging to old code.',
    'Tell me about a time user testing or feedback showed your initial implementation wasn’t working well, and how you adjusted.',
    'Shows humility, user focus, keeping what works, and iterating smoothly.',
    [
      'Explain your first assumption honestly, such as designing for small 10-question quizzes.',
      'Describe what user feedback revealed once the real question bank grew much larger.',
      'Show how you kept working parts intact while adding pagination, filters, and page jumping.',
      'Share the clear improvement users saw afterward.'
    ],
    'On our PrepLaunch portal, loading up to 50 questions at once worked fine early on. Once the bank grew to 5,000 questions, user feedback showed students could not easily browse deeper pages. Instead of defending my first design, I kept the working timed quiz engine and built a paginated Question Bank Explorer with Next, Previous, and page jump controls backed by server metadata. That made all 5,000 questions easy to explore.',
    'Product engineers treat first releases as starting versions and improve them quickly using real user feedback.',
    [
      'Listen to where users get confused instead of blaming them.',
      'Keep working features intact while redesigning weak parts.',
      'Do not stay attached to your first version if a better one helps users.'
    ],
    ['User-Centric Iteration', 'Avoiding Sunk-Cost Bias', 'UAT Feedback', 'Continuous Improvement']
  ),
  makeUseCase(
    'UC-HR-009',
    'HR and Situational Interview Questions',
    'Mentoring & Knowledge Sharing',
    'Easy',
    'Helping a Struggling Teammate Learn Git or SQL Without Just Doing Their Work for Them',
    'A junior teammate struggles with Git branches and SQL joins, and it would be quicker to just take their keyboard and finish the task yourself.',
    'Help them learn so the whole team grows stronger instead of doing everything yourself.',
    'When a teammate struggles with a task you could finish in 10 minutes yourself, should you just do it for them? Why or why not?',
    'Balances deadlines with mentoring through pairing, letting the learner type, and writing short guides.',
    [
      'Doing everyone’s tasks yourself causes burnout and leaves the team stuck when you are away.',
      'Use driver-navigator pairing: let them type while you explain the steps and reasoning.',
      'Write down a quick cheat sheet of common commands so the whole team benefits.',
      'Only take over directly during an urgent live outage, then walk through the fix afterward.'
    ],
    'Finishing their task myself saves 10 minutes today, but it leaves them stuck again next week and creates a bottleneck on me. Instead, I use pairing where they keep their hands on the keyboard while I guide them step by step and explain why each Git command or SQL join works. Spending 25 minutes once builds real confidence and independence. I only take over directly during an urgent live outage, and even then I explain the fix afterward.',
    'Experienced engineers multiply their impact by teaching teammates through pairing instead of hoarding every tricky task.',
    [
      'Let the learner type during pairing so the lesson actually sticks.',
      'Weigh short-term speed against long-term team growth.',
      'Reserve direct takeover for urgent live outages and debrief afterward.'
    ],
    ['Pair Programming', 'Servant Leadership', 'Skill Transfer', 'Team Scalability']
  ),
  makeUseCase(
    'UC-HR-010',
    'HR and Situational Interview Questions',
    'Career Motivation & Adaptability',
    'Easy',
    'Why Freshers Should Focus on Impact Over Narrow Job Titles in First Year',
    'You applied for a backend role, but in your first months the team needs help writing integration tests and debugging older modules.',
    'Show flexibility, curiosity, and pride in building reliable software.',
    'Suppose you are hired as a developer, and in your first 3 months your team asks you to write automated tests or debug legacy modules instead of building brand-new features. How do you view that?',
    'Sees testing and debugging as the fastest way to learn a real system and contribute high impact.',
    [
      'Reading legacy code and writing tests is one of the fastest ways to learn how a real system works.',
      'Strong tests prevent outages and help the whole team ship faster.',
      'Show willingness to help where the team needs it most while growing toward feature development.',
      'Remember that reliable systems depend on great debugging just as much as new features.'
    ],
    'I would see writing automated tests and debugging older modules as a great opportunity rather than boring work. Reading existing code and writing tests teaches you real edge cases, API contracts, and production behavior much faster than building isolated new pages. Reliable products depend just as much on solid testing as on new features, so I am happy to contribute wherever I bring the most value while growing my skills.',
    'Companies like Amazon, Google, and Atlassian often start new hires on bug fixes and tests so they learn production systems quickly.',
    [
      'Stay flexible and focus on solving real team problems.',
      'Debugging existing code builds strong system design instincts.',
      'Teams value engineers who care about reliability over narrow titles.'
    ],
    ['Engineering Maturity', 'Adaptability', 'Quality Mindset', 'Ownership']
  )
];
