export interface FlashcardItem {
  id: number;
  subject: 'Python' | 'SQL' | 'DSA' | 'Java' | 'OS & CN' | 'AI' | 'Mathematics' | string;
  front: string;
  back: string;
}

export const FLASHCARD_SUBJECTS = [
  'All Subjects',
  'Python',
  'SQL',
  'DSA',
  'Java',
  'OS & CN',
  'AI',
  'Mathematics',
] as const;

export const FLASHCARD_DECK: FlashcardItem[] = [
  // Python (8 cards)
  {
    id: 1001,
    subject: 'Python',
    front: 'List vs Tuple in Python: what are the key differences?',
    back: 'Lists (`[]`) are mutable, slightly slower, and unhashable. Tuples (`()`) are immutable, faster, memory-efficient, and hashable if all elements are hashable (usable as dict keys).',
  },
  {
    id: 1002,
    subject: 'Python',
    front: 'What is a Python Decorator and how is it written?',
    back: 'A decorator is a higher-order function that wraps another function to extend its behavior without modifying its source.\n\nExample:\ndef log(fn):\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return wrapper',
  },
  {
    id: 1003,
    subject: 'Python',
    front: 'How do Generators (`yield`) differ from regular functions?',
    back: 'Generators pause execution at `yield` and resume state lazily on `next()`, producing values one at a time in `O(1)` memory instead of building a full list.',
  },
  {
    id: 1004,
    subject: 'Python',
    front: 'What is the Global Interpreter Lock (GIL)?',
    back: 'The GIL is a mutex in CPython that allows only one thread to execute Python bytecode at a time, limiting CPU-bound multithreading (use `multiprocessing` for CPU parallelism).',
  },
  {
    id: 1005,
    subject: 'Python',
    front: 'Shallow Copy vs Deep Copy (`copy.copy` vs `copy.deepcopy`)?',
    back: 'Shallow copy creates a new outer container but shares references to nested objects. Deep copy recursively clones all nested objects so mutations are completely isolated.',
  },
  {
    id: 1006,
    subject: 'Python',
    front: 'What is the difference between `is` and `==`?',
    back: '`==` checks value equality (`__eq__`), while `is` checks object identity in memory (`id(a) == id(b)`). Always use `is None` when checking for `None`.',
  },
  {
    id: 1007,
    subject: 'Python',
    front: 'Why are mutable default arguments dangerous in Python?',
    back: 'Default arguments are evaluated once at function definition time. `def f(x=[]):` shares the same list across calls. Use `def f(x=None): x = [] if x is None else x`.',
  },
  {
    id: 1008,
    subject: 'Python',
    front: 'Write a List Comprehension for squares of even numbers from 1 to 10.',
    back: '`evens_sq = [x ** 2 for x in range(1, 11) if x % 2 == 0]`\n\nOutput: `[4, 16, 36, 64, 100]`',
  },

  // SQL (8 cards)
  {
    id: 2001,
    subject: 'SQL',
    front: 'What do the ACID properties stand for in DBMS?',
    back: 'Atomicity (all-or-nothing), Consistency (valid state transitions), Isolation (concurrent transactions do not interfere), Durability (committed data survives crashes).',
  },
  {
    id: 2002,
    subject: 'SQL',
    front: 'Summarize Normalization: 1NF, 2NF, 3NF, and BCNF.',
    back: '1NF: Atomic values, no repeating groups.\n2NF: 1NF + no partial dependency on a composite key.\n3NF: 2NF + no transitive dependency.\nBCNF: Every determinant is a candidate key.',
  },
  {
    id: 2003,
    subject: 'SQL',
    front: 'INNER JOIN vs LEFT JOIN vs RIGHT JOIN?',
    back: 'INNER JOIN returns only matching rows in both tables. LEFT JOIN returns all left rows + matching right rows (NULL if none). RIGHT JOIN returns all right rows + matching left rows.',
  },
  {
    id: 2004,
    subject: 'SQL',
    front: 'Difference between `WHERE` and `HAVING` in SQL?',
    back: '`WHERE` filters individual rows before `GROUP BY` and cannot use aggregate functions. `HAVING` filters grouped rows after `GROUP BY` and can use `COUNT()`, `AVG()`, `SUM()`.',
  },
  {
    id: 2005,
    subject: 'SQL',
    front: 'Primary Key vs Foreign Key?',
    back: 'Primary Key uniquely identifies each row in a table (UNIQUE + NOT NULL). Foreign Key references a Primary Key in another table to enforce referential integrity.',
  },
  {
    id: 2006,
    subject: 'SQL',
    front: 'Clustered Index vs Non-Clustered Index?',
    back: 'Clustered index sorts and stores the actual table rows physically (max 1 per table). Non-clustered index stores a separate B-tree structure with pointers to table rows.',
  },
  {
    id: 2007,
    subject: 'SQL',
    front: '`DELETE` vs `TRUNCATE` vs `DROP`?',
    back: '`DELETE` removes rows (DML, supports `WHERE`, rollbackable). `TRUNCATE` removes all rows quickly (DDL, resets identity). `DROP` removes the entire table structure.',
  },
  {
    id: 2008,
    subject: 'SQL',
    front: 'Write a SQL query to find the 2nd highest salary.',
    back: '`SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);`',
  },

  // DSA (8 cards)
  {
    id: 3001,
    subject: 'DSA',
    front: 'Time & Space Complexity of Binary Search?',
    back: 'Time: `O(log n)` worst/average, `O(1)` best.\nSpace: `O(1)` iterative, `O(log n)` recursive.\nRequires a sorted array.',
  },
  {
    id: 3002,
    subject: 'DSA',
    front: 'Stack vs Queue: ordering and primary operations?',
    back: 'Stack is LIFO (Last-In, First-Out): `push`, `pop`, `peek` in `O(1)`. Queue is FIFO (First-In, First-Out): `enqueue`, `dequeue` in `O(1)`.',
  },
  {
    id: 3003,
    subject: 'DSA',
    front: 'How do Hash Maps handle collisions?',
    back: '1. Separate Chaining (linked list/tree per bucket).\n2. Open Addressing (Linear Probing, Quadratic Probing, Double Hashing).\nAverage lookup: `O(1)`, worst-case: `O(n)`.',
  },
  {
    id: 3004,
    subject: 'DSA',
    front: 'BFS vs DFS: data structures and best use cases?',
    back: 'BFS uses a Queue—finds shortest path in unweighted graphs and level-order traversal. DFS uses a Stack/Recursion—used for cycle detection, topological sort, and backtracking.',
  },
  {
    id: 3005,
    subject: 'DSA',
    front: 'When should you apply Dynamic Programming (DP)?',
    back: 'When a problem has:\n1. Overlapping Subproblems\n2. Optimal Substructure\nSolve via Memoization (Top-Down) or Tabulation (Bottom-Up).',
  },
  {
    id: 3006,
    subject: 'DSA',
    front: 'Merge Sort vs Quick Sort?',
    back: 'Merge Sort: guaranteed `O(n log n)` time, stable, `O(n)` extra space. Quick Sort: `O(n log n)` average, `O(n^2)` worst-case, in-place `O(log n)` stack, not stable.',
  },
  {
    id: 3007,
    subject: 'DSA',
    front: 'What is the Two-Pointer technique used for?',
    back: 'Reduces nested `O(n^2)` loops to `O(n)` time and `O(1)` space on sorted arrays or linked lists (e.g., Pair Sum, Container With Most Water, Cycle Detection).',
  },
  {
    id: 3008,
    subject: 'DSA',
    front: 'Min-Heap vs Binary Search Tree (BST)?',
    back: 'Min-Heap gives `O(1)` access to minimum and `O(log n)` insert/extract-min (array-backed). BST maintains full sorted order with `O(log n)` average search/insert/delete.',
  },

  // Java (8 cards)
  {
    id: 4001,
    subject: 'Java',
    front: 'JDK vs JRE vs JVM?',
    back: 'JVM executes Java bytecode. JRE = JVM + standard libraries to run Java apps. JDK = JRE + compiler (`javac`) and developer tools.',
  },
  {
    id: 4002,
    subject: 'Java',
    front: 'Method Overloading vs Method Overriding?',
    back: 'Overloading (compile-time polymorphism): same method name, different parameter list in the same class. Overriding (runtime polymorphism): subclass redefines a parent method with the same signature.',
  },
  {
    id: 4003,
    subject: 'Java',
    front: 'Interface vs Abstract Class in Java?',
    back: 'Interfaces support multiple inheritance (`implements`), have `public abstract`/`default` methods, and no instance state. Abstract classes (`extends`) can have constructors and instance fields.',
  },
  {
    id: 4004,
    subject: 'Java',
    front: 'Checked vs Unchecked Exceptions in Java?',
    back: 'Checked exceptions (`IOException`, `SQLException`) must be caught or declared with `throws` at compile time. Unchecked exceptions (`NullPointerException`, `ArithmeticException`) extend `RuntimeException`.',
  },
  {
    id: 4005,
    subject: 'Java',
    front: '`String` vs `StringBuilder` vs `StringBuffer`?',
    back: '`String` is immutable. `StringBuilder` is mutable and fast (not thread-safe). `StringBuffer` is mutable and synchronized (thread-safe).',
  },
  {
    id: 4006,
    subject: 'Java',
    front: '`ArrayList` vs `LinkedList` in Java Collections?',
    back: '`ArrayList` uses a dynamic array (`O(1)` random access, slower middle insert). `LinkedList` uses a doubly-linked list (`O(1)` head/tail insert, `O(n)` index access).',
  },
  {
    id: 4007,
    subject: 'Java',
    front: 'What is `final`, `finally`, and `finalize()`?',
    back: '`final` prevents reassignment/overriding/inheritance. `finally` always runs after `try/catch`. `finalize()` was a deprecated GC hook.',
  },
  {
    id: 4008,
    subject: 'Java',
    front: 'How does `HashMap` work internally in Java?',
    back: 'Uses `hashCode()` to pick a bucket and `equals()` to match keys. In Java 8+, buckets with >8 colliding nodes convert from a linked list to a balanced Red-Black Tree (`O(log n)`).',
  },

  // OS & CN (8 cards)
  {
    id: 5001,
    subject: 'OS & CN',
    front: 'What are the 4 Coffman conditions for Deadlock?',
    back: '1. Mutual Exclusion\n2. Hold and Wait\n3. No Preemption\n4. Circular Wait\nBreaking any one condition prevents deadlock.',
  },
  {
    id: 5002,
    subject: 'OS & CN',
    front: 'Process vs Thread?',
    back: 'A Process has its own isolated memory space and PCB. Threads share the same process heap/code/files, making context switching much lighter.',
  },
  {
    id: 5003,
    subject: 'OS & CN',
    front: 'Paging vs Segmentation in Memory Management?',
    back: 'Paging divides memory into fixed-size pages/frames (eliminates external fragmentation). Segmentation divides memory into variable-size logical units (code, stack, heap).',
  },
  {
    id: 5004,
    subject: 'OS & CN',
    front: 'TCP vs UDP?',
    back: 'TCP is connection-oriented, reliable, ordered (3-way handshake, retransmissions). UDP is connectionless, faster, lower overhead—used for streaming, DNS, and gaming.',
  },
  {
    id: 5005,
    subject: 'OS & CN',
    front: 'List the 7 layers of the OSI Model (bottom to top).',
    back: '1. Physical\n2. Data Link\n3. Network\n4. Transport\n5. Session\n6. Presentation\n7. Application',
  },
  {
    id: 5006,
    subject: 'OS & CN',
    front: 'HTTP vs HTTPS?',
    back: 'HTTPS = HTTP over TLS/SSL. It encrypts data in transit, verifies server identity via certificates, and prevents tampering.',
  },
  {
    id: 5007,
    subject: 'OS & CN',
    front: 'What is Virtual Memory and Thrashing?',
    back: 'Virtual memory uses disk swap space to extend RAM via page tables. Thrashing occurs when the OS spends more time swapping pages in/out than executing instructions.',
  },
  {
    id: 5008,
    subject: 'OS & CN',
    front: 'What does DNS do?',
    back: 'Domain Name System translates human-readable domain names (e.g., `example.com`) into IP addresses (`93.184.216.34`) over UDP/TCP port 53.',
  },

  // AI (8 cards)
  {
    id: 6001,
    subject: 'AI',
    front: 'Supervised vs Unsupervised Learning?',
    back: 'Supervised learning trains on labeled `(X, y)` pairs (classification, regression). Unsupervised learning finds hidden patterns in unlabeled data (clustering, PCA).',
  },
  {
    id: 6002,
    subject: 'AI',
    front: 'Overfitting vs Underfitting?',
    back: 'Overfitting: low training error, high test error (high variance)—fix with regularization, dropout, or more data. Underfitting: high error on both (high bias)—use a richer model.',
  },
  {
    id: 6003,
    subject: 'AI',
    front: 'What is Gradient Descent?',
    back: 'An optimization algorithm that updates model weights iteratively in the opposite direction of the loss gradient: `w = w - lr * dL/dw`.',
  },
  {
    id: 6004,
    subject: 'AI',
    front: 'What is Self-Attention in Transformers?',
    back: 'Computes `softmax((Q * K^T) / sqrt(d_k)) * V`, allowing each token to weigh the relevance of every other token in parallel.',
  },
  {
    id: 6005,
    subject: 'AI',
    front: 'Precision vs Recall vs F1-Score?',
    back: 'Precision = `TP / (TP + FP)` (accuracy of positive predictions). Recall = `TP / (TP + FN)` (coverage of actual positives). F1 = harmonic mean of Precision & Recall.',
  },
  {
    id: 6006,
    subject: 'AI',
    front: 'Why do Neural Networks need non-linear Activation Functions?',
    back: 'Without non-linearities (`ReLU`, `GELU`, `Sigmoid`), stacked linear layers collapse into a single linear transformation and cannot learn complex patterns.',
  },
  {
    id: 6007,
    subject: 'AI',
    front: 'What is Tokenization in LLMs?',
    back: 'Splits raw text into subword units (e.g., BPE) mapped to integer IDs before embedding lookup.',
  },
  {
    id: 6008,
    subject: 'AI',
    front: 'What is Temperature in LLM sampling?',
    back: 'Scales logits before softmax: low temperature (`0.1–0.3`) yields deterministic, factual outputs; higher temperature (`0.8+`) increases creativity/randomness.',
  },

  // Mathematics (8 cards)
  {
    id: 7001,
    subject: 'Mathematics',
    front: 'Quadratic Formula & Discriminant (`ax^2 + bx + c = 0`)?',
    back: '`x = (-b ± sqrt(b^2 - 4ac)) / (2a)`\nDiscriminant `D = b^2 - 4ac`: `D > 0` (2 real roots), `D = 0` (1 repeated root), `D < 0` (complex roots).',
  },
  {
    id: 7002,
    subject: 'Mathematics',
    front: 'Permutations (`nPr`) vs Combinations (`nCr`)?',
    back: 'Permutation (order matters): `nPr = n! / (n - r)!`\nCombination (order does not matter): `nCr = n! / (r! * (n - r)!)`',
  },
  {
    id: 7003,
    subject: 'Mathematics',
    front: 'Conditional Probability (`P(A | B)`) & Bayes Theorem?',
    back: '`P(A | B) = P(A ∩ B) / P(B)`\nBayes: `P(A | B) = (P(B | A) * P(A)) / P(B)`',
  },
  {
    id: 7004,
    subject: 'Mathematics',
    front: 'Time & Work: If A takes `x` days and B takes `y` days, together?',
    back: 'Combined 1-day work = `1/x + 1/y = (x + y) / (xy)`.\nTotal days together = `(x * y) / (x + y)`.',
  },
  {
    id: 7005,
    subject: 'Mathematics',
    front: 'Successive Percentage Change (`+a%` then `+b%`)?',
    back: 'Net percentage change = `a + b + (a * b) / 100`%.\nExample: `+20%` then `-20%` = `20 - 20 - 4 = -4%`.',
  },
  {
    id: 7006,
    subject: 'Mathematics',
    front: 'Average Speed for equal distances at speeds `u` and `v`?',
    back: 'Harmonic mean: `Avg Speed = (2 * u * v) / (u + v)`.',
  },
  {
    id: 7007,
    subject: 'Mathematics',
    front: 'Sum of first `n` natural numbers & squares?',
    back: 'Sum `1..n = n(n + 1) / 2`\nSum of squares `1^2..n^2 = n(n + 1)(2n + 1) / 6`',
  },
  {
    id: 7008,
    subject: 'Mathematics',
    front: 'Simple Interest vs Compound Interest?',
    back: 'SI = `(P * R * T) / 100`\nCI Amount = `P * (1 + R / 100)^T`',
  },
];
