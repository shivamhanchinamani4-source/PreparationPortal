// Subject Coding Data: Interactive SQL Practice
window.Coding_sql_practice = {
  "id": "sql_practice",
  "title": "Interactive SQL Practice",
  "icon": "code",
  "description": "Hands-on SQL challenges: SELECT, GROUP BY, HAVING, Subqueries, Aggregate Functions, and Constraints.",
  "mcqs": [
    {
      "id": "sql_practice_mcq_001",
      "topic": "SELECT Queries",
      "difficulty": "Easy",
      "question": "Which clause is used to eliminate duplicate rows from a query result?",
      "options": [
        "UNIQUE",
        "DISTINCT",
        "DIFFERENT",
        "ISOLATE"
      ],
      "answer": 1,
      "explanation": "`SELECT DISTINCT column_name FROM table;` filters out duplicate rows."
    },
    {
      "id": "sql_practice_mcq_002",
      "topic": "WHERE vs HAVING",
      "difficulty": "Medium",
      "question": "What is the primary difference between `WHERE` and `HAVING` clauses in SQL?",
      "options": [
        "WHERE filters rows before aggregation; HAVING filters aggregated groups after GROUP BY",
        "WHERE is only for numbers; HAVING is for strings",
        "HAVING can only be used with SELECT *",
        "They are identical"
      ],
      "answer": 0,
      "explanation": "`WHERE` applies row-level filters before grouping. `HAVING` filters group-level results after `GROUP BY`."
    },
    {
      "id": "sql_practice_mcq_003",
      "topic": "Aggregate Functions",
      "difficulty": "Easy",
      "question": "Which aggregate function ignores NULL values when calculating the count?",
      "options": [
        "COUNT(*)",
        "COUNT(column_name)",
        "SUM()",
        "Both COUNT(col) and SUM() ignore NULLs"
      ],
      "answer": 3,
      "explanation": "`COUNT(column)` and mathematical aggregates like `SUM()` automatically disregard NULL entries."
    },
    {
      "id": "sql_practice_mcq_004",
      "topic": "Constraints",
      "difficulty": "Easy",
      "question": "Which constraint ensures that all values in a column are different?",
      "options": [
        "CHECK",
        "UNIQUE",
        "NOT NULL",
        "DEFAULT"
      ],
      "answer": 1,
      "explanation": "The `UNIQUE` constraint ensures all entries in a specified column are distinct."
    },
    {
      "id": "sql_practice_mcq_005",
      "topic": "Joins",
      "difficulty": "Medium",
      "question": "What is a CROSS JOIN in SQL?",
      "options": [
        "Returns Cartesian product of all rows from both tables",
        "Matches identical keys only",
        "Returns rows with null values",
        "A join between 3 tables"
      ],
      "answer": 0,
      "explanation": "A CROSS JOIN produces the Cartesian product: each row of Table A paired with every row of Table B (M * N rows)."
    }
  ],
  "challenges": [
    {
      "id": "sql_practice_code_001",
      "title": "Department Highest Salary",
      "difficulty": "Medium",
      "topic": "GROUP BY & Joins",
      "problem": "Find employees who have the highest salary in each of the departments.\nSchema: Employee(id, name, salary, departmentId), Department(id, name)",
      "sampleInput": "Employee: [(1, 'Joe', 70000, 1), (2, 'Jim', 90000, 1), (3, 'Henry', 80000, 2)], Department: [(1, 'IT'), (2, 'Sales')]",
      "sampleOutput": "Department: IT | Employee: Jim | Salary: 90000\nDepartment: Sales | Employee: Henry | Salary: 80000",
      "approach": "Join Employee with Department, and filter where (departmentId, salary) IN (SELECT departmentId, MAX(salary) FROM Employee GROUP BY departmentId).",
      "code": "SELECT d.name AS Department, e.name AS Employee, e.salary AS Salary\nFROM Employee e\nJOIN Department d ON e.departmentId = d.id\nWHERE (e.departmentId, e.salary) IN (\n    SELECT departmentId, MAX(salary)\n    FROM Employee\n    GROUP BY departmentId\n);"
    },
    {
      "id": "sql_practice_code_002",
      "title": "Consecutive Numbers",
      "difficulty": "Hard",
      "topic": "Self-Join / Window Functions",
      "problem": "Find all numbers that appear at least three times consecutively in a Logs table (id, num).",
      "sampleInput": "Logs: [(1, 1), (2, 1), (3, 1), (4, 2), (5, 1), (6, 2), (7, 2)]",
      "sampleOutput": "ConsecutiveNums: 1",
      "approach": "Use LEAD() and LAG() window functions to check if current num matches both previous and next rows, or perform three self-joins.",
      "code": "-- Window Function approach\nWITH NumberFlags AS (\n    SELECT num,\n           LAG(num, 1) OVER (ORDER BY id) AS prev_num,\n           LEAD(num, 1) OVER (ORDER BY id) AS next_num\n    FROM Logs\n)\nSELECT DISTINCT num AS ConsecutiveNums\nFROM NumberFlags\nWHERE num = prev_num AND num = next_num;"
    }
  ]
};
