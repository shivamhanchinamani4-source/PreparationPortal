// Subject Coding Data: Core CSE Subjects
window.Coding_cse_subjects = {
  "id": "cse_subjects",
  "title": "Core CSE Subjects",
  "icon": "cpu",
  "description": "Operating Systems, Computer Networks, Data Structures, Algorithms, and Software Engineering.",
  "mcqs": [
    {
      "id": "cse_subjects_mcq_001",
      "topic": "Operating Systems",
      "difficulty": "Easy",
      "question": "What is the primary difference between a Process and a Thread?",
      "options": [
        "Threads do not execute code",
        "A process has its own address space; threads of a process share the same memory space",
        "Processes are faster to switch than threads",
        "OS only supports 1 process"
      ],
      "answer": 1,
      "explanation": "A process is an executing program with isolated address space. Threads within a process share code, data, and heap."
    },
    {
      "id": "cse_subjects_mcq_002",
      "topic": "Operating Systems",
      "difficulty": "Medium",
      "question": "Which of the following is NOT one of Coffman's 4 conditions required for a Deadlock?",
      "options": [
        "Mutual Exclusion",
        "Hold and Wait",
        "Preemption allowed",
        "Circular Wait"
      ],
      "answer": 2,
      "explanation": "Deadlock requires NO PREEMPTION. If resources can be preempted, deadlock cannot occur."
    },
    {
      "id": "cse_subjects_mcq_003",
      "topic": "Operating Systems",
      "difficulty": "Medium",
      "question": "What is 'Thrashing' in an Operating System?",
      "options": [
        "A CPU overheating state",
        "A state where the CPU spends more time swapping pages in and out than executing processes",
        "A type of virus infection",
        "Disk formatting"
      ],
      "answer": 1,
      "explanation": "Thrashing occurs when high degree of multiprogramming exhausts physical RAM, causing continuous page faults."
    },
    {
      "id": "cse_subjects_mcq_004",
      "topic": "Computer Networks",
      "difficulty": "Easy",
      "question": "How many layers are in the OSI Reference Model?",
      "options": [
        "4",
        "5",
        "7",
        "8"
      ],
      "answer": 2,
      "explanation": "The OSI reference model consists of 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application."
    },
    {
      "id": "cse_subjects_mcq_005",
      "topic": "Computer Networks",
      "difficulty": "Medium",
      "question": "Which transport layer protocol provides connection-oriented, reliable, in-order byte stream delivery?",
      "options": [
        "UDP",
        "IP",
        "TCP",
        "ICMP"
      ],
      "answer": 2,
      "explanation": "TCP (Transmission Control Protocol) is connection-oriented, reliable, and guarantees in-order delivery via handshakes and ACKs."
    },
    {
      "id": "cse_subjects_mcq_006",
      "topic": "Computer Networks",
      "difficulty": "Hard",
      "question": "What happens during the 3-Way Handshake in TCP connection establishment?",
      "options": [
        "SYN -> SYN-ACK -> ACK",
        "ACK -> SYN -> FIN",
        "PING -> PONG -> OK",
        "SYN -> ACK -> RST"
      ],
      "answer": 0,
      "explanation": "Client sends SYN; Server responds with SYN-ACK; Client replies with ACK."
    },
    {
      "id": "cse_subjects_mcq_007",
      "topic": "Algorithms",
      "difficulty": "Easy",
      "question": "What is the average time complexity of QuickSort?",
      "options": [
        "O(N)",
        "O(N log N)",
        "O(N^2)",
        "O(log N)"
      ],
      "answer": 1,
      "explanation": "QuickSort has an average time complexity of O(N log N). Its worst case (when pivot is poorly chosen) is O(N^2)."
    },
    {
      "id": "cse_subjects_mcq_008",
      "topic": "Data Structures",
      "difficulty": "Medium",
      "question": "Which data structure is used for Breadth-First Search (BFS) graph traversal?",
      "options": [
        "Stack",
        "Queue",
        "Priority Queue",
        "Binary Search Tree"
      ],
      "answer": 1,
      "explanation": "BFS explores level by level and relies on a First-In-First-Out (FIFO) Queue."
    },
    {
      "id": "cse_subjects_mcq_009",
      "topic": "Algorithms",
      "difficulty": "Hard",
      "question": "What algorithm finds the Single-Source Shortest Path in a weighted graph with non-negative edge weights?",
      "options": [
        "Bellman-Ford",
        "Dijkstra's Algorithm",
        "Floyd-Warshall",
        "Prim's Algorithm"
      ],
      "answer": 1,
      "explanation": "Dijkstra's algorithm efficiently computes single-source shortest paths on non-negative weighted graphs using a min-heap in O((V + E) log V)."
    },
    {
      "id": "cse_subjects_mcq_010",
      "topic": "Software Engineering",
      "difficulty": "Easy",
      "question": "Which software lifecycle model follows a strict linear, non-iterative sequential phase order?",
      "options": [
        "Agile",
        "Scrum",
        "Waterfall Model",
        "DevOps"
      ],
      "answer": 2,
      "explanation": "The Waterfall model is a sequential, phase-by-phase development lifecycle."
    },
    {
      "id": "cse_subjects_mcq_011",
      "topic": "Software Engineering",
      "difficulty": "Medium",
      "question": "Which design pattern ensures that a class has only ONE instance and provides a global access point to it?",
      "options": [
        "Factory Pattern",
        "Singleton Pattern",
        "Observer Pattern",
        "Adapter Pattern"
      ],
      "answer": 1,
      "explanation": "The Singleton design pattern restricts instantiation to a single object across the entire application runtime."
    }
  ],
  "challenges": [
    {
      "id": "cse_subjects_code_001",
      "title": "Detect Cycle in a Linked List",
      "difficulty": "Medium",
      "topic": "Data Structures",
      "problem": "Given head, the head of a linked list, determine if the linked list contains a cycle using O(1) memory.",
      "sampleInput": "Input: 3 -> 2 -> 0 -> -4 -> (points back to 2)",
      "sampleOutput": "Output: true",
      "approach": "Use Floyd's Cycle-Finding Algorithm (Tortoise and Hare). Slow pointer moves 1 step; Fast pointer moves 2 steps. If they meet, a cycle exists.",
      "code": "class ListNode:\n    def __init__(self, x):\n        self.val = x\n        self.next = None\n\ndef hasCycle(head):\n    slow = head\n    fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow == fast:\n            return True\n    return False"
    }
  ]
};
