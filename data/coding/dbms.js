// Subject Coding Data: DBMS & SQL
window.Coding_dbms = {
  "id": "dbms",
  "title": "DBMS & SQL",
  "icon": "database",
  "description": "Relational models, Normalization (1NF to BCNF), ACID transactions, Indexing, and Joins.",
  "mcqs": [
    {
      "id": "dbms_mcq_001",
      "topic": "Database Fundamentals",
      "difficulty": "Easy",
      "question": "What does DBMS stand for?",
      "options": [
        "Data Base Management Software",
        "Database Management System",
        "Data Bank Modern System",
        "Distributed Base System"
      ],
      "answer": 1,
      "explanation": "DBMS = Database Management System."
    },
    {
      "id": "dbms_mcq_002",
      "topic": "Keys",
      "difficulty": "Easy",
      "question": "What is a Primary Key?",
      "options": [
        "A key that accepts duplicate values",
        "A unique identifier for a table record that CANNOT contain NULL values",
        "Any foreign key",
        "A key containing null values"
      ],
      "answer": 1,
      "explanation": "A primary key uniquely identifies each record in a relational table and strictly rejects NULLs."
    },
    {
      "id": "dbms_mcq_003",
      "topic": "ACID Properties",
      "difficulty": "Easy",
      "question": "What does the 'A' in ACID properties stand for?",
      "options": [
        "Accuracy",
        "Atomicity",
        "Availability",
        "Authentication"
      ],
      "answer": 1,
      "explanation": "Atomicity ensures 'all or nothing' transaction execution."
    },
    {
      "id": "dbms_mcq_004",
      "topic": "Normalization",
      "difficulty": "Medium",
      "question": "Which normal form requires removing Partial Dependencies (non-prime attributes depending on part of candidate key)?",
      "options": [
        "1NF",
        "2NF",
        "3NF",
        "BCNF"
      ],
      "answer": 1,
      "explanation": "2NF requires 1NF compliance + elimination of partial functional dependencies on composite keys."
    },
    {
      "id": "dbms_mcq_005",
      "topic": "Normalization",
      "difficulty": "Medium",
      "question": "Which normal form removes Transitive Dependencies (X -> Y and Y -> Z)?",
      "options": [
        "1NF",
        "2NF",
        "3NF",
        "4NF"
      ],
      "answer": 2,
      "explanation": "3NF requires 2NF compliance + no non-prime attribute being transitively dependent on candidate keys."
    },
    {
      "id": "dbms_mcq_006",
      "topic": "Indexing",
      "difficulty": "Medium",
      "question": "What tree data structure is most widely used in relational database indexes (MySQL InnoDB, Postgres)?",
      "options": [
        "Binary Search Tree",
        "AVL Tree",
        "B+ Tree",
        "Trie"
      ],
      "answer": 2,
      "explanation": "B+ Trees store all records in leaf nodes connected by pointers, optimizing high-fanout disk I/O and range scans."
    },
    {
      "id": "dbms_mcq_007",
      "topic": "Joins",
      "difficulty": "Medium",
      "question": "Which JOIN returns all rows from the left table even if there is no match in the right table?",
      "options": [
        "INNER JOIN",
        "LEFT JOIN",
        "RIGHT JOIN",
        "FULL OUTER JOIN"
      ],
      "answer": 1,
      "explanation": "A LEFT JOIN returns all records from the left table, with NULLs for unmatched right table columns."
    },
    {
      "id": "dbms_mcq_008",
      "topic": "Transactions",
      "difficulty": "Hard",
      "question": "What is a 'Dirty Read' in database concurrency?",
      "options": [
        "A transaction reads data updated by an uncommitted transaction",
        "A transaction reads duplicate keys",
        "Reading data from damaged disk sectors",
        "A query with syntax warnings"
      ],
      "answer": 0,
      "explanation": "A dirty read occurs when Transaction A reads modifications made by Transaction B before B has committed (avoided in READ COMMITTED level)."
    },
    {
      "id": "dbms_mcq_009",
      "topic": "SQL",
      "difficulty": "Hard",
      "question": "What is the difference between `DELETE`, `TRUNCATE`, and `DROP`?",
      "options": [
        "DELETE is DDL; TRUNCATE is DML",
        "DELETE removes specific rows and can be rolled back; TRUNCATE empties table fast (DDL); DROP removes table structure entirely",
        "TRUNCATE deletes column by column; DELETE deletes whole disk",
        "They are identical aliases"
      ],
      "answer": 1,
      "explanation": "DELETE is DML (logged per row, can have WHERE, can be rolled back). TRUNCATE is DDL (deallocates pages rapidly). DROP removes schema and data."
    }
  ],
  "challenges": [
    {
      "id": "dbms_code_001",
      "title": "Second Highest Salary Query",
      "difficulty": "Medium",
      "topic": "SQL",
      "problem": "Write a standard SQL query to find the second highest salary from an Employee table without using subqueries longer than 1 level.",
      "sampleInput": "Input: Employee (id, salary)",
      "sampleOutput": "Output: Second highest salary or NULL if none exists",
      "approach": "Use DENSE_RANK() window function, or MAX(salary) WHERE salary < (SELECT MAX(salary) FROM Employee).",
      "code": "-- Method 1: Subquery with MAX\nSELECT MAX(salary) AS SecondHighestSalary\nFROM Employee\nWHERE salary < (SELECT MAX(salary) FROM Employee);\n\n-- Method 2: Dense Rank (Window Function)\nWITH RankedSalaries AS (\n    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rnk\n    FROM Employee\n)\nSELECT salary AS SecondHighestSalary\nFROM RankedSalaries\nWHERE rnk = 2\nLIMIT 1;"
    }
  ]
};
