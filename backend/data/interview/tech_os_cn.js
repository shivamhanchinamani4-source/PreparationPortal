/**
 * Technical Interview Questions — Operating Systems (30) & Computer Networks (30) = 60 Questions
 * Each subject: 20 Direct Technical + 10 Use-Case-Based Technical Questions
 */

const makeDirect = (
  questionId,
  category,
  topic,
  difficulty,
  title,
  question,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
) => ({
  questionId,
  section: 'Technical Interview Questions',
  category,
  topic,
  questionType: 'direct',
  difficulty,
  title,
  question,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
});

const makeTechUseCase = (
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
  section: 'Technical Interview Questions',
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
  // SUBJECT 9: OPERATING SYSTEMS — DIRECT (20) + USE CASE (10)
  // =========================================================================
  makeDirect(
    'TECH-OS-001',
    'Operating Systems',
    'Processes & Threads',
    'Easy',
    'Process vs Thread & Memory Sharing',
    'Compare a Process and a Thread in terms of memory space, isolation, creation overhead, and communication.',
    'A process is an independent running program with its own separate memory space, including its code, data, heap, and open files. Because processes are isolated, if one crashes, the others keep running safely, though creating and switching between them is slower and needs inter-process communication like pipes or sockets. A thread is a smaller unit of execution inside a process that shares the code, data, heap, and open files with other threads in the same process. Each thread only keeps its own stack, registers, and program counter, which makes threads fast to create and easy to share data between. The tradeoff is that one buggy thread can crash the whole process or cause data conflicts if access is not synchronized.',
    'In Google Chrome, each browser tab runs as a separate process so one frozen tab does not close the whole browser. Inside a single tab, multiple threads handle rendering the page, running JavaScript, and fetching data at the same time.',
    [
      'Processes have separate memory and strong crash isolation; threads share memory inside one process.',
      'Each thread keeps only its own stack, registers, and program counter.',
      'Switching threads is faster than switching processes because the memory map does not change.'
    ],
    ['Process vs Thread', 'Address Space', 'Fault Isolation']
  ),
  makeDirect(
    'TECH-OS-002',
    'Operating Systems',
    'Process States',
    'Easy',
    '7-State Process Lifecycle & Context Switching',
    'Explain the states of a process (New, Ready, Running, Waiting/Blocked, Terminated) and what happens during a Context Switch.',
    'A process begins in the New state when created, then moves to Ready when it is loaded in memory and waiting for the CPU. When the scheduler picks it, it enters the Running state. If it needs slow input or output like reading a file or waiting for a lock, it moves to Waiting or Blocked, and once that finishes it goes back to Ready, never straight to Running. When its task ends, it moves to Terminated. During a context switch, the operating system saves the current process state, such as CPU registers and program counter, into its Process Control Block, and loads the next process state from its own block. That switching time is pure overhead because no user work happens during it.',
    'When you play music while typing a document on your laptop, the operating system rapidly switches the CPU between the music player and your editor so both feel like they are running together.',
    [
      'A waiting process always returns to the Ready state first before it can run again.',
      'The Process Control Block stores a process state, registers, and program counter.',
      'Context switching lets multitasking work, but it adds small CPU overhead each time.'
    ],
    ['Process States', 'PCB', 'Context Switching']
  ),
  makeDirect(
    'TECH-OS-003',
    'Operating Systems',
    'CPU Scheduling',
    'Medium',
    'CPU Scheduling Algorithms: FCFS, SJF, SRTF, Round Robin & MLFQ',
    'Compare FCFS, SJF/SRTF, Round Robin, and Multilevel Feedback Queue scheduling across response time, fairness, and starvation.',
    'First Come First Served runs jobs strictly in arrival order, which is simple but suffers from the convoy effect where short tasks get stuck behind one long job. Shortest Job First and its preemptive version, Shortest Remaining Time First, give the lowest average waiting time, but long jobs can starve if short jobs keep arriving and burst times are hard to predict. Round Robin gives every process a fixed time slice in turns, making it fair and responsive for users, though a tiny slice wastes time on context switches and a huge slice acts like FCFS. A Multilevel Feedback Queue combines multiple priority queues and adjusts priorities dynamically so short interactive tasks respond fast while long background jobs still finish.',
    'On a laptop or phone, the scheduler keeps typing and touch responses snappy while still giving CPU time to background file downloads and software updates.',
    [
      'FCFS is simple but can delay many short jobs behind one long task.',
      'SJF gives minimal average wait time, while aging helps prevent starvation of long jobs.',
      'Round Robin balances fairness and response time using a fixed time slice.'
    ],
    ['CPU Scheduling', 'Convoy Effect', 'Round Robin', 'MLFQ']
  ),
  makeDirect(
    'TECH-OS-004',
    'Operating Systems',
    'Concurrency & Sync',
    'Easy',
    'Race Condition, Critical Section & Mutex vs Semaphore',
    'Explain Race Conditions and differentiate a Mutex from Binary/Counting Semaphores cleanly.',
    'A race condition happens when two or more threads read and update shared data at the same time, so the final result depends on the exact timing of execution. A critical section is the part of code that accesses that shared data and must be protected. A mutex is a lock with strict ownership, meaning only the thread that locked it is allowed to unlock it. A semaphore is a counter used for signaling or limiting access to a pool of resources, and it has no ownership, so one thread can signal while another thread waits. A counting semaphore allows up to N threads into a resource pool at once, whereas a mutex allows only one.',
    'An ATM withdrawal system uses a lock so two simultaneous withdrawals cannot read the same balance and take out money twice. A college lab portal uses a counting semaphore to limit active downloads to a fixed number of slots.',
    [
      'A mutex enforces exclusive access and can only be unlocked by the thread that locked it.',
      'A semaphore is a signaling counter without ownership and can manage multiple resource slots.',
      'Race conditions occur when shared data is modified without proper synchronization.'
    ],
    ['Mutex vs Semaphore', 'Critical Section', 'Race Condition']
  ),
  makeDirect(
    'TECH-OS-005',
    'Operating Systems',
    'Deadlocks',
    'Easy',
    'Four Coffman Conditions & Deadlock Prevention vs Avoidance (Banker)',
    'State the four necessary Coffman conditions for a Deadlock and compare Prevention vs Avoidance vs Detection.',
    'A deadlock happens when processes get stuck forever waiting for resources held by each other. It requires all four Coffman conditions at the same time: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Prevention breaks at least one condition in advance, most practically by forcing all threads to acquire locks in a fixed global order to break Circular Wait. Avoidance, like the Banker algorithm, checks every request before granting it to make sure the system stays in a safe state. Detection and recovery lets deadlocks happen, checks for cycles in the wait graph, and stops or rolls back one process to break the tie.',
    'Think of two people in a narrow hallway where each holds half of a required key and refuses to step back until the other moves. In real software like Linux and banking databases, engineers prevent deadlocks mostly by locking resources in a consistent order and using timeouts.',
    [
      'Breaking any one of the four Coffman conditions makes deadlock impossible.',
      'Acquiring locks in a fixed order is the most practical way to prevent circular wait.',
      'Deadlocked threads wait forever, while livelocked threads keep retrying without making progress.'
    ],
    ['Coffman Conditions', 'Deadlock Prevention', 'Banker Algorithm', 'Livelock']
  ),
  makeDirect(
    'TECH-OS-006',
    'Operating Systems',
    'Virtual Memory',
    'Medium',
    'Virtual Memory, Paging, Page Tables & TLB',
    'Why do modern OSes use Virtual Memory and Paging, and how does the TLB accelerate address translation?',
    'Virtual memory gives every process its own private, continuous range of addresses, even though its actual data may sit scattered in physical RAM or on disk. This isolates programs from each other and lets the system run programs larger than physical RAM. Paging divides virtual memory into fixed-size blocks called pages and physical RAM into matching frames, mapped through a page table managed by the Memory Management Unit. Because checking page tables in RAM on every memory access would be slow, the CPU keeps a tiny fast cache called the Translation Lookaside Buffer, or TLB, that stores recent page-to-frame translations. Most lookups hit the TLB immediately instead of reading RAM twice.',
    'When you open a video editor, a browser, and a music player together on an 8 GB laptop, virtual memory lets each app believe it has clean continuous memory while the OS quietly manages where each chunk sits in RAM or swap space.',
    [
      'Paging avoids external fragmentation by splitting memory into fixed-size pages and frames.',
      'The TLB is a fast hardware cache for recent virtual-to-physical address translations.',
      'Virtual memory gives process isolation and allows sharing read-only libraries safely.'
    ],
    ['Virtual Memory', 'Paging', 'TLB', 'MMU']
  ),
  makeDirect(
    'TECH-OS-007',
    'Operating Systems',
    'Page Faults & Replacement',
    'Medium',
    'Page Faults, Demand Paging & Page Replacement (FIFO, LRU, Clock, Belady)',
    'Walk through what happens on a Page Fault, and explain Belady Anomaly in FIFO vs LRU replacement.',
    'With demand paging, the operating system loads a memory page into RAM only when a program actually tries to use it. If that page is not currently in RAM, the CPU triggers a page fault and hands control to the OS. The OS finds a free frame or picks an old page to evict, loads the needed page from disk into RAM, updates the page table, and restarts the instruction. In FIFO page replacement, which always evicts the oldest loaded page, giving a program more frames can surprisingly cause more page faults; this strange behavior is called Belady Anomaly. Algorithms like Least Recently Used and Optimal never suffer from Belady Anomaly because increasing frames always helps or stays the same.',
    'Opening a large app on a busy phone loads only the screens you actually visit into RAM. If memory is full, the OS pushes out idle background pages first so active apps stay responsive.',
    [
      'A minor page fault finds the page already in RAM; a major fault must read it from slow disk or SSD.',
      'Belady Anomaly occurs in FIFO when adding more memory frames increases page faults.',
      'Most real operating systems approximate LRU with a faster Clock or Second-Chance algorithm.'
    ],
    ['Page Fault', 'Demand Paging', 'Belady Anomaly', 'LRU / Clock']
  ),
  makeDirect(
    'TECH-OS-008',
    'Operating Systems',
    'Memory Allocation',
    'Easy',
    'Paging vs Segmentation & Internal vs External Fragmentation',
    'Differentiate Paging vs Segmentation and Internal vs External Fragmentation.',
    'Paging splits memory into fixed-size chunks hidden from the programmer, making allocation uniform and preventing gaps between chunks. Segmentation divides memory into variable-size logical sections like code, stack, and heap, which matches how programmers think about a program and makes sharing or protecting sections easier. Internal fragmentation is wasted space left inside an allocated block, such as a tiny bit of unused room inside the last page. External fragmentation happens when there is enough total free memory, but it is split into small disconnected gaps that cannot fit a large request. Paging eliminates external fragmentation, while segmentation can suffer from it.',
    'Booking a fixed-size seat row in a bus leaves a few empty seats inside a group block, like internal fragmentation. Having scattered single empty seats across the bus when a family wants four together is like external fragmentation.',
    [
      'Paging uses fixed-size blocks and avoids external fragmentation.',
      'Segmentation uses variable-size logical blocks matching code, data, and stack.',
      'Internal waste sits inside an allocated block; external waste sits in small gaps between blocks.'
    ],
    ['Internal vs External Fragmentation', 'Paging vs Segmentation', 'Copy-on-Write']
  ),
  makeDirect(
    'TECH-OS-009',
    'Operating Systems',
    'Process Creation & Calls',
    'Medium',
    'How `fork()`, `exec()`, `wait()` & Copy-on-Write Work Together',
    'Explain how Unix shells spawn programs using `fork()` and `exec()`, and why `fork()` stays ultra-fast even on 4 GB parent processes!',
    'When a Unix shell runs a command, it calls fork to create a child process that starts as a duplicate of the parent, returning zero to the child and the child process ID to the parent. Instead of copying gigabytes of RAM right away, modern kernels use Copy-on-Write, so parent and child share the same physical pages marked read-only until one of them writes to a page. Only the single modified page gets copied at that moment, keeping fork very fast. Next, the child calls exec to replace its program with the new command, while the parent calls wait to pause until the child finishes and collect its exit status.',
    'Every time you type a command like ls or python in a Linux terminal, the shell calls fork to clone itself, exec to launch the command, and wait until the command returns control.',
    [
      'Copy-on-Write shares memory pages after fork until either process actually modifies a page.',
      'fork returns twice on success: zero in the child and the child ID in the parent.',
      'If a parent forgets to call wait, finished children stay behind as zombie processes.'
    ],
    ['fork exec wait', 'Copy-on-Write', 'Zombies vs Orphans']
  ),
  makeDirect(
    'TECH-OS-010',
    'Operating Systems',
    'Kernel Mode & System Calls',
    'Easy',
    'User Mode vs Kernel Mode, System Calls & Interrupts',
    'Why do CPUs enforce separate User Mode and Kernel Mode rings, and what happens during a System Call like `read()`?',
    'CPUs separate execution into restricted User Mode and privileged Kernel Mode to protect the system from crashes and buggy apps. Programs in User Mode cannot directly touch hardware, overwrite raw disk sectors, or modify other programs memory. When an app needs a privileged operation like reading a file, it makes a system call such as read. The CPU switches safely into Kernel Mode through a trap instruction, checks the request and permissions in the kernel, talks to the device driver, and returns the result back to User Mode. Because switching modes takes extra time, programs buffer reads and writes to reduce how often they cross into the kernel.',
    'Reading a big text file one character at a time triggers millions of slow mode switches. Instead, apps and standard libraries read larger chunks like 4 KB or 8 KB at once so the system feels fast.',
    [
      'User Mode restricts direct hardware access so one buggy app cannot break the whole machine.',
      'A system call is the controlled doorway from User Mode into Kernel Mode.',
      'Batching file reads into larger buffers avoids frequent mode-switch overhead.'
    ],
    ['User vs Kernel Mode', 'System Calls', 'Syscall Overhead']
  ),
  makeDirect(
    'TECH-OS-011',
    'Operating Systems',
    'IPC Mechanisms',
    'Easy',
    'Inter-Process Communication (IPC): Pipes vs Message Queues vs Shared Memory vs Sockets',
    'Compare Pipes, Named FIFOs, Message Queues, Shared Memory, and Unix Domain Sockets across speed and flexibility.',
    'Because processes have isolated memory, they need Inter-Process Communication, or IPC, to exchange data. Shared memory is the fastest option because two processes map the exact same RAM region and avoid copying data through the kernel, though you must add locks or semaphores to prevent conflicts. Pipes are simple one-way byte streams usually connecting a parent and child process, while named FIFOs let unrelated processes use them. Message queues send structured messages in order asynchronously. Unix domain sockets allow fast two-way communication between processes on the same machine without network routing overhead.',
    'When you run a command pipe in a terminal to search inside a file list, a pipe connects the two programs. A local video editor passing huge frames between helper processes uses shared memory for speed.',
    [
      'Shared memory is fastest after setup, but requires manual synchronization like mutexes.',
      'Pipes and sockets synchronize reads and writes automatically inside the kernel.',
      'Unix domain sockets offer flexible two-way local communication faster than loopback TCP.'
    ],
    ['IPC Mechanisms', 'Shared Memory', 'Unix Domain Sockets']
  ),
  makeDirect(
    'TECH-OS-012',
    'Operating Systems',
    'I/O Models',
    'Medium',
    'Blocking vs Non-Blocking I/O vs I/O Multiplexing (`epoll` / Async)',
    'How does `epoll` / `kqueue` let Node.js and Nginx handle 50,000 concurrent sockets on just 1–4 threads unlike classic thread-per-connection blocking sockets?',
    'With classic blocking I/O, each client connection ties up one thread while waiting for network data, which wastes huge amounts of RAM and context-switching time when thousands of users connect. Polling every connection in a tight loop wastes 100 percent CPU checking idle sockets. I/O multiplexing solves this by letting one thread watch thousands of sockets at once and sleep until the OS signals which ones actually have data ready. Older tools like select scan every socket on each wakeup, whereas Linux epoll, macOS kqueue, and Windows IOCP return only the active ready sockets. That lets servers like Node.js and Nginx handle tens of thousands of connections on very few threads.',
    'Think of a waiter checking every table in a restaurant every second versus customers pressing a bell only when they are ready to order. Epoll works like the bell, so one small team can serve a packed dining hall smoothly.',
    [
      'Blocking I/O uses one thread per connection, which becomes expensive at high scale.',
      'I/O multiplexing like epoll wakes up only for sockets that are actually ready.',
      'One slow CPU-heavy loop inside an event loop still blocks all other clients on that thread.'
    ],
    ['epoll & I/O Multiplexing', 'Non-Blocking I/O', 'Event Loop']
  ),
  makeDirect(
    'TECH-OS-013',
    'Operating Systems',
    'Synchronization Traps',
    'Medium',
    'Spinlocks vs Blocking Mutexes & Priority Inversion',
    'When is a Spinlock faster than a sleeping Mutex, and what is **Priority Inversion**?',
    'A blocking mutex puts a waiting thread to sleep so other work can use the CPU, which costs two context switches. A spinlock keeps checking the lock in a tight loop while burning CPU time, so it is bad on single-core machines or long waits. However, on multi-core CPUs when a lock is held for only a few nanoseconds, a spinlock can be faster than putting a thread to sleep and waking it back up. Priority inversion happens when a high-priority thread waits on a lock held by a low-priority thread, and a medium-priority thread keeps interrupting the low-priority one. Systems fix this with priority inheritance, temporarily raising the low-priority thread priority until it frees the lock.',
    'A famous real-life case happened on the NASA Mars Pathfinder rover, which kept resetting because a low-priority weather task blocked a high-priority bus task. Turning on priority inheritance fixed the problem remotely.',
    [
      'Never use spinlocks on a single-core CPU or while holding locks across disk or network I/O.',
      'Spinlocks only pay off on multi-core systems for extremely short waits.',
      'Priority inheritance prevents medium-priority tasks from stalling a high-priority waiter.'
    ],
    ['Spinlock vs Mutex', 'Priority Inversion', 'Priority Inheritance']
  ),
  makeDirect(
    'TECH-OS-014',
    'Operating Systems',
    'File Systems',
    'Medium',
    'Inodes, Soft (Symbolic) Links vs Hard Links & Journaling',
    'How do Linux Inodes store files, compare Hard Links vs Symbolic (Soft) Links, and why do modern file systems use Journaling?',
    'In Linux file systems, a directory simply maps file names to inode numbers, while the inode stores metadata like permissions, owner, size, link count, and pointers to the actual data blocks. A hard link is a second file name pointing to the exact same inode number, so deleting the original name keeps the data alive until the last hard link is removed, though it only works within the same disk partition. A symbolic link, or soft link, is a small separate file storing a path to another file, so it works across disks and folders but breaks if the target moves or is deleted. Journaling records planned metadata changes in a log before applying them. That way, if the power fails, the file system recovers quickly and cleanly without scanning the entire disk.',
    'On a laptop, creating a desktop shortcut works like a symbolic link because deleting the original file makes the shortcut broken. Package managers like pnpm use hard links to share identical libraries across many projects without wasting disk space.',
    [
      'Renaming a file on the same partition is instant because only the directory entry changes.',
      'Hard links share the same inode and cannot cross separate partitions.',
      'Journaling prevents long crash scans and keeps file metadata consistent after power loss.'
    ],
    ['Inodes', 'Hard vs Soft Links', 'Journaling FS']
  ),
  makeDirect(
    'TECH-OS-015',
    'Operating Systems',
    'Thrashing Control',
    'Medium',
    'Working Set Model & Stopping System Thrashing',
    'What is a process "Working Set", and how do Operating Systems use it to prevent Thrashing?',
    'A process working set is the group of memory pages it actively needs during a recent time window. Thrashing happens when the combined working sets of all running programs are larger than the available physical RAM. The operating system spends almost all its time swapping pages between RAM and disk, so disk usage spikes while useful CPU work drops close to zero. To stop thrashing, the OS tracks each process working set or page-fault rate and temporarily suspends lower-priority processes. That frees up RAM so the remaining programs can keep their full working sets in memory and run smoothly.',
    'If you open too many heavy browser tabs and apps on an older laptop, the hard drive light stays solid and the mouse freezes for seconds. Closing a few heavy apps shrinks the working set back into RAM and restores normal speed.',
    [
      'Thrashing happens when active memory demand exceeds physical RAM and swapping takes over.',
      'Running more processes during thrashing makes performance even worse, not better.',
      'Server memory limits keep one hungry app from forcing the entire machine to thrash.'
    ],
    ['Working Set Model', 'Thrashing Prevention', 'Page Fault Frequency']
  ),
  makeDirect(
    'TECH-OS-016',
    'Operating Systems',
    'Memory-Mapped Files',
    'Medium',
    'Memory-Mapped I/O (`mmap`) vs Standard `read()`/`write()` Syscalls',
    'How does `mmap()` work, and why do databases/loaders use it instead of `read()` + `malloc()`?',
    'Normal file reading copies bytes from the disk into the kernel page cache and then copies them a second time into your program buffer. Memory-mapped I/O, using mmap, maps a file directly into the process virtual address space so your code can read it like a regular array in memory. The OS loads file pages lazily on demand from the kernel page cache without making an extra copy into a user buffer. Multiple processes can also map the same read-only file and share a single copy in physical RAM. The tradeoff is that disk errors become harder to handle cleanly and the OS controls which pages stay in memory instead of the database.',
    'Media players and lightweight databases like SQLite use memory mapping to jump straight into parts of large files or load shared libraries quickly without reading the whole file into a separate buffer first.',
    [
      'Standard read copies data twice (kernel cache to user buffer); mmap avoids that extra copy.',
      'Multiple processes mapping the same file share one physical copy in RAM.',
      'Disk errors on mapped pages can trigger abrupt crashes unless carefully handled.'
    ],
    ['mmap', 'Zero-Copy I/O', 'Page Cache']
  ),
  makeDirect(
    'TECH-OS-017',
    'Operating Systems',
    'Disk & SSD Scheduling',
    'Easy',
    'Why Disk Scheduling Changed From HDD (SCAN/C-SCAN) to SSD/NVMe Queues',
    'How do FCFS, SSTF, SCAN (Elevator), and C-SCAN reduce HDD seek latency, and why do modern NVMe SSDs skip elevator seek optimization cleanly?',
    'Older spinning hard drives are slow because a physical arm must move across tracks to read data, called seek time, and wait for the platter to spin. Algorithms like Shortest Seek Time First pick the closest request, though far-away tracks can starve. SCAN sweeps the arm back and forth like an elevator, while C-SCAN sweeps in one direction and jumps back so waiting times stay more even across all tracks. Modern NVMe SSDs have no moving parts, so random reads take nearly the same time anywhere on the drive. Because of that, Linux skips elevator sorting on SSDs and uses simple fast multi-queue schedulers focused on low latency and fairness.',
    'An old hard drive works like a record player needle moving between songs, where ordering songs by position saves time. An SSD works like flash memory where jumping to any song takes the exact same instant.',
    [
      'HDD access time includes seek time, rotation delay, and transfer time; SSDs have no moving head.',
      'SCAN moves back and forth like an elevator; C-SCAN serves requests in one direction for fairer waits.',
      'NVMe SSDs use simple multi-queue schedulers instead of heavy cylinder sorting.'
    ],
    ['Disk Scheduling', 'SCAN vs C-SCAN', 'NVMe SSDs']
  ),
  makeDirect(
    'TECH-OS-018',
    'Operating Systems',
    'CPU Cache Architecture',
    'Medium',
    'False Sharing Across CPU Cores & Cache Line Alignment',
    'How can two threads incrementing completely *different* variables (`counters[0]++` on Thread 0, `counters[1]++` on Thread 1) slow down 5x due to **False Sharing**?',
    'CPUs do not fetch single bytes into their fast L1 and L2 caches; they load memory in fixed 64-byte chunks called cache lines. Hardware keeps these cache lines consistent across all CPU cores using cache coherency protocols like MESI. Even if Thread 0 updates counters[0] and Thread 1 updates counters[1], both variables sit side by side inside the same 64-byte cache line. Every time one core writes to its variable, it invalidates the entire line in the other core cache, forcing the line to bounce back and forth slowly. This slowdown is called false sharing, and you fix it by accumulating into local variables or padding each counter onto its own 64-byte cache line.',
    'Imagine two students writing answers in different corners of the same single sheet of paper that only one person can hold at a time. Giving each student their own separate sheet lets both write at full speed without passing the page back and forth.',
    [
      'CPUs share and invalidate memory in 64-byte cache lines, not individual integers.',
      'False sharing happens when two cores update different variables sitting on the same cache line.',
      'Use thread-local variables or 64-byte padding to stop cores from fighting over one line.'
    ],
    ['False Sharing', 'Cache Lines', 'MESI Coherency']
  ),
  makeDirect(
    'TECH-OS-019',
    'Operating Systems',
    'Producer-Consumer Pattern',
    'Easy',
    'Bounded Producer-Consumer Synchronization With Mutex + Condition Variables',
    'Why do Condition Variables (`cond.wait`) ALWAYS require a `while (!condition)` loop instead of `if (!condition)` alongside a Mutex?',
    'In the producer-consumer pattern, threads share a fixed-size queue protected by a mutex and use condition variables to sleep until space or items are available. When a thread calls wait on a condition variable, it atomically releases the mutex and goes to sleep, then re-acquires the mutex when woken up. You must always wrap wait inside a while loop instead of an if statement for two reasons. First, operating systems allow spurious wakeups, where a thread wakes up even when nobody signaled it. Second, another thread might sneak in and take the item before the woken thread re-acquires the lock, so re-checking the condition guarantees it is still true.',
    'In a college canteen pickup counter, a student waiting for food should look at the counter again when their number is called, not assume the plate is still there if someone else grabbed it first.',
    [
      'Always use a while loop around condition variable waits, never a plain if statement.',
      'Waiting automatically unlocks the mutex while sleeping and locks it again on wakeup.',
      'The loop protects against both spurious wakeups and another thread consuming the item first.'
    ],
    ['Producer-Consumer', 'Condition Variables', 'Spurious Wakeups']
  ),
  makeDirect(
    'TECH-OS-020',
    'Operating Systems',
    'Containers & Virtualization',
    'Easy',
    'Virtual Machines vs Containers (Namespaces & Cgroups)',
    'Compare a Virtual Machine (VM) vs a Docker Container at the OS kernel level.',
    'A virtual machine simulates full computer hardware through a hypervisor and runs its own complete guest operating system and kernel. That gives strong isolation and lets you run different operating systems on one host, such as Windows on Linux, but uses gigabytes of RAM and takes many seconds to boot. A Docker container is much lighter because it shares the host operating system kernel and isolates only the application processes. Linux namespaces control what a container can see, such as its own files, network, and process list, while cgroups control how much CPU and RAM it can use. As a result, containers start in milliseconds and use far fewer resources.',
    'A virtual machine is like owning a separate house with its own plumbing and electricity, while containers are like apartments in one building that share the main building utilities but keep locked private doors.',
    [
      'VMs run a full guest OS and kernel on a hypervisor; containers share the host OS kernel.',
      'Namespaces isolate what a container can see; cgroups limit how much CPU and memory it can use.',
      'Containers start much faster and use less RAM, so cloud platforms pack more apps per server.'
    ],
    ['Containers vs VMs', 'Linux Namespaces', 'cgroups']
  ),

  // OPERATING SYSTEMS — USE-CASE BASED (10)
  makeTechUseCase(
    'TECH-OS-021',
    'Operating Systems',
    'Zombie Process Accumulation',
    'Medium',
    'Fixing Failing Cron & Fork Servers Because Process Table Hit PID Limit With `<defunct>` Zombies',
    'A server launches thousands of short-lived scripts every hour. Over time, the process list fills up with 30,000 defunct zombie entries, and new programs fail to start because the system ran out of process IDs.',
    'Explain why finished child processes still take up process IDs and how to clean them up properly.',
    'Why do `<defunct>` zombie processes accumulate even though they use zero RAM, and how do you reap them cleanly in Unix/Linux?',
    'Checks whether you know the kernel keeps a child exit status until the parent calls wait, why kill -9 cannot remove zombies, and how to clean up multiple exited children in a loop.',
    [
      'Explain that when a child finishes, its memory is freed immediately, but the kernel keeps a tiny process table entry with its ID and exit code until the parent reads it.',
      'Point out that kill -9 does nothing to a zombie because the process is already dead; you must fix or restart the parent so the cleanup happens.',
      'In the parent code, handle the child-exit signal with a non-blocking waitpid loop so multiple children exiting together are all cleaned up.',
      'In high-level languages like Python, always call wait or communicate on launched subprocesses.'
    ],
    'A zombie process uses no real memory, but it still holds a process ID slot because the kernel is waiting for the parent process to collect its exit status. Sending kill -9 cannot stop it because it is already finished. The real fix is in the parent code: listen for the child-exit signal and call waitpid inside a non-blocking loop so every finished child gets reaped, even when several exit at the same time. If the parent is stuck or buggy, restarting it hands orphaned zombies over to process 1, which cleans them up automatically.',
    'In Docker containers running a web app directly as process 1, leftover child scripts can turn into zombies unless the container runs with a small init helper that reaps finished processes.',
    [
      'A zombie still holds a process ID until its parent calls wait or waitpid.',
      'kill -9 cannot remove a zombie because the process is already dead.',
      'Always reap exited children in a loop because several exit signals can merge into one.'
    ],
    ['Zombie Processes', 'waitpid', 'SIGCHLD', 'Docker PID 1']
  ),
  makeTechUseCase(
    'TECH-OS-022',
    'Operating Systems',
    'High %wa & Memory Page Thrashing',
    'Medium',
    'Diagnosing Why Server Latency Jumps 30x While `top` Shows CPU 70% Idle (`30% wa`)',
    'A database and a heavy Python analytics script share an 8 GB Linux server. Suddenly typing in the terminal lags by several seconds even though normal user CPU usage looks low.',
    'Quickly prove whether the server is swap-thrashing or hitting heavy disk I/O, and fix the bottleneck.',
    'If `top` shows low user CPU yet high `%wa` (I/O Wait) and sluggish terminal freezes, what OS commands verify thrashing vs disk saturation and how do you fix it?',
    'Checks whether you know high I/O wait means the CPU is idle waiting on storage, how to tell swap thrashing apart from normal disk reads using vmstat and iostat, and how to cap memory.',
    [
      'Run free -h and vmstat 1 to check swap-in and swap-out counters. Constant swap activity proves RAM is full and the system is thrashing.',
      'If swap counters stay near zero while iostat shows 100 percent disk busy, the slowdown comes from direct heavy file or database reads instead of swap.',
      'Check which process is eating memory with ps, then set container or service memory limits so one batch job cannot starve the database.',
      'Move heavy analytics jobs off the main database server whenever possible instead of blindly turning off swap.'
    ],
    'High I/O wait means the CPU has nothing to run because programs are stuck waiting for the disk or swap space. Running vmstat 1 separates the two causes quickly: heavy swap-in and swap-out numbers prove memory thrashing, meaning active data no longer fits in RAM. Zero swap activity with 100 percent disk utilization in iostat points to heavy file scans or unindexed database queries. Once I identify the culprit process, capping its memory or moving batch analytics to another machine brings response times back to normal.',
    'Just like a laptop freezing when too many browser tabs force constant disk swapping, a shared college server slows down if a heavy report script eats all the RAM meant for the live portal database.',
    [
      'High I/O wait means the CPU is waiting on slow disk or swap operations.',
      'vmstat swap counters separate RAM thrashing from normal heavy database disk reads.',
      'Never turn off swap blindly without first capping app memory, or soft slowdowns turn into sudden crashes.'
    ],
    ['Thrashing Triage', 'vmstat & iostat', 'I/O Wait']
  ),
  makeTechUseCase(
    'TECH-OS-023',
    'Operating Systems',
    'File Descriptor Limits (EMFILE)',
    'Medium',
    'Solving `EMFILE: Too Many Open Files` Errors When Scaling Beyond 1,000 Concurrent Connections',
    'A web server with plenty of free CPU and RAM begins rejecting new student connections around 900 active users with a "too many open files" error.',
    'Understand why network sockets count as files and fix the limit safely without hiding a real leak.',
    'Why do busy web servers suddenly hit `Too many open files` below 1,000 users even if they don’t open many disk files, and how do you inspect and fix it safely?',
    'Checks whether you know sockets count as file descriptors, check for a resource leak before raising limits, and update the service limit cleanly.',
    [
      'Explain that in Linux, almost every I/O resource counts as a file descriptor, including open client sockets, database connections, pipes, and regular files.',
      'Inspect open handles with lsof to check whether traffic truly grew past 1,000 or whether buggy code forgot to close sockets or files.',
      'If there is a leak, make sure every file, stream, and connection closes properly even when errors occur.',
      'If traffic is genuinely high, raise the service open-file limit in the systemd or container config rather than only in a temporary shell.'
    ],
    'On Linux, every open network connection, pipe, and database handle uses a file descriptor just like a regular file, and many systems still default to a limit of 1,024 per process. Before changing the limit, I check open handles with lsof to make sure the app is not leaking unclosed sockets or files on error paths. If there is a bug, I close them properly inside finally blocks. Once I confirm it is genuine high traffic, I raise the open-file limit in the service or container configuration so the server can handle thousands of students.',
    'During campus placement results day, a portal serving 1,500 simultaneous students can fail with "too many open files" even though the server is barely using CPU, simply because the default connection limit is 1,024.',
    [
      'Network sockets, pipes, and database connections all consume file descriptor slots.',
      'Always check for unclosed handle leaks before raising the limit.',
      'Raise limits in the service or container config because terminal shell settings do not apply to background servers.'
    ],
    ['File Descriptors', 'EMFILE', 'lsof Triage', 'CLOSE_WAIT']
  ),
  makeTechUseCase(
    'TECH-OS-024',
    'Operating Systems',
    'Minor vs Major Page Fault Spikes',
    'Hard',
    'Why Starting a New Worker Microservice Spiked Latency on Already-Running Services',
    'Whenever a cluster starts a new 2 GB container on a shared server, existing database responses suddenly slow down for about 10 seconds with a spike in major page faults.',
    'Distinguish minor and major page faults and prevent memory eviction from hurting live services.',
    'How do Major Page Faults hurt tail latency on busy Linux hosts, and what distinguishes a Minor vs Major Page Fault?',
    'Checks whether you can clearly contrast fast minor faults in RAM against slow major faults hitting disk, and protect live services with guaranteed memory reservations.',
    [
      'Define both faults clearly: a minor page fault maps a page that is already in RAM in microseconds, while a major page fault must pause the thread to read data back from slow disk or swap in milliseconds.',
      'Explain the noisy neighbor effect: when a new large container starts on a tightly packed host, the OS evicts cached database and program pages from RAM to make space.',
      'When live database requests need those evicted pages again, they stall on major page faults reading from disk.',
      'Prevent this by reserving guaranteed memory for critical database services so new batch jobs cannot push their pages out of RAM.'
    ],
    'A minor page fault is quick because the needed page is already sitting in RAM and only needs its page table entry updated. A major page fault is roughly a thousand times slower because the program must pause while the OS reads the missing page back from SSD or swap space. When a new memory-hungry container launches on an overcommitted server, the kernel reclaims RAM by evicting cached database pages, causing live queries to stall on major page faults. Giving important databases dedicated guaranteed memory prevents new apps from knocking their pages out of RAM.',
    'Imagine studying with your textbooks open on a desk and a roommate clearing your books back onto the shelf to fit their project; every time you need a page again, you lose time fetching it from the shelf.',
    [
      'Minor page faults happen completely in RAM; major page faults stall while reading from disk.',
      'Even without swap, evicting cached program code pages causes major page faults.',
      'Reserve guaranteed memory for latency-sensitive databases so batch jobs cannot evict their cache.'
    ],
    ['Major vs Minor Page Fault', 'Kernel Reclaim', 'Kubernetes QoS']
  ),
  makeTechUseCase(
    'TECH-OS-025',
    'Operating Systems',
    'Container OOMKills (Exit 137)',
    'Medium',
    'Investigating Sudden Backend Crashes Returning Exit Code 137 (`OOMKilled`) With Zero App Error Logs',
    'A containerized Java or Node.js backend restarts suddenly overnight with no error stack trace in its logs, and container status shows Exit Code 137 (OOMKilled).',
    'Explain why the process stopped with no logs and size runtime memory safely inside containers.',
    'Why do containerized Node/Java apps suddenly crash with Exit Code 137 (`OOMKilled`) without logging any application `OutOfMemoryError` or stack trace?',
    'Checks whether you know 137 means killed by the OS kernel out-of-memory killer, leaving no chance to log, and why app heap must stay below the container limit.',
    [
      'Decode Exit Code 137 as 128 plus signal 9 (SIGKILL). The kernel immediately stops the process when total container memory crosses the limit, leaving zero chance to print logs.',
      'Explain why setting app heap equal to the container limit fails: threads, native buffers, and runtime metadata also use extra memory on top of the heap.',
      'Set the Java or Node heap limit to roughly 70 percent of the container memory cap so there is safe headroom for non-heap usage.',
      'Check system logs for out-of-memory events and profile the app to confirm whether there is also a real memory leak.'
    ],
    'Exit code 137 means the Linux kernel stopped the container immediately with signal 9 because it crossed its memory limit. Since that kill cannot be caught by application code, the app never gets a chance to write an error log or stack trace. A common mistake is setting the Java or Node heap limit equal to the full container size, forgetting that thread stacks, metadata, and native buffers need extra room. Sizing the heap around 70 percent of the container cap leaves safe breathing room and lets the app handle memory pressure cleanly.',
    'Think of a suitcase with a strict 10 kg airline limit: if you pack 10 kg of clothes alone, you forget the weight of the suitcase itself and get stopped right at the gate.',
    [
      'Exit code 137 equals 128 plus SIGKILL (9), meaning the kernel terminated the process instantly.',
      'Always keep app heap size below the container limit to leave room for threads and native memory.',
      'A common safe starting point is capping heap at about 70 percent of the container limit.'
    ],
    ['Exit Code 137', 'SIGKILL OOMKiller', 'Container Heap Sizing']
  ),
  makeTechUseCase(
    'TECH-OS-026',
    'Operating Systems',
    'Copy-on-Write Memory Spikes',
    'Medium',
    'Why Triggering Redis `BGSAVE` / `fork()` Doubled RAM Usage During Heavy Write Traffic',
    'A Redis server holding 6 GB of data runs smoothly on an 8 GB Linux machine until background snapshots run during peak traffic, suddenly crashing with out-of-memory.',
    'Explain why Copy-on-Write still causes RAM usage to grow during heavy writes and how to plan memory safely.',
    'If Linux `fork()` uses Copy-on-Write (zero immediate RAM copy), why did calling `BGSAVE` during heavy traffic push RAM from 6 GB past 8 GB and trigger OOM?',
    'Checks whether you understand Copy-on-Write duplicates modified pages while the child runs, and that snapshotting servers need extra RAM headroom.',
    [
      'Explain that right after fork, both the parent Redis process and the child snapshot process share the exact same 6 GB of physical RAM pages.',
      'As live users keep updating keys while the snapshot is being written, the OS must copy every modified page so the child keeps seeing the older frozen version.',
      'If traffic modifies most pages during the snapshot, memory usage can climb close to double the dataset size and exceed 8 GB.',
      'Prevent this by keeping plenty of free RAM headroom (roughly keeping data under half of total RAM) and turning off Transparent HugePages so tiny writes do not trigger giant 2 MB copies.'
    ],
    'Fork uses zero extra memory only at the exact moment it starts. While the child process saves a frozen snapshot to disk, live user writes keep changing keys in the parent process. Every time a memory page is modified, Copy-on-Write must duplicate that page in RAM so the child snapshot stays consistent. Under heavy write traffic, almost every page can get copied, pushing 6 GB toward 12 GB and triggering an out-of-memory kill on an 8 GB server. Keeping memory headroom and disabling Transparent HugePages prevents these spikes.',
    'It is like editing a printed textbook while someone is photocopying it: pages nobody touches stay shared, but every page you scribble on requires a fresh separate copy.',
    [
      'Copy-on-Write avoids copying at fork time, but duplicates every page written afterward.',
      'Heavy write traffic during a background snapshot can nearly double RAM usage.',
      'Disabling Transparent HugePages stops small writes from copying large 2 MB pages.'
    ],
    ['Copy-on-Write', 'fork RAM Spike', 'Transparent HugePages']
  ),
  makeTechUseCase(
    'TECH-OS-027',
    'Operating Systems',
    'False Sharing in Parallel Loops',
    'Hard',
    'Why Parallelizing a Loop Across 4 CPU Cores Actually Made It 3x Slower Than 1 Core',
    'A worker splits counting across 4 threads, each updating its own separate slot in a 4-element array inside a billion-step loop. Surprisingly, it runs 3 times slower than using just 1 thread.',
    'Diagnose cache-line false sharing and redesign the loop to get real parallel speedups.',
    'Four threads each write strictly to their OWN separate slot (`counts[0]`, `counts[1]`, `counts[2]`, `counts[3]`) with zero locks—why can multi-threading run much slower than 1 thread?',
    'Checks whether you recognize that adjacent array elements share one 64-byte CPU cache line, causing constant invalidation between cores, and know the simple local-variable fix.',
    [
      'Explain that four adjacent integers fit comfortably inside one single 64-byte CPU cache line.',
      'Every time one core updates its own slot, cache coherency invalidates the whole cache line in the other three cores, turning fast local updates into slow cross-core transfers.',
      'Fix it simply by having each thread count inside its own local variable during the loop and write to the shared array just once at the end.',
      'When threads truly must update shared counters repeatedly, pad each slot to its own 64-byte cache line.'
    ],
    'Even though there are no software locks and each thread touches its own array index, all four numbers sit together inside the same 64-byte CPU cache line. Hardware cache coherency treats that entire line as one unit, so every update on one core invalidates the copy held by the other cores. The cores spend most of their time passing the same cache line back and forth instead of doing math. Summing inside a thread-local variable and writing the final total once after the loop removes the bounce and gives true parallel speed.',
    'If four friends count attendance on four lines of the exact same sticky note, they wait to pass the note after every tick; giving each friend a private tally sheet lets everyone finish four times faster.',
    [
      'Adjacent variables in an array often sit on the same 64-byte CPU cache line.',
      'Accumulating inside a local variable eliminates almost all cross-core cache bouncing.',
      'Padding each slot by 64 bytes also prevents false sharing when frequent writes are unavoidable.'
    ],
    ['False Sharing', 'MESI Cache Line', 'Thread-Local Accumulator']
  ),
  makeTechUseCase(
    'TECH-OS-028',
    'Operating Systems',
    'Noisy Neighbor Container Starvation',
    'Medium',
    'Stopping CPU-Hungry ML Jobs From Throttling Web APIs on Shared Linux Nodes',
    'Running a heavy machine learning training script on the same 8-core server as a live web API causes API response times to jump from 15 ms to 900 ms whenever training starts.',
    'Separate CPU and disk priorities so background jobs do not slow down live user requests.',
    'How do Linux OS scheduling priorities (`nice`/`ionice`) and container **cgroups** prevent batch jobs from starving latency-sensitive web APIs on the same host?',
    'Checks whether you explain how equal CPU sharing hurts interactive apps, and apply cgroup limits, nice/ionice priorities, or separate servers.',
    [
      'Explain that without priorities, the Linux scheduler shares CPU time across all runnable threads, so many busy ML threads force a few web API threads to wait in line.',
      'Use container cgroup CPU limits to cap the ML job (for example, allowing at most 4 of the 8 cores) so the web API always has dedicated headroom.',
      'For standalone background scripts, run them with lower CPU priority using nice and idle disk priority using ionice so live requests go first.',
      'In production cloud setups, the cleanest solution is placing live web APIs and heavy batch training jobs on completely separate server groups.'
    ],
    'By default, the Linux scheduler tries to divide CPU time fairly among runnable threads, so sixteen heavy training threads easily drown out a couple of web server threads waiting to handle user clicks. Using container cgroups, I can cap the training job CPU usage and reserve higher CPU shares for the live API. For non-container scripts, lowering priority with nice and ionice makes the background job yield to interactive traffic. At larger scale, keeping batch jobs and user-facing APIs on separate servers avoids the fight altogether.',
    'During a college exam portal rush, you would not run heavy backup compression or video encoding at full priority on the same machine serving live student login requests.',
    [
      'Many busy background threads can delay a small web API even with fair scheduling.',
      'Use cgroups CPU limits, nice, and ionice to protect live interactive response times.',
      'Separating live APIs and heavy batch jobs onto different nodes is the safest production design.'
    ],
    ['cgroups CPU Limits', 'nice & ionice', 'CFS Throttling']
  ),
  makeTechUseCase(
    'TECH-OS-029',
    'Operating Systems',
    'Zero-Copy File Serving (`sendfile`)',
    'Medium',
    'Serving Multi-Megabyte Video/PDF Assets Fast With Zero User-Space Buffer Copies',
    'A Node.js server reads entire 50 MB PDFs and videos into memory before sending them to users, causing huge RAM spikes and high CPU usage when many students download at once.',
    'Stream large files efficiently and avoid unnecessary memory copies between kernel and user space.',
    'Why does reading a file into application memory before writing it to a socket waste CPU and RAM, and how do `sendfile()` and Nginx handle static downloads cleanly?',
    'Checks whether you explain streaming to cut RAM use, and how zero-copy sendfile skips copying bytes into application memory.',
    [
      'Explain why read-then-send is wasteful: data moves from disk to kernel cache, gets copied into app memory, gets copied back into the kernel network buffer, and finally goes to the network card.',
      'First replace full-file reads with streaming so only small chunks stay in memory at a time regardless of file size.',
      'For best speed, let a reverse proxy like Nginx serve large files using Linux sendfile, which moves bytes straight from the kernel file cache to the network card without entering app memory.',
      'If a file needs login checks first, verify the user in your app and return a header telling Nginx to stream the protected file safely.'
    ],
    'Reading a 50 MB file completely into app memory copies every byte multiple times between the kernel and user space and multiplies RAM use by the number of simultaneous downloaders. The first fix is streaming the file in small chunks so memory usage stays tiny and flat. For true efficiency, letting Nginx use Linux sendfile sends bytes directly from the kernel page cache to the network card, skipping app memory completely. For private PDFs, the backend checks authentication first and lets Nginx handle the fast transfer.',
    'Video streaming apps and college note portals do not load an entire lecture video into app RAM before sending it; they stream small chunks or let a web server like Nginx send the file directly.',
    [
      'Never load whole large files synchronously into memory inside web download routes.',
      'Streaming keeps memory usage flat even when many students download large files together.',
      'Linux sendfile skips unnecessary copies into application memory for faster, lower-CPU transfers.'
    ],
    ['Zero-Copy sendfile', 'DMA I/O', 'X-Accel-Redirect']
  ),
  makeTechUseCase(
    'TECH-OS-030',
    'Operating Systems',
    'Clock Skew & Monotonic Clocks',
    'Medium',
    'Why Measuring Request Latency With `Date.now()` / Wall Clock Randomly Produced `-400 ms` Negative Durations',
    'A backend measures how long API requests take by subtracting two Date.now timestamps. Occasionally, the logs show impossible negative durations like -380 ms right after the server syncs its clock.',
    'Choose the right operating system clock for measuring durations versus recording calendar dates.',
    'Why can subtracting two wall-clock timestamps (`Date.now()` / `System.currentTimeMillis()`) produce negative elapsed times, and what OS clock should measure durations instead?',
    'Checks whether you distinguish the adjustable wall clock from a steady monotonic clock that only moves forward.',
    [
      'Explain that wall clocks like Date.now stay synchronized with internet time servers (NTP) and can jump forward or even step backward at any moment.',
      'Subtracting two wall-clock values during a backward adjustment produces negative durations and can break timeouts or rate limiters.',
      'Use a monotonic clock to measure elapsed time and timeouts, such as performance.now in JavaScript, System.nanoTime in Java, or time.monotonic in Python.',
      'Keep the wall clock strictly for calendar dates and times stored in databases, like createdAt.'
    ],
    'Wall-clock timers like Date.now are meant to tell the real-world date and time, so the operating system periodically adjusts them using NTP time servers. If the clock steps backward by a fraction of a second while a request is running, subtracting the start time from the end time produces a negative duration. To measure elapsed time, timeouts, or latency safely, always use a monotonic clock, which strictly ticks forward and never jumps backward. Save Date.now only for human-readable timestamps like when an account or post was created.',
    'A stopwatch on your phone always ticks forward cleanly for timing a lap, whereas changing the clock time zone during a flight would make a wall-clock subtraction look completely wrong.',
    [
      'Use wall clocks (Date.now) only for calendar dates like created timestamps.',
      'Use monotonic clocks (performance.now, nanoTime, time.monotonic) for durations and timeouts.',
      'Never compare monotonic clock numbers across two different machines.'
    ],
    ['Monotonic vs Wall Clock', 'CLOCK_MONOTONIC', 'NTP Clock Skew']
  ),

  // =========================================================================
  // SUBJECT 10: COMPUTER NETWORKS — DIRECT (20) + USE CASE (10)
  // =========================================================================
  makeDirect(
    'TECH-CN-001',
    'Computer Networks',
    'Layered Architecture',
    'Easy',
    'OSI 7-Layer Model vs TCP/IP 4-Layer Model',
    'List the 7 layers of the OSI model cleanly and map protocols like HTTP, TLS, TCP, IP, ARP, and Ethernet onto their layers.',
    'From top to bottom, the seven OSI layers are Application, Presentation, Session, Transport, Network, Data Link, and Physical. Application covers protocols users interact with like HTTP, DNS, and SMTP; Presentation handles formatting and encryption concepts like JSON or TLS; Session manages ongoing dialogs. Transport handles ports and reliability using TCP or UDP. Network handles logical IP addressing and routing across networks, Data Link handles local hop delivery with Ethernet, MAC addresses, and ARP, and Physical carries raw signals over cables or Wi-Fi. The practical TCP/IP model simply groups Application, Presentation, and Session into one Application layer, and Data Link and Physical into one Link layer.',
    'When you send a WhatsApp message over campus Wi-Fi, your text passes down from the app into TCP, gets wrapped with IP and Wi-Fi headers, travels across the router, and unwraps in reverse on your friend phone.',
    [
      'Switches work at Layer 2 using MAC addresses; routers work at Layer 3 using IP addresses.',
      'ARP maps a local IP address to its matching physical MAC address on the same network.',
      'The TCP/IP model condenses the 7 OSI layers into 4 practical layers used on the internet.'
    ],
    ['OSI Model', 'TCP/IP', 'Encapsulation', 'ARP']
  ),
  makeDirect(
    'TECH-CN-002',
    'Computer Networks',
    'Transport Layer',
    'Easy',
    'TCP 3-Way Handshake & 4-Way Connection Teardown',
    'Explain how TCP establishes a reliable connection cleanly (3-way handshake) and closes it safely (4-way teardown & `TIME_WAIT`).',
    'TCP opens a reliable connection using a three-way handshake. First the client sends SYN with a starting sequence number, the server replies with SYN-ACK containing its own sequence number and acknowledgment, and finally the client sends ACK to confirm both sides are ready. Closing uses a four-way teardown because each direction of data closes independently: one side sends FIN, the other sends ACK, then sends its own FIN when done sending data, and the initiator replies with a final ACK. Afterward, the side that initiated the close waits briefly in the TIME_WAIT state so stray delayed packets from the old connection do not confuse a brand-new connection on the same port.',
    'Think of starting a phone call: you say hello, your friend confirms they hear you and says hello back, and you say I hear you too before talking. Hanging up works both ways when each person says goodbye.',
    [
      'The 3-way handshake confirms both sides can send and receive and syncs starting sequence numbers.',
      'The 4-way teardown closes each direction of the two-way connection separately.',
      'TIME_WAIT briefly protects new connections from delayed duplicate packets of an old one.'
    ],
    ['TCP 3-Way Handshake', 'FIN / TIME_WAIT', 'Sequence Numbers']
  ),
  makeDirect(
    'TECH-CN-003',
    'Computer Networks',
    'TCP Flow & Congestion Control',
    'Medium',
    'TCP Flow Control vs Congestion Control',
    'How does TCP Flow Control (`rwnd`) differ from Congestion Control (`cwnd`), and how does TCP detect congestion?',
    'TCP flow control protects a slow receiver from getting more data than its memory buffer can hold. The receiver advertises its available space in every acknowledgment using the receive window, telling the sender how much it can accept right now. Congestion control protects the shared network and routers in between from getting overloaded. The sender tracks a congestion window that starts small and grows quickly during Slow Start, grows steadily during Congestion Avoidance, and cuts back whenever packets get lost. TCP detects congestion through either three duplicate acknowledgments, meaning mild loss, or a timeout, meaning heavier loss where it resets aggressively.',
    'Flow control is like pouring water only as fast as your friend cup can hold. Congestion control is like slowing down a delivery van when the highway ahead is jammed so traffic does not gridlock.',
    [
      'Flow control protects the receiver buffer; congestion control protects the shared network.',
      'The sender transmits no more than the smaller of the receive window and congestion window.',
      'Three duplicate ACKs signal mild packet loss; a full timeout signals severe congestion.'
    ],
    ['Flow vs Congestion Control', 'rwnd vs cwnd', 'Slow Start & AIMD']
  ),
  makeDirect(
    'TECH-CN-004',
    'Computer Networks',
    'HTTP Evolution',
    'Medium',
    'HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)',
    'Trace how HTTP evolved from HTTP/1.1 to HTTP/2 and HTTP/3—what specific bottleneck did each version solve?',
    'HTTP/1.1 reused connections with Keep-Alive, but each connection could handle only one response at a time, so browsers had to open several parallel connections to load a page quickly. HTTP/2 fixed that at the HTTP level using binary framing, header compression, and multiplexing so many files travel together over one connection. However, because HTTP/2 still runs on TCP, a single lost packet temporarily stalls every stream waiting in line behind it. HTTP/3 solves this by running over QUIC on top of UDP, giving each stream independent delivery and faster reconnections so one dropped packet only pauses that single stream.',
    'Loading a college portal full of images, styles, and scripts feels much smoother over HTTP/2 and HTTP/3 because the browser does not have to wait for each file to finish one by one.',
    [
      'HTTP/1.1 could stall because one connection served responses strictly one at a time.',
      'HTTP/2 added multiplexing over one TCP connection, though one lost TCP packet still paused all streams.',
      'HTTP/3 uses QUIC over UDP so a lost packet only delays its own stream, not the others.'
    ],
    ['HTTP/1.1 vs HTTP/2 vs HTTP/3', 'QUIC', 'Multiplexing']
  ),
  makeDirect(
    'TECH-CN-005',
    'Computer Networks',
    'Web Security & TLS',
    'Medium',
    'How HTTPS / TLS 1.3 Works (Asymmetric Handshake + Symmetric Encryption)',
    'Why does HTTPS use BOTH Asymmetric (RSA/ECDSA/ECDHE) and Symmetric (AES-GCM) cryptography instead of asymmetric encryption for everything?',
    'Asymmetric public-key math is great for safely proving identity and agreeing on a secret over an open network, but it is far slower than symmetric encryption. So HTTPS uses both inside TLS 1.3 to get security and speed together. During the quick initial handshake, the browser verifies the server certificate signed by a trusted Certificate Authority, and both sides use Diffie-Hellman key exchange to create a fresh temporary symmetric session key. Once agreed, all actual web traffic is encrypted very quickly using symmetric encryption like AES-GCM. Using a fresh key for each session also gives forward secrecy, so past traffic stays safe even if a server key leaks later.',
    'Think of meeting someone new to agree on a secret locker code together, then using that quick shared code for all notes afterward instead of running a slow formal verification for every single letter.',
    [
      'Asymmetric crypto handles identity verification and key exchange; symmetric crypto encrypts the actual data fast.',
      'A trusted Certificate Authority confirms you are really talking to the genuine website.',
      'Forward secrecy means fresh temporary session keys protect past sessions even if a long-term key leaks.'
    ],
    ['TLS 1.3 Handshake', 'Forward Secrecy', 'ECDHE + AES-GCM']
  ),
  makeDirect(
    'TECH-CN-006',
    'Computer Networks',
    'DNS & Name Resolution',
    'Easy',
    'Recursive vs Iterative DNS Resolution & DNS Record Types',
    'Trace what happens step-by-step during DNS lookup for `api.example.com`, and compare A, AAAA, CNAME, MX, and TXT records.',
    'DNS is the phonebook of the internet that turns readable domain names into IP addresses. First your device checks its own cache, then asks a recursive resolver like your ISP or 8.8.8.8. If not cached, that resolver does iterative lookups step by step: asking a Root server where to find .com, asking the .com server for example.com, and finally asking the authoritative server for the IP address, caching the answer for its TTL duration. Common records include A for IPv4 addresses, AAAA for IPv6, CNAME to alias one domain to another, MX to route email, and TXT to store verification strings.',
    'When you type your college website name in a browser, DNS quietly finds the server IP address in milliseconds so you never have to memorize numbers like 142.250.183.14.',
    [
      'Your laptop asks a recursive resolver; that resolver performs iterative referrals from Root to TLD to Authoritative.',
      'DNS usually uses fast UDP port 53, switching to TCP when responses are too large.',
      'A maps to IPv4, AAAA to IPv6, CNAME creates an alias, MX handles email, and TXT stores proof text.'
    ],
    ['DNS Resolution', 'A / AAAA / CNAME / TXT', 'TTL Caching']
  ),
  makeDirect(
    'TECH-CN-007',
    'Computer Networks',
    'IP Addressing & Subnetting',
    'Easy',
    'CIDR Subnetting, Private IPs & NAT (Network Address Translation)',
    'Given CIDR `192.168.10.0/26`, how many usable host IPs exist, and how does NAT let thousands of campus devices share one public IP?',
    'In 192.168.10.0/26, the first 26 bits identify the network, leaving 32 minus 26 equals 6 bits for devices inside it. Two to the power of 6 gives 64 total addresses, and subtracting the network address and broadcast address leaves 62 usable host IP addresses. Because public IPv4 addresses are limited, networks use private addresses indoors and connect outside through Network Address Translation, or NAT. Specifically, Port Address Translation lets a router map each internal device IP and port to a unique port on one shared public IP address, tracking replies in a lookup table so every message returns to the right laptop.',
    'At home or in a college hostel, dozens or hundreds of phones and laptops share one single public internet address through the Wi-Fi router using NAT.',
    [
      'Subtract prefix bits from 32 to get host bits, compute 2 to that power, then subtract 2 for usable IPv4 hosts.',
      'Standard private IPv4 ranges are 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.',
      'NAT lets many private devices share one public IP by translating both IP addresses and port numbers.'
    ],
    ['CIDR Subnetting', 'Private IPs', 'NAT / PAT']
  ),
  makeDirect(
    'TECH-CN-008',
    'Computer Networks',
    'REST Methods & Semantics',
    'Easy',
    'HTTP Methods: Safe vs Idempotent & PUT vs PATCH',
    'What makes an HTTP method **Safe** or **Idempotent**, and how do `POST`, `PUT`, and `PATCH` differ?',
    'In REST APIs, a safe HTTP method like GET, HEAD, or OPTIONS only reads information and does not change server data. An idempotent method like GET, PUT, or DELETE leaves the server in the exact same final state whether you run it once or repeat it ten times, making retries over flaky networks safe. POST creates or submits new data and is not idempotent by default, so repeating it can create duplicates. PUT replaces the entire resource with the new data sent, whereas PATCH updates only the specific fields you want to change.',
    'Refreshing a student profile page uses GET so nothing changes. Changing just your phone number uses PATCH, replacing the whole profile uses PUT, and submitting a payment uses POST with an extra idempotency key so retries never charge twice.',
    [
      'Safe methods only read data; idempotent methods produce the same final server state when repeated.',
      'PUT replaces the full resource, PATCH updates selected fields, and POST usually creates new records.',
      'Never delete or modify data using a plain GET request.'
    ],
    ['HTTP Idempotency', 'PUT vs PATCH vs POST', 'Safe Methods']
  ),
  makeDirect(
    'TECH-CN-009',
    'Computer Networks',
    'HTTP Status Codes',
    'Easy',
    'Common HTTP Status Codes: 2xx, 3xx, 401 vs 403, 429 & 502/503/504',
    'Clearly contrast `401` vs `403`, `301` vs `302`, and `502` vs `503` vs `504` HTTP status codes.',
    'A 401 Unauthorized response means the user is not logged in or sent a missing or expired token, so the server does not know who they are. A 403 Forbidden response means the user is logged in and known, but lacks permission to open that resource, like a student trying to view an admin page. A 301 redirect is permanent, telling browsers and search engines to update the link, whereas 302 is temporary. On the server side, 502 Bad Gateway means an upstream backend sent an invalid or crashed response, 503 Service Unavailable means the server is overloaded or under maintenance, and 504 Gateway Timeout means the backend took too long to answer.',
    'If you visit the placement admin dashboard without signing in, you get 401. If you sign in as a student and try again, you get 403. If too many login attempts happen quickly, you get 429 Too Many Requests.',
    [
      '401 means you are not authenticated yet; 403 means you are known but not allowed.',
      '301 is a permanent redirect; 302 is temporary.',
      '502 is a bad upstream reply, 503 means temporarily unavailable, and 504 means upstream timed out.'
    ],
    ['HTTP 401 vs 403', '502 vs 503 vs 504', 'Status Semantics']
  ),
  makeDirect(
    'TECH-CN-010',
    'Computer Networks',
    'Load Balancing',
    'Medium',
    'L4 vs L7 Load Balancers & Balancing Algorithms',
    'Compare Layer-4 (Transport) and Layer-7 (Application) Load Balancers and common backend selection algorithms.',
    'A Layer-4 load balancer routes network packets quickly using only the IP address and port number, without decrypting HTTPS or reading URL paths. That makes it very fast, though it cannot route based on what the user asked for. A Layer-7 load balancer like Nginx or an AWS Application Load Balancer decrypts HTTPS and reads HTTP URLs, headers, and cookies, so it can send /api requests to backend servers and static files to a cache, though it uses slightly more CPU. Common routing algorithms include Round Robin for equal turns, Least Connections for uneven request times, and IP Hash when sticking clients to the same server.',
    'At a busy hospital reception, a Layer-4 guard just sends people evenly between open doors. A Layer-7 receptionist asks whether you need X-ray or pharmacy and directs you to the exact right counter.',
    [
      'Layer-4 routes strictly by IP and port; Layer-7 inspects URLs, headers, and cookies.',
      'Least Connections works better than Round Robin when some requests are slow and others are fast.',
      'Active health checks let load balancers stop sending traffic to crashed servers automatically.'
    ],
    ['L4 vs L7 Load Balancer', 'Least Connections', 'Health Checks']
  ),
  makeDirect(
    'TECH-CN-011',
    'Computer Networks',
    'CDNs & Edge Caching',
    'Easy',
    'How CDNs Work (Pull vs Push) & Why Dynamic APIs Still Benefit',
    'How does a Content Delivery Network (CDN) accelerate websites globally, and what is the difference between Origin Shield / Pull vs Push?',
    'A Content Delivery Network, or CDN, is a group of servers placed in cities around the world to store copies of static files like images, stylesheets, and scripts closer to users. When a user visits a site, they download those files from a nearby edge server in milliseconds instead of waiting for data to travel from one faraway main server. A Pull CDN fetches a file from the main server on the first request and caches it for everyone nearby afterward, while a Push CDN lets you upload files to the edge ahead of time. Even dynamic API requests benefit from CDNs through faster reused HTTPS connections and protection against traffic floods.',
    'When you watch a popular YouTube video or open a college website hosted behind Cloudflare, the static assets come from a nearby Indian city server rather than crossing the ocean.',
    [
      'CDNs cut load times by serving static files from servers physically closer to users.',
      'Pull CDNs cache automatically on first request; Push CDNs receive uploaded files directly.',
      'Never cache private logged-in user API data publicly on a shared CDN.'
    ],
    ['CDN Edge PoPs', 'Anycast', 's-maxage vs max-age']
  ),
  makeDirect(
    'TECH-CN-012',
    'Computer Networks',
    'Stateless Auth Tokens',
    'Medium',
    'JWT Structure, Signature Verification & Cookie vs localStorage Tradeoffs',
    'Explain the 3 parts of a JWT (`Header.Payload.Signature`) and contrast storing tokens in `localStorage` vs `HttpOnly` Cookies.',
    'A JSON Web Token, or JWT, has three dot-separated parts: a Header describing the signing algorithm, a Payload holding user claims like user ID, role, and expiry time, and a Signature verifying that nobody tampered with it. The payload is only Base64Url encoded, not encrypted, so anyone can read it and you should never store passwords inside it. Storing a JWT in localStorage prevents classic cross-site request forgery because other websites cannot read it, but malicious JavaScript injected through XSS can steal it. Storing it in an HttpOnly, Secure, SameSite cookie hides it from JavaScript completely while protecting against most cross-site forgery attacks.',
    'A JWT works like a printed college event pass with a hologram stamp: anyone can read your name and roll number on the pass, and the security guard checks the stamp to make sure you did not edit it.',
    [
      'A JWT payload is readable, not encrypted, so never put passwords or secrets inside it.',
      'HttpOnly cookies block JavaScript from stealing tokens during an XSS attack.',
      'Always verify the JWT signature and expected algorithm on the server and use short expiration times.'
    ],
    ['JWT Structure', 'HttpOnly Cookies', 'XSS vs CSRF']
  ),
  makeDirect(
    'TECH-CN-013',
    'Computer Networks',
    'Reverse vs Forward Proxy',
    'Easy',
    'Forward Proxy vs Reverse Proxy vs API Gateway',
    'Explain the practical difference between a Forward Proxy, a Reverse Proxy, and an API Gateway.',
    'A forward proxy sits in front of users, sending internet requests on their behalf to hide client identities, cache common sites, or enforce access rules. A reverse proxy sits in front of backend servers, hiding internal server addresses while handling HTTPS encryption, load balancing, and static files. An API gateway is a smarter reverse proxy built specifically for APIs, adding login token checks, per-user rate limiting, and routing paths like /api/coding or /api/aptitude to the right service. In short, forward proxies act for clients, while reverse proxies and API gateways act for servers.',
    'Your college Wi-Fi filter acts like a forward proxy sitting between students and the internet. Services like Nginx or Cloudflare act like reverse proxies sitting in front of a website backend.',
    [
      'Forward proxies stand in front of clients; reverse proxies stand in front of servers.',
      'Reverse proxies handle HTTPS termination, load balancing, and hide real backend ports.',
      'API gateways add API rules like token checks, rate limits, and service routing.'
    ],
    ['Forward vs Reverse Proxy', 'API Gateway', 'TLS Termination']
  ),
  makeDirect(
    'TECH-CN-014',
    'Computer Networks',
    'Routing Protocols',
    'Easy',
    'Distance Vector (RIP) vs Link State (OSPF) Routing & BGP',
    'Compare Distance-Vector (`Bellman-Ford`) vs Link-State (`Dijkstra`) routing, and explain what BGP does on the Internet.',
    'Distance-vector routing protocols like older RIP share a router distance table only with its immediate neighbors, using Bellman-Ford math. It is simple, but updates spread slowly and can suffer routing loops like count-to-infinity when links fail. Link-state protocols like OSPF share link information with the whole network so every router builds the same complete map and runs Dijkstra algorithm to find the shortest path quickly. On the global internet, BGP acts as a path-vector protocol connecting huge independent networks run by ISPs, choosing routes based on policies and agreements rather than just shortest distance.',
    'Think of distance vector as asking only your next-door neighbors for directions, while link state gives every driver the exact same full city map. BGP is how different highway companies agree to hand traffic between regions.',
    [
      'Distance-vector shares tables with neighbors only; link-state builds a full map for Dijkstra.',
      'OSPF runs inside a single organization network and recovers fast when a link breaks.',
      'BGP connects independent ISP networks across the global internet using policy rules.'
    ],
    ['OSPF vs RIP', 'BGP', 'Count to Infinity']
  ),
  makeDirect(
    'TECH-CN-015',
    'Computer Networks',
    'Real-Time Web Protocols',
    'Medium',
    'WebSockets vs Server-Sent Events (SSE) vs Long Polling',
    'How does a WebSocket handshake upgrade from HTTP, and when are Server-Sent Events (SSE) cleaner than WebSockets?',
    'A WebSocket begins as a regular HTTP request asking to upgrade the connection, and if the server replies with status 101 Switching Protocols, the connection stays open for fast two-way messaging. That works great for live chats and multiplayer games, though it requires extra care behind load balancers and firewalls. Server-Sent Events, or SSE, run over standard HTTP and allow one-way live updates strictly from the server to the browser, with automatic reconnection built in. Long polling simply repeats HTTP requests held open until data arrives, acting as an older fallback.',
    'Live AI answer streaming and real-time order status updates work cleanly with SSE because only the server sends new text. WhatsApp Web and collaborative whiteboards use WebSockets because both sides send messages constantly.',
    [
      'WebSockets give fast two-way real-time communication after an HTTP 101 upgrade.',
      'SSE is simpler when updates only flow from server to browser and reconnects automatically.',
      'Scaling WebSockets across multiple servers needs a shared message bus like Redis Pub/Sub.'
    ],
    ['WebSockets', 'Server-Sent Events', 'HTTP 101 Upgrade']
  ),
  makeDirect(
    'TECH-CN-016',
    'Computer Networks',
    'MTU & Fragmentation',
    'Medium',
    'Packet MTU (1500 Bytes), IP Fragmentation & Path MTU Discovery',
    'What is MTU (`1500` bytes on Ethernet), why does IP fragmentation hurt performance, and how does Path MTU Discovery (PMTUD) avoid it?',
    'MTU stands for Maximum Transmission Unit, which is the largest packet size a network link can carry in one frame, typically 1,500 bytes on Ethernet. If a packet is too large and gets split into smaller fragments along the way, the destination must reassemble them, and losing even one small piece forces the sender to resend the whole packet. Path MTU Discovery avoids this by sending packets marked Do Not Fragment and listening for ICMP error messages telling the sender the smallest size allowed along the route. The sender then adjusts its TCP segment size upfront so packets travel smoothly without breaking apart.',
    'VPN apps wrap your packets in extra headers, reducing the safe payload size. If a firewall blocks the warning message telling your laptop to send smaller packets, websites can suddenly hang while loading.',
    [
      'Standard Ethernet MTU is 1,500 bytes, leaving about 1,460 bytes for TCP payload in IPv4.',
      'Fragmentation hurts speed because losing one piece drops the entire original packet.',
      'Path MTU Discovery adjusts packet size upfront, so firewalls should not block ICMP size warnings.'
    ],
    ['MTU & MSS', 'IP Fragmentation', 'Path MTU Discovery']
  ),
  makeDirect(
    'TECH-CN-017',
    'Computer Networks',
    'ARP, DHCP & Network Boot',
    'Easy',
    'How a Laptop Gets Internet on Campus Wi-Fi: DHCP DORA + ARP + DNS',
    'Trace the automatic network boot sequence (DORA, ARP, Gateway) from plugging into campus Wi-Fi to pinging `google.com`.',
    'When your laptop joins campus Wi-Fi, it first runs DHCP using four steps called DORA: Discover asks for a network server, Offer proposes an IP address, gateway, and DNS server, Request accepts it, and Ack confirms the lease. Next, when you visit google.com, your laptop uses DNS to find Google IP address. Because that IP is outside your local Wi-Fi network, the laptop sends an ARP broadcast asking for the physical MAC address of the default gateway router. Finally, it wraps the remote destination IP inside an Ethernet frame addressed to the router MAC so the router can forward it out to the internet.',
    'Joining coffee shop Wi-Fi feels instant, yet behind the scenes your phone negotiates an IP address via DHCP, asks for the router hardware address via ARP, and looks up website names via DNS in under a second.',
    [
      'DHCP assigns your IP address, subnet mask, gateway, and DNS server via Discover, Offer, Request, Ack.',
      'The destination IP stays the final website address across hops, while the MAC address changes at every router.',
      'ARP works only inside the local network to match an IP address to a hardware MAC address.'
    ],
    ['DHCP DORA', 'ARP Resolution', 'L2 MAC vs L3 IP']
  ),
  makeDirect(
    'TECH-CN-018',
    'Computer Networks',
    'Web Security Headers',
    'Easy',
    'CSRF Attacks & How SameSite Cookies + CSRF Tokens Stop Them',
    'How does a Cross-Site Request Forgery (CSRF) attack trick authenticated users, and why don’t `Authorization: Bearer` headers in `localStorage` get hit by classic CSRF?',
    'In a Cross-Site Request Forgery attack, a malicious website tricks a logged-in user browser into secretly sending a request, like a bank transfer form, to a trusted site. This works because browsers automatically attach session cookies to matching requests even when triggered by another website. Setting SameSite to Lax or Strict stops browsers from sending cookies on most cross-site requests, and adding a secret CSRF token verifies the request came from your real page. Tokens sent manually inside an Authorization Bearer header are immune to classic CSRF because foreign websites cannot read your storage or attach that header automatically.',
    'If you stay logged in to your bank in one tab and open a shady link in another, CSRF defenses make sure the shady page cannot quietly click the transfer button on your behalf.',
    [
      'CSRF abuses the fact that browsers automatically attach cookies on cross-site requests.',
      'SameSite cookies and secret CSRF tokens stop forged requests from other websites.',
      'Authorization Bearer headers are not auto-sent by browsers, avoiding classic CSRF.'
    ],
    ['CSRF Defense', 'SameSite Cookies', 'CORS Security']
  ),
  makeDirect(
    'TECH-CN-019',
    'Computer Networks',
    'TCP Socket States',
    'Medium',
    'Diagnosing `TIME_WAIT` vs `CLOSE_WAIT` Socket Accumulation on Linux (`ss` / `netstat`)',
    'When inspecting server sockets with `ss -ant`, what does a pile of `TIME_WAIT` vs `CLOSE_WAIT` sockets tell you immediately?',
    'TIME_WAIT sits on the side that started closing a TCP connection, pausing safely for roughly 60 seconds so late stray packets do not affect a new connection. Seeing many TIME_WAIT sockets is usually normal on busy clients or proxies that open and close short-lived connections instead of reusing them with Keep-Alive pooling. CLOSE_WAIT sits on the side whose remote peer already closed, waiting for your own application to call close on its end. A big pile of stuck CLOSE_WAIT sockets almost always points to a bug in your code forgetting to close sockets or response streams.',
    'Imagine hanging up a phone call: waiting a moment before dialing the next call is TIME_WAIT, while staring silently at a dead receiver after the other person already hung up is CLOSE_WAIT.',
    [
      'Many TIME_WAIT sockets usually mean too many short-lived connections without pooling.',
      'Many CLOSE_WAIT sockets usually mean an application bug forgot to close finished connections.',
      'Use ss on modern Linux to inspect socket states quickly.'
    ],
    ['CLOSE_WAIT vs TIME_WAIT', 'TCP State Machine', 'ss Diagnostics']
  ),
  makeDirect(
    'TECH-CN-020',
    'Computer Networks',
    'DDoS & Network Resilience',
    'Medium',
    'SYN Flood Attack & SYN Cookies Defense',
    'How does a TCP SYN Flood overwhelm a server without completing connections, and how do **SYN Cookies** neutralize it cleanly?',
    'When a client starts a TCP connection with SYN, a server normally saves a half-open connection record in a limited backlog queue while waiting for the final ACK. In a SYN flood attack, an attacker sends millions of fake SYN requests with spoofed addresses and never finishes the handshake, filling the queue so real users cannot connect. SYN cookies prevent this by skipping memory allocation on the first packet. Instead, the server packs a secret cryptographic check directly into its SYN-ACK sequence number, and only allocates real memory once a genuine client replies with the matching final ACK.',
    'Think of a restaurant stopping prank callers from reserving every table by only assigning a seat after the guest walks in and confirms their booking number.',
    [
      'A SYN flood fills the server half-open connection queue without finishing handshakes.',
      'SYN cookies store connection validation inside the sequence number instead of server memory.',
      'Real server state is allocated only after the client confirms the third packet of the handshake.'
    ],
    ['SYN Flood', 'SYN Cookies', 'TCP Backlog']
  ),

  // COMPUTER NETWORKS — USE-CASE BASED (10)
  makeTechUseCase(
    'TECH-CN-021',
    'Computer Networks',
    'WebSocket Sticky Load Balancing',
    'Hard',
    'Fixing Failing WebSocket Chat & Broken Sessions After Scaling From 1 Server to 4 Servers',
    'A real-time chat app works great on 1 server, but after scaling to 4 servers behind a load balancer, connections fail randomly and users on different servers stop seeing each other messages.',
    'Fix both handshake failures and cross-server message delivery for a scaled WebSocket app.',
    'After adding 4 backend servers behind a Load Balancer, Socket.IO handshakes fail randomly and connected users on different servers stop receiving each other messages. Why, and how do you fix it?',
    'Checks whether you solve both sticky session routing for handshakes and a shared Redis Pub/Sub adapter so messages reach users on every server.',
    [
      'Fix handshake drops by turning on sticky sessions at the load balancer so the initial polling steps reach the exact same server instance (or connect directly over WebSockets).',
      'Fix missing messages by adding a shared Redis Pub/Sub adapter so when Server 1 broadcasts a chat message, Redis forwards it to Servers 2, 3, and 4.',
      'Keep user login verification stateless with JWT tokens instead of storing sessions in one server memory.'
    ],
    'Scaling a real-time chat app to four servers creates two problems. First, libraries like Socket.IO make multiple setup requests before upgrading, so if the load balancer sends the second request to a different server, the handshake fails with an unknown session error. Enabling sticky sessions keeps setup requests on the same server. Second, each server only knows about sockets connected to its own memory, so plugging in a shared Redis Pub/Sub adapter broadcasts every message cleanly across all four servers.',
    'Group chats like WhatsApp or Discord keep millions of users connected across many servers; a shared message bus ensures a message typed by your friend on Server A pops up instantly on your phone connected to Server B.',
    [
      'Sticky sessions fix multi-step handshake failures across load-balanced servers.',
      'Sticky sessions alone cannot share messages between servers; use Redis Pub/Sub for broadcasts.',
      'Configure generous load balancer idle timeouts and heartbeats so open sockets stay alive.'
    ],
    ['WebSocket Scaling', 'Redis Pub/Sub', 'Sticky Sessions']
  ),
  makeTechUseCase(
    'TECH-CN-022',
    'Computer Networks',
    'Ephemeral Port Exhaustion',
    'Medium',
    'Fixing `EADDRNOTAVAIL` Under Heavy Load Even When Server RAM & CPU Are Only 20%',
    'An API gateway calls internal microservices on every user request. Under heavy traffic, calls fail with no available address errors while 28,000 local sockets pile up in TIME_WAIT.',
    'Stop outbound socket churn and prevent the server from running out of temporary ports.',
    'Why does a high-traffic proxy/gateway fail with `EADDRNOTAVAIL` and thousands of `TIME_WAIT` sockets, and what connection-layer fix solves it immediately?',
    'Checks whether you spot that un-pooled outbound connections exhaust the roughly 28,000 temporary ports and fix it with HTTP Keep-Alive connection pooling.',
    [
      'Explain that every brand-new outbound TCP connection grabs one temporary local port, and Linux defaults to roughly 28,000 ports that linger about 60 seconds in TIME_WAIT after closing.',
      'Confirm the buildup by counting sockets in TIME_WAIT using the ss command.',
      'Enable HTTP Keep-Alive connection pooling so the gateway reuses a small set of open persistent connections instead of opening and closing a new socket per request.'
    ],
    'Opening a fresh TCP connection for every outbound API call quickly uses up Linux roughly 28,000 temporary ports because each closed socket lingers for about 60 seconds in TIME_WAIT. Once all ports are busy, new calls crash with EADDRNOTAVAIL even when CPU and RAM look completely fine. Turning on HTTP Keep-Alive connection pooling fixes this immediately by reusing a few hundred warm connections for thousands of requests per second, slashing both port usage and handshake latency.',
    'Instead of hanging up and redialing your friend every time you want to say one sentence, keeping one phone call open lets you exchange hundreds of messages instantly.',
    [
      'Short-lived outbound connections quickly exhaust temporary ports under high traffic.',
      'HTTP Keep-Alive connection pooling reuses open sockets and eliminates constant TCP handshakes.',
      'Watch socket state counts with ss during load tests before launching big traffic events.'
    ],
    ['Port Exhaustion', 'TIME_WAIT', 'HTTP Keep-Alive Pooling']
  ),
  makeTechUseCase(
    'TECH-CN-023',
    'Computer Networks',
    'CORS Credentials & Wildcard Bug',
    'Easy',
    'Fixing `CORS policy: Access-Control-Allow-Origin cannot be * when credentials mode is include`',
    'A developer sets Access-Control-Allow-Origin to * together with Access-Control-Allow-Credentials true so cookie logins work, and the browser blocks every API request.',
    'Explain why browsers block wildcard origins with cookies and configure a safe origin allowlist.',
    'Why do browsers explicitly reject `Access-Control-Allow-Origin: *` whenever cookies or `credentials: "include"` are used, and how do you configure CORS cleanly across staging and prod domains?',
    'Checks whether you explain the security danger of wildcard plus cookies and echo only validated trusted origins with Vary: Origin.',
    [
      'Explain the risk: if * worked with cookies, any shady website could secretly send authenticated requests using a student login session and read private data.',
      'Maintain an explicit list of trusted frontend origins in environment config and echo back only the exact origin if it matches that list.',
      'Add the Vary: Origin header so shared caches do not mix responses between different domains.',
      'Run CORS middleware before login checks so browser OPTIONS preflight requests succeed with status 204 instead of 401.'
    ],
    'Browsers forbid combining a wildcard * origin with credentials because it would let any random website make logged-in requests and read private student data. To fix this safely, I store an explicit allowlist of trusted frontend domains and return only the matching exact origin in the Access-Control-Allow-Origin header, paired with Vary: Origin. I also mount the CORS middleware before authentication middleware so browser preflight OPTIONS requests, which never carry login tokens, pass cleanly.',
    'It is like a college hostel gate that never accepts "anyone on the street" when sharing student records; the guard checks your exact approved ID domain before handing over anything private.',
    [
      'Never combine wildcard * with Allow-Credentials true; browsers block it for security.',
      'Always validate the incoming Origin against an explicit allowlist instead of blindly echoing it.',
      'Mount CORS middleware before auth checks so OPTIONS preflight requests do not fail with 401.'
    ],
    ['CORS Credentials', 'Origin Allowlist', 'Preflight Ordering']
  ),
  makeTechUseCase(
    'TECH-CN-024',
    'Computer Networks',
    'DNS & TLS Certificate San Mismatch',
    'Medium',
    'Troubleshooting `ERR_CERT_COMMON_NAME_INVALID` After Adding a New `www.` / `api.` Subdomain',
    'After renewing the SSL certificate for portal.edu, visiting https://portal.edu works fine, but https://www.portal.edu and https://api.portal.edu show a browser security warning.',
    'Explain Subject Alternative Names and issue a certificate covering all required domains.',
    'Why does a valid TLS certificate for `example.com` trigger a browser security error on `www.example.com` or `api.example.com`, and how do you fix it?',
    'Checks whether you know browsers validate the Subject Alternative Name list and understand single-level wildcard certificate limits.',
    [
      'Explain that modern browsers ignore the old Common Name field and require the exact visited hostname to appear inside the certificate Subject Alternative Name (SAN) list.',
      'Note that a wildcard like *.example.com covers www.example.com and api.example.com, but not bare example.com or deeper subdomains like dev.api.example.com.',
      'Reissue the certificate including all needed hostnames explicitly (or both the root domain and wildcard) and verify it with openssl.',
      'Remember that even a redirect from www to the root domain needs a valid certificate on www first because HTTPS happens before HTTP redirects.'
    ],
    'Modern browsers check only the certificate Subject Alternative Name list, not the old Common Name field. So a certificate issued strictly for example.com fails when someone opens www.example.com or api.example.com. Even a wildcard certificate for *.example.com covers only one subdomain level and does not cover the bare root domain itself. Reissuing the certificate with all needed hostnames listed in the SAN field—and verifying the live certificate with openssl—clears the security warning right away.',
    'Think of a student pass printed only with your first name: a strict gatekeeper checking the full approved name list rejects nicknames unless every valid name is listed on the card.',
    [
      'Modern browsers check Subject Alternative Names (SAN), not the legacy Common Name field.',
      'A wildcard *.example.com covers one subdomain level, not the bare root domain example.com.',
      'HTTPS finishes before a redirect runs, so www still needs a valid certificate even if it redirects.'
    ],
    ['TLS SAN', 'Wildcard Certificates', 'HTTPS Redirect Order']
  ),
  makeTechUseCase(
    'TECH-CN-025',
    'Computer Networks',
    'Debugging Broken Multi-Hop Paths',
    'Easy',
    'Using `ping`, `traceroute`, `curl -v`, and `dig` to Isolate Where an Outage Lives',
    'Students report that the placement portal will not load from hostel Wi-Fi, even though the cloud dashboard shows the server running smoothly at low CPU.',
    'Follow a clear step-by-step network checklist to find which layer is failing.',
    'Users say your deployed site times out for them while the server itself appears healthy locally. Walk through using `dig`, `ping`, `traceroute/mtr`, and `curl -v` to isolate the exact faulty layer.',
    'Checks whether you troubleshoot layer by layer using DNS lookup, routing checks, verbose HTTPS connection testing, and firewall checks.',
    [
      'Check DNS first with dig to confirm the domain points to the right current server IP address.',
      'Check network routing and packet loss with mtr or traceroute to see whether traffic drops inside the ISP or at the destination.',
      'Run curl -Iv against the HTTPS URL to pinpoint the exact pause: blocked port 443, expired TLS certificate, or a 502/504 reply from the backend proxy.',
      'Check cloud firewall rules and confirm the app listens on 0.0.0.0 rather than only localhost if accessed directly.'
    ],
    'I narrow down the problem step by step using four tools. First, dig checks whether DNS resolves to the right live IP address. Second, mtr or traceroute checks if packets are getting dropped along the route between the hostel Wi-Fi and the server. Third, curl -Iv reveals exactly where the connection fails—hanging at connect suggests a blocked firewall port, SSL errors show a certificate issue, and 502 or 504 means the reverse proxy cannot reach the backend. Testing on mobile data too quickly shows if only the hostel network is blocking it.',
    'Troubleshooting a website outage is like checking a water pipe from tank to tap: check the address label, check the pipes along the way, and check whether the valve at the door is shut.',
    [
      'A failed ping alone does not mean a website is down because many cloud servers block ICMP.',
      'curl -Iv pinpoints whether failure happens at DNS, TCP connect, TLS handshake, or HTTP reply.',
      'Compare hostel Wi-Fi against mobile data to spot local network filters or DNS issues fast.'
    ],
    ['Network Diagnostics', 'curl -v & dig', 'mtr / traceroute']
  ),
  makeTechUseCase(
    'TECH-CN-026',
    'Computer Networks',
    'API Rate Limiting Bypass & Proxy Headers',
    'Hard',
    'Stopping Attackers From Bypassing IP Rate Limits by Forging `X-Forwarded-For` Headers',
    'A tester discovers that sending a fake X-Forwarded-For header on every request resets the login rate limiter, allowing unlimited password guesses from one machine.',
    'Read real client IP addresses safely behind reverse proxies without allowing header spoofing.',
    'Why is manually reading `req.headers["x-forwarded-for"]` dangerous for rate limiters and audit logs, and how do you extract real client IPs securely behind proxies?',
    'Checks whether you know clients can fake the leftmost IP in X-Forwarded-For, and configure exact trusted proxy hop counts instead.',
    [
      'Explain that any client can type a fake X-Forwarded-For header, so reading the first value blindly lets attackers pretend to come from a brand-new IP every request.',
      'Have your edge reverse proxy like Nginx overwrite an authoritative header with the real connecting address or append safely on the right side.',
      'In Express, set trust proxy to the exact number of trusted proxy hops in front of your server so req.ip ignores spoofed values on the left.',
      'Add per-account rate limiting on email or username alongside IP limiting for stronger protection.'
    ],
    'HTTP headers sent by the user cannot be trusted blindly, so reading the first entry of X-Forwarded-For lets an attacker invent a fresh fake IP on every request and bypass rate limits. Reverse proxies append the true connecting IP onto the right side of that header. By configuring Express with the exact number of trusted proxies in front of it, req.ip peels off only the trusted hops and ignores spoofed entries on the left. Pairing IP limits with per-account throttling closes the gap even further.',
    'It is like trusting a visitor who writes any return address they want on an envelope instead of checking the postmark stamped by the trusted post office.',
    [
      'Never blindly read the first IP inside X-Forwarded-For for rate limits or security logs.',
      'Set trust proxy to the exact count of trusted proxies, not blindly true.',
      'Combine IP rate limiting with per-account limits on login endpoints.'
    ],
    ['IP Spoofing Prevention', 'X-Forwarded-For', 'trust proxy']
  ),
  makeTechUseCase(
    'TECH-CN-027',
    'Computer Networks',
    'BGP / Anycast Routing',
    'Medium',
    'How Anycast Routes Students Worldwide Automatically to the Nearest CDN Server via One IP',
    'Students in Chennai, Mumbai, and London all resolve cdn.portal.com to the exact same single IP address, yet everyone sees very low ping times around 12 ms.',
    'Explain how BGP Anycast steers users to the closest data center using one shared IP.',
    'How can multiple geographically distant edge servers share the exact same IP address (`Anycast`), and why do nearby users route automatically to the closest data center?',
    'Checks whether you explain multiple locations announcing the same IP prefix via BGP so ISPs naturally pick the closest site and reroute quickly on failure.',
    [
      'Explain that under BGP Anycast, dozens of data centers around the world announce the exact same IP address range to local internet providers.',
      'Each local ISP router naturally picks the shortest routing path, sending students in Chennai to the Chennai server and users in London to London.',
      'If one data center goes offline, BGP withdraws its route and ISPs automatically steer traffic to the next closest healthy city in seconds.',
      'Edge servers typically handle HTTPS locally so long connections stay smooth and then forward requests internally if needed.'
    ],
    'With BGP Anycast, multiple edge data centers around the globe advertise the exact same IP address to nearby internet providers. Standard internet routing automatically directs each user to whichever data center is closest in the network, keeping response times low without needing different IPs or slow DNS changes. If one city server goes down for maintenance, its route is withdrawn and traffic smoothly shifts to the next nearest healthy server within seconds.',
    'Calling a national emergency number like 100 or 112 uses the exact same number everywhere, yet the phone network automatically connects you to the closest local station.',
    [
      'Anycast lets many global edge servers safely share one single IP address.',
      'Failover happens in seconds through BGP routing without waiting for DNS caches to expire.',
      'Major DNS services like 1.1.1.1 and 8.8.8.8 rely on Anycast for speed and reliability.'
    ],
    ['BGP Anycast', 'Global Edge Routing', 'High Availability']
  ),
  makeTechUseCase(
    'TECH-CN-028',
    'Computer Networks',
    'Private Cache Poisoning / Auth Leak',
    'Hard',
    'Stopping Student A From Seeing Student B Dashboard After Enabling CDN/Nginx Proxy Caching',
    'After enabling CDN or proxy caching to speed up APIs, Student B refreshes their profile endpoint and suddenly sees Student A name and test history.',
    'Stop private user responses from being cached publicly and configure safe cache headers.',
    'Why did enabling reverse-proxy or CDN caching cause users to see other users private account data, and what HTTP headers strictly prevent this?',
    'Checks whether you identify shared URL caching without authorization awareness and enforce Cache-Control: private, no-store plus proxy bypass rules.',
    [
      'Identify the root cause: the proxy cached a personalized response using only the URL path, so it handed Student A saved profile JSON to Student B.',
      'Immediately purge the shared cache and add Cache-Control: private, no-store on all authenticated and personal endpoints.',
      'Configure Nginx or the CDN to completely skip caching whenever an Authorization header or session cookie is present.',
      'Allow public shared caching only on non-personal assets like CSS, JS, images, and public lists.'
    ],
    'If a reverse proxy or CDN caches /api/student/profile using only the URL as the key, it stores Student A response and serves that exact data to the next student who requests the same path. The immediate fix is purging the cache and setting Cache-Control: private, no-store on every authenticated endpoint in backend middleware. I also configure the proxy or CDN to bypass caching whenever an Authorization header or cookie is present, keeping public caching strictly for shared files and public data.',
    'Imagine a college office pinning one student printed marksheet onto the public noticeboard instead of handing it privately in an envelope—the next student walking up sees someone else grades.',
    [
      'Never enable public shared caching on endpoints that depend on login tokens or cookies.',
      'private allows only the user own browser to cache; no-store forbids caching everywhere.',
      'Always set Cache-Control: private, no-store automatically inside auth middleware as a safety net.'
    ],
    ['Web Cache Security', 'Cache-Control private no-store', 'Privacy Leak']
  ),
  makeTechUseCase(
    'TECH-CN-029',
    'Computer Networks',
    'API Versioning & Content Negotiation',
    'Easy',
    'Supporting Compression (`Accept-Encoding`) Without Breaking Clients or Leaking BREACH Secrets',
    'Large 500 KB JSON responses slow down mobile users unless compressed with Gzip or Brotli, yet misconfigured caches can send compressed binary data to clients that cannot read it.',
    'Negotiate HTTP compression safely using standard headers and avoid wasting CPU.',
    'How do browsers and servers negotiate Gzip/Brotli compression over HTTP transparently, and why is the `Vary: Accept-Encoding` header essential?',
    'Checks whether you explain Accept-Encoding and Content-Encoding negotiation, the Vary header for caches, and skipping already-compressed files.',
    [
      'The browser sends an Accept-Encoding header listing formats it supports like Brotli or Gzip, and the server replies with Content-Encoding matching the format used.',
      'Always send Vary: Accept-Encoding so shared caches store compressed and plain versions separately instead of mixing them up.',
      'Skip compressing tiny responses under 1 KB and already-compressed files like PNG, JPEG, PDF, or ZIP because it wastes CPU without shrinking them.'
    ],
    'The browser advertises supported formats like Brotli or Gzip in the Accept-Encoding request header. The server or Nginx compresses large text, HTML, CSS, or JSON responses and labels the reply with Content-Encoding so the browser unpacks it transparently. Adding Vary: Accept-Encoding is essential so intermediate caches never send compressed bytes to an older client that expects plain text. Skipping tiny payloads and already-compressed media files keeps server CPU usage low.',
    'It is like zipping a big Word document before emailing it to someone who can unzip it, while skipping re-zipping photos or videos that are already compressed.',
    [
      'Accept-Encoding declares what the client supports; Content-Encoding states what the server sent.',
      'Missing Vary: Accept-Encoding causes caches to serve unreadable bytes to non-supporting clients.',
      'Never waste CPU re-compressing images, PDFs, or videos.'
    ],
    ['Content Negotiation', 'Brotli & Gzip', 'Vary Header']
  ),
  makeTechUseCase(
    'TECH-CN-030',
    'Computer Networks',
    'Resilient Webhook Delivery',
    'Medium',
    'Securing & Guaranteeing Delivery of Payment / Judge0 Callback Webhooks Over Unreliable Networks',
    'External services like payment gateways or Judge0 send webhook callbacks back to your API. You must stop fake forged callbacks and handle duplicate or missed deliveries safely.',
    'Verify incoming webhooks securely and process retries without duplicating actions.',
    'How do you verify webhook authenticity, handle duplicate webhook retries, and recover missed callbacks cleanly in HTTP APIs?',
    'Checks whether you combine HMAC signature checks with constant-time comparison, idempotent event ID tracking, fast 200 replies, and backup polling.',
    [
      'Verify an HMAC-SHA256 signature header computed over the exact raw request body using a shared secret, comparing with a constant-time function and checking timestamp freshness.',
      'Reply with 200 OK quickly and push heavy work like emails or database jobs to the background so the sender does not time out and retry nonstop.',
      'Store each processed webhook event ID with a unique database index so duplicate retries are safely ignored as no-ops.',
      'Keep a backup polling job to check pending payments or submissions in case a webhook is ever missed during downtime.'
    ],
    'Because a webhook URL is reachable on the internet, never trust its payload without checking its HMAC-SHA256 signature against the exact raw request bytes using a constant-time comparison, plus rejecting old timestamps to stop replay attacks. Since webhook providers retry when unsure, save each processed event ID uniquely so duplicate deliveries do not update a payment or score twice. Return 200 OK quickly while queuing heavy work, and run a periodic polling check as a safety net for missed events.',
    'Think of a bank delivery courier carrying a sealed wax-stamped letter with a unique tracking number: you verify the stamp before acting, record the tracking number so a duplicate copy is ignored, and call the bank if a package is overdue.',
    [
      'Verify HMAC signatures against the exact raw body bytes using timingSafeEqual.',
      'Track unique webhook event IDs so retried deliveries never run twice.',
      'Pair webhook push updates with a fallback polling check for critical transactions.'
    ],
    ['HMAC Webhook Security', 'timingSafeEqual', 'At-Least-Once Idempotency']
  )
];
