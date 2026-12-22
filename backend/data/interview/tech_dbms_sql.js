/**
 * Technical Interview Questions — DBMS (30) & SQL (30) = 60 Questions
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
  // SUBJECT 7: DBMS — DIRECT (20) + USE CASE (10)
  // =========================================================================
  makeDirect(
    'TECH-DBMS-001',
    'DBMS',
    'Database Fundamentals',
    'Easy',
    'DBMS vs File System & RDBMS Advantages',
    'Why do applications use a DBMS instead of saving student records directly in CSV or JSON files on disk?',
    'A DBMS is software that stores, manages, and protects data cleanly. Saving records in plain CSV or JSON files causes duplicate data, corrupted half-written files during crashes, and trouble when two users edit at the same time. A DBMS solves this with safe transactions, automatic locking for multiple users, rules like unique keys, fast indexes for quick searches, and proper user permissions.',
    'A college office moved student fee records from Excel spreadsheets into PostgreSQL so two clerks cannot accidentally overwrite the same receipt at the same time.',
    [
      'A DBMS prevents duplicate data, conflicting edits, and crash corruption.',
      'Database rules like unique and foreign keys protect data in one central place.',
      'Indexes let searches run fast even with millions of student rows.'
    ],
    ['DBMS Advantages', 'Data Integrity', 'Concurrency']
  ),
  makeDirect(
    'TECH-DBMS-002',
    'DBMS',
    'ACID Properties',
    'Easy',
    'ACID Properties in Database Transactions',
    'Explain Atomicity, Consistency, Isolation, and Durability (ACID) with clear examples.',
    'ACID stands for four rules that keep database transactions reliable. Atomicity means all-or-nothing: either every step succeeds, or everything rolls back. Consistency means the database moves from one valid state to another without breaking any rules like balance limits or foreign keys. Isolation means two transactions running at the same time do not interfere with each other unfinished work. Durability means once a transaction is committed, the data stays saved even if the power goes out, using a recovery log on disk.',
    'In a UPI transfer, debiting your account and crediting your friend happen atomically together, and durability keeps the transfer saved even if the bank server restarts right after.',
    [
      'Atomicity uses undo logs to roll back, while durability uses write-ahead logs to recover.',
      'Consistency needs both database rules and correct application code.',
      'Isolation levels let you balance strict safety against speed.'
    ],
    ['ACID', 'Write-Ahead Log', 'Transaction Guarantees']
  ),
  makeDirect(
    'TECH-DBMS-003',
    'DBMS',
    'Database Keys',
    'Easy',
    'Super Key vs Candidate Key vs Primary Key vs Foreign Key',
    'Differentiate Super Key, Candidate Key, Primary Key, Alternate Key, and Foreign Key cleanly.',
    'A super key is any group of columns that uniquely identifies a row, like USN plus name. A candidate key is the smallest super key with no extra unneeded columns, like just USN or just email. The primary key is the single candidate key you choose to identify each row, while any leftover candidate keys are called alternate keys. A foreign key is a column that points to a primary or unique key in another table to keep linked records valid.',
    'In a college database, USN is the primary key in Students, email is an alternate key, and student_usn in the Marks table is a foreign key pointing back to Students.',
    [
      'Every candidate key is a minimal super key with no extra columns.',
      'A primary key must always be unique and cannot be null.',
      'Using an ID column as the primary key avoids problems when emails or phone numbers change.'
    ],
    ['Candidate Key', 'Primary Key', 'Foreign Key', 'Referential Integrity']
  ),
  makeDirect(
    'TECH-DBMS-004',
    'DBMS',
    'Normalization',
    'Medium',
    'Normal Forms: 1NF, 2NF, 3NF, and BCNF',
    'Walk through 1NF, 2NF, 3NF, and BCNF—what anomaly does each normal form eliminate?',
    'Normalization means splitting tables cleanly to remove duplicate data and update mistakes. First Normal Form, or 1NF, ensures every column holds a single atomic value with no repeating lists. Second Normal Form, or 2NF, removes partial dependencies where a column depends on only part of a combined primary key. Third Normal Form, or 3NF, removes transitive dependencies where one non-key column depends on another non-key column. BCNF is a stricter version of 3NF where every column that determines another column must be a super key.',
    'Splitting student enrollment into a Courses table and an Enrollments table lets a college rename a subject title in just one place instead of updating hundreds of student rows.',
    [
      'Normalization stops duplicate data and insert, update, and delete mistakes.',
      'A table with a single-column primary key is automatically in 2NF.',
      'Sometimes we intentionally keep a snapshot copy, like item price on an old shopping bill.'
    ],
    ['Normalization', '1NF 2NF 3NF BCNF', 'Functional Dependency']
  ),
  makeDirect(
    'TECH-DBMS-005',
    'DBMS',
    'Isolation & Read Phenomena',
    'Medium',
    'Dirty Read vs Non-Repeatable Read vs Phantom Read',
    'Define Dirty Read, Non-Repeatable Read, and Phantom Read in concurrent database transactions.',
    'These are three bugs that can happen when transactions run at the same time. A dirty read happens when one transaction reads uncommitted data from another transaction that later rolls back. A non-repeatable read happens when you read the same row twice and get two different values because another transaction updated and committed it in between. A phantom read happens when you run the same range query twice, like scores above 80, and new matching rows suddenly appear because someone inserted them in between.',
    'When a college generates an end-of-day fee collection report, snapshot isolation stops new payments from changing totals midway through the report.',
    [
      'MVCC keeps older row versions so readers do not block writers.',
      'PostgreSQL Repeatable Read also prevents phantom reads using snapshots.',
      'Dirty reads are blocked by default in modern databases like PostgreSQL and MySQL.'
    ],
    ['Dirty Read', 'Non-Repeatable Read', 'Phantom Read', 'MVCC']
  ),
  makeDirect(
    'TECH-DBMS-006',
    'DBMS',
    'Isolation Levels',
    'Medium',
    'SQL Transaction Isolation Levels',
    'List the four standard SQL Isolation Levels from weakest to strictest and explain how they balance consistency vs concurrency.',
    'SQL defines four isolation levels from fastest and weakest to safest and strictest. Read Uncommitted allows dirty, non-repeatable, and phantom reads, so it is rarely used. Read Committed, the default in PostgreSQL, blocks dirty reads by showing only committed data. Repeatable Read, the default in MySQL InnoDB, gives a steady snapshot for rows you read during the transaction. Serializable acts as if transactions ran one by one in order, stopping subtle bugs completely but adding more lock waits or retries.',
    'A shopping app uses Read Committed or Repeatable Read for browsing, and switches to strict locking or Serializable when deducting the last item in stock or wallet balance.',
    [
      'Stricter isolation prevents more bugs but can slow down heavy concurrent writes.',
      'Know your database default: PostgreSQL uses Read Committed, while MySQL InnoDB uses Repeatable Read.',
      'Serializable transactions should retry cleanly if the database aborts one to resolve a conflict.'
    ],
    ['Isolation Levels', 'Read Committed', 'Serializable', 'Write Skew']
  ),
  makeDirect(
    'TECH-DBMS-007',
    'DBMS',
    'Indexing Internals',
    'Medium',
    'B-Tree vs B+ Tree & Hash Indexes in DBMS',
    'Why do relational databases favor B+ Trees over Hash Indexes and standard binary trees for table indexes?',
    'A B+ Tree is a balanced multi-branch tree designed specifically for reading from disk or SSD fast. A binary tree splits only two ways per node, which makes it tall and requires many disk reads for millions of rows. A B+ Tree packs hundreds of sorted keys into each disk page, so it stays only 3 or 4 levels tall. It also keeps all real row pointers in leaf nodes linked side by side, making exact matches, range queries like BETWEEN, and sorting very fast. Hash indexes only work for exact equals checks and cannot do ranges or sorting.',
    'Finding all college students with marks BETWEEN 70 and 90 jumps to 70 in a B+ Tree and walks the linked leaf pages directly to 90.',
    [
      'B+ Trees work fast for both exact equals searches and range or sorting queries.',
      'Internal B+ Tree nodes hold only keys and child page links so each page fits hundreds of keys.',
      'Hash indexes are useful only for exact equality lookups.'
    ],
    ['B+ Tree', 'Database Indexing', 'Disk Pages']
  ),
  makeDirect(
    'TECH-DBMS-008',
    'DBMS',
    'Clustered vs Non-Clustered',
    'Medium',
    'Clustered vs Non-Clustered (Secondary) Index',
    'Differentiate Clustered Index and Non-Clustered Index, including what a "Covering Index" achieves.',
    'A clustered index decides the physical order in which the actual table rows are stored on disk, so a table can have only one clustered index, usually the primary key. A non-clustered, or secondary, index is a separate smaller structure storing the indexed column plus a pointer back to the row. Reading extra columns requires a second lookup into the main table. A covering index avoids that second lookup because every column your query needs is already sitting inside the secondary index itself.',
    'A covering index on (branch, marks) lets a college query count CSE students and find their average marks directly from the index without reading full student rows.',
    [
      'A table can have only one clustered index, but many secondary indexes.',
      'Random UUIDv4 primary keys cause extra page splits; sequential IDs or UUIDv7 insert faster.',
      'Every extra secondary index makes writes slightly slower because it must be updated too.'
    ],
    ['Clustered Index', 'Covering Index', 'Page Splits']
  ),
  makeDirect(
    'TECH-DBMS-009',
    'DBMS',
    'Concurrency Control',
    'Medium',
    'Optimistic vs Pessimistic Concurrency Control & MVCC',
    'Compare Pessimistic Locking, Optimistic Locking, and Multi-Version Concurrency Control (MVCC).',
    'Pessimistic locking assumes conflicts will happen, so it locks the row immediately when reading, making other writers wait until the transaction ends. Optimistic locking assumes conflicts are rare and takes no read lock. Instead, it uses a version column and checks during update that the version has not changed, retrying if someone else edited it first. MVCC, or Multi-Version Concurrency Control, keeps multiple versions of a row so readers see a steady snapshot without blocking writers, and writers never block readers.',
    'When two college admins open the same student profile form to edit marks, optimistic locking warns the second admin if the first already saved changes.',
    [
      'Use optimistic locking when conflicts are rare or users spend time editing forms.',
      'Use pessimistic locking when many users race to update the exact same hot row, like the last ticket.',
      'Databases using MVCC clean up old unused row versions in the background.'
    ],
    ['Optimistic Locking', 'Pessimistic Locking', 'MVCC']
  ),
  makeDirect(
    'TECH-DBMS-010',
    'DBMS',
    'Query Execution Engine',
    'Easy',
    'Query Processing Lifecycle & Cardinality Estimation',
    'What steps occur inside a DBMS between receiving an SQL query string and returning rows?',
    'When you send an SQL query, the database runs it in four main steps. First, the parser checks your SQL syntax and builds a parse tree. Second, the analyzer checks that the tables and columns exist and that you have permission. Third, the query optimizer uses stored table statistics to estimate row counts and pick the fastest plan, such as which index or join method to use. Finally, the executor runs that plan using RAM buffer pages and returns your rows.',
    'Running EXPLAIN ANALYZE on a slow college marks query shows whether PostgreSQL used an index scan or scanned the entire table due to outdated statistics.',
    [
      'The optimizer picks plans based on stored row-count statistics, not guesswork.',
      'EXPLAIN ANALYZE compares estimated rows against actual rows so you can spot stale stats.',
      'The buffer pool keeps popular data pages in RAM to reduce slow disk reads.'
    ],
    ['Query Optimizer', 'EXPLAIN ANALYZE', 'Buffer Pool']
  ),
  makeDirect(
    'TECH-DBMS-011',
    'DBMS',
    'Denormalization',
    'Easy',
    'Intentional Denormalization Tradeoffs',
    'When is it smart to intentionally denormalize a relational database despite breaking 3NF?',
    'Denormalization means intentionally keeping a little duplicate data even though it breaks strict normalization rules. There are two common good reasons for it. First, historical snapshots: storing the exact product price inside an order items row ensures past receipts stay accurate even if the product price changes later. Second, read-heavy performance: if a dashboard joins many huge tables constantly, storing a precomputed total or summary table saves expensive joins on every page load.',
    'A shopping app saves the purchase-time price inside each order row so a future price hike never changes your old bill history.',
    [
      'Normalize first, and denormalize only when profiling proves joins are truly too slow.',
      'Denormalization speeds up reads but makes updates harder to keep in sync.',
      'Keep summary counts accurate by updating them inside transactions or materialized views.'
    ],
    ['Denormalization', 'Read Optimization', 'Snapshots']
  ),
  makeDirect(
    'TECH-DBMS-012',
    'DBMS',
    'Scaling Databases',
    'Medium',
    'Database Sharding vs Partitioning vs Replication',
    'Contrast Vertical Scaling, Read Replication, Table Partitioning, and Horizontal Sharding cleanly.',
    'Vertical scaling means buying a bigger server with more CPU and RAM. Replication copies the full database onto extra follower servers so reads can spread across them and failover works if the primary dies. Partitioning splits one huge table into smaller chunks, like one chunk per year, inside the same database server so queries skip old data. Sharding splits data across completely separate database servers using a shard key like user ID, which scales heavy writes at the cost of much harder cross-server joins.',
    'A growing college portal adds read replicas first for exam result traffic, partitions logs by academic year next, and only shards if one primary server cannot handle writes.',
    [
      'Try better queries, indexes, caching, and read replicas before jumping to sharding.',
      'Joins and transactions across different shards are slow and complex to manage.',
      'Watch out for replication lag where a follower may briefly show slightly older data.'
    ],
    ['Replication', 'Sharding', 'Partitioning', 'Replication Lag']
  ),
  makeDirect(
    'TECH-DBMS-013',
    'DBMS',
    'NoSQL Storage Engines',
    'Medium',
    'CAP Theorem, B-Tree vs LSM-Tree & MongoDB Document Tradeoffs',
    'Explain CAP Theorem simply, and compare B-Tree engines (Postgres) vs LSM-Tree engines (RocksDB/Cassandra) vs MongoDB.',
    'The CAP theorem says that when a network split happens between distributed database servers, you must choose between Consistency and Availability. Choosing Consistency means rejecting some requests so nobody sees stale data; choosing Availability means answering every request even if data might be slightly behind. For storage engines, B-Trees update pages in place for very fast balanced reads, while LSM-Trees append writes sequentially into memory and sorted files for very fast heavy writes. MongoDB stores flexible documents using a B-Tree engine and supports transactions on replica sets.',
    'Banking balances choose consistency over showing stale money, while high-speed sensor logs use LSM-Tree databases like Cassandra to absorb huge write traffic.',
    [
      'In real networks, splits happen, so the real tradeoff is Consistency versus Availability.',
      'MongoDB documents have a 16 MB size limit, so never embed endlessly growing arrays.',
      'B-Trees excel at fast balanced reads; LSM-Trees excel at very high write speeds.'
    ],
    ['CAP Theorem', 'LSM-Tree vs B-Tree', 'NoSQL Tradeoffs']
  ),
  makeDirect(
    'TECH-DBMS-014',
    'DBMS',
    'Crash Recovery',
    'Medium',
    'Write-Ahead Logging (WAL), Checkpoints & ARIES Recovery',
    'How does Write-Ahead Logging (WAL) guarantee crash recovery without flushing huge dirty data pages on every tiny commit?',
    'Updating random data pages on disk for every small change is very slow. Write-Ahead Logging, or WAL, solves this by writing a short sequential log entry to disk before saying a transaction is committed. Actual table pages are updated in RAM first and flushed lazily later during periodic checkpoints. If the server suddenly loses power, the database reads the WAL on restart, replays committed changes that were not flushed yet, and undoes any half-finished uncommitted transactions.',
    'If a power cut hits right after a UPI transfer commits, PostgreSQL reads its WAL log on startup so the committed payment is never lost.',
    [
      'Appending sequentially to a log file is much faster than random writes across table pages.',
      'Flushing the WAL to physical disk ensures durability before confirming commit.',
      'Regular checkpoints keep crash recovery startup time short.'
    ],
    ['Write-Ahead Logging', 'Checkpoints', 'Crash Recovery']
  ),
  makeDirect(
    'TECH-DBMS-015',
    'DBMS',
    'Locks & Escalation',
    'Easy',
    'Shared (S) vs Exclusive (X) Locks & Lock Granularity',
    'Explain Shared vs Exclusive database locks and why DBMS engines offer Row, Page, and Table lock granularities.',
    'A shared lock is a read lock: many transactions can hold shared locks on the same row at once because reading does not change data. An exclusive lock is a write lock: it blocks every other reader and writer from touching that row until the transaction finishes. Databases offer locks at row, page, or table level. Row locks let many users update different rows at the same time, while table locks save overhead during massive batch updates. Intention locks sit at table level to quickly tell if any row inside is locked.',
    'Two students updating their own profiles at the same time lock two different rows and finish immediately without blocking each other.',
    [
      'Missing an index on a WHERE column can make an update scan and lock far more rows than intended.',
      'Intention locks let table operations spot row locks instantly without checking every row.',
      'Row locks give high concurrency; table locks reduce tracking memory for huge batch jobs.'
    ],
    ['Shared vs Exclusive Locks', 'Lock Granularity', 'Intention Locks']
  ),
  makeDirect(
    'TECH-DBMS-016',
    'DBMS',
    'Database Integrity Rules',
    'Easy',
    'Entity Integrity, Referential Integrity & Cascading Actions',
    'Explain Entity Integrity vs Referential Integrity and contrast `ON DELETE CASCADE`, `RESTRICT`, and `SET NULL`.',
    'Entity integrity means every table primary key must be unique and never null, so every row can be identified cleanly. Referential integrity means every non-null foreign key must point to a real row in its parent table. When someone tries to delete a parent row that still has children, there are three main options: RESTRICT blocks the delete to protect data, SET NULL keeps the child row while clearing its link, and CASCADE automatically deletes all child rows too.',
    'A college database uses CASCADE for a student bookmarks list, but uses RESTRICT on a Course table so nobody can accidentally delete a course that already has fee invoices.',
    [
      'In PostgreSQL, add indexes on foreign key columns yourself because only primary keys are auto-indexed.',
      'ON DELETE RESTRICT is the safest default to prevent accidental mass deletions.',
      'For important financial or academic records, prefer soft deletes using a deleted_at flag.'
    ],
    ['Referential Integrity', 'Foreign Key Actions', 'Entity Integrity']
  ),
  makeDirect(
    'TECH-DBMS-017',
    'DBMS',
    'Views & Materialized Views',
    'Easy',
    'Standard SQL View vs Materialized View',
    'How does a regular View differ from a Materialized View, and when do you use each?',
    'A regular view is just a saved SQL query that acts like a virtual table. It stores no extra row data and runs freshly every time you query it, so results are always up to date. It is great for hiding sensitive columns like passwords or simplifying long joins. A materialized view actually saves the query results on disk like a real table, and you can even index it. That makes heavy dashboards load instantly, though the data can be slightly stale until you refresh it.',
    'A placement office uses a regular view to hide student phone numbers from recruiters, and a materialized view refreshed every 15 minutes to show branch-wise placement charts fast.',
    [
      'A regular view does not speed up a slow join on its own; a materialized view does.',
      'In PostgreSQL, concurrent refresh updates a materialized view without blocking readers.',
      'Views are a simple way to limit which columns different users can see.'
    ],
    ['Views', 'Materialized Views', 'Analytics Caching']
  ),
  makeDirect(
    'TECH-DBMS-018',
    'DBMS',
    'Relational Algebra Basics',
    'Easy',
    'Cartesian Product vs Joins, Selection & Projection',
    'How do Relational Algebra Selection (σ), Projection (π), and Natural/Theta Joins map to SQL clauses?',
    'Relational algebra maps directly to SQL clauses. Selection filters rows horizontally, which is the WHERE clause in SQL. Projection picks specific columns vertically, which is the SELECT list. Cartesian product pairs every single row of one table with every row of another, which is CROSS JOIN. A regular Join works like a Cartesian product filtered by a matching condition, which is INNER JOIN with ON. Databases filter rows early before joining so intermediate data stays small.',
    'When joining Students and Marks, forgetting the ON condition accidentally pairs every student with every other mark sheet.',
    [
      'Selection filters rows with WHERE; Projection chooses columns with SELECT.',
      'Forgetting a join condition creates a huge accidental Cartesian cross-join.',
      'Use SELECT DISTINCT when you need pure set projection with no duplicate rows.'
    ],
    ['Relational Algebra', 'Predicate Pushdown', 'Cross Join Trap']
  ),
  makeDirect(
    'TECH-DBMS-019',
    'DBMS',
    'Stored Procedures & Triggers',
    'Easy',
    'Triggers & Stored Procedures: Benefits vs Hidden Dangers',
    'When are Database Triggers or Stored Procedures helpful vs problematic in modern web architectures?',
    'A trigger runs automatically whenever a row is inserted, updated, or deleted, which is handy for simple audit logging or updating timestamps regardless of which app touches the database. A stored procedure is pre-saved SQL logic that runs right inside the database server. However, putting core business rules inside triggers and procedures makes code harder to test, version-control, and debug because changes happen invisibly behind the scenes. Most modern teams keep business logic in backend API code instead.',
    'A college exam system uses a tiny trigger to log every marks change automatically, while keeping eligibility rules and email alerts inside readable backend service code.',
    [
      'Never send slow emails or external API calls inside a database trigger while locks are held.',
      'Keep business rules in version-controlled backend code so they stay easy to test.',
      'Watch out for loops where a trigger on table A updates table B, which triggers table A again.'
    ],
    ['Triggers', 'Stored Procedures', 'Maintainability']
  ),
  makeDirect(
    'TECH-DBMS-020',
    'DBMS',
    'OLTP vs OLAP',
    'Easy',
    'OLTP vs OLAP & Row-Oriented vs Columnar Storage',
    'Compare OLTP vs OLAP workloads and why analytics warehouses store data column-by-column rather than row-by-row.',
    'OLTP stands for Online Transaction Processing. It powers live apps with lots of short reads and updates on single records, like inserting an order or updating a student email. OLTP uses row-oriented storage because fetching a whole row together is fast. OLAP stands for Online Analytical Processing. It runs heavy reports scanning millions of past rows to aggregate just a few columns, like average salary by branch. OLAP uses columnar storage so it reads only the needed columns and compresses similar values tightly.',
    'A shopping app records live orders in an OLTP database like PostgreSQL, and exports nightly summaries to an OLAP warehouse like BigQuery for yearly sales reports.',
    [
      'Do not run huge multi-minute analytics reports directly on your live OLTP write database.',
      'Columnar storage compresses well and skips unneeded columns, but single-row updates are slower.',
      'OLAP warehouses typically use star schemas with fact and dimension tables.'
    ],
    ['OLTP vs OLAP', 'Columnar Storage', 'Data Warehousing']
  ),

  // DBMS — USE-CASE BASED (10)
  makeTechUseCase(
    'TECH-DBMS-021',
    'DBMS',
    'Replication Lag Stale Reads',
    'Hard',
    'Why a Student Sees Empty Profile Right After Creating It Behind Read Replicas',
    'An app sends writes to the primary database and reads to read replicas. After students save their resume and get redirected to their dashboard, they briefly see their old resume until they refresh.',
    'Let users always see their own latest edits without sending every user read back to the primary database.',
    'Students complain updates vanish briefly right after saving when your database uses Primary + Read Replicas. How do you explain and solve Replication Lag cleanly?',
    'Spots asynchronous replication lag and uses read-your-own-writes fixes like short primary pinning or returning updated data.',
    [
      'Explain the cause: the primary saved the write, but the read replica lags slightly behind by tens or hundreds of milliseconds.',
      'Option 1: return the updated resume directly in the save API response so the UI updates instantly without an extra read.',
      'Option 2: store a short 5-second timestamp flag for that user and route only that user\'s reads to the primary during those few seconds.',
      'Track replication lag metrics and alert the team if lag grows too high.'
    ],
    'This happens because of replication lag. When a student saves a resume, the primary database commits right away, but the read replica may take a fraction of a second to copy that change. A quick redirect hits the slightly behind replica and shows old data. To fix this without overloading the primary, we can return the newly saved data straight inside the save response, or route only that one user\'s reads to the primary for about 5 seconds after they make an edit.',
    'When you post a comment on a social app or update your college portal profile, routing your reads to the primary briefly stops your own update from flickering away.',
    [
      'Read-your-own-writes prevents confusing bugs where saved edits seem to disappear.',
      'Returning the saved object in the write response avoids an extra stale read.',
      'Keep alerts on replica lag so you catch slow followers early.'
    ],
    ['Replication Lag', 'Read-Your-Own-Writes', 'Read Replicas']
  ),
  makeTechUseCase(
    'TECH-DBMS-022',
    'DBMS',
    'UUIDv4 Index Fragmentation',
    'Medium',
    'Fixing Slow Inserts and Bloated Index Size After Switching Primary Keys to Random UUIDv4',
    'A busy logs table switched its primary key from auto-increment integers to random UUIDv4. After 10 million rows, inserts slowed down 5x and index disk space doubled.',
    'Explain why random clustered keys hurt B+ Tree inserts and choose a better key design.',
    'Why does using random `UUIDv4` as a Clustered Primary Key slow down B+ Tree inserts dramatically at scale, and what better key formats fix it?',
    'Explains random leaf splits and cache misses, recommending time-ordered UUIDv7 or integer PK plus public UUID.',
    [
      'Explain that a clustered B+ Tree stores rows sorted physically by primary key, so sequential IDs always append cleanly at the right end.',
      'Random UUIDv4 values jump into random middle pages, forcing extra disk reads and half-empty page splits that bloat storage.',
      'Switch to time-ordered UUIDv7 or ULID so keys stay globally unique while still appending in order.',
      'Or keep a fast sequential integer primary key inside the database and expose a separate public UUID column in APIs.'
    ],
    'Because a clustered B+ Tree keeps table rows physically sorted by the primary key, sequential integer IDs always append smoothly to the last hot page already in RAM. Completely random UUIDv4 keys land all over the tree, causing constant disk cache misses and splitting full pages in half, which slows writes and wastes space. Switching to time-ordered UUIDv7, or keeping an internal integer primary key alongside a public UUID for APIs, brings back fast sequential inserts.',
    'Modern databases adopt UUIDv7 for student or order IDs so they get unguessable global IDs without slowing down database inserts.',
    [
      'Sequential IDs keep active index pages compact inside RAM.',
      'Avoid exposing raw auto-increment IDs in public URLs without proper authorization checks.',
      'Random UUIDv4 is fine for small secondary indexes, just avoid it as a huge clustered primary key.'
    ],
    ['UUIDv7 vs UUIDv4', 'B+ Tree Page Splits', 'Clustered Keys']
  ),
  makeTechUseCase(
    'TECH-DBMS-023',
    'DBMS',
    'Write Skew Anomaly Prevention',
    'Hard',
    'Preventing Two On-Call Doctors From Simultaneously Signing Off Under MVCC Snapshot Isolation',
    'A hospital needs at least 1 doctor on call. Both Doctor A and Doctor B are on duty. Under Repeatable Read, both check that 2 doctors are on call and both sign off at the exact same time, leaving 0 doctors on duty.',
    'Understand why snapshot isolation missed this conflict and prevent multi-row rule breaks.',
    'How can two concurrent transactions pass validation checks cleanly and violate a multi-row table invariant under Snapshot Isolation (Write Skew)?',
    'Explains Write Skew on disjoint rows and prevents it with Serializable isolation or locking a shared parent row.',
    [
      'Point out the bug: normal snapshot isolation catches two updates to the exact same row, but misses Write Skew where one transaction updates Doctor A and another updates Doctor B.',
      'Fix 1: run the transaction at Serializable isolation and retry automatically if the database reports a conflict error.',
      'Fix 2: lock a shared parent shift row using SELECT FOR UPDATE so the second doctor waits until the first transaction finishes.'
    ],
    'This anomaly is called Write Skew. Under standard Repeatable Read snapshot isolation, both transactions read the same snapshot showing 2 doctors on duty. Then Doctor A updates row A and Doctor B updates row B. Because they touched different rows, the database lets both commit and leaves zero doctors on call. We fix this by either upgrading the transaction to Serializable isolation with retry logic, or locking a shared parent shift row with SELECT FOR UPDATE so one transaction checks after the other commits.',
    'Booking the same meeting room or letting two co-owners withdraw from linked rules uses parent row locking or Serializable checks to stop Write Skew.',
    [
      'Snapshot isolation stops same-row write conflicts, not cross-row Write Skew.',
      'Always wrap Serializable transactions in a retry loop for transient conflict errors.',
      'Locking one shared parent row safely orders conflicting checks.'
    ],
    ['Write Skew', 'Snapshot Isolation', 'Serializable SSI', 'SELECT FOR UPDATE']
  ),
  makeTechUseCase(
    'TECH-DBMS-024',
    'DBMS',
    'MongoDB Schema Design Limits',
    'Medium',
    'Fixing Failing Writes When Embedded Arrays Exceed MongoDB 16 MB Document Limit',
    'A student portal saves every single quiz attempt and activity log inside an array on the User document in MongoDB. Active students eventually hit the 16 MB document limit and writes fail.',
    'Redesign the MongoDB schema to avoid unbounded growing arrays.',
    'Embedding all user test logs inside a single MongoDB `User` document hits the 16 MB BSON limit and slows profile reads. How do you refactor the schema cleanly?',
    'Identifies the unbounded array problem and moves logs into a separate referenced collection with a compound index.',
    [
      'Explain why pushing forever into an embedded array slows writes, bloats profile reads, and crashes at the 16 MB limit.',
      'Move attempts and activity logs into their own separate collection, with each document storing the student ID.',
      'Add a compound index on student and createdAt descending so paginated history loads fast.',
      'Keep only small summary numbers like totalTestsCompleted on the User document if needed.'
    ],
    'MongoDB limits each document to 16 MB, so pushing endless activity logs into an embedded array on the User document eventually crashes writes and slows down every profile read. The clean fix is referencing: store each test attempt or activity log as its own small document inside a separate collection with a student ID field. Adding a compound index on student and createdAt keeps history pages fast, while keeping only lightweight counters on the User document.',
    'A library or shopping app keeps orders and comments in separate referenced collections rather than embedding thousands of past items inside one user document.',
    [
      'Embed in MongoDB only when the list is small and fixed, like 4 quiz options.',
      'Use separate referenced collections for lists that keep growing over time.',
      'Always plan around the 16 MB BSON document size limit.'
    ],
    ['MongoDB Schema Design', 'Unbounded Array', '16MB BSON Limit']
  ),
  makeTechUseCase(
    'TECH-DBMS-025',
    'DBMS',
    'Bulk Ingestion & Lock Contention',
    'Medium',
    'Importing 500,000 Placement Questions Without Blocking Live Users on the Website',
    'Inserting 500,000 rows one by one inside a single giant transaction takes 45 minutes and locks index pages, making live exam users time out.',
    'Load a huge dataset fast while keeping the website responsive for live users.',
    'How do you insert or backfill 500,000 database records quickly in production without locking out active live users?',
    'Uses small batch inserts of 1,000 to 5,000 rows, short pauses if needed, and idempotent upserts.',
    [
      'Avoid both extremes: 500,000 single-row commits waste network round-trips, while one giant transaction bloats logs and blocks live users.',
      'Insert in batches of 1,000 to 2,000 rows per transaction using bulkWrite, multi-row INSERT, or COPY.',
      'Add a short pause between batches if replica lag rises so live student traffic stays fast.',
      'Use idempotent upserts keyed by a unique ID so rerunning after an error creates no duplicates.'
    ],
    'Row-by-row inserts waste half a million network round-trips, while putting everything in one giant transaction swells recovery logs and blocks live users. The best approach is chunking into batches of 1,000 to 2,000 rows per short transaction using bulkWrite or multi-row SQL inserts. Adding brief pauses keeps live latency and replication lag healthy, and using upsert logic ensures you can safely resume the import without creating duplicate rows.',
    'Loading thousands of new student records or question bank entries in chunks of 1,000 keeps a college portal fast for students taking tests at the same time.',
    [
      'Split large imports into 1,000 to 5,000 row commits instead of one massive transaction.',
      'Make import scripts idempotent with upserts so retrying is safe.',
      'Slow down batches slightly if replica lag starts climbing.'
    ],
    ['Batch Ingestion', 'bulkWrite', 'WAL Bloat Prevention']
  ),
  makeTechUseCase(
    'TECH-DBMS-026',
    'DBMS',
    'Foreign Key Index Omissions',
    'Medium',
    'Why Deleting One `Company` Record Locked and Froze the Entire `Applications` Table',
    'Deleting one old Company row in PostgreSQL takes 12 seconds and blocks other Applications queries, even though only 3 student rows pointed to that company.',
    'Find the missing index that forced a full table scan during a parent delete.',
    'In PostgreSQL/Oracle, why can deleting a single parent row cause an unexpected slow full-table scan and lock on its child table?',
    'Identifies the missing index on the child foreign key column and creates it safely.',
    [
      'Explain that PostgreSQL and Oracle do not automatically create indexes on foreign key columns in child tables.',
      'When you delete a parent Company row, the database must check Applications to enforce RESTRICT or CASCADE, so without an index it scans every single row.',
      'Add an explicit index on applications(company_id) using CREATE INDEX CONCURRENTLY so live writes are not blocked.'
    ],
    'Many relational databases like PostgreSQL automatically index primary keys, but they do not automatically index foreign key columns in child tables. So when you delete one Company, PostgreSQL has to scan all millions of Applications rows to check if any student references that company, causing slow locks. Adding an index on company_id using CREATE INDEX CONCURRENTLY fixes the delete lock immediately without blocking live traffic.',
    'Adding indexes on foreign keys like student_id in a Marks table stops deleting a student record from scanning the entire college marks history.',
    [
      'Always add explicit indexes on foreign key columns in PostgreSQL and Oracle migrations.',
      'Use CREATE INDEX CONCURRENTLY in production so live writes keep running.',
      'The same index also speeds up joins from parent to child tables.'
    ],
    ['Unindexed Foreign Key', 'CREATE INDEX CONCURRENTLY', 'Table Locks']
  ),
  makeTechUseCase(
    'TECH-DBMS-027',
    'DBMS',
    'Audit & Compliance Tables',
    'Easy',
    'Designing a Tamper-Evident Audit Log for Admin Score Overrides',
    'College placement admins occasionally update student grace marks manually. Management needs to know who changed the score, the old and new values, the reason, and the exact time.',
    'Design an append-only audit log table that stays accurate even after multiple edits.',
    'How should you design database tables cleanly to preserve complete history whenever critical student scores or admin permissions are edited?',
    'Uses an append-only audit_logs table written inside the same transaction as the score update.',
    [
      'Explain why a single updated_at column loses the old score and who changed it.',
      'Create an append-only audit_logs table with actor_id, entity_id, action, old_value, new_value, reason, and created_at.',
      'Put the score update and the audit log insert inside the same ACID transaction so no edit happens without a log.',
      'Block update and delete API calls on audit_logs and index by entity ID and timestamp.'
    ],
    'Overwriting a score column directly erases its past value. Instead, I create a separate append-only audit_logs table storing who made the change, which record changed, the before and after values, the reason, and the timestamp. Both the score update and the audit log insert run inside the exact same database transaction, guaranteeing no edit can ever happen without leaving a permanent history record.',
    'A university exam board logs every grace-mark change in an immutable audit table so officials can verify who adjusted a student score and why.',
    [
      'Always commit the data change and the audit log insert inside one single transaction.',
      'Never expose update or delete endpoints for audit log rows.',
      'Avoid storing sensitive secrets like raw passwords inside audit snapshots.'
    ],
    ['Audit Logging', 'Append-Only Ledger', 'Transaction Atomicity']
  ),
  makeTechUseCase(
    'TECH-DBMS-028',
    'DBMS',
    'Hot Row Contention',
    'Hard',
    'Relieving Severe Lock Contention on a Single Viral Counter Row (`totalDownloads`)',
    'A popular banner updates one single counter row 3,000 times per second, forcing every request to wait in line behind one exclusive row lock.',
    'Scale rapid counter increments without causing heavy lock waits.',
    'Updating a single popular counter row 3,000 times per second causes massive row-lock waits in SQL. How do you redesign hot-row updates?',
    'Uses Redis INCR with periodic batch flushing or sharded counter rows summed on read.',
    [
      'Explain that updating one row forces all 3,000 writers to wait single-file behind one exclusive row lock.',
      'Option A: increment the counter fast in Redis RAM using INCR, and flush the total to SQL every few seconds in one single update.',
      'Option B: split the counter into 100 rows using random slots 0 to 99 to spread lock contention 100x, then read the total with SUM.',
      'Use these tricks for views or downloads; keep exact wallet money updates strictly atomic.'
    ],
    'When 3,000 users update the exact same counter row every second, the database puts all of them in a single queue behind one exclusive lock. For non-financial counters like downloads or views, we can increment in Redis memory first and flush batches to SQL every few seconds. Or in pure SQL, we can use sharded counters: split downloads across 100 separate rows, update a random slot on write, and sum all 100 rows when reading.',
    'Video view counts and shopping app page clicks buffer increments in Redis or split counters across buckets so viral traffic never locks up one database row.',
    [
      'Know the tradeoff: buffering in Redis could lose a few seconds of view counts on crash, so never use it for money.',
      'Sharded SQL counters cut single-row lock contention cleanly without adding extra tools.',
      'Cache the summed total if many users read it constantly.'
    ],
    ['Hot Row Contention', 'Sharded Counters', 'Redis Buffer']
  ),
  makeTechUseCase(
    'TECH-DBMS-029',
    'DBMS',
    'High-Availability Failover',
    'Medium',
    'Minimizing Downtime & Preventing "Split-Brain" During Primary Database Crashes',
    'A primary SQL database goes down. If a network split causes two standby replicas to both think they are the new primary, writes go to both servers and diverge.',
    'Prevent two primaries from accepting writes at the same time during failover.',
    'What is "Split-Brain" in database clustering during network partitions, and how do managed clusters prevent two Primaries from accepting writes?',
    'Explains majority quorum voting with odd node counts and fencing the old primary.',
    [
      'Define Split-Brain: a network split makes two servers both accept writes as primary, leaving two conflicting versions of data.',
      'Use majority quorum voting across an odd number of nodes, like 3 or 5, so only the side with a strict majority can elect a primary.',
      'Fence off the isolated old primary by forcing it into read-only mode so lingering clients cannot write to it.',
      'Use database client strings that list all hosts and retry automatically on failover.'
    ],
    'Split-Brain happens when a network break cuts a cluster in two and both sides think they are the primary and accept writes, corrupting data permanently. Databases prevent this using majority quorum across an odd number of nodes, such as 3 or 5. Only a group with more than half the nodes can elect a writable primary, while an isolated old primary automatically steps down to read-only through fencing.',
    'MongoDB 3-node replica sets and managed PostgreSQL clusters use majority voting so if one server loses network, it stops accepting writes instead of creating conflicting data.',
    [
      'Never run a 2-node auto-failover setup without a 3rd tie-breaking witness node.',
      'Always fence or demote the old primary to read-only before switching traffic.',
      'Test failover procedures occasionally in staging before real outages hit.'
    ],
    ['Split-Brain', 'Quorum Consensus', 'Database Failover']
  ),
  makeTechUseCase(
    'TECH-DBMS-030',
    'DBMS',
    'Data Retention & Archival',
    'Easy',
    'Purging 5 Years of Old Exam Logs Safely Without Fragmenting Disk or Blocking Traffic',
    'An exam audit logs table grew to 200 million rows and 400 GB. Running a huge SQL DELETE for old dates locks rows for hours and leaves wasted empty space on disk.',
    'Remove old historical data quickly without locking active rows or bloating disk.',
    'Deleting millions of old rows with SQL `DELETE` freezes production and bloats disk. What database design pattern makes purging old historical data instant?',
    'Uses time-based table partitioning with DROP PARTITION (or MongoDB TTL indexes for automatic expiry).',
    [
      'Explain why a massive DELETE creates huge recovery logs, locks rows, and leaves fragmented dead space behind.',
      'Design time-based logs using range partitions by month or quarter, so each period lives in its own sub-table.',
      'After archiving an old partition to cheap storage, run DROP TABLE on that partition to reclaim disk space instantly with no bloat.',
      'In MongoDB, use a TTL index so expired documents clean up automatically in the background.'
    ],
    'Running a massive DELETE over millions of old rows floods recovery logs, slows down active users, and leaves gigabytes of dead space behind. The clean design is time-range partitioning, putting each month or quarter of logs into its own partition. When data expires, we back it up to cheap storage and drop that old partition in milliseconds, freeing 100 percent of its disk space immediately. On MongoDB, TTL indexes handle old log expiry automatically.',
    'A college ERP stores each academic year of exam logs in its own partition so archiving and dropping 5-year-old logs finishes instantly without touching current exams.',
    [
      'Dropping an old partition is dramatically faster and cleaner than running a giant DELETE.',
      'MongoDB TTL indexes remove old logs or sessions automatically in small background batches.',
      'Always confirm legal or college retention rules before permanently deleting old audit data.'
    ],
    ['Time Partitioning', 'DROP PARTITION', 'MongoDB TTL Index']
  ),

  // =========================================================================
  // SUBJECT 8: SQL — DIRECT (20) + USE CASE (10)
  // =========================================================================
  makeDirect(
    'TECH-SQL-001',
    'SQL',
    'Query Clauses Order',
    'Easy',
    'SQL Execution Order vs Writing Order & WHERE vs HAVING',
    'In what logical order does SQL execute clauses (`SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`), and why does `WHERE` differ from `HAVING`?',
    'Even though we write SQL starting with SELECT, the database evaluates clauses in a different order. First come FROM and JOIN to gather the data. Next comes WHERE to filter individual rows before grouping. Then GROUP BY forms groups, and HAVING filters those groups using aggregates like COUNT or AVG. After that come SELECT, DISTINCT, ORDER BY, and finally LIMIT. Because WHERE runs before SELECT, it cannot use column aliases or aggregate functions.',
    'To find college branches with average marks above 75 among active students, WHERE active = true runs first, GROUP BY branch runs next, and HAVING AVG(marks) > 75 runs after grouping.',
    [
      'Put normal row filters inside WHERE so fewer rows have to be grouped.',
      'You cannot use a SELECT column alias inside the WHERE clause.',
      'HAVING filters grouped summaries, while WHERE filters individual rows.'
    ],
    ['SQL Execution Order', 'WHERE vs HAVING', 'GROUP BY']
  ),
  makeDirect(
    'TECH-SQL-002',
    'SQL',
    'Joins Mastery',
    'Easy',
    'INNER vs LEFT vs RIGHT vs FULL OUTER vs CROSS JOIN',
    'Explain how `INNER JOIN`, `LEFT JOIN`, `FULL OUTER JOIN`, and `CROSS JOIN` differ, plus the `LEFT JOIN` + `WHERE` trap!',
    'A JOIN combines rows from two tables based on a matching column. INNER JOIN returns only rows that match in both tables. LEFT JOIN keeps all rows from the left table and fills missing right-side values with NULL. FULL OUTER JOIN keeps all rows from both tables with NULL where there is no match. CROSS JOIN pairs every row from the first table with every row from the second. A common mistake is filtering a right-table column in WHERE after a LEFT JOIN, which drops the NULL rows and silently turns it into an INNER JOIN.',
    'To list every registered student along with their test count including zero for inactive students, use LEFT JOIN and put date filters inside the ON clause, not WHERE.',
    [
      'Put optional right-table filters inside ON during a LEFT JOIN so unmatched rows stay.',
      'Most teams prefer LEFT JOIN over RIGHT JOIN because it reads more naturally.',
      'Using LEFT JOIN and checking WHERE right.id IS NULL cleanly finds rows with no matching children.'
    ],
    ['SQL Joins', 'LEFT JOIN Trap', 'Anti-Join']
  ),
  makeDirect(
    'TECH-SQL-003',
    'SQL',
    'Window Functions',
    'Medium',
    'ROW_NUMBER() vs RANK() vs DENSE_RANK()',
    'Given scores `[100, 95, 95, 90]`, what values do `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` assign?',
    'Window functions assign ranks while keeping every individual row visible, unlike GROUP BY which collapses rows. For scores 100, 95, 95, and 90: ROW_NUMBER gives 1, 2, 3, and 4 with unique numbers every time. RANK gives 1, 2, 2, and 4, giving ties the same rank and skipping number 3. DENSE_RANK gives 1, 2, 2, and 3, giving ties the same rank with no gaps in numbering.',
    'To find the 3rd highest salary or marks when students tie for 2nd place, DENSE_RANK accurately picks 90 instead of skipping rank 3.',
    [
      'RANK skips numbers after a tie; DENSE_RANK leaves no gaps.',
      'Add a tie-breaker column in ORDER BY when using ROW_NUMBER so results stay predictable.',
      'Wrap window functions inside a CTE or subquery before filtering them with WHERE.'
    ],
    ['ROW_NUMBER', 'RANK', 'DENSE_RANK', 'Window Functions']
  ),
  makeDirect(
    'TECH-SQL-004',
    'SQL',
    'DML vs DDL Commands',
    'Easy',
    'DELETE vs TRUNCATE vs DROP in SQL',
    'Compare `DELETE`, `TRUNCATE`, and `DROP` across rollback safety, triggers, auto-increment counters, and speed.',
    'DELETE removes specific rows matching a WHERE condition, fires row triggers, keeps auto-increment counters unchanged, and can be rolled back inside a transaction. TRUNCATE wipes every single row in a table very fast by dropping its data pages, usually resets auto-increment counters, skips row triggers, and auto-commits in engines like MySQL. DROP permanently removes the entire table including its rows, columns, indexes, and permissions.',
    'Clearing a temporary staging table after an import uses TRUNCATE, whereas removing one student account uses DELETE with a WHERE clause inside a safe transaction.',
    [
      'Never run TRUNCATE on a production table by mistake, as it wipes every row right away.',
      'TRUNCATE is blocked if foreign keys from another table still reference that table.',
      'Always preview rows with SELECT using the same WHERE condition before running DELETE or UPDATE.'
    ],
    ['DELETE vs TRUNCATE vs DROP', 'DDL vs DML', 'Rollback Safety']
  ),
  makeDirect(
    'TECH-SQL-005',
    'SQL',
    'Set Operations',
    'Easy',
    'UNION vs UNION ALL & INTERSECT / EXCEPT',
    'Why is `UNION ALL` dramatically faster than `UNION` when merging two non-overlapping SQL result sets?',
    'Both UNION and UNION ALL stack results from two SELECT queries together. However, UNION also checks the entire combined result to sort and remove duplicate rows, which takes extra CPU and memory. UNION ALL skips duplicate checking completely and simply appends both lists straight out. Whenever you already know the two datasets do not overlap, or duplicates are fine, UNION ALL is much faster.',
    'Combining 2025 student exam logs with 2026 logs uses UNION ALL safely because submission IDs from different years never overlap.',
    [
      'Both SELECT statements must return the same number of columns with matching data types.',
      'The column names in the final output come from the first SELECT query.',
      'Prefer UNION ALL by default unless you truly need duplicates removed.'
    ],
    ['UNION vs UNION ALL', 'Set Operations', 'Query Tuning']
  ),
  makeDirect(
    'TECH-SQL-006',
    'SQL',
    'Subqueries vs CTEs',
    'Medium',
    'CTE (`WITH`) vs Subquery & Recursive CTEs',
    'Why are Common Table Expressions (`WITH`) preferred over deeply nested subqueries, and what problem do **Recursive CTEs** solve?',
    'A CTE, written with the WITH keyword, lets you give a name to a temporary query step right at the top. That makes complex SQL read cleanly step by step instead of hiding logic inside nested parentheses, and you can reuse the named CTE in the main query. A recursive CTE lets a query call itself repeatedly to walk through parent-child trees of unknown depth, such as manager hierarchies or nested folders.',
    'A college dashboard chains CTEs to calculate student totals, group by branch, and then rank the top scorers in easy-to-read blocks.',
    [
      'Always add a depth limit or cycle check in recursive CTEs so bad looping data never hangs forever.',
      'CTEs make long queries much easier for teammates to read and debug.',
      'Use non-correlated subqueries or joins when a subquery does not depend on the outer row.'
    ],
    ['Common Table Expressions', 'Recursive CTE', 'Readability']
  ),
  makeDirect(
    'TECH-SQL-007',
    'SQL',
    'NULL Semantics',
    'Easy',
    'SQL Three-Valued Logic (`NULL` Traps with `=`, `NOT IN`, `COUNT`)',
    'Explain why `col = NULL`, `WHERE id NOT IN (SELECT mgr_id ...)` returning ZERO rows, and `COUNT(*)` vs `COUNT(col)` behave unexpectedly around `NULL`!',
    'In SQL, NULL means unknown, so comparing anything with equals to NULL gives unknown instead of true. Always use IS NULL or IS NOT NULL. Because of this, NOT IN fails dangerously if the subquery contains even one NULL: checking against NULL turns the whole condition unknown and returns zero rows. Use NOT EXISTS instead. Also remember COUNT(*) counts every row, while COUNT(column) and AVG(column) skip NULL values completely.',
    'Querying employees whose ID is NOT IN the manager_id column returns empty because the CEO has a NULL manager_id; switching to NOT EXISTS fixes it instantly.',
    [
      'Never use NOT IN with a subquery that could contain NULL; always use NOT EXISTS.',
      'COUNT(*) includes NULL rows, while COUNT(col) and AVG(col) ignore NULL values.',
      'Use COALESCE(col, 0) when you want missing NULL numbers treated as zero.'
    ],
    ['SQL NULL Traps', 'NOT IN vs NOT EXISTS', 'COALESCE']
  ),
  makeDirect(
    'TECH-SQL-008',
    'SQL',
    'Correlated Subqueries & EXISTS',
    'Medium',
    'IN vs EXISTS & Correlated Subqueries',
    'Compare `IN` vs `EXISTS` in SQL, and explain what a Correlated Subquery is.',
    'A normal subquery runs once by itself and passes a list back to the outer query, like with IN. A correlated subquery refers to a column from the outer row, so conceptually it runs a check for each outer row. EXISTS works especially well with correlated subqueries because it stops immediately as soon as it finds the first matching row, and it handles NULL values safely without the NOT IN bug.',
    'Finding students who submitted at least one coding solution uses EXISTS and stops scanning a student\'s submissions as soon as it spots their very first row.',
    [
      'NOT EXISTS is always safer than NOT IN when columns might be NULL.',
      'Write SELECT 1 inside EXISTS because the returned column values are ignored.',
      'Index the foreign key column used inside the correlated subquery so lookups stay fast.'
    ],
    ['EXISTS vs IN', 'Correlated Subquery', 'Short-Circuiting']
  ),
  makeDirect(
    'TECH-SQL-009',
    'SQL',
    'Conditional Aggregation',
    'Easy',
    'Conditional Aggregation (`COUNT / SUM` with `CASE WHEN` or `FILTER`)',
    'How can you calculate multiple filtered metrics (e.g., total attempts, passed count, and average hard score) per student in a SINGLE SQL table pass?',
    'You can put CASE WHEN directly inside aggregate functions like SUM, COUNT, and AVG to compute several metrics in one single table scan. For example, SUM(CASE WHEN passed THEN 1 ELSE 0 END) counts passed attempts, while AVG(CASE WHEN diff = Hard THEN score END) averages only hard scores. Notice that leaving out ELSE 0 inside AVG keeps non-matching rows as NULL so they are ignored instead of pulling the average down with zeros.',
    'A college admin query prints total, passed, failed, and average hard-question marks for every student in one fast pass instead of four separate queries.',
    [
      'Leave out ELSE 0 inside AVG(CASE WHEN ...) so unmatched rows do not count as zero.',
      'COUNT(CASE WHEN ... THEN 1 END) automatically skips NULL rows too.',
      'One pass with CASE WHEN is much faster than joining the same table multiple times.'
    ],
    ['CASE WHEN Aggregation', 'Pivot SQL', 'Single-Pass Metrics']
  ),
  makeDirect(
    'TECH-SQL-010',
    'SQL',
    'Analytical Offsets',
    'Medium',
    'LAG(), LEAD() & Running Totals With Window Frames',
    'How do `LAG()`, `LEAD()`, and `SUM() OVER (ORDER BY ...)` compute month-over-month growth and cumulative totals without self-joins?',
    'LAG reads a value from an earlier row, and LEAD reads a value from a later row, both inside the same ordered window. That lets you compare a student\'s current test score with their previous test score cleanly without writing a slow self-join. In the same way, SUM(amount) OVER with ORDER BY calculates a running total across rows, like a bank statement balance moving line by line.',
    'A bank passbook query computes each transaction running balance, and a student progress chart computes score improvement since the last mock test using LAG.',
    [
      'Use ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW when you want strict row-by-row running totals.',
      'Pass a default third argument like LAG(score, 1, 0) to handle the very first row cleanly.',
      'Add PARTITION BY student_id so calculations reset separately for each student.'
    ],
    ['LAG & LEAD', 'Running Totals', 'Window Frame ROWS vs RANGE']
  ),
  makeDirect(
    'TECH-SQL-011',
    'SQL',
    'SARGable Queries',
    'Medium',
    'Writing SARGable SQL (Why Functions on Indexed Columns Break Indexes)',
    'Why does `WHERE YEAR(created_at) = 2026` or `WHERE LOWER(email) = "a@b.com"` force a full table scan despite indexing `created_at` and `email`, and how do you rewrite both?',
    'When you wrap an indexed column inside a function like YEAR(created_at) or LOWER(email), the database cannot jump straight into the sorted B+ Tree index because it has to run the function on every row first. Such a condition is called non-SARGable. Rewrite date checks as a clean range, like created_at >= 2026-01-01 AND created_at < 2027-01-01. For email, store emails lowercase on signup or create a functional index on LOWER(email).',
    'Changing a daily college submission filter from DATE(submitted_at) = today to a >= start AND < next day range lets it hit the index and finish in milliseconds.',
    [
      'Never wrap an indexed WHERE column in math, YEAR(), DATE(), or COALESCE().',
      'Use >= start and < next_day for timestamps so you never miss fractions of a second.',
      'Leading wildcards like LIKE %abc also prevent normal B+ Tree index lookups.'
    ],
    ['SARGable SQL', 'Index Scan vs Seq Scan', 'Expression Index']
  ),
  makeDirect(
    'TECH-SQL-012',
    'SQL',
    'Self Joins',
    'Easy',
    'Self-Join Queries (Employee-Manager & Consecutive Matching Rows)',
    'When do you join a table to itself (**Self Join**), and how do table aliases make it work?',
    'A self join connects a table to itself using two different aliases, so SQL treats them like two copies of the same table. This is useful whenever rows in the same table relate to each other, like an employee table where each row stores a manager_id pointing to another employee row. By aliasing one copy as e for employee and the other as m for manager, you can match every employee directly to their manager name or salary.',
    'Listing every employee who earns more than their own manager joins employees e with employees m on e.manager_id = m.id where e.salary > m.salary.',
    [
      'Always use clear aliases like e and m so SQL knows which column belongs to which side.',
      'Use LEFT JOIN if you still want top rows like the CEO whose manager_id is NULL.',
      'For hierarchies deeper than one hop, switch to a recursive CTE.'
    ],
    ['Self Join', 'Hierarchical SQL', 'Table Aliases']
  ),
  makeDirect(
    'TECH-SQL-013',
    'SQL',
    'Upserts',
    'Easy',
    'Idempotent UPSERT (`ON CONFLICT` / `ON DUPLICATE KEY UPDATE`)',
    'How do you perform "insert row if missing, otherwise update existing row" atomically in a single SQL statement without race conditions?',
    'Doing a SELECT first and then choosing INSERT or UPDATE fails when two users hit the app at the same instant. An upsert solves this atomically in one single SQL command backed by a unique or primary key. In PostgreSQL, write INSERT ... ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, or DO NOTHING to skip duplicates. In MySQL, use ON DUPLICATE KEY UPDATE to achieve the same safe behavior.',
    'Re-importing a student roster CSV file with upsert updates changed phone numbers and inserts new students without crashing on duplicate USNs.',
    [
      'An upsert requires a UNIQUE or PRIMARY KEY constraint on the conflict column.',
      'Avoid MySQL REPLACE INTO because it deletes and re-inserts the row, which breaks foreign keys.',
      'Use ON CONFLICT DO NOTHING when you simply want to ignore duplicate event inserts.'
    ],
    ['SQL Upsert', 'ON CONFLICT DO UPDATE', 'Idempotent Writes']
  ),
  makeDirect(
    'TECH-SQL-014',
    'SQL',
    'Top-N Per Group',
    'Medium',
    'Fetching Top-N Rows Per Category Without Losing Ties',
    'Write cleanly in SQL how to get the Top 2 highest-scoring students per engineering branch, and explain why simple `LIMIT 2` fails.',
    'Using plain ORDER BY score DESC LIMIT 2 returns only the top 2 students across the entire college, not 2 from each branch. To get top N per group, use a window function inside a CTE with PARTITION BY branch ORDER BY score DESC. Use DENSE_RANK if you want to keep all students tied for top 2, or ROW_NUMBER if you want strictly 2 rows per branch. Then filter the outer query with WHERE rnk <= 2.',
    'A placement portal displays the top 3 scorers from CSE, ECE, and Mechanical separately in one query using PARTITION BY branch.',
    [
      'Clarify whether tied students should all appear (DENSE_RANK) or stay capped at N rows (ROW_NUMBER).',
      'An index on (branch, score DESC) speeds up sorting within each group.',
      'PostgreSQL also supports LATERAL JOIN for fast indexed top-N lookups per category.'
    ],
    ['Top-N Per Group', 'PARTITION BY', 'LATERAL JOIN']
  ),
  makeDirect(
    'TECH-SQL-015',
    'SQL',
    'SQL Injection Defense',
    'Easy',
    'SQL Injection & Why Parameterized Prepared Statements Stop It Completely',
    'How does SQL Injection happen when concatenating strings, and why do Parameterized Queries (`?` / `$1`) defeat it cleanly?',
    'SQL injection happens when user input is glued straight into an SQL string with plus signs. An attacker can type special SQL characters like quotes and OR 1=1, tricking the database into running their text as real SQL code. Parameterized prepared statements fix this completely by sending the query template and the user values separately. The database treats every parameter strictly as plain data, never as executable SQL commands.',
    'A login form using WHERE email = $1 safely treats an attacker payload as a weird literal email string instead of letting them log in as admin.',
    [
      'Table names, column names, and ORDER BY directions cannot be parameterized; check them against an allowlist.',
      'Always use parameterized queries instead of trying to strip quotes manually.',
      'Give your app database account only the permissions it actually needs.'
    ],
    ['SQL Injection', 'Prepared Statements', 'Dynamic ORDER BY Allowlist']
  ),
  makeDirect(
    'TECH-SQL-016',
    'SQL',
    'JOIN Strategies in Execution Plans',
    'Hard',
    'Nested Loop Join vs Hash Join vs Sort-Merge Join',
    'When reviewing `EXPLAIN ANALYZE`, how do Nested Loop Join, Hash Join, and Merge Join differ?',
    'Databases use three main algorithms to run joins. Nested Loop Join checks each outer row and looks up matching inner rows, which is fastest when the outer set is tiny and the inner key is indexed. Hash Join builds a temporary hash table of the smaller table in RAM and scans the larger table against it in O(N + M) time, great for big unsorted equality joins. Sort-Merge Join walks two already-sorted lists with two pointers, ideal when both sides arrive sorted on the join key.',
    'Joining 30 CSE toppers to an indexed Submissions table picks Nested Loop, while joining half a million students to 2 million logs picks Hash Join.',
    [
      'A Nested Loop over huge outer tables usually signals missing indexes or outdated stats.',
      'Hash Joins only work for equality (=) joins, while Nested Loop can handle ranges like <.',
      'Large Hash Joins can spill onto disk if memory work_mem is too small.'
    ],
    ['Nested Loop Join', 'Hash Join', 'Merge Join', 'EXPLAIN']
  ),
  makeDirect(
    'TECH-SQL-017',
    'SQL',
    'String & Pattern Queries',
    'Easy',
    'LIKE vs ILIKE / Regex & Avoiding Wildcard Full-Scan Traps',
    'How does `LIKE "CS%"` behave completely differently for index performance compared to `LIKE "%CS%"`?',
    'LIKE CS% only has a wildcard at the end, so it asks for strings starting with CS. Because a B+ Tree index stores text in alphabetical order, the database jumps right to the CS section and reads only matching rows quickly. LIKE %CS% puts a wildcard at the front, so matching text could appear anywhere inside any word. The sorted index cannot help with that, forcing a full scan of every row unless you add a trigram or full-text search index.',
    'Searching student USNs starting with 2026CS hits the index immediately, while searching any word inside essay text needs a full-text index.',
    [
      'LIKE is case-sensitive in PostgreSQL (use ILIKE for case-insensitive), while MySQL is often case-insensitive by default.',
      'Remember % matches zero or more characters, while _ matches exactly one character.',
      'Escape user-typed % or _ characters if you want literal text matching.'
    ],
    ['LIKE Prefix Index', 'Leading Wildcard Trap', 'pg_trgm Full-Text']
  ),
  makeDirect(
    'TECH-SQL-018',
    'SQL',
    'Batch Updates with Joins',
    'Easy',
    'Updating Rows Based on Another Table Safely (`UPDATE ... FROM` / `MERGE`)',
    'How do you update rows in `students` cleanly using matched summary totals stored in a `branch_targets` or staging table?',
    'Instead of looping over thousands of students in app code and sending one UPDATE per student, run a single set-based join update. In PostgreSQL, write UPDATE students s SET target = b.min_score FROM branch_targets b WHERE s.branch = b.branch. MySQL uses UPDATE students JOIN branch_targets, and modern SQL also supports MERGE INTO. Updating all rows in one set statement is atomic and dramatically faster.',
    'After a placement cell changes cutoff scores per branch, one UPDATE ... FROM query refreshes eligibility for thousands of students at once.',
    [
      'Always test the exact matching rows with a SELECT query before running the UPDATE.',
      'Make sure each target row matches at most one source row so results stay predictable.',
      'SQL MERGE can update matched rows and insert missing rows in one single statement.'
    ],
    ['Set-Based UPDATE', 'SQL MERGE', 'Batch Update']
  ),
  makeDirect(
    'TECH-SQL-019',
    'SQL',
    'Constraint Enforcement',
    'Easy',
    'CHECK Constraints & Generated Columns vs Application-Only Checks',
    'Why enforce `CHECK (score >= 0 AND score <= total_marks)` inside SQL tables even when your backend controller already validates inputs?',
    'Backend validation only protects requests that come through that one API endpoint. Over time, admin scripts, data migrations, or new services might forget a check and accidentally write bad values like negative wallet balances or marks above 100. Putting a CHECK constraint directly in the database blocks invalid data unconditionally, no matter which app or script runs the write. Generated columns can also calculate derived totals reliably in one place.',
    'A shopping wallet table adds CHECK (balance >= 0) so even a buggy script or race condition can never push a customer balance below zero.',
    [
      'CHECK constraints protect single-row rules; use foreign keys or unique indexes for cross-row rules.',
      'MySQL 8.0.16 and newer enforce CHECK constraints properly.',
      'Catch constraint errors in your backend and turn them into clean user-friendly error messages.'
    ],
    ['CHECK Constraints', 'Generated Columns', 'Defense in Depth']
  ),
  makeDirect(
    'TECH-SQL-020',
    'SQL',
    'Aggregate & GROUP BY Rules',
    'Easy',
    'Why Non-Aggregated Columns Must Appear in `GROUP BY`',
    'Why do standard SQL engines (`ONLY_FULL_GROUP_BY` in MySQL/PostgreSQL) reject `SELECT branch, name, MAX(score) FROM students GROUP BY branch;`?',
    'When you group 500 students into one row per branch, MAX(score) gives one clear highest score. However, there are 500 different student names in that branch, so SQL does not know which name to print. Standard SQL requires every non-aggregated column in SELECT to also appear in GROUP BY so results are unambiguous. If you want the name of the top scorer in each branch, use a ROW_NUMBER window function instead of grouping by branch alone.',
    'To show the topper name and score for each college branch, rank students inside each branch with ROW_NUMBER and pick rank 1.',
    [
      'Adding name to GROUP BY branch, name splits the output back into one row per student.',
      'Use ROW_NUMBER or DISTINCT ON (branch) in PostgreSQL to get the full top-scoring row.',
      'Do not turn off ONLY_FULL_GROUP_BY just to hide the error; fix the query logic.'
    ],
    ['GROUP BY Semantics', 'ONLY_FULL_GROUP_BY', 'Top Row Per Group']
  ),

  // SQL — USE-CASE BASED (10)
  makeTechUseCase(
    'TECH-SQL-021',
    'SQL',
    'Duplicate Detection & Safe Removal',
    'Easy',
    'Finding & Deleting Duplicate Student Emails Keeping Strictly the Oldest Record',
    'An old data import inserted duplicate student accounts with the same email and different IDs before a UNIQUE constraint existed.',
    'Find all duplicates, delete only the newer copies while keeping the earliest row, and stop duplicates forever.',
    'Given a `students(id, email, created_at)` table with duplicate emails, write the exact SQL steps to inspect duplicates, delete newer copies keeping the earliest `id`, and prevent future duplicates.',
    'Uses GROUP BY with HAVING to inspect, ROW_NUMBER to keep only row 1, and adds a UNIQUE index afterward.',
    [
      'Inspect duplicates first using GROUP BY LOWER(TRIM(email)) HAVING COUNT(*) > 1.',
      'Before deleting a duplicate student row, move any child marks or submissions pointing to it onto the oldest surviving ID.',
      'Delete newer copies inside a transaction using a CTE with ROW_NUMBER partitioned by normalized email ordered by created_at and id, deleting rows where rn > 1.',
      'Add a UNIQUE constraint on normalized lowercase email so duplicates can never return.'
    ],
    'First I inspect the duplicates using GROUP BY email HAVING COUNT(*) > 1, and make sure any foreign key records linked to duplicate IDs are repointed to the oldest valid ID. Then inside a safe transaction, I use a ROW_NUMBER window function partitioned by lowercase trimmed email and ordered by created_at and id, keeping only rn = 1 and deleting every row where rn > 1. Finally, I add a UNIQUE constraint on lowercase email to prevent future duplicates.',
    'Cleaning duplicate USN or email signups in a college database uses ROW_NUMBER deletion inside a transaction before locking the email column as unique.',
    [
      'Always check child tables linked by foreign keys before deleting duplicate parent rows.',
      'Preview the exact rows to delete with a SELECT query inside a transaction first.',
      'Add the UNIQUE index right after cleanup so new requests stay safe.'
    ],
    ['SQL Deduplication', 'ROW_NUMBER Delete', 'Unique Constraint']
  ),
  makeTechUseCase(
    'TECH-SQL-022',
    'SQL',
    'Finding Inactive / Missing Entities',
    'Easy',
    'Listing All Registered Students Who Have Never Submitted Any Coding Problem',
    'Placement coordinators need a list of registered CSE students who have zero entries in the coding_submissions table.',
    'Find unmatched parent rows safely without hitting the NOT IN NULL bug.',
    'Write an efficient SQL query to find all students who have NEVER submitted a single solution (handling nullable FKs safely), and explain why `NOT IN` can fail.',
    'Uses NOT EXISTS or LEFT JOIN with IS NULL, explaining why NOT IN breaks around NULL values.',
    [
      'Warn why NOT IN fails: if even one row in coding_submissions has a NULL student_id, NOT IN returns zero students.',
      'Option A: use WHERE NOT EXISTS checking if any submission row matches the student ID.',
      'Option B: use LEFT JOIN coding_submissions ON cs.student_id = st.id and filter WHERE cs.id IS NULL.',
      'To find students with no accepted submissions, put status = ACCEPTED inside NOT EXISTS or the LEFT JOIN ON clause.'
    ],
    'We should avoid NOT IN here because if even one submission has a NULL student_id, SQL three-valued logic causes NOT IN to return zero rows. Both NOT EXISTS and LEFT JOIN where cs.id IS NULL avoid that trap completely and perform fast anti-joins. If we want students who have never passed a problem, we simply add the status check inside NOT EXISTS or inside the LEFT JOIN ON clause instead of WHERE.',
    'Sending reminder emails to college students who registered for a mock test but never attempted it uses NOT EXISTS for accurate results.',
    [
      'NOT EXISTS stops checking a student immediately upon finding their first submission.',
      'Never filter optional right-table columns in WHERE after a LEFT JOIN.',
      'Index student_id in the submissions table so lookups finish fast.'
    ],
    ['SQL Anti-Join', 'NOT EXISTS', 'NULL Safety']
  ),
  makeTechUseCase(
    'TECH-SQL-023',
    'SQL',
    'Overlapping Date Slot Validation',
    'Medium',
    'Checking Interview Room Scheduling Conflicts Directly in SQL',
    'Recruiters book campus interview rooms from start_time to end_time. A new slot from 10:30 to 11:00 must reject an overlapping slot from 10:00 to 10:45, but allow a back-to-back slot from 10:00 to 10:30.',
    'Check time overlap accurately and stop two recruiters from booking the same slot at the exact same second.',
    'How do you query whether a proposed `[newStart, newEnd)` time slot overlaps existing bookings in SQL, and how can PostgreSQL enforce zero double-bookings at the DB layer itself?',
    'Uses existing.start_time < newEnd AND existing.end_time > newStart, plus room row lock or Postgres EXCLUDE constraint.',
    [
      'Use the exact overlap check: WHERE room_id = $room AND start_time < $newEnd AND end_time > $newStart.',
      'Using strict < and > allows back-to-back slots that touch cleanly at 10:30.',
      'Add CHECK (end_time > start_time) on the table so invalid reverse times are blocked.',
      'Lock the room row with FOR UPDATE inside the booking transaction, or use a PostgreSQL EXCLUDE USING gist range constraint to stop race conditions.'
    ],
    'Two half-open time slots overlap only when the existing start is before the new end AND the existing end is after the new start. Using strict less-than and greater-than allows back-to-back interviews like 10:00 to 10:30 followed by 10:30 to 11:00. To stop two recruiters racing at the exact same instant, we lock the room row with SELECT FOR UPDATE inside the transaction, or in PostgreSQL add an EXCLUDE USING gist constraint to block overlaps right inside the database.',
    'Booking college seminar halls or library study rooms uses this exact overlap formula so back-to-back bookings work without double-booking.',
    [
      'Strict < and > allow touching back-to-back slots; <= and >= would wrongly block them.',
      'A UNIQUE(room_id, start_time) constraint alone fails to catch staggered overlaps like 10:00-11:00 and 10:15-10:45.',
      'Always enforce CHECK (end_time > start_time) on booking tables.'
    ],
    ['Interval Overlap SQL', 'GIST Exclusion', 'Race Condition Lock']
  ),
  makeTechUseCase(
    'TECH-SQL-024',
    'SQL',
    'Consecutive Streak Calculation',
    'Hard',
    'Calculating Each Student Longest Daily Login / Practice Streak in SQL',
    'An activity table logs every day a student solved a problem, sometimes multiple times on the same day. Analytics needs each student longest streak of consecutive days.',
    'Group unbroken streaks of consecutive dates using pure SQL.',
    'How do you compute the longest consecutive-day activity streak for every student using pure SQL (**Gaps and Islands** problem)?',
    'Solves Gaps and Islands using DISTINCT dates plus subtracting ROW_NUMBER() from the date to form streak groups.',
    [
      'First deduplicate multiple entries on the same day using SELECT DISTINCT student_id, DATE(active_at).',
      'Assign a sequential ROW_NUMBER per student ordered by date.',
      'Subtract that row number of days from each date: consecutive dates shift back to the exact same group date, while a gap jumps to a new date.',
      'Group by student and group date to count each streak length, then take the MAX length per student.'
    ],
    'This is the classic Gaps and Islands SQL pattern. First, we deduplicate to one row per student per day so solving five problems in one day counts as one day. Next, we assign ROW_NUMBER ordered by date for each student and subtract that row number from the date. Because both date and row number go up by 1 on consecutive days, their difference stays identical across an unbroken streak. Grouping by student and that difference gives every streak length, and MAX finds the longest one.',
    'A coding practice app or study portal calculates each student longest daily login streak straight inside SQL without looping over rows in backend code.',
    [
      'Always deduplicate same-day events first or row numbers will shift inside a single day.',
      'The exact same id minus ROW_NUMBER trick works for consecutive integer sequences too.',
      'Remember date subtraction syntax varies slightly across PostgreSQL, MySQL, and SQL Server.'
    ],
    ['Gaps and Islands', 'Streak SQL', 'Window Functions']
  ),
  makeTechUseCase(
    'TECH-SQL-025',
    'SQL',
    'Hierarchical Org/Category Tree',
    'Medium',
    'Querying All Nested Sub-Topics & Managers Under a Root Node Using Recursive CTE',
    'A syllabus table stores categories with id, name, and parent_id spanning many unknown depth levels. Regular self-joins fail once the depth grows.',
    'Fetch a parent topic and all nested child topics at any depth in one SQL query.',
    'Given a self-referencing `categories(id, name, parent_id)` table of unknown depth, how do you retrieve a parent node and all its descendants cleanly in one query?',
    'Uses WITH RECURSIVE with an anchor query, UNION ALL recursive step, and depth or cycle guard.',
    [
      'Write the anchor SELECT to pick the starting root category with depth 0.',
      'Join back to categories using UNION ALL where child.parent_id equals tree.id, adding 1 to depth.',
      'Add a safety check like depth < 20 or a visited path check so accidental circular links never loop forever.',
      'Mention Materialized Path strings as a faster option for read-heavy trees that rarely change.'
    ],
    'Regular self-joins work only for a fixed number of levels. With a recursive CTE, we write an anchor SELECT that grabs the starting topic at depth 0, followed by UNION ALL joining each child whose parent_id matches the current rows. Adding a depth limit or visited path check stops accidental cycles in bad data from causing infinite recursion. This fetches the entire subtree cleanly in one database call.',
    'A shopping app category menu from Electronics to Laptops to Gaming Laptops fetches all nested subcategories in one query using WITH RECURSIVE.',
    [
      'Use UNION ALL instead of UNION inside recursive CTEs for faster performance.',
      'Always include a depth cap or path cycle check as safety protection.',
      'For huge static trees, storing a path like /1/4/9/ makes subtree queries even simpler.'
    ],
    ['WITH RECURSIVE', 'Tree Traversal', 'Cycle Guard']
  ),
  makeTechUseCase(
    'TECH-SQL-026',
    'SQL',
    'Fixing Slow Pagination Count',
    'Medium',
    'Eliminating Slow `SELECT COUNT(*)` Bottlenecks on 5-Million-Row Search Pages',
    'Showing an exact Total Results count on a filtered search page forces a slow SELECT COUNT(*) scan alongside fetching 20 rows, doubling page load time past 2 seconds.',
    'Keep pagination fast without running an expensive exact count on every page click.',
    'Why is `SELECT COUNT(*)` slow on huge filtered tables in PostgreSQL/InnoDB, and how do you eliminate full-count pauses on paginated endpoints?',
    'Explains why MVCC makes exact counts slow and uses LIMIT + 1 lookahead, cursor pagination, or approximate/cached counts.',
    [
      'Explain why exact COUNT(*) is slow: in MVCC engines like PostgreSQL and InnoDB, the database must check visibility on every matching row.',
      'Fetch LIMIT + 1 rows (21 rows for a page of 20). If 21 come back, set hasNext = true and return the first 20 with no COUNT query at all.',
      'For huge catalogs, show approximate counts or cap exact counts at 10,000+.',
      'Cache popular filter counts in Redis for a short time instead of recounting on every click.'
    ],
    'In MVCC databases like PostgreSQL and MySQL InnoDB, each row has visibility rules, so the database cannot just read one magic counter for exact COUNT(*). Counting millions of filtered rows is much slower than fetching 20 rows. Switching to LIMIT 21 lets us check if a next page exists for practically zero extra cost. For display totals on giant tables, we can cache counts in Redis or show capped labels like 10,000+ results.',
    'Large shopping and search apps show a simple Next button or say 10,000+ results instead of counting millions of rows on every single page click.',
    [
      'MVCC visibility checks force exact COUNT(*) to scan matching rows.',
      'Fetching limit + 1 detects whether a next page exists almost for free.',
      'Cache common category totals briefly when users still want a rough count.'
    ],
    ['COUNT(*) Cost', 'LIMIT + 1 Lookahead', 'MVCC Visibility']
  ),
  makeTechUseCase(
    'TECH-SQL-027',
    'SQL',
    'Rolling 7-Day Window Metrics',
    'Medium',
    'Computing 7-Day Rolling Average Exam Accuracy Without Missing Zero-Test Days',
    'A trend chart wants a 7-day rolling average score. Using ROWS BETWEEN 6 PRECEDING counts 7 rows instead of 7 calendar days whenever a student skips a few days.',
    'Compute accurate calendar 7-day averages even across days with no submissions.',
    'How does `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` silently go wrong on daily activity charts when some days have zero rows, and how do you fix it?',
    'Contrasts physical ROWS vs calendar RANGE, and uses generate_series plus LEFT JOIN for missing dates.',
    [
      'Point out the bug: if a student skips Tuesday and Wednesday, ROWS BETWEEN 6 PRECEDING grabs data from older weeks instead of the last 7 calendar days.',
      'Fix A: use RANGE BETWEEN INTERVAL 6 days PRECEDING AND CURRENT ROW so SQL measures real calendar days.',
      'Fix B: generate every date in the range using generate_series or a date CTE, LEFT JOIN daily totals onto it, and then compute the 7-day rolling window.',
      'Decide clearly whether skipped days should be NULL (skipped by AVG) or 0.'
    ],
    'ROWS BETWEEN 6 PRECEDING simply counts the last 6 existing rows, so if a student takes a few days off, the window stretches far past 7 calendar days. To calculate a true calendar 7-day average, use RANGE BETWEEN INTERVAL 6 days PRECEDING AND CURRENT ROW in PostgreSQL, or build a full calendar list with generate_series and LEFT JOIN the student daily scores onto it. That keeps every empty day visible cleanly on the chart.',
    'A college dashboard plotting a 7-day practice average uses a continuous date list so skipped weekend days never distort the chart timeline.',
    [
      'ROWS counts physical rows; RANGE measures actual date or value distance.',
      'A continuous date list with LEFT JOIN fixes gaps on almost every trend chart.',
      'Use NULL for skipped days in averages, and 0 for skipped days in total counts.'
    ],
    ['ROWS vs RANGE', 'generate_series', 'Rolling Average SQL']
  ),
  makeTechUseCase(
    'TECH-SQL-028',
    'SQL',
    'Fixing Slow Correlated Count Query',
    'Easy',
    'Rewriting an O(N²) Correlated Subquery Inside `SELECT` Into a Fast Aggregated `LEFT JOIN`',
    'A slow query fetches every branch plus its test count and max score using two correlated subqueries inside SELECT, taking 6 seconds.',
    'Rewrite repeated correlated subqueries into one grouped join scan.',
    'Why do correlated scalar subqueries inside `SELECT` hurt performance, and how do you rewrite them cleanly?',
    'Replaces multiple correlated subqueries with one grouped CTE attached by LEFT JOIN and COALESCE.',
    [
      'Explain why correlated subqueries inside SELECT are slow: they scan results repeatedly for every outer row and fetch only one metric each.',
      'Group results once inside a CTE calculating both COUNT and MAX per branch in a single scan.',
      'LEFT JOIN that stats CTE onto the branches table and wrap the count in COALESCE(s.cnt, 0) so empty branches show zero.'
    ],
    'Putting multiple correlated subqueries inside SELECT forces the database to keep re-scanning the results table for every single branch, and each subquery can return only one value. Rewriting it with one grouped CTE calculates COUNT, MAX, and any other metrics in a single scan. Joining that CTE onto branches with LEFT JOIN and COALESCE keeps empty branches showing zero while running much faster.',
    'A placement portal summary listing every department with total attempts and top score runs 10x faster using one grouped CTE and LEFT JOIN.',
    [
      'Use LEFT JOIN plus COALESCE(cnt, 0) so branches with zero attempts still appear cleanly.',
      'Apply non-aggregate filters in WHERE before grouping.',
      'An index on results(branch, score) can help the grouped CTE scan even faster.'
    ],
    ['Scalar Subquery Refactor', 'Aggregated CTE', 'COALESCE']
  ),
  makeTechUseCase(
    'TECH-SQL-029',
    'SQL',
    'Case-Insensitive Login & Email Collisions',
    'Easy',
    'Why `Rahul@Student.edu` Created a Duplicate Account Alongside `rahul@student.edu` in PostgreSQL',
    'In PostgreSQL, text matching is case-sensitive by default. A student who signed up with rahul@student.edu registered again with Rahul@Student.edu and got a second account.',
    'Enforce case-insensitive unique emails in both SQL and backend code.',
    'Why did PostgreSQL let `Rahul@Test.edu` and `rahul@test.edu` both register under a normal `UNIQUE(email)` constraint, and how do you fix this in SQL?',
    'Uses a functional unique index on LOWER(email) (or CITEXT) plus normalizing emails in backend code.',
    [
      'Explain the difference: MySQL often defaults to case-insensitive comparisons, while PostgreSQL UNIQUE(email) treats A and a as different characters.',
      'Clean up any existing mixed-case duplicates first, then create a unique index on LOWER(email).',
      'Trim whitespace and convert emails to lowercase in the backend during both signup and login.'
    ],
    'Unlike MySQL default case-insensitive settings, PostgreSQL compares text case-sensitively by default. That means a plain UNIQUE(email) lets rahul and Rahul both register. After cleaning up existing duplicates, we create a functional unique index on LOWER(email), or use CITEXT, so PostgreSQL blocks case-variant duplicates at the database level. We also trim and lowercase emails in our backend before every signup and login query.',
    'Every college portal or shopping app normalizes emails to lowercase and adds a case-insensitive unique index so students never accidentally create two accounts.',
    [
      'A normal UNIQUE(email) index does not stop uppercase duplicates in PostgreSQL.',
      'Check for mixed-case duplicates before adding the new unique index.',
      'Always trim accidental leading or trailing spaces on emails too.'
    ],
    ['Case-Insensitive Unique Index', 'Postgres Collations', 'Auth Hygiene']
  ),
  makeTechUseCase(
    'TECH-SQL-030',
    'SQL',
    'Data Swapping & Conditional Pivot',
    'Easy',
    'Generating a Multi-Column Branch-by-Difficulty Question Matrix in One SQL Query',
    'An admin report wants one row per subject with separate columns for Easy count, Medium count, Hard count, and Total instead of many narrow rows.',
    'Pivot tall grouped rows into neat horizontal summary columns using standard SQL.',
    'How do you transform tall grouped SQL rows `(subject, difficulty, count)` into horizontal pivot columns `(subject, easy_cnt, medium_cnt, hard_cnt, total)` without vendor-specific syntax?',
    'Uses portable ANSI SQL SUM(CASE WHEN ...) conditional aggregation grouped by category.',
    [
      'Use SUM(CASE WHEN difficulty = Easy THEN 1 ELSE 0 END) for each column, plus COUNT(*) for total, grouped by category.',
      'Mention PostgreSQL shorthand COUNT(*) FILTER (WHERE difficulty = Easy) as an easy-to-read option.',
      'Explain that conditional SUM(CASE WHEN) works across PostgreSQL, MySQL, SQLite, Oracle, and SQL Server without special PIVOT syntax.'
    ],
    'You can pivot rows into columns cleanly in standard SQL using conditional aggregation inside one single scan. Group by subject category and add one SUM(CASE WHEN difficulty = ... THEN 1 ELSE 0 END) expression each for Easy, Medium, and Hard, plus COUNT(*) for the total. Unlike vendor-specific PIVOT commands, this pattern works identically across PostgreSQL, MySQL, and SQLite.',
    'An exam portal admin dashboard shows each subject question bank broken into Easy, Medium, Hard, and Total columns with one portable query.',
    [
      'The same pattern works for summing amounts, like paid versus pending fee totals.',
      'Add ORDER BY category so dashboard rows always appear in the same order.',
      'COUNT(CASE WHEN ... THEN 1 END) works too because COUNT skips NULL values.'
    ],
    ['SQL Pivot', 'Conditional Aggregation', 'ANSI Portable SQL']
  )
];
