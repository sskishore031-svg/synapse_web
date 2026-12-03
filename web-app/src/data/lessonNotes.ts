export interface PracticeCheckItem {
  id: number;
  question_number?: number;
  question: string;
  options: Record<string, string>;
  correct_option: string;
  explanation: string;
}

export interface LessonData {
  chapter_id?: number;
  subject_id?: number | string;
  subject_name?: string;
  title?: string;
  summary?: string;
  estimated_minutes?: number;
  part1_title?: string;
  part1?: string;
  part2_title?: string;
  part2?: string;
  syllabus?: string[];
  core_formulas?: string[];
  exam_tip?: string;
  practice_checks?: PracticeCheckItem[];
}

export const LESSON_NOTES_BY_CHAPTER: Record<number, LessonData> = {
    "10403":  {
                  "core_formulas":  [
                                        "Displacement = sqrt((Î”x)^2 + (Î”y)^2) via Pythagorean Theorem",
                                        "Standard Cube Sequences: 0, 6, 24, 60, 120, 210, 336 (Formula: n^3 - n)",
                                        "Generation Hierarchy: Grandparents (+2) -\u003e Parents (+1) -\u003e Siblings/Self (0) -\u003e Children (-1)"
                                    ],
                  "syllabus":  [
                                   "Number Series Patterns: Arithmetic, Geometric, and Interleaved Series",
                                   "Power and Difference Series: n^2 Â± 1, n^3 Â± n, and Fibonacci Patterns",
                                   "Blood Relations: Generation Trees, Symbols, and Decoded Relations",
                                   "Direction Sense Tests: Compass Cardinal Points and Pythagoras Displacements"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nCracking a number series is like being a detective uncovering the rhythmic beat of a song:\nIf the rhythm isn\u0027t obvious at first glance, peel the outer layer by subtracting adjacent numbers (**First Differences**). If the beat is still disguised, subtract those differences again (**Second Differences**)! Behind every sequence lies an underlying mathematical pulse ($+3$, $\\times 2$, or $n^2$).\n\n### âš¡ Core Rule \u0026 Syntax\nWhen analyzing a number series:\n1. **Slow Growth:** Addition or subtraction (e.g. $+3, +5, +7$).\n2. **Rapid Growth:** Multiplication or powers (e.g. $\\times 2 + 1$, $n^2 + 1$, $n^3 - n$).\n3. **Fluctuating (Up and Down):** Interleaved series (odd positions follow Pattern 1; even positions follow Pattern 2).\n\n*Key Sequence Signature:*\n$$2, 9, 28, 65, 126, 217 \\implies n^3 + 1 \\quad (1^3+1, 2^3+1, 3^3+1, 4^3+1, 5^3+1, 6^3+1)$$\n\n### ðŸŽ¯ Placement Interview Tip\n**Blood Relations Strategy:**\nAlways draw a quick Family Tree using standard symbols:\n- `+` for Male, `-` for Female.\n- Horizontal line `A â€” B` for Husband \u0026 Wife; dotted line `A ... B` for Siblings.\n- Vertical line for generational parent-child step. Never assume gender based on a name unless specified!",
                  "chapter_id":  10403,
                  "title":  "Logical: Number Series, Sequences \u0026 Puzzles",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  104031,
                                              "question_number":  1,
                                              "question":  "What is the next number in the sequence: 2, 5, 10, 17, 26, ___?",
                                              "options":  {
                                                              "A":  "35",
                                                              "B":  "37",
                                                              "C":  "39",
                                                              "D":  "41"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Pattern is n^2 + 1: 1^2+1=2, 2^2+1=5, 3^2+1=10, 4^2+1=17, 5^2+1=26, so 6^2+1=37."
                                          },
                                          {
                                              "id":  104032,
                                              "question_number":  2,
                                              "question":  "Find the missing number in the sequence: 6, 24, 60, 120, 210, ___?",
                                              "options":  {
                                                              "A":  "300",
                                                              "B":  "336",
                                                              "C":  "343",
                                                              "D":  "360"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Pattern is n^3 - n: 2^3-2=6, 3^3-3=24, 4^3-4=60, 5^3-5=120, 6^3-6=210. Next is 7^3-7 = 343 - 7 = 336."
                                          }
                                      ],
                  "summary":  "Master pattern recognition in number sequences, difference series, cubes/squares, blood relations, and spatial direction tests.",
                  "exam_tip":  "Placement Tip: When you see alternating increases and decreases (e.g. 3, 10, 6, 15, 9, 20), immediately split into two interleaved alternating sequences.",
                  "subject_id":  104,
                  "subject_name":  "Aptitude \u0026 Interview Prep",
                  "part2":  "* **High-Frequency Power Signatures:**\n  - $n^2 - 1$: $0, 3, 8, 15, 24, 35, 48$\n  - $n^2 + 1$: $2, 5, 10, 17, 26, 37, 50$\n  - $n^3 - n$: $0, 6, 24, 60, 120, 210, 336$\n  - $n^3 + 1$: $2, 9, 28, 65, 126, 217$\n* **Direction Sense Rules:**\n  - 8-point compass: North (Up), South (Down), East (Right), West (Left).\n  - Turning Right from North = East. Turning Left from North = West.\n  - Shortest distance from origin = $\\sqrt{(\\text{North-South net})^2 + (\\text{East-West net})^2}$.\n* **Seating Arrangements:**\n  - In a circle facing center: Left is Clockwise; Right is Counter-Clockwise."
              },
    "10204":  {
                  "core_formulas":  [
                                        "1NF: Atomic attributes + unique primary key",
                                        "2NF: 1NF + No partial dependencies (all non-key attrs depend on WHOLE candidate key)",
                                        "3NF: 2NF + No transitive dependencies (no non-key attr depends on another non-key attr)",
                                        "BCNF: For every functional dependency X -\u003e Y, X must be a superkey"
                                    ],
                  "syllabus":  [
                                   "Database Anomalies: Insertion, Update, and Deletion Anomalies",
                                   "First Normal Form (1NF): Atomic Values and No Repeating Groups",
                                   "Second Normal Form (2NF): Eliminating Partial Functional Dependencies",
                                   "Third Normal Form (3NF) and Boyce-Codd Normal Form (BCNF)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nDatabase normalization is like organizing a chaotic, messy toolbox:\n- If you throw screws, wrenches, paint cans, and sandpaper into one giant drawer, you will spill paint when looking for a screw (an update/deletion anomaly!).\n- Normalization divides your tools into dedicated modular trays (tables): wrenches in one tray, screws in another, linked by standardized labels. Updating the price of a screw doesn\u0027t risk ruining your wrenches!\n\n### âš¡ Core Rule \u0026 Syntax\nThe classic mnemonic for relational normalization:\n*\u0027The data depends on the key (1NF), the whole key (2NF), and nothing but the key (3NF), so help me Codd!\u0027*\n```\n[Unnormalized] -\u003e [1NF: Atomic values only, no comma-separated lists]\n               -\u003e [2NF: Remove partial dependencies on composite keys]\n               -\u003e [3NF: Remove transitive dependencies (Non-key -\u003e Non-key)]\n               -\u003e [BCNF: Strict 3NF where every determinant X in X -\u003e Y is a superkey]\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen an interviewer asks: **\u0027Should we always normalize to 3NF or BCNF?\u0027**\nAnswer: \u0027Not always! In transaction-heavy OLTP systems, 3NF is preferred to eliminate update anomalies. But in read-heavy analytics/OLAP systems and data warehouses, **Denormalization** (star schema) is deliberately used to reduce expensive multi-table JOINs and accelerate read performance.\u0027",
                  "chapter_id":  10204,
                  "title":  "Database Normalization (1NF, 2NF, 3NF \u0026 BCNF)",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  102041,
                                              "question_number":  1,
                                              "question":  "A table where every cell holds atomic values and there are no repeating groups satisfies which normal form?",
                                              "options":  {
                                                              "A":  "First Normal Form (1NF)",
                                                              "B":  "Second Normal Form (2NF)",
                                                              "C":  "Third Normal Form (3NF)",
                                                              "D":  "Boyce-Codd Normal Form (BCNF)"
                                                          },
                                              "correct_option":  "A",
                                              "explanation":  "First Normal Form (1NF) mandates atomic (indivisible) attribute values and the elimination of repeating groups or array values."
                                          },
                                          {
                                              "id":  102042,
                                              "question_number":  2,
                                              "question":  "Second Normal Form (2NF) specifically eliminates which type of dependency?",
                                              "options":  {
                                                              "A":  "Transitive dependency",
                                                              "B":  "Partial functional dependency on a composite primary key",
                                                              "C":  "Multi-valued dependency",
                                                              "D":  "Join dependency"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "2NF requires that every non-prime attribute be fully functionally dependent on the entire candidate key, eliminating partial dependencies."
                                          }
                                      ],
                  "summary":  "Master database normalization forms (1NF, 2NF, 3NF, BCNF), dependency analysis, and how to eliminate insertion/update/deletion anomalies.",
                  "exam_tip":  "Placement Tip: Remember that 2NF only applies when a table has a COMPOSITE primary key! If a table in 1NF has a single-column primary key, it is automatically in 2NF.",
                  "subject_id":  102,
                  "subject_name":  "SQL \u0026 Database Management",
                  "part2":  "* **Normalization Forms Breakdown:**\n  - **1NF:** Every column cell contains atomic (indivisible) values. No repeating groups or arrays.\n  - **2NF:** In 1NF AND no partial dependency. (Only relevant when table has a *composite primary key*). Every non-prime attribute must depend on the full composite key.\n  - **3NF:** In 2NF AND no transitive dependency. If $A \\to B$ and $B \\to C$, $C$ must not depend on non-key $B$.\n  - **BCNF:** Stricter version of 3NF. For every functional dependency $X \\to Y$, determinant $X$ must be a superkey.\n* **Three Costly Anomalies Solved:**\n  - *Insertion Anomaly:* Inability to record data without inserting dummy values in unrelated columns.\n  - *Update Anomaly:* Inconsistency caused by updating data in some rows while missing others.\n  - *Deletion Anomaly:* Accidental loss of critical independent data when deleting an unrelated record."
              },
    "10304":  {
                  "core_formulas":  [
                                        "Horizontal Scaling (Scale-out): Add more VM/container instances behind a Load Balancer",
                                        "Vertical Scaling (Scale-up): Increase CPU/RAM on a single machine (bounded by hardware limits)",
                                        "Availability: 99.99% (\u0027Four Nines\u0027) allows ~52.6 minutes of downtime per year"
                                    ],
                  "syllabus":  [
                                   "Cloud Service Models: IaaS vs PaaS vs SaaS with Real-world Analogies",
                                   "The Cloud Shared Responsibility Model for Security",
                                   "Scaling Architectures: Horizontal (Scale Out) vs Vertical (Scale Up)",
                                   "High Availability (HA), Multi-AZ, and Fault Tolerance"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nThe classic **\u0027Pizza as a Service\u0027** breakdown:\n- **On-Premises:** You make dough, cut cheese, bake in your own oven, and provide dining table and sodas at home.\n- **IaaS (AWS EC2 / Azure VM):** You rent a commercial kitchen and gas oven. The building owner maintains the oven, but you bring dough, sauce, and cook the pizza yourself.\n- **PaaS (Heroku / AWS Elastic Beanstalk):** A pizza delivery service brings unbaked pizza directly to your kitchen. You pick toppings and serve.\n- **SaaS (Google Workspace / Netflix):** You walk into a pizzeria, order a slice, eat, and walk out. You manage zero infrastructure!\n\n### âš¡ Core Rule \u0026 Syntax\nCloud architectures optimize for resilience and elastic auto-scaling.\n```\nUser -\u003e DNS (Route 53) -\u003e Load Balancer (ALB)\n                             |---\u003e EC2 Instance A (Availability Zone 1)\n                             |---\u003e EC2 Instance B (Availability Zone 2)\n                             |---\u003e Auto-Scaling Group (Expands dynamically on high CPU)\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen an interviewer asks **\u0027Why prefer Horizontal Scaling over Vertical Scaling?\u0027**:\n1. **No Single Point of Failure:** If 1 instance dies out of 10, the remaining 9 handle traffic with zero outage.\n2. **Infinite Ceiling:** Vertical scaling hits physical hardware boundaries (max CPU/RAM per motherboard); horizontal scaling can expand to hundreds of nodes.\n3. **Cost Elasticity:** Automatically spin down instances during night hours to save money!",
                  "chapter_id":  10304,
                  "title":  "Cloud Computing Basics (IaaS vs PaaS vs SaaS)",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  103041,
                                              "question_number":  1,
                                              "question":  "In which cloud service model does the provider manage the OS, runtime, and server hardware, while the developer manages only application code and data?",
                                              "options":  {
                                                              "A":  "IaaS (Infrastructure as a Service)",
                                                              "B":  "PaaS (Platform as a Service)",
                                                              "C":  "SaaS (Software as a Service)",
                                                              "D":  "BaaS (Backend as a Service)"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "PaaS abstracts the underlying operating system, server hardware, and runtime environment, allowing developers to deploy code without managing servers."
                                          },
                                          {
                                              "id":  103042,
                                              "question_number":  2,
                                              "question":  "What is the primary architectural difference between Horizontal Scaling (Scale Out) and Vertical Scaling (Scale Up)?",
                                              "options":  {
                                                              "A":  "Horizontal scaling upgrades a single server\u0027s RAM; Vertical scaling adds more servers",
                                                              "B":  "Horizontal scaling adds more instances behind a load balancer; Vertical scaling increases CPU/RAM of a single machine",
                                                              "C":  "Vertical scaling is strictly for databases; Horizontal scaling is strictly for DNS",
                                                              "D":  "Horizontal scaling requires shutting down servers permanently"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Horizontal scaling expands capacity by adding more compute nodes in parallel, while vertical scaling augments the hardware capacity of an individual server."
                                          }
                                      ],
                  "summary":  "Understand cloud service models (IaaS, PaaS, SaaS), the shared responsibility model, horizontal vs vertical scaling, and high availability.",
                  "exam_tip":  "Placement Tip: When asked about system reliability, explain: \u0027High Availability is achieved through multi-AZ redundancy and stateless auto-scaling application servers.\u0027",
                  "subject_id":  103,
                  "subject_name":  "AI \u0026 Modern Tech Concepts",
                  "part2":  "* **Service Models Breakdown:**\n  - **IaaS (Infrastructure as a Service):** Provides raw compute, storage, networking (AWS EC2, S3, Azure VMs). Maximum control, maximum management overhead.\n  - **PaaS (Platform as a Service):** Provides managed runtime, OS, and deployment pipelines (Heroku, AWS Beanstalk, Google App Engine). Focus strictly on application code.\n  - **SaaS (Software as a Service):** Complete consumer applications delivered over web browsers (Gmail, Slack, Salesforce, Figma).\n* **Shared Responsibility Model:**\n  - *Cloud Provider:* Security **OF** the cloud (Physical data centers, hypervisors, hardware).\n  - *Customer:* Security **IN** the cloud (Customer data, user IAM permissions, firewall security groups).\n* **High Availability (HA):** Deploying redundant services across independent **Availability Zones (AZs)** to withstand data center failures."
              },
    "10201":  {
                  "core_formulas":  [
                                        "Primary Key = Unique Constraint + NOT NULL (Strictly 1 per table)",
                                        "Foreign Key references a Primary/Unique Key in the parent table",
                                        "Candidate Key: Minimal Superkey with no redundant attributes"
                                    ],
                  "syllabus":  [
                                   "Relational Model Foundations: Tables, Tuples, Attributes, and Domains",
                                   "Key Classifications: Super Key, Candidate Key, Primary Key, and Alternate Key",
                                   "Foreign Keys and Referential Integrity Constraints",
                                   "Cascading Behaviors (ON DELETE CASCADE, SET NULL, RESTRICT)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nA **Primary Key** is like your National ID or Passport Numberâ€”it uniquely identifies you across the entire country, can never be empty (`NOT NULL`), and can never be given to two people.\nA **Foreign Key** is like writing your parent\u0027s Passport Number on a university student entry form: it creates a verified link back to the parent table without duplicating all their address and contact details in your student record!\n\n### âš¡ Core Rule \u0026 Syntax\nRelational databases enforce structural integrity through constraints.\n```sql\nCREATE TABLE departments (\n    dept_id INT PRIMARY KEY,\n    dept_name VARCHAR(100) NOT NULL UNIQUE\n);\n\nCREATE TABLE employees (\n    emp_id INT PRIMARY KEY,\n    full_name VARCHAR(150) NOT NULL,\n    email VARCHAR(255) UNIQUE NOT NULL,\n    dept_id INT,\n    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)\n        ON DELETE SET NULL\n        ON UPDATE CASCADE\n);\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked **\u0027What is the difference between Primary Key and Unique Key?\u0027**:\n1. A table can have **only ONE Primary Key**, but **multiple Unique Keys**.\n2. A Primary Key column **cannot contain NULL**, whereas Unique Key columns **allow NULL values** (one or more depending on database engine like PostgreSQL/MySQL).",
                  "chapter_id":  10201,
                  "title":  "Relational Databases, Tables \u0026 Keys (Primary/Foreign)",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  102011,
                                              "question_number":  1,
                                              "question":  "What is the key difference between a PRIMARY KEY and a UNIQUE constraint in SQL?",
                                              "options":  {
                                                              "A":  "A table can have multiple PRIMARY KEYs but only one UNIQUE constraint",
                                                              "B":  "A PRIMARY KEY cannot accept NULL values, while UNIQUE constraints allow NULL values",
                                                              "C":  "UNIQUE constraints cannot be indexed by database engines",
                                                              "D":  "PRIMARY KEYs are DML commands, whereas UNIQUE constraints are DDL commands"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "A PRIMARY KEY strictly forbids NULLs and is limited to one per table. UNIQUE constraints permit NULLs and multiple UNIQUE constraints can coexist on a table."
                                          },
                                          {
                                              "id":  102012,
                                              "question_number":  2,
                                              "question":  "What happens when a parent row is deleted if the child table\u0027s foreign key specifies ON DELETE CASCADE?",
                                              "options":  {
                                                              "A":  "The database raises a foreign key violation error and aborts",
                                                              "B":  "Child rows referencing that parent row are automatically deleted",
                                                              "C":  "The child foreign key values are updated to 0",
                                                              "D":  "The parent row is moved to an archive table"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "ON DELETE CASCADE automatically propagates the deletion to all child rows referencing the deleted parent primary key."
                                          }
                                      ],
                  "summary":  "Understand relational modeling, candidate/primary/foreign keys, referential integrity, and cascading delete/update constraints.",
                  "exam_tip":  "Placement Tip: When asked about TRUNCATE vs DELETE, remember: \u0027TRUNCATE is a DDL command that deallocates data pages, is faster, and resets auto-increment counters; DELETE is a row-by-row DML command that records in undo logs.\u0027",
                  "subject_id":  102,
                  "subject_name":  "SQL \u0026 Database Management",
                  "part2":  "* **Key Taxonomy:**\n  - *Super Key:* Any set of attributes that uniquely identifies a row.\n  - *Candidate Key:* Minimal super key (no extraneous attributes).\n  - *Primary Key:* Selected candidate key designated as principal identifier.\n  - *Foreign Key:* Attribute referencing a candidate/primary key of another table.\n* **Referential Actions on Parent Delete/Update:**\n  - `CASCADE`: Deleting parent automatically deletes matching child rows.\n  - `SET NULL`: Sets child foreign key columns to NULL.\n  - `RESTRICT / NO ACTION`: Rejects delete if matching child rows exist.\n* **SQL Sub-languages:**\n  - **DDL:** `CREATE`, `ALTER`, `DROP`, `TRUNCATE` (Schema modifications).\n  - **DML:** `INSERT`, `UPDATE`, `DELETE` (Data manipulation).\n  - **DCL:** `GRANT`, `REVOKE` (Permissions).\n  - **TCL:** `COMMIT`, `ROLLBACK`, `SAVEPOINT` (Transaction control)."
              },
    "10505":  {
                  "core_formulas":  [
                                        "mid = low + (high - low) / 2 prevents 32-bit integer overflow",
                                        "In-order traversal of a valid BST produces strictly sorted values",
                                        "BFS Level Order uses a FIFO Queue: pop node, enqueue left, enqueue right"
                                    ],
                  "syllabus":  [
                                   "Binary Search Boundary Conditions \u0026 Invariants",
                                   "Binary Search Tree (BST) Properties \u0026 Search",
                                   "Tree Traversals: Pre-order, In-order, Post-order",
                                   "Breadth-First Search (BFS) Level-Order Traversal"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nBinary search is like finding a name in a printed telephone directory: you flip to the exact middle, inspect the letter, and throw away half the book!\nBFS is like ripples spreading in a pond level by level, while DFS is like exploring one cave branch until you hit a wall.\n\n### âš¡ Core Rule \u0026 Syntax\n```python\n# In-order Traversal (Recursive): Left -\u003e Root -\u003e Right\ndef inorder(root):\n    return inorder(root.left) + [root.val] + inorder(root.right) if root else []\n\n# Level Order Traversal (BFS) using Queue\nfrom collections import deque\ndef level_order(root):\n    if not root: return []\n    q = deque([root])\n    result = []\n    while q:\n        level = []\n        for _ in range(len(q)):\n            node = q.popleft()\n            level.append(node.val)\n            if node.left: q.append(node.left)\n            if node.right: q.append(node.right)\n        result.append(level)\n    return result\n```\n\n### ðŸŽ¯ Placement Interview Tip\nRemember `low + (high - low) // 2` to avoid integer overflow in languages like Java/C++. In BST verification, pass range boundaries `(min_val, max_val)` down the recursive tree.",
                  "chapter_id":  10505,
                  "title":  "Binary Search \u0026 Tree Traversals (BFS/DFS)",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  105051,
                                              "question_number":  1,
                                              "question":  "Which tree traversal yields elements in ASCENDING sorted order when applied to a valid Binary Search Tree (BST)?",
                                              "options":  {
                                                              "A":  "Pre-order",
                                                              "B":  "In-order",
                                                              "C":  "Post-order",
                                                              "D":  "Level-order"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "In-order traversal visits Left -\u003e Root -\u003e Right, which matches the ordering definition of a Binary Search Tree."
                                          },
                                          {
                                              "id":  105052,
                                              "question_number":  2,
                                              "question":  "Why is \u0027mid = low + (high - low) / 2\u0027 preferred over \u0027mid = (low + high) / 2\u0027 in Binary Search?",
                                              "options":  {
                                                              "A":  "It executes in O(1) time",
                                                              "B":  "It prevents 32-bit signed integer overflow when low + high exceeds 2^31 - 1",
                                                              "C":  "It handles float values",
                                                              "D":  "It works on unsorted arrays"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Adding two large 32-bit integers can exceed INT_MAX and produce negative indices; subtraction avoids overflow."
                                          }
                                      ],
                  "summary":  "Master binary search invariants, BST properties, Pre/In/Post-order traversals, and level-order BFS.",
                  "exam_tip":  "Placement Tip: When asked \u0027Find depth/diameter of binary tree\u0027, think Post-order DFS where each node returns 1 + max(left_depth, right_depth).",
                  "subject_id":  105,
                  "subject_name":  "Data Structures \u0026 Algorithms",
                  "part2":  "* **Pre-order:** Root -\u003e Left -\u003e Right (tree cloning, serialization).\n* **In-order:** Left -\u003e Root -\u003e Right (BST yields sorted order).\n* **Post-order:** Left -\u003e Right -\u003e Root (tree deletion, bottom-up subproblem computation).\n* **Level-order:** Queue-based BFS (shortest path in unweighted graphs)."
              },
    "10705":  {
                  "core_formulas":  [
                                        "HTTP Status Codes: 200 OK, 201 Created, 301 Moved, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Error",
                                        "TLS Handshake: Asymmetric cryptography (RSA/ECC) securely shares a symmetric session key (AES-GCM) for data transmission",
                                        "Socket API: server calls socket() -\u003e bind() -\u003e listen() -\u003e accept() -\u003e read()/write()"
                                    ],
                  "syllabus":  [
                                   "HTTP Methods (GET, POST, PUT, DELETE, PATCH) \u0026 Status Codes (2xx, 3xx, 4xx, 5xx)",
                                   "HTTP/1.1 vs HTTP/2 (Multiplexing) vs HTTP/3 (QUIC over UDP)",
                                   "HTTPS \u0026 SSL/TLS Handshake (Symmetric vs Asymmetric Encryption)",
                                   "DNS Hierarchical Resolution (Root, TLD, Authoritative, Caching)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nDNS is the phonebook of the Internet: you know your friend\u0027s name (`google.com`), and DNS translates it into their phone number (`142.250.190.46`).\nHTTPS is like placing your bank letter into a tamper-proof titanium lockbox with a lock that can only be opened with the bank\u0027s secret key!\n\n### âš¡ Core Rule \u0026 Syntax\n* **PUT vs PATCH:** `PUT` replaces the entire resource; `PATCH` updates specific partial fields.\n* **Idempotence:** An HTTP method is **idempotent** if making multiple identical requests has the exact same side-effect as a single request (`GET`, `PUT`, `DELETE` are idempotent; `POST` is NOT).\n\n```python\n# Basic TCP Socket Client in Python\nimport socket\ns = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\ns.connect((\"example.com\", 80))\ns.sendall(b\"GET / HTTP/1.1\\r\\nHost: example.com\\r\\n\\r\\n\")\nresponse = s.recv(4096)\ns.close()\n```\n\n### ðŸŽ¯ Placement Interview Tip\nInterviewers love asking: *\u0027What happens when you type `https://google.com` into your browser and press Enter?\u0027*\n1. Browser checks DNS cache -\u003e queries recursive resolver.\n2. TCP 3-way handshake established.\n3. TLS handshake performs certificate verification and negotiates AES session key.\n4. Browser sends `GET / HTTP/1.1` over TLS.\n5. Server returns HTML/CSS -\u003e Browser parses DOM, renders page.",
                  "chapter_id":  10705,
                  "title":  "HTTP/HTTPS, DNS, SSL/TLS \u0026 Socket Programming",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  107051,
                                              "question_number":  1,
                                              "question":  "Which HTTP method is NOT idempotent according to RFC specifications?",
                                              "options":  {
                                                              "A":  "GET",
                                                              "B":  "PUT",
                                                              "C":  "POST",
                                                              "D":  "DELETE"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "POST is not idempotent because repeating the request typically creates multiple resource records."
                                          },
                                          {
                                              "id":  107052,
                                              "question_number":  2,
                                              "question":  "What is the primary technological upgrade of HTTP/2 over HTTP/1.1?",
                                              "options":  {
                                                              "A":  "Switches from TCP to UDP",
                                                              "B":  "Binary multiplexing over a single TCP connection, eliminating head-of-line blocking at the application layer",
                                                              "C":  "Removes cookies",
                                                              "D":  "Disables SSL encryption"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "HTTP/2 introduces binary framing and multiplexed concurrent streams over a single TCP socket."
                                          }
                                      ],
                  "summary":  "Master HTTP/1.1 vs HTTP/2 vs HTTP/3, HTTPS SSL/TLS encryption handshake, DNS resolution tree, and client-server socket programming.",
                  "exam_tip":  "Placement Tip: When asked difference between symmetric and asymmetric encryption: \u0027Asymmetric (RSA) is slow, uses public/private key pair for authentication and key exchange. Symmetric (AES) is fast, uses single shared secret key for bulk data.\u0027",
                  "subject_id":  107,
                  "subject_name":  "OS \u0026 Computer Networks",
                  "part2":  "* **HTTP Versions:**\n  - HTTP/1.1: Persistent connections, head-of-line blocking.\n  - HTTP/2: Binary framing, multiplexing multiple streams over 1 TCP connection.\n  - HTTP/3: Built on QUIC (UDP) eliminating TCP head-of-line blocking.\n* **TLS Handshake:** Verify Certificate -\u003e Exchange Public Keys -\u003e Derive Symmetric Session Key."
              },
    "10801":  {
                  "core_formulas":  [
                                        "Lifecycle order: onCreate() -\u003e onStart() -\u003e onResume() -\u003e onPause() -\u003e onStop() -\u003e onDestroy()",
                                        "Screen rotation destroys and recreates Activity: ViewModel survives, while Activity state must be restored",
                                        "Foreground priority: onResume() has highest priority; background processes in onStop() can be killed by OS under memory pressure"
                                    ],
                  "syllabus":  [
                                   "Activity Lifecycle: onCreate, onStart, onResume, onPause, onStop, onDestroy",
                                   "Fragment Lifecycle \u0026 FragmentManager Backstack",
                                   "Configuration Changes \u0026 onSaveInstanceState vs ViewModel",
                                   "Android Application Sandboxing \u0026 ART (Android Runtime)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nAn Activity lifecycle is like an actor\u0027s performance day: waking up backstage (`onCreate`), walking onto the stage (`onStart`), looking directly at the cheering audience ready to act (`onResume`), taking a brief pause when phone rings (`onPause`), stepping offstage (`onStop`), and going to sleep (`onDestroy`).\n\n### âš¡ Core Rule \u0026 Syntax\n```kotlin\nclass MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        // Initialize dependencies and UI bindings\n    }\n    override fun onResume() {\n        super.onResume()\n        // Resume camera, location listeners, audio\n    }\n    override fun onPause() {\n        super.onPause()\n        // Pause sensors and release heavy resources\n    }\n}\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked \u0027What happens when a user rotates their Android phone?\u0027, answer: **\u0027The OS destroys the current Activity (`onPause -\u003e onStop -\u003e onDestroy`) and instantiates a brand new Activity (`onCreate -\u003e onStart -\u003e onResume`) with new configuration resources.\u0027** ViewModels retain state across this cycle without restarting queries.",
                  "chapter_id":  10801,
                  "title":  "Android Fundamentals, Activity \u0026 Fragment Lifecycle",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  108011,
                                              "question_number":  1,
                                              "question":  "Which lifecycle callback is called immediately when an Activity becomes visible to the user but has not yet gained interactive focus?",
                                              "options":  {
                                                              "A":  "onCreate()",
                                                              "B":  "onStart()",
                                                              "C":  "onResume()",
                                                              "D":  "onRestart()"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "onStart() makes the Activity visible, whereas onResume() brings it to the foreground with interactive focus."
                                          },
                                          {
                                              "id":  108012,
                                              "question_number":  2,
                                              "question":  "What happens by default to an Activity when the user rotates the device screen from portrait to landscape?",
                                              "options":  {
                                                              "A":  "Nothing happens",
                                                              "B":  "The Activity is destroyed and recreated",
                                                              "C":  "Only the UI redraws without lifecycle calls",
                                                              "D":  "The app minimizes"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Configuration changes destroy and recreate the Activity so it can reload landscape resource assets."
                                          }
                                      ],
                  "summary":  "Master Activity and Fragment states, lifecycle callbacks, configuration changes (screen rotation), and process death.",
                  "exam_tip":  "Placement Tip: Never hold Activity Context inside a Singleton or ViewModel! It causes Memory Leaks because the destroyed Activity cannot be garbage collected. Use ApplicationContext instead.",
                  "subject_id":  108,
                  "subject_name":  "Android \u0026 App Architecture",
                  "part2":  "* **Active / Resumed:** Activity visible and in foreground holding focus.\n* **Paused:** Partially visible (e.g., covered by a permission dialog).\n* **Stopped:** Completely hidden in background (can be terminated by OS under memory pressure).\n* **Destroyed:** Reclaimed from RAM."
              },
    "10105":  {
                  "core_formulas":  [
                                        "try -\u003e except (catches) -\u003e else (no error) -\u003e finally (always runs)",
                                        "with open(...) as f: guarantees file descriptor release even upon crash",
                                        "Custom Exception: class DomainError(Exception): pass"
                                    ],
                  "syllabus":  [
                                   "Exception Hierarchy and try...except...else...finally",
                                   "Custom Exception Classes and \u0027raise\u0027",
                                   "Context Managers, the \u0027with\u0027 Statement, and __enter__/__exit__",
                                   "File I/O Modes (\u0027r\u0027, \u0027w\u0027, \u0027a\u0027, \u0027b\u0027) and Best Practices"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nThe `with` statement (Context Manager) is like an automated sensor sink in an airport restroom:\nThe moment you place your hands beneath the tap (`__enter__`), the water begins to flow.\nWhether you finish washing peacefully or get startled and run away mid-wash (`__exit__`), the sensor valve instantly snaps shut, guaranteeing zero water waste or flooding!\n\n### âš¡ Core Rule \u0026 Syntax\nAlways handle specific exceptions, and manage external resources using `with`.\n```python\n# 1. Full Exception Handling Flow\ntry:\n    val = int(input_data)\n    result = 100 / val\nexcept ValueError:\n    print(\"Invalid numeric string!\")\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero!\")\nelse:\n    print(f\"Success! Result: {result}\")  # Runs ONLY if NO exception was raised!\nfinally:\n    print(\"Cleanup completed.\")          # Always runs (even after return!)\n\n# 2. Context Manager File I/O\nwith open(\"report.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Interview Summary: Passed\n\")\n# File automatically flushed and closed here!\n```\n\n### ðŸŽ¯ Placement Interview Tip\n**Never use bare `except:`!** Bare `except:` catches `KeyboardInterrupt` and `SystemExit`, making it impossible for operators to stop runaway scripts with `Ctrl+C`. Always catch `except Exception:` or specific error classes.",
                  "chapter_id":  10105,
                  "title":  "Exception Handling \u0026 File I/O",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  101051,
                                              "question_number":  1,
                                              "question":  "In a try...except...else...finally statement, when does the \u0027else\u0027 block execute?",
                                              "options":  {
                                                              "A":  "Whenever an exception is caught and handled",
                                                              "B":  "Only when no exception is raised in the try block",
                                                              "C":  "Immediately after the finally block",
                                                              "D":  "Every time the condition in try evaluates to False"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "The \u0027else\u0027 block in exception handling runs strictly when the code inside the \u0027try\u0027 block completes with zero exceptions raised."
                                          },
                                          {
                                              "id":  101052,
                                              "question_number":  2,
                                              "question":  "Why is writing bare \u0027except:\u0027 considered bad practice in production code?",
                                              "options":  {
                                                              "A":  "It slows down the CPU clock frequency",
                                                              "B":  "It catches system-exiting signals like KeyboardInterrupt and SystemExit",
                                                              "C":  "It automatically converts all variables to global scope",
                                                              "D":  "It forces Python to recompile byte code at runtime"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Bare \u0027except:\u0027 catches BaseException subclasses including KeyboardInterrupt and SystemExit, preventing graceful manual shutdowns."
                                          }
                                      ],
                  "summary":  "Master try/except/else/finally blocks, custom exceptions, context managers (\u0027with\u0027 statement), and robust file read/write operations.",
                  "exam_tip":  "Placement Tip: If asked \u0027What does finally do if a return statement is encountered in try?\u0027, answer: \u0027The finally block executes before the function exits, and a return in finally overrides previous returns.\u0027",
                  "subject_id":  101,
                  "subject_name":  "Python \u0026 Coding Logic",
                  "part2":  "* **Block Execution Rules:**\n  - `try`: Code that may raise an error.\n  - `except TargetError as e`: Handles specific error.\n  - `else`: Executes *only* if the `try` block ran without raising any exception.\n  - `finally`: Guarantees execution (releasing locks, sockets, files), even if `return` or unhandled error occurs!\n* **File Modes:**\n  - `\u0027r\u0027`: Read (fails if missing).\n  - `\u0027w\u0027`: Write (truncates/overwrites existing file).\n  - `\u0027a\u0027`: Append (writes to end of file).\n  - `\u0027r+\u0027`: Read and Write without truncation.\n  - `\u0027b\u0027`: Binary mode (e.g. `\u0027rb\u0027`, `\u0027wb\u0027` for images/PDFs).\n* **Context Manager Protocol:**\n  - `__enter__(self)`: Acquires resource, returns target for `as`.\n  - `__exit__(self, exc_type, exc_val, exc_tb)`: Releases resource, returns `True` to suppress exceptions."
              },
    "10303":  {
                  "core_formulas":  [
                                        "Idempotent: f(f(x)) = f(x). GET, PUT, DELETE are idempotent; POST is NOT idempotent",
                                        "Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Error",
                                        "Headers: Content-Type: application/json; Authorization: Bearer \u003ctoken\u003e"
                                    ],
                  "syllabus":  [
                                   "REST Architecture Constraints (Client-Server, Statelessness, Cacheability)",
                                   "HTTP Verbs: GET, POST, PUT, PATCH, DELETE and Idempotency",
                                   "HTTP Status Code Taxonomy (2xx, 3xx, 4xx, 5xx)",
                                   "JSON Payloads, Request Headers, and Authentication Schemes"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nA REST API is like a professional restaurant waiter:\n- You (**Client**) look at the menu and place an order.\n- The waiter takes your request to the kitchen (**Server / Database**).\n- The kitchen prepares the dish, and the waiter brings it back to your table packaged in a standardized takeout box (**JSON format**).\n- If you ask for the menu 5 times (**GET**), nothing in the kitchen changes. But if you order 5 pizzas (**POST**), the kitchen bakes 5 pizzas!\n\n### âš¡ Core Rule \u0026 Syntax\nREST (Representational State Transfer) is **stateless**: every single request must carry all the credentials and context required for the server to process it.\n```http\nPOST /api/v1/students HTTP/1.1\nHost: api.synapse.edu\nContent-Type: application/json\nAuthorization: Bearer eyJhbGciOiJIUzI1Ni...\n\n{\n    \"name\": \"Priya Sharma\",\n    \"track\": \"Python \u0026 Coding Logic\",\n    \"year\": 2026\n}\n```\n**Response:**\n```http\nHTTP/1.1 201 Created\nLocation: /api/v1/students/1042\n```\n\n### ðŸŽ¯ Placement Interview Tip\n**401 Unauthorized vs 403 Forbidden:**\n- **401 Unauthorized:** *\u0027Who are you?\u0027* (You forgot to provide an auth token, or your token is invalid/expired).\n- **403 Forbidden:** *\u0027I know who you are, but you are not allowed in!\u0027* (You are authenticated as a student, but tried to access an Admin endpoint).",
                  "chapter_id":  10303,
                  "title":  "REST APIs, HTTP Verbs \u0026 JSON Communication",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  103031,
                                              "question_number":  1,
                                              "question":  "Which HTTP method is NOT idempotent according to REST architectural guidelines?",
                                              "options":  {
                                                              "A":  "GET",
                                                              "B":  "PUT",
                                                              "C":  "POST",
                                                              "D":  "DELETE"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "POST is not idempotent; submitting multiple identical POST requests typically results in multiple distinct resources being created."
                                          },
                                          {
                                              "id":  103032,
                                              "question_number":  2,
                                              "question":  "What is the key difference between HTTP status codes 401 (Unauthorized) and 403 (Forbidden)?",
                                              "options":  {
                                                              "A":  "401 indicates server failure, while 403 indicates network timeout",
                                                              "B":  "401 indicates missing or invalid authentication credentials, while 403 means authenticated but lacking necessary permissions",
                                                              "C":  "401 is used for GET requests; 403 is used for POST requests",
                                                              "D":  "401 is deprecated in HTTP/2"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "401 Unauthorized means unauthenticated (client identity is unknown). 403 Forbidden means client identity is verified, but permissions are insufficient."
                                          }
                                      ],
                  "summary":  "Master REST architectural principles, HTTP methods (GET, POST, PUT, PATCH, DELETE), status codes, idempotency, and JSON payloads.",
                  "exam_tip":  "Placement Tip: When asked about designing REST APIs, emphasize: Use nouns for URI endpoints (e.g. /api/users, not /api/getUsers), and use HTTP verbs to convey the action.",
                  "subject_id":  103,
                  "subject_name":  "AI \u0026 Modern Tech Concepts",
                  "part2":  "* **HTTP Methods \u0026 Idempotency:**\n  - `GET`: Retrieve resource. Safe \u0026 Idempotent.\n  - `POST`: Create new resource. Neither safe nor idempotent (repeated requests create duplicate resources).\n  - `PUT`: Full replacement of resource. Idempotent.\n  - `PATCH`: Partial modification of resource. Not necessarily idempotent.\n  - `DELETE`: Remove resource. Idempotent (deleting twice leaves resource gone).\n* **Status Code Families:**\n  - `2xx Success`: 200 (OK), 201 (Created), 204 (No Content).\n  - `3xx Redirection`: 301 (Moved Permanently), 304 (Not Modified / Cached).\n  - `4xx Client Error`: 400 (Bad Request), 401 (Unauthenticated), 403 (Forbidden), 404 (Not Found), 429 (Rate Limited).\n  - `5xx Server Error`: 500 (Internal Server Error), 502 (Bad Gateway), 503 (Service Unavailable)."
              },
    "10101":  {
                  "core_formulas":  [
                                        "id(x) == id(y) =\u003e True only when both reference the exact same memory object",
                                        "hash(obj) is valid only for immutable types (int, float, str, tuple)",
                                        "Default arguments: def f(x, lst=None): if lst is None: lst = []"
                                    ],
                  "syllabus":  [
                                   "Dynamic Typing \u0026 Variable Reassignment in Python",
                                   "Mutable vs Immutable Types (Lists, Dicts vs Tuples, Strings)",
                                   "Object Identity (\u0027is\u0027) vs Value Equality (\u0027==\u0027)",
                                   "Python Memory Management and Small Integer Caching (-5 to 256)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nIn Python, variables are like sticky name-tags stuck onto boxes, not the boxes themselves!\nWhen you write `x = 5` and then `x = \u0027hello\u0027`, you haven\u0027t changed the integer 5 into a word.\nYou simply peeled the sticky label `x` off the integer object and slapped it onto a new string object in memory.\n\n### âš¡ Core Rule \u0026 Syntax\nPython is **dynamically and strongly typed**. You don\u0027t declare types upfront, but Python strictly enforces types at runtime (e.g., `\u00275\u0027 + 5` raises `TypeError`).\n```python\n# Mutable (can be modified in-place): list, dict, set\na = [1, 2]\nb = a\nb.append(3)\nprint(a)  # [1, 2, 3] -\u003e Both point to the same list!\n\n# Immutable (cannot change once created): int, float, str, tuple, frozenset\ns = \"hello\"\n# s[0] = \"H\" -\u003e TypeError: \u0027str\u0027 object does not support item assignment\ns = \"H\" + s[1:]  # Creates a brand-new string object\n```\n\n### ðŸŽ¯ Placement Interview Tip\nInterviewers frequently ask about the **mutable default argument trap**:\n```python\ndef append_to(item, target=[]):  # TRAP: target is created ONCE at definition time!\n    target.append(item)\n    return target\n```\nCalling `append_to(1)` yields `[1]`, but calling `append_to(2)` yields `[1, 2]`!\nAlways use `target=None` and initialize inside the function body.",
                  "chapter_id":  10101,
                  "title":  "Variables, Data Types \u0026 Dynamic Typing",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  101011,
                                              "question_number":  1,
                                              "question":  "What is the output of the following code?\na = [1, 2]\nb = a\nb.append(3)\nprint(a)",
                                              "options":  {
                                                              "A":  "[1, 2]",
                                                              "B":  "[1, 2, 3]",
                                                              "C":  "[3]",
                                                              "D":  "TypeError"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Lists are mutable. Both \u0027a\u0027 and \u0027b\u0027 reference the exact same list in memory, so appending to \u0027b\u0027 modifies \u0027a\u0027."
                                          },
                                          {
                                              "id":  101012,
                                              "question_number":  2,
                                              "question":  "Which of the following data types CANNOT be used as a key in a Python dictionary?",
                                              "options":  {
                                                              "A":  "(\u0027user\u0027, 101)",
                                                              "B":  "\"auth_token\"",
                                                              "C":  "[10, 20, 30]",
                                                              "D":  "42"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "Dictionary keys must be hashable (immutable). A list is mutable and unhashable, raising TypeError: unhashable type: \u0027list\u0027."
                                          }
                                      ],
                  "summary":  "Master Python\u0027s memory model, object references, mutable vs immutable types, and dynamic typing principles essential for technical rounds.",
                  "exam_tip":  "Placement Tip: When asked \u0027Is Python pass-by-value or pass-by-reference?\u0027, reply: \u0027Python is Pass-by-Object-Reference (or call-by-sharing). Reassigning rebinds the reference, while mutating affects the caller.\u0027",
                  "subject_id":  101,
                  "subject_name":  "Python \u0026 Coding Logic",
                  "part2":  "* **Type Hierarchy:**\n  - *Immutable (Hashable):* `int`, `float`, `bool`, `str`, `tuple`, `frozenset`. Can be dictionary keys or set members.\n  - *Mutable (Unhashable):* `list`, `dict`, `set`. Cannot be dictionary keys.\n* **Identity vs Equality:**\n  - `a == b`: Checks value equality (calls `__eq__`).\n  - `a is b`: Checks memory identity (`id(a) == id(b)`).\n* **Integer Caching:** CPython pre-allocates small integers in range `[-5, 256]`. `256 is 256` is `True`, but `1000 is 1000` is usually `False` in REPL.\n* **Type Conversion:** `int(\"42\")`, `float(3)`, `str(100)`, `list((1, 2))`.\n* **Common Trap:** `x = y = []` binds both variables to the exact same list instance in memory."
              },
    "10802":  {
                  "core_formulas":  [
                                        "UDF: State flows Down from ViewModel to UI; Events flow Up from UI to ViewModel",
                                        "Repository coordinates between local Room DB (cache) and remote Retrofit API (network)",
                                        "Domain layer (UseCases) encapsulates pure business logic independent of Android frameworks"
                                    ],
                  "syllabus":  [
                                   "MVVM Architecture: Model, View, ViewModel",
                                   "Single Source of Truth (SSOT) with Repository Pattern",
                                   "Clean Architecture Layers (UI, Domain, Data)",
                                   "Unidirectional Data Flow (UDF) Principles"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nMVVM is like a fine restaurant: the dining table is the **View** (pure presentation), the waiter holding the order sheet is the **ViewModel** (state manager), the executive chef organizing ingredients is the **Repository**, and the local refrigerator and fresh market suppliers are **Room** and **Retrofit**!\n\n### âš¡ Core Rule \u0026 Syntax\n* **View:** Displays UI and forwards clicks/events to ViewModel. Zero business logic.\n* **ViewModel:** Holds `StateFlow\u003cUiState\u003e` and executes use cases. Never references Views or Activity Context.\n* **Repository:** Single source of truth. Checks local Room DB first, queries network if stale, updates DB, and emits updates to ViewModel.\n\n### ðŸŽ¯ Placement Interview Tip\nAlways explain **Unidirectional Data Flow (UDF)**: Events travel *Up* (User taps \u0027Submit\u0027 -\u003e ViewModel receives event), while State travels *Down* (ViewModel updates `UiState` -\u003e UI recomposes to display loading indicator or success card).",
                  "chapter_id":  10802,
                  "title":  "Modern Android Architecture (MVVM, Clean Architecture, Repository Pattern)",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  108021,
                                              "question_number":  1,
                                              "question":  "In MVVM with Unidirectional Data Flow (UDF), how do events and state move between View and ViewModel?",
                                              "options":  {
                                                              "A":  "State flows Up, Events flow Down",
                                                              "B":  "Events flow Up to ViewModel, State flows Down to View",
                                                              "C":  "Both flow bidirectionally without structure",
                                                              "D":  "View modifies ViewModel state directly"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "UDF specifies that UI events flow Up from the View to ViewModel, while immutable UiState flows Down from ViewModel to View."
                                          },
                                          {
                                              "id":  108022,
                                              "question_number":  2,
                                              "question":  "What is the primary role of the Repository in modern Android architecture?",
                                              "options":  {
                                                              "A":  "To render Jetpack Compose graphics",
                                                              "B":  "To act as a single source of truth mediating between local database and remote network sources",
                                                              "C":  "To handle device rotation",
                                                              "D":  "To replace the Activity"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "A Repository abstracts data access logic and coordinates caching between local Room database and remote network APIs."
                                          }
                                      ],
                  "summary":  "Master separation of concerns, MVVM layers, Repository pattern for single source of truth, and Clean Architecture use cases.",
                  "exam_tip":  "Placement Tip: When asked why Repository pattern is used, reply: \u0027It abstracts data origins, provides an offline-first cache strategy, and facilitates unit testing with fake repositories.\u0027",
                  "subject_id":  108,
                  "subject_name":  "Android \u0026 App Architecture",
                  "part2":  "* **Layers:**\n  - *UI Layer:* Composables / Activities + ViewModels.\n  - *Domain Layer (Optional):* UseCases / Interactors (pure Kotlin, no Android imports).\n  - *Data Layer:* Repositories + DataSources (Room, Retrofit, Datastore).\n* **UDF:** Single source of truth, testable in isolation."
              },
    "10601":  {
                  "core_formulas":  [
                                        "Java is compiled to Bytecode (.class) and interpreted/JIT-compiled by JVM",
                                        "Stack stores primitive variables \u0026 object references (per thread)",
                                        "Heap stores all object instances and arrays (shared across all threads)"
                                    ],
                  "syllabus":  [
                                   "JVM Architecture: ClassLoader, Execution Engine, JIT",
                                   "JVM Memory Areas: Heap, Stack, Method Area, PC Registers",
                                   "StackOverflowError vs OutOfMemoryError",
                                   "Garbage Collection Generations: Young, Old, Metaspace"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nThe JVM is like an international translation team. `javac` compiles Java code into universal shorthand (Bytecode `.class`), and the JVM on Windows, Mac, or Linux translates it into native machine code (\"Write Once, Run Anywhere\").\n\n### âš¡ Core Rule \u0026 Syntax\n* **Heap:** Shared across all threads. Holds all objects created with `new`. Subject to Garbage Collection.\n* **Stack:** Private per thread. Holds local variables and method call frames. Fast and automatically reclaimed on method exit.\n\n```java\npublic class MemoryDemo {\n    public static void main(String[] args) {\n        int x = 10;            // \u0027x\u0027 stored in Stack\n        String name = \"Java\";  // \u0027name\u0027 reference in Stack, \"Java\" in String Pool\n        User u = new User();   // \u0027u\u0027 reference in Stack, User object in Heap\n    }\n}\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked \u0027Is Java purely pass-by-value?\u0027, always answer: **\u0027Yes! Java is strictly pass-by-value.\u0027** When passing objects, the value being passed is the copy of the reference address.",
                  "chapter_id":  10601,
                  "title":  "JVM Architecture, Memory \u0026 Bytecode",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  106011,
                                              "question_number":  1,
                                              "question":  "Where does the JVM allocate memory for an object instantiated using the \u0027new\u0027 keyword?",
                                              "options":  {
                                                              "A":  "Call Stack",
                                                              "B":  "Heap Memory",
                                                              "C":  "Method Area",
                                                              "D":  "PC Register"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "All Java objects and arrays are dynamically allocated inside Heap memory, while references to them reside in Stack frames."
                                          },
                                          {
                                              "id":  106012,
                                              "question_number":  2,
                                              "question":  "What error occurs when a recursive function in Java lacks a proper base termination condition?",
                                              "options":  {
                                                              "A":  "OutOfMemoryError",
                                                              "B":  "StackOverflowError",
                                                              "C":  "NullPointerException",
                                                              "D":  "ClassCastException"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Infinite recursion pushes excessive method call frames onto the thread\u0027s call stack, triggering StackOverflowError."
                                          }
                                      ],
                  "summary":  "Master JVM memory layout (Heap, Stack, Method Area), class loading subsystem, JIT compiler, and garbage collection.",
                  "exam_tip":  "Placement Tip: When asked why Java doesn\u0027t support explicit pointers, reply: \u0027Security, memory safety, and abstraction: JVM handles memory management and Garbage Collection automatically.\u0027",
                  "subject_id":  106,
                  "subject_name":  "Java \u0026 OOPs Mastery",
                  "part2":  "* **Memory Breakdown:**\n  - *Stack:* Method execution frames, local primitives, object reference variables.\n  - *Heap:* Young Generation (Eden, S0, S1) + Old/Tenured Generation.\n  - *Metaspace:* Class metadata (replaces PermGen in Java 8+).\n* **Errors:** `StackOverflowError` = deep recursion; `OutOfMemoryError` = heap exhausted."
              },
    "10804":  {
                  "core_formulas":  [
                                        "Dispatchers.Main (UI thread), Dispatchers.IO (Network/DB blocking I/O), Dispatchers.Default (CPU-intensive calculations)",
                                        "StateFlow: Hot stream, always holds latest value, requires initial value, conflates duplicate emissions",
                                        "SharedFlow: Hot stream for one-off events (snackbars, navigation), configurable replay buffer"
                                    ],
                  "syllabus":  [
                                   "Suspend Functions \u0026 Continuation-Passing Style (CPS)",
                                   "Dispatchers: Main, IO, Default, Unconfined",
                                   "Structured Concurrency \u0026 CoroutineScope (viewModelScope, lifecycleScope)",
                                   "StateFlow (Hot State) vs SharedFlow (Hot Events) vs Flow (Cold Stream)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nCoroutines are lightweight virtual workers. Instead of hiring 1,000 expensive heavy trucks (heavy OS threads), you hire 1 truck with 1,000 nimble couriers that pause (`suspend`) without blocking the driver and resume when their delivery arrives!\n\n### âš¡ Core Rule \u0026 Syntax\n```kotlin\nclass HomeViewModel(private val repo: CourseRepository) : ViewModel() {\n    // StateFlow holds immutable UI state\n    private val _uiState = MutableStateFlow\u003cUiState\u003e(UiState.Loading)\n    val uiState: StateFlow\u003cUiState\u003e = _uiState.asStateFlow()\n    \n    fun fetchCourses() {\n        viewModelScope.launch(Dispatchers.IO) {\n            val result = repo.getCourses()\n            _uiState.update { UiState.Success(result) }\n        }\n    }\n}\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked \u0027What is Structured Concurrency in Kotlin?\u0027, answer: **\u0027It guarantees that child coroutines cannot outlive their parent CoroutineScope. If a parent scope is cancelled or an unhandled exception occurs, all running child jobs are automatically cancelled, preventing memory and thread leaks!\u0027**",
                  "chapter_id":  10804,
                  "title":  "Kotlin Coroutines \u0026 StateFlow / SharedFlow for Async Work",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  108041,
                                              "question_number":  1,
                                              "question":  "Which Coroutine Dispatcher should be specified when performing database disk I/O or network REST API calls?",
                                              "options":  {
                                                              "A":  "Dispatchers.Main",
                                                              "B":  "Dispatchers.IO",
                                                              "C":  "Dispatchers.Default",
                                                              "D":  "Dispatchers.Unconfined"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Dispatchers.IO uses an elastic thread pool optimized for blocking disk reads, writes, and network socket operations."
                                          },
                                          {
                                              "id":  108042,
                                              "question_number":  2,
                                              "question":  "What is the primary difference between a Cold Flow and a Hot Flow (StateFlow / SharedFlow) in Kotlin?",
                                              "options":  {
                                                              "A":  "Cold Flow is slower",
                                                              "B":  "Cold Flow does not produce data until a terminal collector subscribes; Hot Flow produces data regardless of active collectors",
                                                              "C":  "Hot Flow only runs on the Main thread",
                                                              "D":  "Cold Flow cannot emit objects"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Cold streams start producer code anew for each collector, whereas Hot streams emit data independently of whether collectors exist."
                                          }
                                      ],
                  "summary":  "Master suspend functions, CoroutineScope, Dispatchers, structured concurrency, StateFlow vs SharedFlow, and Cold vs Hot streams.",
                  "exam_tip":  "Placement Tip: In Jetpack Compose, always collect Flows using \u0027collectAsStateWithLifecycle()\u0027 instead of \u0027collectAsState()\u0027. This automatically pauses collection when the app is in the background, saving CPU and battery.",
                  "subject_id":  108,
                  "subject_name":  "Android \u0026 App Architecture",
                  "part2":  "* **Dispatchers:**\n  - `Dispatchers.Main`: UI operations, light work.\n  - `Dispatchers.IO`: Disk reads/writes, network calls, Room queries.\n  - `Dispatchers.Default`: Sorting big lists, JSON parsing, heavy math.\n* **Flows:**\n  - `Flow`: Cold stream (runs on collect).\n  - `StateFlow`: Hot state holder (replay=1).\n  - `SharedFlow`: Hot event bus (one-time navigation/toast events)."
              },
    "10205":  {
                  "core_formulas":  [
                                        "Atomicity: \u0027All or Nothing\u0027 via COMMIT / ROLLBACK",
                                        "B-Tree Index Search Complexity: O(log N) for both range and point queries",
                                        "Clustered Index: Only 1 per table (determines physical row order on disk)"
                                    ],
                  "syllabus":  [
                                   "ACID Properties: Atomicity, Consistency, Isolation, and Durability",
                                   "Transaction Isolation Levels and Concurrency Anomalies (Dirty, Non-repeatable, Phantom Reads)",
                                   "Write-Ahead Logging (WAL) and Crash Recovery",
                                   "B-Tree and Hash Indexing (Clustered vs Non-Clustered Indexes)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nAn **ACID Transaction** is like an ATM cash withdrawal:\nYou insert your card, request \\$100, the machine counts bills, and debits your account.\nIf a blackout strikes midway: either you get the \\$100 AND your account is debited, or the machine shuts down, dispenses nothing, and debits zero dollars (**Atomicity**). You never end up in a corrupt state where cash is lost and balance vanishes!\n\n### âš¡ Core Rule \u0026 Syntax\nTransactions guarantee safe concurrent operations.\n```sql\nSTART TRANSACTION;\n\nUPDATE accounts SET balance = balance - 500 WHERE user_id = 101;\nUPDATE accounts SET balance = balance + 500 WHERE user_id = 202;\n\n-- If any constraint fails, roll back completely:\n-- ROLLBACK;\n\n-- If all steps succeed, persist permanently:\nCOMMIT;\n```\n\n### ðŸŽ¯ Placement Interview Tip\n**Clustered vs Non-Clustered Index:**\n- **Clustered Index:** Sorts the actual physical data rows on disk (like an alphabetical dictionary). There can be **only ONE** clustered index per table (typically the Primary Key).\n- **Non-Clustered Index:** A separate lookup structure containing pointers back to physical rows (like the index at the back of a textbook). A table can have **multiple** non-clustered indexes.",
                  "chapter_id":  10205,
                  "title":  "Transactions, ACID Properties \u0026 Indexing",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  102051,
                                              "question_number":  1,
                                              "question":  "Which ACID property guarantees that all database modifications in a transaction either complete fully or are completely undone?",
                                              "options":  {
                                                              "A":  "Atomicity",
                                                              "B":  "Consistency",
                                                              "C":  "Isolation",
                                                              "D":  "Durability"
                                                          },
                                              "correct_option":  "A",
                                              "explanation":  "Atomicity ensures the \u0027all-or-nothing\u0027 execution of transaction operations via COMMIT and ROLLBACK mechanisms."
                                          },
                                          {
                                              "id":  102052,
                                              "question_number":  2,
                                              "question":  "What is a \u0027Dirty Read\u0027 in database concurrency?",
                                              "options":  {
                                                              "A":  "Reading corrupted memory sectors on disk",
                                                              "B":  "A transaction reading data that has been modified by another uncommitted transaction",
                                                              "C":  "Reading data that violates a foreign key constraint",
                                                              "D":  "Executing a query without an index"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "A Dirty Read occurs when Transaction A reads data modified by Transaction B before Transaction B commits; if B rolls back, A holds phantom invalid data."
                                          }
                                      ],
                  "summary":  "Master the ACID transaction model, concurrency isolation levels, dirty/phantom reads, and B-Tree vs Hash index performance tradeoffs.",
                  "exam_tip":  "Placement Tip: When asked \u0027Why shouldn\u0027t we index every column?\u0027, reply: \u0027Indexes drastically speed up SELECT queries, but degrade write throughput (INSERT/UPDATE/DELETE) because index B-Trees must be updated on every write.\u0027",
                  "subject_id":  102,
                  "subject_name":  "SQL \u0026 Database Management",
                  "part2":  "* **ACID Breakdown:**\n  - **A**tomicity: All operations succeed or entire transaction rolls back.\n  - **C**onsistency: Preserves schema constraints, cascades, and checks.\n  - **I**solation: Prevents concurrent transactions from seeing partial, uncommitted states.\n  - **D**urability: Committed data survives power failure via Write-Ahead Logging (WAL).\n* **Isolation Levels \u0026 Anomalies:**\n  - *Read Uncommitted:* Permissive. Allows **Dirty Reads** (reading uncommitted data).\n  - *Read Committed:* Prevents Dirty Reads. Allows **Non-Repeatable Reads**.\n  - *Repeatable Read:* Prevents Non-Repeatable Reads. May allow **Phantom Reads** (new rows appearing).\n  - *Serializable:* Maximum isolation via range locks/optimistic concurrency. Slowest throughput.\n* **Indexing Trade-off:**\n  - Indexes turn $O(N)$ full table scans into $O(\\log N)$ B-Tree traversals.\n  - *Cost:* Every `INSERT`, `UPDATE`, and `DELETE` must rebalance the index tree. Avoid over-indexing write-heavy tables!"
              },
    "10501":  {
                  "core_formulas":  [
                                        "O(1) \u003c O(log N) \u003c O(N) \u003c O(N log N) \u003c O(N^2) \u003c O(2^N) \u003c O(N!)",
                                        "Binary Search: T(N) = T(N/2) + O(1) =\u003e O(log N)",
                                        "Space Complexity = Max Call Stack Depth + Auxiliary Heap Allocations"
                                    ],
                  "syllabus":  [
                                   "Big-O, Big-Omega, Big-Theta Definitions",
                                   "Nested Loops \u0026 Polynomial vs Logarithmic Time",
                                   "Recursive Call Stack Space Complexity",
                                   "Auxiliary Space vs Overall Input/Output Space"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nBig-O is like planning a road trip: it is not about the exact seconds your car engine takes, but how fuel and travel time scale when the trip expands from 10 km to 1,000 km.\n\n### âš¡ Core Rule \u0026 Syntax\nAlways drop lower-order terms and multiplicative constants:\n`f(N) = 3N^2 + 50N + 1000 =\u003e O(N^2)`.\n\n```python\n# O(1) Constant\ndef get_first(arr): return arr[0] if arr else None\n\n# O(log N) Binary Search\ndef binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low \u003c= high:\n        mid = low + (high - low) // 2\n        if arr[mid] == target: return mid\n        elif arr[mid] \u003c target: low = mid + 1\n        else: high = mid - 1\n    return -1\n```\n\n### ðŸŽ¯ Placement Interview Tip\nInterviewers love testing recursive stack space: A recursive Fibonacci `fib(N)` uses $O(N)$ stack depth despite $O(2^N)$ time complexity. Always state auxiliary space separately from input memory.",
                  "chapter_id":  10501,
                  "title":  "Time \u0026 Space Complexity (Big-O Analysis)",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  105011,
                                              "question_number":  1,
                                              "question":  "What is the time complexity of searching for an element in an unsorted array of size N?",
                                              "options":  {
                                                              "A":  "O(1)",
                                                              "B":  "O(log N)",
                                                              "C":  "O(N)",
                                                              "D":  "O(N log N)"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "In an unsorted array, we may need to examine every element in the worst case, resulting in O(N) linear time."
                                          },
                                          {
                                              "id":  105012,
                                              "question_number":  2,
                                              "question":  "What is the worst-case auxiliary space complexity of standard recursive Depth First Search (DFS) on a binary tree of N nodes?",
                                              "options":  {
                                                              "A":  "O(1)",
                                                              "B":  "O(log N)",
                                                              "C":  "O(N)",
                                                              "D":  "O(N^2)"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "In a skewed (degenerate) tree, the recursion stack depth reaches N calls, giving O(N) auxiliary space."
                                          }
                                      ],
                  "summary":  "Master asymptotic notation, worst/average/best case bounds, nested loop analysis, and recursion tree space complexity.",
                  "exam_tip":  "Placement Tip: When evaluating algorithms, if input size N \u003c= 10^5, aim for O(N) or O(N log N). If N \u003c= 10^3, O(N^2) is acceptable. If N \u003c= 20, O(2^N) backtracking will pass.",
                  "subject_id":  105,
                  "subject_name":  "Data Structures \u0026 Algorithms",
                  "part2":  "* **Common Complexities:**\n  - Array indexing / Hash map lookup: `O(1)`\n  - Binary Search: `O(log N)`\n  - Single loop through array: `O(N)`\n  - MergeSort / QuickSort (avg): `O(N log N)`\n  - Nested loops: `O(N^2)`\n  - Subsets generation: `O(2^N)`\n  - Permutations: `O(N!)`\n* **Recursion Stack:** Call stack memory equals maximum tree depth."
              },
    "10404":  {
                  "core_formulas":  [
                                        "Time Allocation: Situation (15%) + Task (15%) + Action (50%) + Result (20%)",
                                        "Result Formula = Metrics + Quantifiable Impact + Lessons Learned",
                                        "Key Rule: Use \u0027I did\u0027 for personal ownership, reserve \u0027We did\u0027 for group context"
                                    ],
                  "syllabus":  [
                                   "The STAR Method Framework: Situation, Task, Action, and Result",
                                   "Crafting Technical Impact: Action Verbs and \u0027I\u0027 vs \u0027We\u0027 Ownership",
                                   "Navigating Conflict, Failure, and Deadline Pressure Questions",
                                   "Answer Timing: Delivering 90-120 Second Concise Responses"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nThe **STAR Method** is like a blockbuster movie trailer:\n- **Situation (15s):** Set the genre and threat (*\u0027In our final semester capstone project, our production server crashed under 500 concurrent student logins...\u0027*).\n- **Task (15s):** The mission assigned to the protagonist (*\u0027As lead backend engineer, my goal was to eliminate the database deadlock within 48 hours.\u0027*).\n- **Action (60s):** The heroic steps YOU took (*\u0027I profiled SQL queries with EXPLAIN, added connection pooling, and migrated sessions to Redis.\u0027*).\n- **Result (30s):** The box-office triumphant ending (*\u0027Load tests handled 2,000 concurrent users with zero errors, reducing latency by 45%!\u0027*).\n\n### âš¡ Core Rule \u0026 Syntax\nHR managers evaluate hundreds of candidates. Vague ramblings get rejected; structured STAR stories win job offers.\n```\nS - Situation: Set the scene, company/project context, timeline.\nT - Task:      Define YOUR specific role and technical challenge.\nA - Action:    The specific actions YOU engineered (50% of your time!).\nR - Result:    Measurable outcome with numbers, percentages, or learnings.\n```\n\n### ðŸŽ¯ Placement Interview Tip\n**When asked \u0027Tell me about a time you failed\u0027:**\nNever say you\u0027ve never failed! Interviewers test accountability.\n1. Pick a genuine technical mistake (e.g., misconfigured cache invalidation).\n2. Take **100% ownership** without blaming teammates.\n3. Detail how you diagnosed and resolved it.\n4. Conclude with the permanent preventative measure you built (e.g., automated CI test suite) to ensure it never recurs!",
                  "chapter_id":  10404,
                  "title":  "Verbal \u0026 HR: The STAR Method for Behavioral Interviews",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  104041,
                                              "question_number":  1,
                                              "question":  "What does the acronym STAR stand for in behavioral interview preparation?",
                                              "options":  {
                                                              "A":  "Strategy, Tactics, Assessment, Resolution",
                                                              "B":  "Situation, Task, Action, Result",
                                                              "C":  "Skills, Technology, Application, Review",
                                                              "D":  "Strengths, Talents, Achievements, Roles"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "STAR stands for Situation, Task, Action, and Resultâ€”the gold-standard framework for answering behavioral interview questions."
                                          },
                                          {
                                              "id":  104042,
                                              "question_number":  2,
                                              "question":  "Which phase of a STAR response should receive the largest proportion of time (approximately 50%)?",
                                              "options":  {
                                                              "A":  "Situation",
                                                              "B":  "Task",
                                                              "C":  "Action",
                                                              "D":  "Result"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "The Action section should consume about 50% of your answer because interviewers want to evaluate the specific decisions, technical steps, and ownership you demonstrated."
                                          }
                                      ],
                  "summary":  "Master the STAR framework (Situation, Task, Action, Result) to deliver compelling, concise, and structured behavioral interview answers.",
                  "exam_tip":  "Placement Tip: Keep every STAR behavioral answer between 90 to 120 seconds. Beyond 2 minutes, interviewers lose engagement.",
                  "subject_id":  104,
                  "subject_name":  "Aptitude \u0026 Interview Prep",
                  "part2":  "* **STAR Breakdown \u0026 Proportions:**\n  - **Situation (15%):** Brief context (Project name, tech stack, constraint).\n  - **Task (15%):** Specific deliverable assigned to you.\n  - **Action (50%):** Technical decisions, trade-offs evaluated, code written, and leadership shown. Focus on \u0027I\u0027, not \u0027We\u0027.\n  - **Result (20%):** Quantified metrics ($X\\%$ faster, $\\$Y$ saved, 0 downtime, Grade A).\n* **Top Behavioral Questions:**\n  - *\u0027Describe a time you had a conflict with a peer.\u0027* (Show empathy, focus on data/facts over ego, reach consensus).\n  - *\u0027Tell me about a tight deadline.\u0027* (Prioritization, MVP scoping, clear communication).\n  - *\u0027Why should we hire you?\u0027* (Align your project skills with company tech stack)."
              },
    "10803":  {
                  "core_formulas":  [
                                        "UI = f(State): The user interface is a pure declarative projection of state",
                                        "Recomposition skips composables whose input parameters have not changed (Smart Recomposition)",
                                        "LaunchedEffect(key) runs suspend functions bound to the composable lifecycle, restarting when key changes"
                                    ],
                  "syllabus":  [
                                   "Declarative vs Imperative UI Paradigm (Compose vs XML)",
                                   "State Hoisting \u0026 Unidirectional Data Flow in Compose",
                                   "remember vs rememberSaveable across Recomposition and Rotation",
                                   "Side-Effects: LaunchedEffect, rememberCoroutineScope, DisposableEffect"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nImperative UI (old XML) is like giving a painter step-by-step orders: *\"repaint button border green, now if clicked, repaint it red\"*.\nDeclarative Compose is describing the finished painting: *\"render button with color based on `isClicked` state\"*. When state changes, Compose automatically redraws the affected parts!\n\n### âš¡ Core Rule \u0026 Syntax\n```kotlin\n@Composable\nfun CounterScreen() {\n    // remember survives recomposition; rememberSaveable survives rotation!\n    var count by rememberSaveable { mutableIntStateOf(0) }\n    \n    Column(modifier = Modifier.padding(16.dp)) {\n        Text(text = \"Count: $count\")\n        Button(onClick = { count++ }) {\n            Text(\"Increment\")\n        }\n    }\n}\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked \u0027How do you optimize Recomposition in Jetpack Compose?\u0027, mention 3 techniques: **State Hoisting** (pass only values and lambdas), **using `@Stable` or `@Immutable` data classes** so Compose knows objects cannot change without new instances, and **using `derivedStateOf`** for high-frequency state like scroll offsets.",
                  "chapter_id":  10803,
                  "title":  "Jetpack Compose: State, Recomposition \u0026 UI Declarative Model",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  108031,
                                              "question_number":  1,
                                              "question":  "What is the primary difference between \u0027remember\u0027 and \u0027rememberSaveable\u0027 in Jetpack Compose?",
                                              "options":  {
                                                              "A":  "remember is faster",
                                                              "B":  "rememberSaveable survives device configuration changes (e.g., screen rotation) and process death, while remember does not",
                                                              "C":  "remember is only used for Strings",
                                                              "D":  "There is no difference"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "rememberSaveable automatically stores state in the Android Bundle, surviving activity recreation upon screen rotation."
                                          },
                                          {
                                              "id":  108032,
                                              "question_number":  2,
                                              "question":  "What is \u0027Recomposition\u0027 in Jetpack Compose?",
                                              "options":  {
                                                              "A":  "Compiling Kotlin code into Dalvik bytecode",
                                                              "B":  "The process of re-executing Composable functions when their underlying state changes to update the UI tree",
                                                              "C":  "Garbage collection of views",
                                                              "D":  "Restarting the Activity"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Recomposition calls composables again with new inputs to update the visual representation when observed state changes."
                                          }
                                      ],
                  "summary":  "Master declarative UI paradigm, remember vs rememberSaveable, recomposition optimization, and Side-Effects (LaunchedEffect).",
                  "exam_tip":  "Placement Tip: Never execute suspend functions or trigger API calls directly in the body of a Composable function without LaunchedEffect! It will fire repeatedly on every recomposition.",
                  "subject_id":  108,
                  "subject_name":  "Android \u0026 App Architecture",
                  "part2":  "* **remember:** Retains state across recomposition within the same Activity.\n* **rememberSaveable:** Retains state across recomposition AND configuration changes/process death.\n* **Side-Effects:**\n  - `LaunchedEffect`: Run one-shot suspend work tied to composable lifecycle.\n  - `rememberCoroutineScope`: Launch coroutines from button click callbacks.\n  - `DisposableEffect`: Clean up listeners when composable leaves composition."
              },
    "10702":  {
                  "core_formulas":  [
                                        "Turnaround Time = Completion Time - Arrival Time",
                                        "Waiting Time = Turnaround Time - Burst Time",
                                        "Effective Memory Access Time (EMAT) = TLB_hit_rate * (TLB_time + RAM_time) + (1 - TLB_hit_rate) * (TLB_time + 2 * RAM_time)"
                                    ],
                  "syllabus":  [
                                   "CPU Scheduling: Preemptive vs Non-preemptive, Round Robin, SJF",
                                   "Virtual Memory \u0026 Address Translation (Page Table, MMU)",
                                   "Translation Lookaside Buffer (TLB) Hit/Miss Ratios",
                                   "Page Replacement Algorithms: FIFO, LRU, Optimal, and Belady\u0027s Anomaly"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nVirtual memory is like giving each worker in a company an illusion of having a 1,000-page private ledger, while the office only has 50 real physical binder pages (RAM), swapping pages to disk shelves as needed!\n\n### âš¡ Core Rule \u0026 Syntax\n* **Paging:** Divides virtual memory into fixed-size **Pages** (e.g., 4 KB) and physical memory into identical **Frames**.\n* **TLB (Translation Lookaside Buffer):** High-speed hardware cache holding recently translated Page -\u003e Frame mappings.\n* **Page Fault:** CPU accesses a valid virtual page currently residing on disk rather than physical RAM. Triggers OS disk I/O interrupt.\n\n### ðŸŽ¯ Placement Interview Tip\nInterviewers frequently ask about **Belady\u0027s Anomaly**: with the FIFO page replacement algorithm, increasing physical frame count can actually *increase* page faults! LRU (Least Recently Used) does NOT suffer from Belady\u0027s Anomaly.",
                  "chapter_id":  10702,
                  "title":  "CPU Scheduling \u0026 Virtual Memory (Paging, TLB)",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  107021,
                                              "question_number":  1,
                                              "question":  "Which CPU scheduling algorithm provides the MINIMUM average waiting time for a given set of stationary processes?",
                                              "options":  {
                                                              "A":  "First Come First Served (FCFS)",
                                                              "B":  "Shortest Job First (SJF)",
                                                              "C":  "Round Robin",
                                                              "D":  "Priority Scheduling"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Shortest Job First (SJF / SRTF) is mathematically proven to yield minimum average waiting time, though CPU burst times must be estimated."
                                          },
                                          {
                                              "id":  107022,
                                              "question_number":  2,
                                              "question":  "What is the phenomenon called where increasing the number of physical page frames results in MORE page faults under FIFO replacement?",
                                              "options":  {
                                                              "A":  "Thrashing",
                                                              "B":  "Belady\u0027s Anomaly",
                                                              "C":  "Convoy Effect",
                                                              "D":  "Cache Invalidation"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Belady\u0027s Anomaly occurs in FIFO replacement where adding page frames paradoxically increases total page faults."
                                          }
                                      ],
                  "summary":  "Master FCFS, SJF, Round Robin scheduling, Virtual Memory, Paging, Page Faults, TLB, and LRU replacement.",
                  "exam_tip":  "Placement Tip: When asked how to stop Thrashing, reply: \u0027Reduce degree of multiprogramming or increase physical RAM so working sets of active processes fit in memory.\u0027",
                  "subject_id":  107,
                  "subject_name":  "OS \u0026 Computer Networks",
                  "part2":  "* **Scheduling:** Round Robin (time quantum $Q$), SJF (optimal average waiting time, but starvation risk).\n* **Page Fault Flow:** Trap to OS -\u003e Save state -\u003e Read page from disk swap -\u003e Write to free frame -\u003e Update page table -\u003e Restart instruction.\n* **Thrashing:** System spends more time swapping pages in/out than executing instructions."
              },
    "10704":  {
                  "core_formulas":  [
                                        "3-Way Handshake: Client -\u003e SYN(seq=x) -\u003e Server -\u003e SYN-ACK(seq=y, ack=x+1) -\u003e Client -\u003e ACK(ack=y+1)",
                                        "Sliding Window prevents sender from overflowing receiver\u0027s buffer: WindowSize = advertised receiver buffer",
                                        "Congestion Window (cwnd) doubles during Slow Start until threshold (ssthresh) is reached"
                                    ],
                  "syllabus":  [
                                   "TCP (Connection-Oriented, Reliable) vs UDP (Connectionless, Low-Latency)",
                                   "TCP 3-Way Handshake (SYN, SYN-ACK, ACK)",
                                   "TCP 4-Way Connection Teardown (FIN, ACK, FIN, ACK)",
                                   "Flow Control (Sliding Window) \u0026 Congestion Control (Slow Start)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nTCP is like registered postal mail: you receive signed tracking confirmation for every single letter, and if a letter is lost, it is resent automatically.\nUDP is like a live FM radio broadcast: sound waves are pushed into the air, and if you drive into a tunnel and miss 3 seconds of a song, the DJ doesn\u0027t replay it for you!\n\n### âš¡ Core Rule \u0026 Syntax\n* **TCP:** Reliable, ordered, connection-oriented, flow \u0026 congestion controlled. Used by HTTP/S, SSH, FTP, SMTP.\n* **UDP:** Unreliable, unordered, lightweight (8-byte header vs 20-byte TCP header). Used by Video Streaming, DNS, VoIP, Online Gaming.\n\n### ðŸŽ¯ Placement Interview Tip\nInterviewers love asking about **TIME_WAIT state in TCP**: After sending the final ACK, the active closer waits for $2 \times \text{MSL}$ (Maximum Segment Lifetime, usually 60-120s) to guarantee the final ACK reached the other end without being lost.",
                  "chapter_id":  10704,
                  "title":  "TCP vs UDP, Three-Way Handshake \u0026 Flow Control",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  107041,
                                              "question_number":  1,
                                              "question":  "What is the sequence of flag packets exchanged during a standard TCP Three-Way Handshake?",
                                              "options":  {
                                                              "A":  "ACK -\u003e SYN -\u003e FIN",
                                                              "B":  "SYN -\u003e SYN-ACK -\u003e ACK",
                                                              "C":  "SYN -\u003e ACK -\u003e DATA",
                                                              "D":  "FIN -\u003e ACK -\u003e SYN"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "The client sends SYN, the server responds with SYN-ACK, and the client returns ACK to establish the connection."
                                          },
                                          {
                                              "id":  107042,
                                              "question_number":  2,
                                              "question":  "Which protocol is preferred for real-time video streaming, VoIP calls, and online multiplayer gaming?",
                                              "options":  {
                                                              "A":  "TCP",
                                                              "B":  "UDP",
                                                              "C":  "FTP",
                                                              "D":  "SMTP"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "UDP avoids retransmission delays and connection handshakes, providing minimal latency essential for real-time media."
                                          }
                                      ],
                  "summary":  "Master TCP reliability, 3-way handshake, 4-way termination, sliding window flow control, and UDP low-latency streaming.",
                  "exam_tip":  "Placement Tip: When asked why DNS uses UDP: \u0027DNS queries are small single-packet requests (under 512 bytes). Avoiding TCP\u0027s 3-way handshake round trips makes resolution 3x faster.\u0027",
                  "subject_id":  107,
                  "subject_name":  "OS \u0026 Computer Networks",
                  "part2":  "* **Handshake:** SYN -\u003e SYN-ACK -\u003e ACK.\n* **Teardown:** FIN -\u003e ACK -\u003e FIN -\u003e ACK.\n* **Flow Control:** Receiver-driven (advertised window in TCP header).\n* **Congestion Control:** Network-driven (Slow Start, Congestion Avoidance, Fast Retransmit via 3 duplicate ACKs)."
              },
    "10202":  {
                  "core_formulas":  [
                                        "Execution Order: FROM -\u003e WHERE -\u003e GROUP BY -\u003e HAVING -\u003e SELECT -\u003e ORDER BY -\u003e LIMIT",
                                        "WHERE filters individual rows before grouping; HAVING filters aggregated groups after grouping",
                                        "COUNT(*) counts all rows including NULLs; COUNT(col) counts only non-null values"
                                    ],
                  "syllabus":  [
                                   "Standard SQL Query Execution Order (FROM to LIMIT)",
                                   "Filtering Rows with WHERE and Pattern Matching (LIKE, IN, BETWEEN)",
                                   "Aggregate Functions (COUNT, SUM, AVG, MIN, MAX)",
                                   "Grouping Rows with GROUP BY and Post-Aggregation Filtering with HAVING"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nImagine organizing a university sports festival:\n1. **WHERE** is the security gate: checking student ID cards and turning away outsiders *before* they enter the stadium.\n2. **GROUP BY** is gathering everyone into colored team bleachers (Red House, Blue House).\n3. **HAVING** is the referee checking *after* grouping: \u0027Only teams with more than 15 players may enter the tug-of-war!\u0027\n\n### âš¡ Core Rule \u0026 Syntax\nThe most common mistake is attempting to use aggregate functions inside `WHERE`. That is forbidden because `WHERE` runs *before* groups are created!\n```sql\nSELECT \n    department, \n    COUNT(*) AS total_employees,\n    AVG(salary) AS avg_salary\nFROM employees\nWHERE status = \u0027Active\u0027               -- Filters raw rows first\nGROUP BY department                  -- Creates department groups\nHAVING AVG(salary) \u003e 60000           -- Filters grouped statistics\nORDER BY avg_salary DESC             -- Sorts final results\nLIMIT 5;                             -- Takes top 5\n```\n\n### ðŸŽ¯ Placement Interview Tip\n**Memorize the Logical Execution Order!** Interviewers love asking why column aliases declared in `SELECT` cannot be referenced in `WHERE`:\nBecause `WHERE` executes in Phase 2, while `SELECT` (where the alias is born) doesn\u0027t execute until Phase 5!",
                  "chapter_id":  10202,
                  "title":  "Basic SELECT, WHERE, GROUP BY \u0026 HAVING",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  102021,
                                              "question_number":  1,
                                              "question":  "In the standard logical SQL execution order, which clause is processed immediately before GROUP BY?",
                                              "options":  {
                                                              "A":  "SELECT",
                                                              "B":  "WHERE",
                                                              "C":  "HAVING",
                                                              "D":  "ORDER BY"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Logical SQL execution order is FROM -\u003e WHERE -\u003e GROUP BY -\u003e HAVING -\u003e SELECT -\u003e ORDER BY -\u003e LIMIT."
                                          },
                                          {
                                              "id":  102022,
                                              "question_number":  2,
                                              "question":  "Why does the query \u0027SELECT dept, AVG(salary) FROM emp WHERE AVG(salary) \u003e 50000 GROUP BY dept;\u0027 throw a syntax error?",
                                              "options":  {
                                                              "A":  "Aggregate functions like AVG() cannot be evaluated in a WHERE clause",
                                                              "B":  "AVG() requires integer columns only",
                                                              "C":  "GROUP BY must always precede the WHERE clause",
                                                              "D":  "The salary column must be indexed before aggregating"
                                                          },
                                              "correct_option":  "A",
                                              "explanation":  "WHERE filters individual rows before grouping occurs. Filtering based on aggregate values must be written in the HAVING clause."
                                          }
                                      ],
                  "summary":  "Master the logical SQL execution order, WHERE vs HAVING clause distinctions, aggregate functions, and multi-column grouping.",
                  "exam_tip":  "Placement Tip: When asked \u0027Find departments with more than 5 employees earning over 50k\u0027, write: WHERE salary \u003e 50000 GROUP BY dept HAVING COUNT(*) \u003e 5.",
                  "subject_id":  102,
                  "subject_name":  "SQL \u0026 Database Management",
                  "part2":  "* **Logical Query Processing Order:**\n  1. `FROM` \u0026 `JOIN` (Identify source tables and Cartesian/joined rows)\n  2. `WHERE` (Filter base rows)\n  3. `GROUP BY` (Aggregate into buckets)\n  4. `HAVING` (Filter aggregated groups)\n  5. `SELECT` (Evaluate expressions and column aliases)\n  6. `DISTINCT` (Deduplicate rows)\n  7. `ORDER BY` (Sort output rows)\n  8. `LIMIT / OFFSET` (Slice row window)\n* **Aggregate Nuances:**\n  - `COUNT(*)`: Returns total row count including NULL rows.\n  - `COUNT(salary)`: Returns count of rows where `salary IS NOT NULL`.\n  - `AVG(salary)`: Sum divided by non-null count (does not divide by NULL count!).\n* **Pattern Matching:**\n  - `\u0027A%\u0027`: Starts with capital A.\n  - `\u0027%tech%\u0027`: Contains substring \u0027tech\u0027.\n  - `\u0027_B%\u0027`: Second character is B."
              },
    "10302":  {
                  "core_formulas":  [
                                        "Cosine Similarity: cos(Î¸) = (A Â· B) / (||A|| * ||B||)",
                                        "RAG Pipeline: User Query -\u003e Embed -\u003e Vector DB Retrieval -\u003e Prompt Augmentation -\u003e LLM Answer",
                                        "Few-Shot: Prompt = System Context + 2-3 Exemplars (Input/Output) + Target Task"
                                    ],
                  "syllabus":  [
                                   "Prompting Paradigms: Zero-Shot, Few-Shot, and Role Prompting",
                                   "Reasoning Scaffolding: Chain-of-Thought (CoT) and Step-by-Step Elicitation",
                                   "RAG Architecture: Chunking, Vector Embeddings, and Vector Databases",
                                   "RAG vs Fine-Tuning: Decision Criteria and Cost Analysis"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\n**Retrieval-Augmented Generation (RAG)** is like taking an **Open-Book Exam**:\n- Relying solely on a base LLM is like taking a closed-book test based on whatever books you memorized years ago (your memory might be outdated, fuzzy, or missing private company notes).\n- In RAG, before you write your answer, a research assistant rushes to the library, finds the exact 3 relevant textbook paragraphs, places them on your desk, and you write a grounded, factually verified answer citing those exact pages!\n\n### âš¡ Core Rule \u0026 Syntax\nRAG overcomes LLM knowledge cutoffs and hallucinations by grounding generation in verified external documents.\n```\nStep 1: Ingestion\nRaw Docs -\u003e Split into Chunks (500 tokens) -\u003e Generate Vector Embeddings -\u003e Store in Vector DB\n\nStep 2: Retrieval \u0026 Generation\nUser Question -\u003e Embed Question -\u003e Vector Search (Cosine Similarity) \n              -\u003e Retrieve Top-K Chunks -\u003e Construct Augmented Prompt -\u003e LLM Output\n```\n```python\n# Augmented Prompt Structure\naugmented_prompt = f\"\"\"You are an expert tutor. Answer strictly using the context below.\nContext:\n{retrieved_chunks}\n\nQuestion: {user_query}\nAnswer:\"\"\"\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen an interviewer asks **\u0027Why use RAG instead of Fine-Tuning a model?\u0027**:\n1. **Freshness:** RAG provides real-time access to live data without retraining.\n2. **Cost:** Retraining/fine-tuning costs thousands of dollars; adding docs to a vector DB costs pennies.\n3. **Traceability:** RAG can quote exact document links and citations for auditability.",
                  "chapter_id":  10302,
                  "title":  "Prompt Engineering, Zero-Shot \u0026 RAG",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  103021,
                                              "question_number":  1,
                                              "question":  "What is the primary architectural purpose of Retrieval-Augmented Generation (RAG)?",
                                              "options":  {
                                                              "A":  "To compress neural network weights into 8-bit integers",
                                                              "B":  "To retrieve external factual documents and augment LLM prompts with verified context",
                                                              "C":  "To train neural networks without any backpropagation",
                                                              "D":  "To replace relational databases with flat text files"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "RAG retrieves relevant domain documents from external sources (e.g., vector databases) to ground LLM completions in verifiable, up-to-date context."
                                          },
                                          {
                                              "id":  103022,
                                              "question_number":  2,
                                              "question":  "Which prompt engineering technique explicitly provides 2-3 input-output demonstration examples within the prompt?",
                                              "options":  {
                                                              "A":  "Zero-Shot Prompting",
                                                              "B":  "Few-Shot Prompting",
                                                              "C":  "Reinforcement Learning from Human Feedback (RLHF)",
                                                              "D":  "Gradient Descent Prompting"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Few-Shot prompting supplies a few exemplary demonstration pairs in-context so the model learns the expected formatting, style, and task structure."
                                          }
                                      ],
                  "summary":  "Master prompt engineering strategies, Zero-Shot vs Few-Shot learning, Chain-of-Thought (CoT), and Retrieval-Augmented Generation (RAG) architectures.",
                  "exam_tip":  "Placement Tip: When asked how to improve accuracy on complex math or logic puzzles, immediately propose Chain-of-Thought (CoT) prompting to decompose problem steps.",
                  "subject_id":  103,
                  "subject_name":  "AI \u0026 Modern Tech Concepts",
                  "part2":  "* **Prompting Techniques:**\n  - *Zero-Shot:* Directly instructing the model with zero example demonstrations.\n  - *Few-Shot:* Providing 2-3 input-output demonstration pairs in the prompt to enforce format.\n  - *Chain-of-Thought (CoT):* Appending \u0027Think step by step\u0027 to prompt the model to generate intermediate reasoning before giving its final answer.\n* **RAG Pipeline Components:**\n  - *Chunking Strategy:* Fixed-size (e.g. 512 tokens with 50-token overlap) or semantic split.\n  - *Embedding Model:* Converts text chunks into dense floating-point arrays (e.g., OpenAI text-embedding-3, BERT).\n  - *Vector Databases:* Pinecone, Milvus, ChromaDB, Weaviate, pgvector.\n  - *Metric:* Cosine Similarity or Dot Product measures closeness in embedding space."
              },
    "10104":  {
                  "core_formulas":  [
                                        "Class.mro() returns the C3 Linearization order for method resolution",
                                        "Private attributes: __name becomes _ClassName__name via name mangling",
                                        "@classmethod receives \u0027cls\u0027; @staticmethod receives neither \u0027self\u0027 nor \u0027cls\u0027"
                                    ],
                  "syllabus":  [
                                   "Classes, Instances, and Encapsulation (Public, Protected, Private)",
                                   "Inheritance, \u0027super()\u0027, and Method Resolution Order (MRO)",
                                   "Polymorphism and Operator Overloading (Dunder Methods)",
                                   "@classmethod vs @staticmethod vs Instance Methods"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nA class is the architectural blueprint of an electric car; an object is the physical car driving on the road.\n**Polymorphism** is like the accelerator pedal: whether the car is a Tesla, a BMW i4, or an electric scooter, you press the exact same pedal (`accelerate()`), but each vehicle activates its own motors differently under the hood!\n\n### âš¡ Core Rule \u0026 Syntax\nPython supports full OOP with single, multiple, and multilevel inheritance.\n```python\nclass Animal:\n    def __init__(self, name: str):\n        self.name = name  # Instance attribute\n    \n    def speak(self) -\u003e str:\n        raise NotImplementedError\n\nclass Dog(Animal):\n    def speak(self) -\u003e str:\n        return f\"{self.name} says Woof!\"\n\nclass Cat(Animal):\n    def speak(self) -\u003e str:\n        return f\"{self.name} says Meow!\"\n\n# Polymorphism in action:\nanimals = [Dog(\"Buddy\"), Cat(\"Luna\")]\nfor a in animals:\n    print(a.speak())  # Unified interface, distinct behavior!\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked about **`@classmethod` vs `@staticmethod`**:\n- `@classmethod` takes `cls` as first argument. Used for factory constructors (e.g. `User.from_json(data)`).\n- `@staticmethod` takes neither `self` nor `cls`. It\u0027s a plain utility function logically scoped inside the class namespace.",
                  "chapter_id":  10104,
                  "title":  "Object-Oriented Programming \u0026 Polymorphism",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  101041,
                                              "question_number":  1,
                                              "question":  "What happens when an attribute name is prefixed with two leading underscores (e.g., __salary) in a Python class?",
                                              "options":  {
                                                              "A":  "Python marks the attribute read-only at the OS kernel level",
                                                              "B":  "Python performs name mangling, transforming it to _ClassName__salary",
                                                              "C":  "The attribute is automatically deleted when the method returns",
                                                              "D":  "The compiler converts the attribute into a static C-type integer"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "To prevent accidental overriding in subclasses, Python mangles identifiers with double leading underscores by prepending _ClassName."
                                          },
                                          {
                                              "id":  101042,
                                              "question_number":  2,
                                              "question":  "What is the first parameter automatically passed to a method decorated with @classmethod?",
                                              "options":  {
                                                              "A":  "The current instance (self)",
                                                              "B":  "The class object itself (cls)",
                                                              "C":  "The superclass reference",
                                                              "D":  "A dictionary of all class variables"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "@classmethod receives the class object (cls) as its first argument rather than an instance (self), making it ideal for alternative constructors."
                                          }
                                      ],
                  "summary":  "Master classes, inheritance, dunder methods (__init__, __str__, __repr__), @classmethod vs @staticmethod, and Method Resolution Order (MRO).",
                  "exam_tip":  "Placement Tip: When asked \u0027Does Python support multiple inheritance?\u0027, say: \u0027Yes, Python handles the diamond problem cleanly using Method Resolution Order (MRO) calculated by C3 Linearization.\u0027",
                  "subject_id":  101,
                  "subject_name":  "Python \u0026 Coding Logic",
                  "part2":  "* **Access Modifiers in Python:**\n  - `public`: `self.data` (accessible anywhere).\n  - `protected` (convention): `self._data` (indicates internal use, accessible).\n  - `private` (enforced): `self.__data` (name mangled to `_ClassName__data`).\n* **Dunder Methods (Data Model):**\n  - `__init__(self)`: Instance initializer.\n  - `__str__(self)`: Readable text for end users (`print(obj)`).\n  - `__repr__(self)`: Unambiguous representation for developers/debugging.\n  - `__len__(self)`: Enables `len(obj)`.\n  - `__eq__(self, other)`: Enables `obj1 == obj2`.\n* **Multiple Inheritance MRO:** Python uses the **C3 Linearization** algorithm. Inspect with `ClassName.__mro__`.\n* **super():** Delegates method calls to the next class in the MRO hierarchy."
              },
    "10401":  {
                  "core_formulas":  [
                                        "Net Successive Change: (a + b + (a * b) / 100)%",
                                        "Profit % = ((SP - CP) / CP) * 100%; Loss % = ((CP - SP) / CP) * 100%",
                                        "If A is R% more than B, B is (R / (100 + R) * 100)% less than A",
                                        "Dishonest Weight Profit % = (Error / (True Weight - Error)) * 100%"
                                    ],
                  "syllabus":  [
                                   "Fraction-to-Percentage Conversions and Mental Multipliers",
                                   "Successive Percentage Changes and the Net Formula",
                                   "Profit, Loss, and Cost Price (CP) vs Selling Price (SP)",
                                   "Marked Price (MP), Discounts, and Dishonest Dealer Problems"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nPercentage is the universal measuring tape of finance:\nIf Store A announces *\u0027\\$20 off a \\$100 jacket\u0027* and Store B announces *\u0027\\$15 off a \\$50 shirt\u0027*, your wallet saves more money in Store A, but Store B gave you a much higher discount rate (**30% vs 20%**)! Percentages normalize different price scales so you can compare deals instantly.\n\n### âš¡ Core Rule \u0026 Syntax\nEliminate long schoolbook algebra by using **decimal multipliers**:\n- Increase of $20\\% \\implies \\times 1.20$\n- Decrease of $15\\% \\implies \\times 0.85$\n- **Successive Changes Formula:**\n  $$\\text{Net Change} = a + b + \\frac{a \\times b}{100}$$\n  *Example:* Price rises $20\\%$ ($a = +20$) then drops $10\\%$ ($b = -10$):\n  $$\\text{Net} = 20 - 10 + \\frac{20 \\times (-10)}{100} = 10 - 2 = +8\\% \\text{ increase}$$\n\n### ðŸŽ¯ Placement Interview Tip\nIn aptitude exams (TCS NQT, Infosys, Cognizant, Wipro), memorize core fraction equivalents to solve problems in under 30 seconds:\n- $1/2 = 50\\%, 1/3 = 33.33\\%, 1/4 = 25\\%, 1/5 = 20\\%$\n- $1/6 = 16.67\\%, 1/7 = 14.28\\%, 1/8 = 12.5\\%, 1/9 = 11.11\\%, 1/12 = 8.33\\%$",
                  "chapter_id":  10401,
                  "title":  "Quantitative: Percentages, Profit \u0026 Loss",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  104011,
                                              "question_number":  1,
                                              "question":  "If an item\u0027s price is increased by 20% and subsequently decreased by 20%, what is the net percentage change in price?",
                                              "options":  {
                                                              "A":  "0% (no change)",
                                                              "B":  "4% decrease",
                                                              "C":  "4% increase",
                                                              "D":  "2% decrease"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Net change = a + b + (a * b) / 100 = 20 - 20 + (20 * -20) / 100 = -4% (a 4% net decrease)."
                                          },
                                          {
                                              "id":  104012,
                                              "question_number":  2,
                                              "question":  "What is the single equivalent discount corresponding to two successive discounts of 20% and 10%?",
                                              "options":  {
                                                              "A":  "30%",
                                                              "B":  "28%",
                                                              "C":  "25%",
                                                              "D":  "18%"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Single equivalent discount = D1 + D2 - (D1 * D2) / 100 = 20 + 10 - (200 / 100) = 30 - 2 = 28%."
                                          }
                                      ],
                  "summary":  "Master percentage shortcuts, successive percentage change formulas, profit/loss multipliers, marked price, and discount calculations.",
                  "exam_tip":  "Placement Tip: When two successive discounts of 20% and 10% are given, never add them to 30%! Use 20 + 10 - (200/100) = 28% discount.",
                  "subject_id":  104,
                  "subject_name":  "Aptitude \u0026 Interview Prep",
                  "part2":  "* **Key Formula Bank:**\n  - $CP = \\frac{SP \\times 100}{100 + \\text{Profit}\\%}$\n  - $SP = MP \\times \\left(1 - \\frac{\\text{Discount}\\%}{100}\\right)$\n  - Successive discounts $D_1$ and $D_2$: Single Equivalent Discount $= D_1 + D_2 - \\frac{D_1 \\times D_2}{100}$\n* **A-B Rule (Inverse Proportionality):**\n  - If the price of sugar rises by $25\\%$ ($1/4$), consumption must drop by $\\frac{1}{4+1} = \\frac{1}{5} = 20\\%$ to keep expenditure unchanged!\n* **False Weight Formula:**\n  - $\\text{Gain}\\% = \\frac{\\text{Error}}{\\text{True Weight} - \\text{Error}} \\times 100\\%$."
              },
    "10805":  {
                  "core_formulas":  [
                                        "Room verifies SQL queries at compile time, eliminating runtime SQLite syntax errors",
                                        "Hilt: @AndroidEntryPoint injects dependencies into Activities/Fragments; @HiltViewModel into ViewModels",
                                        "Network Bound Resource: emit cached Room data -\u003e fetch API -\u003e save to Room -\u003e Room auto-emits updated data via Flow"
                                    ],
                  "syllabus":  [
                                   "Room Database: @Entity, @Dao, @Database, Migrations \u0026 Flow queries",
                                   "Retrofit \u0026 OkHttp: Converters, Interceptors, and Authenticator",
                                   "Dependency Injection Principles \u0026 Dagger Hilt Architecture",
                                   "Offline-First Network-Bound-Resource Pattern"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nDependency Injection is like having your computer custom-built by an expert assembly shop according to your parts list (`@Inject`), instead of you fabricating silicon chips, soldering motherboards, and wiring power cables yourself in your bedroom!\n\n### âš¡ Core Rule \u0026 Syntax\n```kotlin\n// Room DAO with Reactive Flow\n@Dao\ninterface SubjectDao {\n    @Query(\"SELECT * FROM subjects ORDER BY title ASC\")\n    fun getAllSubjects(): Flow\u003cList\u003cSubjectEntity\u003e\u003e\n    \n    @Insert(onConflict = OnConflictStrategy.REPLACE)\n    suspend fun insertAll(subjects: List\u003cSubjectEntity\u003e)\n}\n\n// Retrofit API Interface\ninterface SynapseApi {\n    @GET(\"curriculum/subjects\")\n    suspend fun getSubjects(): Response\u003cList\u003cSubjectDto\u003e\u003e\n}\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked \u0027How does Room notify UI when the database table updates?\u0027, reply: **\u0027When a DAO method returns a `Flow\u003cT\u003e`, Room observes table invalidation triggers in SQLite. Whenever any INSERT/UPDATE/DELETE touches that table, Room automatically queries the new dataset and re-emits down the Flow!\u0027**",
                  "chapter_id":  10805,
                  "title":  "Room Database, Retrofit Networking \u0026 Dependency Injection (Hilt)",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  108051,
                                              "question_number":  1,
                                              "question":  "What is the primary advantage of using Room Database over raw SQLiteOpenHelper in Android?",
                                              "options":  {
                                                              "A":  "Room does not use SQLite",
                                                              "B":  "Room performs compile-time verification of SQL queries and returns reactive Flow/LiveData observables",
                                                              "C":  "Room only stores JSON strings",
                                                              "D":  "Room executes without background threads"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Room validates SQL queries at compile time to eliminate runtime syntax crashes and natively integrates with Kotlin Coroutines/Flow."
                                          },
                                          {
                                              "id":  108052,
                                              "question_number":  2,
                                              "question":  "What happens when a Room DAO method returns a \u0027Flow\u003cList\u003cT\u003e\u003e\u0027 and a new record is inserted into that table?",
                                              "options":  {
                                                              "A":  "The Flow completes immediately",
                                                              "B":  "Room detects table invalidation and automatically queries and emits the updated list to active collectors",
                                                              "C":  "The app crashes with an exception",
                                                              "D":  "The table is cleared"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Room installs an invalidation tracker that triggers automatic query re-execution and emissions whenever table records change."
                                          }
                                      ],
                  "summary":  "Master Room SQLite abstraction (Entity, DAO, Database), Retrofit REST client with OkHttp interceptors, and Hilt DI container.",
                  "exam_tip":  "Placement Tip: When asked difference between OkHttp Interceptor and Authenticator: \u0027Interceptors append headers (like auth Bearer tokens) to all requests; Authenticator specifically handles 401 Unauthorized responses to refresh expired tokens.\u0027",
                  "subject_id":  108,
                  "subject_name":  "Android \u0026 App Architecture",
                  "part2":  "* **Room:** `@Entity` (table schema), `@Dao` (queries/operations), `@Database` (database holder, version, migrations).\n* **Retrofit:** Uses OkHttp for HTTP/2 connection pooling, caching, and interceptors.\n* **Hilt:** `@Singleton`, `@ActivityScoped`, `@ViewModelScoped` manage lifecycle of injected singletons and repositories."
              },
    "10503":  {
                  "core_formulas":  [
                                        "Floyd\u0027s Cycle: fast moves 2 steps, slow moves 1 step. Collision proves cycle existence.",
                                        "Cycle Start: Reset one pointer to head; move both 1 step until they meet.",
                                        "In-place Reversal: prev = null, curr = head; while curr: next = curr.next, curr.next = prev, prev = curr, curr = next"
                                    ],
                  "syllabus":  [
                                   "Singly vs Doubly Linked List Node Structure",
                                   "Iterative \u0026 Recursive In-Place Reversal",
                                   "Floyd\u0027s Tortoise \u0026 Hare Cycle Detection Algorithm",
                                   "Finding Middle Element \u0026 Palindrome Linked List"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nA linked list is like a treasure hunt: each clue card has a message and coordinates pointing to the next card.\nFast \u0026 Slow pointers are like two athletes on a circular running track: the 2x runner will inevitably lap and bump into the 1x runner!\n\n### âš¡ Core Rule \u0026 Syntax\n```python\n# Floyd\u0027s Cycle Detection O(N) time, O(1) space\ndef has_cycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow == fast:\n            return True\n    return False\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen reversing a linked list, use a dummy head node `dummy = ListNode(0, head)` to eliminate edge cases when modifying the first node of the list.",
                  "chapter_id":  10503,
                  "title":  "Linked Lists \u0026 Fast/Slow Pointers",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  105031,
                                              "question_number":  1,
                                              "question":  "What is the time complexity to find the middle node of a singly linked list in a single pass?",
                                              "options":  {
                                                              "A":  "O(1)",
                                                              "B":  "O(log N)",
                                                              "C":  "O(N)",
                                                              "D":  "O(N^2)"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "Using fast and slow pointers, the list is traversed once in O(N) time."
                                          },
                                          {
                                              "id":  105032,
                                              "question_number":  2,
                                              "question":  "In Floyd\u0027s Cycle Detection Algorithm, if a cycle exists, why must fast and slow pointers meet?",
                                              "options":  {
                                                              "A":  "Fast pointer stops",
                                                              "B":  "Relative distance between fast and slow decreases by 1 each step",
                                                              "C":  "Slow pointer is faster",
                                                              "D":  "Nodes are indexed"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Fast moves 2 steps while slow moves 1 step, so the distance between them shrinks by 1 step in each iteration inside the cycle."
                                          }
                                      ],
                  "summary":  "Master singly/doubly linked lists, in-place reversal, Floyd\u0027s cycle detection, and middle element lookup.",
                  "exam_tip":  "Placement Tip: Always verify null checks (`curr != null \u0026\u0026 curr.next != null`) before dereferencing pointers to avoid NullPointerException / AttributeError.",
                  "subject_id":  105,
                  "subject_name":  "Data Structures \u0026 Algorithms",
                  "part2":  "* **Node Structure:** `val`, `next` (and `prev` for DLL).\n* **Middle of List:** When `fast` reaches end (`fast == None` or `fast.next == None`), `slow` is at the exact middle.\n* **Cycle Detection:** Floyd\u0027s Tortoise and Hare algorithm detects cycles in $O(N)$ time with $O(1)$ space."
              },
    "10203":  {
                  "core_formulas":  [
                                        "INNER JOIN: Rows where ON predicate matches on BOTH sides",
                                        "LEFT JOIN: All rows from left table + matched right rows (NULL if no match)",
                                        "Find missing items: LEFT JOIN ... ON ... WHERE right_table.id IS NULL"
                                    ],
                  "syllabus":  [
                                   "Venn Diagram Foundations: INNER JOIN vs OUTER JOINs",
                                   "LEFT JOIN and Identifying Orphan/Missing Records",
                                   "Self Joins for Hierarchical and Manager-Employee Data",
                                   "Cross Joins (Cartesian Products) and Join Performance"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nThink of two lists: **Students** and **Library Book Borrowers**:\n- **INNER JOIN:** Students who currently have a borrowed book (intersection of both lists).\n- **LEFT JOIN:** Every single student in the school. If they borrowed a book, show the title; if they have zero books, their book column says `NULL`.\n- **Finding Non-Borrowers:** Take the `LEFT JOIN` and filter `WHERE book_id IS NULL`â€”instantly giving you all students who have never borrowed a book!\n\n### âš¡ Core Rule \u0026 Syntax\nJoin matching is determined by the `ON` clause condition.\n```sql\n-- 1. INNER JOIN\nSELECT e.full_name, d.dept_name\nFROM employees e\nINNER JOIN departments d ON e.dept_id = d.dept_id;\n\n-- 2. Find customers who have NEVER placed an order\nSELECT c.customer_id, c.customer_name\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL;\n\n-- 3. Self Join (Employee and their Manager)\nSELECT \n    emp.full_name AS employee,\n    mgr.full_name AS manager\nFROM employees emp\nLEFT JOIN employees mgr ON emp.manager_id = mgr.emp_id;\n```\n\n### ðŸŽ¯ Placement Interview Tip\nInterviewers will frequently ask you: **\u0027What happens if you omit the ON condition in a JOIN?\u0027**\nIt produces a **Cartesian Product (CROSS JOIN)**! If Table A has 1,000 rows and Table B has 1,000 rows, the query generates $1,000 \\times 1,000 = 1,000,000$ rows, often crashing production memory!",
                  "chapter_id":  10203,
                  "title":  "JOIN Operations (INNER, LEFT, RIGHT, FULL OUTER)",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  102031,
                                              "question_number":  1,
                                              "question":  "If Table A contains 6 rows and Table B contains 5 rows, how many rows will a CROSS JOIN produce?",
                                              "options":  {
                                                              "A":  "11 rows",
                                                              "B":  "30 rows",
                                                              "C":  "1 row",
                                                              "D":  "6 rows"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "A CROSS JOIN produces the Cartesian product of two tables: 6 * 5 = 30 rows."
                                          },
                                          {
                                              "id":  102032,
                                              "question_number":  2,
                                              "question":  "Which query correctly finds all students who have NOT enrolled in any course?",
                                              "options":  {
                                                              "A":  "SELECT s.id FROM Students s INNER JOIN Enrollments e ON s.id = e.student_id",
                                                              "B":  "SELECT s.id FROM Students s LEFT JOIN Enrollments e ON s.id = e.student_id WHERE e.course_id IS NULL",
                                                              "C":  "SELECT s.id FROM Students s RIGHT JOIN Enrollments e ON s.id = e.student_id",
                                                              "D":  "SELECT s.id FROM Students s CROSS JOIN Enrollments e WHERE s.id = 0"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "A LEFT JOIN combined with a WHERE condition testing for NULL in the right table\u0027s key is the standard SQL anti-join pattern to identify unmatched records."
                                          }
                                      ],
                  "summary":  "Master relational joins (INNER, LEFT, RIGHT, FULL OUTER), self joins, cross joins, and pattern strategies for finding missing data.",
                  "exam_tip":  "Placement Tip: When asked to find duplicates in a table without window functions, write: SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) \u003e 1.",
                  "subject_id":  102,
                  "subject_name":  "SQL \u0026 Database Management",
                  "part2":  "* **Join Types Matrix:**\n  - `INNER JOIN`: Only matching rows from both tables.\n  - `LEFT JOIN`: All left rows + matching right rows (unmatched right columns are `NULL`).\n  - `RIGHT JOIN`: All right rows + matching left rows.\n  - `FULL OUTER JOIN`: All rows from both tables (combines LEFT and RIGHT join).\n  - `CROSS JOIN`: Cartesian product ($M \\times N$ rows).\n* **Anti-Join Pattern (Not Exists):**\n  - `SELECT a.* FROM a LEFT JOIN b ON a.id = b.a_id WHERE b.id IS NULL;`\n* **Self Join Rules:**\n  - Always assign distinct aliases (e.g. `e1` and `e2`).\n  - Commonly used for organizational hierarchies, predecessor-successor tasks, and pair comparisons."
              },
    "10301":  {
                  "core_formulas":  [
                                        "Rule of Thumb: 1 token â‰ˆ 4 characters of English text (â‰ˆ 0.75 words)",
                                        "Sampling: P(w_t | w_1...w_{t-1}) = Softmax(logits / Temperature)",
                                        "Temperature = 0.0 =\u003e Greedy Deterministic; Temperature = 1.0 =\u003e High Variety"
                                    ],
                  "syllabus":  [
                                   "Transformer Architecture \u0026 Autoregressive Next-Token Prediction",
                                   "Tokenization: Byte-Pair Encoding (BPE) and WordPiece",
                                   "Inference Sampling Parameters: Temperature, Top-P, and Top-K",
                                   "Context Window Constraints and Attention Scaling"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nTokens are like LEGO blocks or musical syllables of language rather than whole words.\nAn LLM doesn\u0027t read text letter-by-letter or word-by-word; it breaks text into subword token IDs. It then functions like an ultra-smart predictive pianist: given the preceding musical notes, it computes the most harmonious and probable next note to strike!\n\n### âš¡ Core Rule \u0026 Syntax\nAt its heart, an autoregressive LLM is a probabilistic next-token predictor trained on billions of parameters.\n- **Tokenization:** `\"ChatGPT is awesome\"` $\\to$ `[\u0027Chat\u0027, \u0027G\u0027, \u0027PT\u0027, \u0027 is\u0027, \u0027 awesome\u0027]` $\\to$ `[9906, 38, 11571, 374, 7499]`.\n- **Inference Sampling:**\n  - `Temperature`: Divides logit probabilities. Lower values ($0.1 - 0.3$) make answers focused and deterministic (ideal for code and math). Higher values ($0.7 - 1.0$) encourage creative linguistic diversity.\n  - `Top-P (Nucleus Sampling)`: Picks from the smallest set of top tokens whose cumulative probability exceeds threshold $P$ (e.g., $0.9$).\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked **\u0027What is the difference between Pre-training and Fine-tuning?\u0027**:\n- **Pre-training:** Self-supervised learning on massive internet-scale text corpora predicting the next token (costs millions of dollars in GPU clusters).\n- **Fine-tuning (RLHF / Instruction Tuning):** Supervised alignment training on curated question-answer pairs and human feedback to teach the model how to follow instructions politely and safely.",
                  "chapter_id":  10301,
                  "title":  "Large Language Models (LLMs) \u0026 Tokens",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  103011,
                                              "question_number":  1,
                                              "question":  "Approximately how many English words does 1,000 tokens represent in modern LLM tokenizers?",
                                              "options":  {
                                                              "A":  "100 words",
                                                              "B":  "750 words",
                                                              "C":  "2,000 words",
                                                              "D":  "10,000 words"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "As a standard rule of thumb in LLM tokenization, 1 token represents roughly 0.75 words, meaning 1,000 tokens equals approximately 750 words."
                                          },
                                          {
                                              "id":  103012,
                                              "question_number":  2,
                                              "question":  "What is the primary effect of setting the sampling Temperature to 0.0 during LLM text generation?",
                                              "options":  {
                                                              "A":  "The model generates completely random words",
                                                              "B":  "The model executes greedy decoding, selecting the highest-probability token deterministically",
                                                              "C":  "The model enters sleep mode to conserve GPU wattage",
                                                              "D":  "The model skips tokenization and prints raw binary"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "A temperature of 0.0 turns off stochastic sampling, forcing the model to greedily pick the token with the highest predicted probability at each step."
                                          }
                                      ],
                  "summary":  "Understand transformer foundational models, subword tokenization (BPE), next-token prediction, temperature, and context windows.",
                  "exam_tip":  "Placement Tip: When asked \u0027Why do LLMs struggle with counting letters in words?\u0027, answer: \u0027Because LLMs see subword token IDs, not raw individual characters, so word spelling requires token-boundary decomposition.\u0027",
                  "subject_id":  103,
                  "subject_name":  "AI \u0026 Modern Tech Concepts",
                  "part2":  "* **Core LLM Metrics:**\n  - $1,000\\text{ tokens} \\approx 750\\text{ words}$.\n  - *Context Window:* Maximum sum of prompt tokens + output tokens the attention mechanism can process simultaneously (e.g. 8k, 32k, 128k, 1M).\n* **Generation Parameters:**\n  - `Temperature = 0.0`: Greedy decoding (always picks highest logit, zero randomness).\n  - `Top-K`: Restricts candidate tokens to top $K$ most likely candidates.\n  - `Top-P`: Restricts candidates to smallest cumulative probability pool $\\le P$.\n* **Hallucination:** When an LLM generates factually false or unverifiable assertions with high confidence. Mitigated by RAG and temperature tuning.\n* **Vector Embeddings:** Dense vector representations (e.g. 1536 dimensions) where semantic similarity correlates with vector closeness."
              },
    "10103":  {
                  "core_formulas":  [
                                        "LEGB Rule: Local -\u003e Enclosing -\u003e Global -\u003e Built-in",
                                        "*args collects extra positional arguments into a tuple; **kwargs collects keyword arguments into a dict",
                                        "@decorator is syntactic sugar for: func = decorator(func)"
                                    ],
                  "syllabus":  [
                                   "LEGB Variable Scope Hierarchy (Local, Enclosing, Global, Built-in)",
                                   "Arbitrary Arguments (*args, **kwargs) and Unpacking",
                                   "First-Class Functions, Closures, and Decorators",
                                   "Lambda Expressions, map(), and filter()"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nVariable scope in Python is like security clearance levels in a corporate office building (LEGB):\n- **Local:** What you write on your desk notepad (only you see it).\n- **Enclosing:** Whiteboard in your department conference room.\n- **Global:** Announcement board in the main company cafeteria.\n- **Built-in:** Laws of the land (gravity, standard calendar).\nYou can see and read the cafeteria announcements from your office desk, but people in the cafeteria cannot read your private desk notepad!\n\n### âš¡ Core Rule \u0026 Syntax\nFunctions in Python are **first-class citizens**â€”they can be passed as arguments, assigned to variables, and returned from other functions.\n```python\n# 1. *args (tuple) \u0026 **kwargs (dict)\ndef greet(greeting, *names, **options):\n    shout = options.get(\"shout\", False)\n    for name in names:\n        msg = f\"{greeting}, {name}!\"\n        print(msg.upper() if shout else msg)\n\n# 2. Lambda (anonymous one-liner function)\nsquare = lambda x: x * x\n\n# 3. Decorator (wraps another function)\ndef timer_decorator(func):\n    def wrapper(*args, **kwargs):\n        print(\"Calling function...\")\n        return func(*args, **kwargs)\n    return wrapper\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked **\u0027What is a Python Decorator?\u0027**, give this crisp definition:\n\u0027A decorator is a higher-order function that takes another function as an argument, extends or wraps its behavior without modifying its source code, and returns the modified function.\u0027",
                  "chapter_id":  10103,
                  "title":  "Functions, Scope \u0026 Lambda Expressions",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  101031,
                                              "question_number":  1,
                                              "question":  "What is the correct resolution order Python follows when looking up a variable name?",
                                              "options":  {
                                                              "A":  "Global -\u003e Local -\u003e Enclosing -\u003e Built-in",
                                                              "B":  "Local -\u003e Enclosing -\u003e Global -\u003e Built-in (LEGB)",
                                                              "C":  "Built-in -\u003e Global -\u003e Enclosing -\u003e Local",
                                                              "D":  "Local -\u003e Global -\u003e Enclosing -\u003e Built-in"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Python follows the LEGB rule: Local first, then Enclosing (outer function), Global (module level), and finally Built-in."
                                          },
                                          {
                                              "id":  101032,
                                              "question_number":  2,
                                              "question":  "What data structures do *args and **kwargs unpack arguments into inside a function?",
                                              "options":  {
                                                              "A":  "*args into a list, **kwargs into a tuple",
                                                              "B":  "*args into a tuple, **kwargs into a dictionary",
                                                              "C":  "*args into a set, **kwargs into a list",
                                                              "D":  "Both unpack into dictionaries"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "*args gathers arbitrary positional arguments as an immutable tuple, while **kwargs gathers arbitrary keyword arguments as a dictionary."
                                          }
                                      ],
                  "summary":  "Understand LEGB variable scope, *args/**kwargs, first-class functions, closures, decorators, and anonymous lambda expressions.",
                  "exam_tip":  "Placement Tip: If an interviewer asks you to write a logger or execution timer, immediately use a decorator pattern with `*args` and `**kwargs`.",
                  "subject_id":  101,
                  "subject_name":  "Python \u0026 Coding Logic",
                  "part2":  "* **LEGB Resolution Order:**\n  1. **L**ocal: Inside current function.\n  2. **E**nclosing: In enclosing functions (for nested functions/closures).\n  3. **G**lobal: Module level (`global x` modifies).\n  4. **B**uilt-in: Python built-ins like `len`, `range`, `print`.\n* **nonlocal vs global:**\n  - `global x`: Binds name to module top-level scope.\n  - `nonlocal x`: Binds name to nearest enclosing function scope (essential for closures).\n* **Higher-Order Built-ins:**\n  - `map(func, iterable)`: Applies `func` to every item.\n  - `filter(func, iterable)`: Keeps items where `func(item)` is True.\n* **Unpacking Operator:** `*` unpacks lists/tuples; `**` unpacks dictionaries."
              },
    "10602":  {
                  "core_formulas":  [
                                        "Encapsulation = Data Hiding + Getter/Setter Validation",
                                        "Method Overriding: same signature, same or covariant return type, access cannot be more restrictive",
                                        "Interface allows multiple inheritance of type; Abstract Class allows partial state implementation"
                                    ],
                  "syllabus":  [
                                   "Encapsulation \u0026 Access Modifiers (private, default, protected, public)",
                                   "Inheritance \u0026 \u0027super\u0027 keyword (single, multilevel, hierarchical)",
                                   "Compile-time (Overloading) vs Runtime (Overriding) Polymorphism",
                                   "Abstract Classes vs Interfaces (default/static methods in Java 8)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\n* **Encapsulation:** A medical capsule pill bundling active medication behind a protective gel coating (private fields + public getters/setters).\n* **Inheritance:** A smartphone inheriting basic phone calling features while adding touchscreen apps.\n* **Polymorphism:** A universal power button: on a TV it shows channels, on a PC it boots Windows (same method name, different behavior).\n* **Abstraction:** A car accelerator pedal: you press it to accelerate without knowing the fuel injector telemetry.\n\n### âš¡ Core Rule \u0026 Syntax\n```java\n// Runtime Polymorphism via Method Overriding\nclass Animal {\n    void speak() { System.out.println(\"Animal sound\"); }\n}\nclass Dog extends Animal {\n    @Override\n    void speak() { System.out.println(\"Bark\"); }\n}\n\nAnimal a = new Dog(); // Upcasting\na.speak(); // Prints \u0027Bark\u0027 at runtime via dynamic method dispatch!\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked \u0027Can static methods be overridden?\u0027, answer: **\u0027No! Static methods cannot be overridden, only hidden (Method Hiding).\u0027** Static binding occurs at compile time based on the reference type.",
                  "chapter_id":  10602,
                  "title":  "OOPs 4 Pillars: Encapsulation, Inheritance, Polymorphism, Abstraction",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  106021,
                                              "question_number":  1,
                                              "question":  "Which access modifier allows access within the same package and subclasses in other packages?",
                                              "options":  {
                                                              "A":  "private",
                                                              "B":  "default (package-private)",
                                                              "C":  "protected",
                                                              "D":  "public"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "\u0027protected\u0027 members are accessible within the same package and by child subclasses residing in external packages."
                                          },
                                          {
                                              "id":  106022,
                                              "question_number":  2,
                                              "question":  "Can static methods be overridden in Java subclasses?",
                                              "options":  {
                                                              "A":  "Yes, using @Override",
                                                              "B":  "No, static methods are resolved at compile time and undergo Method Hiding",
                                                              "C":  "Yes, if declared public",
                                                              "D":  "Only inside abstract classes"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Static methods are bound to class references at compile time (early binding), so redeclaring them is method hiding, not overriding."
                                          }
                                      ],
                  "summary":  "Master Encapsulation (data hiding), Inheritance (extends), Polymorphism (overloading/overriding), and Abstraction (interfaces vs abstract classes).",
                  "exam_tip":  "Placement Tip: Remember the SOLID principles: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.",
                  "subject_id":  106,
                  "subject_name":  "Java \u0026 OOPs Mastery",
                  "part2":  "* **4 Pillars:** Encapsulation, Inheritance, Polymorphism, Abstraction.\n* **Overloading:** Same class, same name, different parameter types/count. Compile-time.\n* **Overriding:** Parent-child classes, same name \u0026 parameters. Runtime.\n* **Abstract Class vs Interface:** Class can extend 1 abstract class, but implement multiple interfaces."
              },
    "10405":  {
                  "core_formulas":  [
                                        "Google XYZ Formula: \u0027Accomplished [X] as measured by [Y], by doing [Z]\u0027",
                                        "Strong Bullet: Action Verb + Context + Technology Stack + Quantified Impact",
                                        "Fresh Graduate Resume Rule: Strictly 1 page, 0 grammatical typos, live GitHub links"
                                    ],
                  "syllabus":  [
                                   "Resume Architecture: 1-Page Layout and Section Prioritization",
                                   "Google\u0027s XYZ Accomplishment Formula: Accomplished [X] measured by [Y] by doing [Z]",
                                   "Power Action Verbs: Engineered, Refactored, Accelerated, Spearheaded",
                                   "Applicant Tracking Systems (ATS) Optimization and Common Red Flags"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nA technical resume is not an autobiography or a job description; it is a **high-converting landing page**:\nRecruiters spend an average of **6 to 8 seconds** scanning your resume before deciding whether to interview or reject you. If your bullet points read like passive homework logs (*\u0027Worked on Android app\u0027*), recruiters bounce. But if your headline immediately showcases high-impact metrics (*\u0027Architected offline-first Android app reducing crash rates by 60%\u0027*), they click \u0027Invite to Interview\u0027!\n\n### âš¡ Core Rule \u0026 Syntax\nAdopt Google\u0027s famous **X-Y-Z Resume Formula**:\n$$\\text{Accomplished } [X] \\text{ as measured by } [Y], \\text{ by doing } [Z]$$\n\n**Weak (Passive):**\n- *\"Worked on a Python web app using Django and PostgreSQL.\"*\n\n**Strong (X-Y-Z Impact):**\n- *\"Architected a RESTful e-commerce API in Django \u0026 PostgreSQL, reducing query response times by 38% across 10,000 daily active users by implementing Redis caching and database indexing.\"*\n\n### ðŸŽ¯ Placement Interview Tip\n**ATS (Applicant Tracking System) Rules:**\n1. Keep resume strictly to **1 page** for fresh graduates.\n2. Use standard single-column format with clean headings (`Education`, `Technical Skills`, `Experience`, `Projects`).\n3. Include live links to your GitHub repositories and deployed demo URLs for your top 2 projects!",
                  "chapter_id":  10405,
                  "title":  "Technical Resume Building: Action Verbs \u0026 Impact Metrics",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  104051,
                                              "question_number":  1,
                                              "question":  "What is Google\u0027s recommended formula for writing high-impact resume accomplishment bullets?",
                                              "options":  {
                                                              "A":  "Started [X] because of [Y] with help from [Z]",
                                                              "B":  "Accomplished [X] as measured by [Y], by doing [Z]",
                                                              "C":  "Learned [X] during course [Y] taught by [Z]",
                                                              "D":  "Worked on [X] using tool [Y] for company [Z]"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Google\u0027s formula: \u0027Accomplished [X] as measured by [Y], by doing [Z]\u0027 forces candidates to highlight concrete achievements, measurable metrics, and technical methods."
                                          },
                                          {
                                              "id":  104052,
                                              "question_number":  2,
                                              "question":  "Which of the following bullet points demonstrates the highest engineering impact?",
                                              "options":  {
                                                              "A":  "Assisted with backend development in Python and SQL",
                                                              "B":  "Architected automated CI/CD pipeline with GitHub Actions, reducing deployment time by 65% across 4 microservices",
                                                              "C":  "Responsible for managing project database tables",
                                                              "D":  "Learned how to write unit tests using JUnit"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Option B uses a strong action verb (Architected), specifies the technology (GitHub Actions), and quantifies impact (65% reduction, 4 microservices)."
                                          }
                                      ],
                  "summary":  "Master technical resume architecture, Google\u0027s XYZ formula, ATS keyword optimization, active engineering verbs, and project impact bullets.",
                  "exam_tip":  "Placement Tip: Always quantify results on your resume using numbers, percentages, or scale (e.g. \u0027processed 10k rows\u0027, \u0027reduced build time by 50%\u0027).",
                  "subject_id":  104,
                  "subject_name":  "Aptitude \u0026 Interview Prep",
                  "part2":  "* **High-Impact Action Verbs:**\n  - *Architecture:* Engineered, Architected, Spearheaded, Built, Designed.\n  - *Optimization:* Accelerated, Optimized, Streamlined, Reduced, Refactored.\n  - *Deployment:* Deployed, Automated, Containerized, Integrated, Provisioned.\n* **Avoid Fluff Words:**\n  - Eliminate generic soft-skill assertions: *\u0027Hardworking, fast learner, team player\u0027*. Demonstrate them through concrete project achievements instead!\n* **Section Hierarchy for College Students:**\n  1. Header (Name, Email, Phone, LinkedIn, GitHub, Portfolio).\n  2. Education (Degree, College, CGPA, Year of Graduation).\n  3. Technical Skills (Languages, Frameworks, Developer Tools, Core Concepts).\n  4. Projects (Top 2-3 projects with XYZ bullets and tech tags).\n  5. Experience / Internships (if any).\n  6. Achievements \u0026 Certifications."
              },
    "10102":  {
                  "core_formulas":  [
                                        "List Comprehension: [expr for item in iterable if condition]",
                                        "Generator: (expr for item in iterable if condition) -\u003e O(1) memory lazy evaluation",
                                        "zip(list_a, list_b) pairs up to length of shortest iterable"
                                    ],
                  "syllabus":  [
                                   "Conditional Execution \u0026 Truthy/Falsy Values",
                                   "Loops with \u0027enumerate()\u0027, \u0027zip()\u0027, and \u0027range()\u0027",
                                   "List, Set, and Dict Comprehensions",
                                   "The \u0027for...else\u0027 Construct and Generator Expressions"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nA list comprehension is like an automated sorting conveyor belt in an e-commerce warehouse.\nInstead of manually opening each box, writing notes, and copying items into a new cart one by one (a multi-line `for` loop), the automated belt filters out defective packages and packs the valid ones into a sealed box in a single swift motion!\n\n### âš¡ Core Rule \u0026 Syntax\nComprehensions provide a concise, readable way to construct lists, sets, and dictionaries.\n```python\n# 1. List Comprehension\nsquares = [x**2 for x in range(10) if x % 2 == 0]\n# Result: [0, 4, 16, 36, 64]\n\n# 2. Dictionary Comprehension\nnames = [\"Alice\", \"Bob\", \"Charlie\"]\nname_lengths = {name: len(name) for name in names}\n# Result: {\u0027Alice\u0027: 5, \u0027Bob\u0027: 3, \u0027Charlie\u0027: 7}\n\n# 3. Memory-efficient Generator Expression (Lazy Evaluation)\ngen = (x**2 for x in range(1_000_000))  # Takes O(1) memory!\n```\n\n### ðŸŽ¯ Placement Interview Tip\nInterviewers test your knowledge of `for...else`. In Python, the `else` block executes **only if the loop finishes naturally without hitting a `break`**!\n```python\nfor item in database:\n    if item == target:\n        print(\"Found!\")\n        break\nelse:\n    print(\"Not found!\")  # Clean search pattern without extra boolean flags!\n```",
                  "chapter_id":  10102,
                  "title":  "Control Flow, Loops \u0026 List Comprehensions",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  101021,
                                              "question_number":  1,
                                              "question":  "What is the output of [x for x in range(6) if x % 2 == 0]?",
                                              "options":  {
                                                              "A":  "[0, 2, 4, 6]",
                                                              "B":  "[2, 4, 6]",
                                                              "C":  "[0, 2, 4]",
                                                              "D":  "[2, 4]"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "range(6) generates numbers 0, 1, 2, 3, 4, 5. The even numbers among them are 0, 2, and 4."
                                          },
                                          {
                                              "id":  101022,
                                              "question_number":  2,
                                              "question":  "When does the \u0027else\u0027 clause attached to a \u0027for\u0027 loop execute in Python?",
                                              "options":  {
                                                              "A":  "When the loop terminates normally without encountering a \u0027break\u0027 statement",
                                                              "B":  "Whenever any \u0027break\u0027 statement is executed inside the loop",
                                                              "C":  "Only if the iterable passed to the loop was empty",
                                                              "D":  "At every iteration where an \u0027if\u0027 condition evaluates to False"
                                                          },
                                              "correct_option":  "A",
                                              "explanation":  "In Python, loop \u0027else\u0027 clauses execute once when the loop completes all iterations without hitting a \u0027break\u0027 statement."
                                          }
                                      ],
                  "summary":  "Master conditional statements, while/for loops, zip/enumerate, list/dict comprehensions, and memory-efficient generator expressions.",
                  "exam_tip":  "Placement Tip: When processing large datasets (e.g. 10 million rows), always recommend generator expressions over list comprehensions to prevent Out-Of-Memory (OOM) errors.",
                  "subject_id":  101,
                  "subject_name":  "Python \u0026 Coding Logic",
                  "part2":  "* **Truthy / Falsy Values:**\n  - *Falsy:* `0`, `0.0`, `\"\"`, `[]`, `{}`, `set()`, `None`, `False`.\n  - *Truthy:* Any non-zero number, non-empty string, collection with $\\ge 1$ item.\n* **Idiomatic Looping:**\n  - Use `enumerate(items)` to get `(index, item)` instead of `range(len(items))`.\n  - Use `zip(a, b)` to iterate over multiple iterables simultaneously.\n* **List vs Generator:**\n  - `[x for x in seq]`: Immediate evaluation, stores entire list in memory ($O(N)$ space).\n  - `(x for x in seq)`: Lazy evaluation, generates items on demand with `next()` ($O(1)$ space).\n* **Nested Comprehension:** `[(x, y) for x in rows for y in cols]` executes outer loop first."
              },
    "10603":  {
                  "core_formulas":  [
                                        "String literal: String s = \u0027text\u0027 reuses instance from String Constant Pool",
                                        "new String(\u0027text\u0027) explicitly creates a new Heap object outside the pool",
                                        "s.intern() returns the canonical pool reference for the given string content"
                                    ],
                  "syllabus":  [
                                   "String Immutability \u0026 Security Reasons",
                                   "String Constant Pool (SCP) in Heap Memory",
                                   "== (Reference Equality) vs .equals() (Value Equality)",
                                   "StringBuilder (Fast, Non-synchronized) vs StringBuffer (Thread-safe)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nThe String Constant Pool is like a library reference desk: if 100 students request the same textbook title, the librarian doesn\u0027t print 100 booksâ€”they all reference the same master copy!\n\n### âš¡ Core Rule \u0026 Syntax\nStrings in Java are **immutable**. Once created, their internal `char[]` / `byte[]` value cannot be altered.\n\n```java\nString s1 = \"hello\";\nString s2 = \"hello\";\nString s3 = new String(\"hello\");\n\nSystem.out.println(s1 == s2);      // true (both point to same SCP object)\nSystem.out.println(s1 == s3);      // false (s3 is a new Heap object!)\nSystem.out.println(s1.equals(s3)); // true (compares character contents)\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked \u0027Why are Strings immutable in Java?\u0027, list 4 reasons: **Security** (database URLs/passwords can\u0027t be modified), **String Pool caching** (saves memory), **Thread Safety** (no synchronization needed), and **Hashcode Caching** (fast HashMap lookups).",
                  "chapter_id":  10603,
                  "title":  "Strings, String Pool \u0026 Immutability",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  106031,
                                              "question_number":  1,
                                              "question":  "What is the output of the following Java snippet?\nString a = \"java\";\nString b = \"java\";\nSystem.out.println(a == b);",
                                              "options":  {
                                                              "A":  "false",
                                                              "B":  "true",
                                                              "C":  "Compilation Error",
                                                              "D":  "NullPointerException"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Both string literals share the exact same object reference inside the String Constant Pool, so \u0027==\u0027 reference comparison evaluates to true."
                                          },
                                          {
                                              "id":  106032,
                                              "question_number":  2,
                                              "question":  "How many total objects are created by the statement: String str = new String(\"hello\"); when \"hello\" is NOT already in the String Constant Pool?",
                                              "options":  {
                                                              "A":  "1",
                                                              "B":  "2",
                                                              "C":  "3",
                                                              "D":  "0"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Two objects: one literal in the String Constant Pool, and one distinct object in normal Heap memory referenced by str."
                                          }
                                      ],
                  "summary":  "Master String immutability reasons, String Constant Pool (SCP), equals() vs ==, and StringBuilder vs StringBuffer.",
                  "exam_tip":  "Placement Tip: Never use \u0027String s += next\u0027 in a loop! It creates N intermediate String objects. Use StringBuilder instead to run in O(N) rather than O(N^2).",
                  "subject_id":  106,
                  "subject_name":  "Java \u0026 OOPs Mastery",
                  "part2":  "* **String:** Immutable, thread-safe, slow for concatenation.\n* **StringBuilder:** Mutable, non-synchronized, fast (best for single-threaded loops).\n* **StringBuffer:** Mutable, synchronized methods, thread-safe (slower).\n* **Interning:** `s.intern()` puts string into SCP or returns existing pool instance."
              },
    "10305":  {
                  "core_formulas":  [
                                        "JWT Structure: base64(Header) . base64(Payload) . HMACSHA256(Header + Payload, secret)",
                                        "Password Storage: Hash = bcrypt(password, salt, work_factor) -- NEVER reversible!",
                                        "HTTPS = HTTP over TLS (Port 443 vs Port 80)"
                                    ],
                  "syllabus":  [
                                   "Encryption Fundamentals: Symmetric (AES) vs Asymmetric (RSA/ECC)",
                                   "HTTPS and the TLS Handshake Mechanism",
                                   "JSON Web Tokens (JWT) Architecture (Header.Payload.Signature)",
                                   "Password Hashing vs Encryption (Salt, Hashing, bcrypt) and OWASP Top 10"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\n**HTTPS vs HTTP** is like sending a letter through the post office:\n- **HTTP** is sending a postcard: every postal carrier, mail sorter, or person sitting next to you at a coffee shop can glance at your text and read your private password in plain text.\n- **HTTPS** is placing that postcard inside a tamper-proof titanium lockbox. Even if someone intercepts the box in transit, they cannot open it or read a single character without the cryptographic private key!\n\n### âš¡ Core Rule \u0026 Syntax\nSecurity requires distinct tools for distinct needs:\n1. **Hashing (One-Way):** Used for passwords. You cannot reverse a hash!\n   `bcrypt.hash(\"my_password\", salt)` $\\to$ store hash in DB. On login, hash the input and verify equality.\n2. **Encryption (Two-Way):** Used for data in transit/at rest (AES-256). Can be decrypted with the secret key.\n3. **JWT Authentication:**\n   ```\n   [Header: Algorithm \u0026 Type].[Payload: Claims \u0026 Expiration].[Signature: Verifiable Cryptographic Seal]\n   ```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked **\u0027How should you securely store user passwords in a database?\u0027**:\n**NEVER** say \u0027encrypt them\u0027 or \u0027use SHA-256\u0027!\nCorrect Answer: \u0027Use a slow, salted, adaptive cryptographic password hashing algorithm like **bcrypt**, **Argon2**, or **PBKDF2** with a high work factor to resist brute-force and GPU rainbow table attacks.\u0027",
                  "chapter_id":  10305,
                  "title":  "Cybersecurity Foundations, HTTPS \u0026 Auth Tokens",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  103051,
                                              "question_number":  1,
                                              "question":  "Why is an algorithm like bcrypt or Argon2 preferred over MD5 or SHA-256 for storing user passwords?",
                                              "options":  {
                                                              "A":  "bcrypt compresses passwords to 8 bytes",
                                                              "B":  "bcrypt is intentionally computationally slow and supports salting, resisting brute-force and GPU rainbow table attacks",
                                                              "C":  "SHA-256 cannot run on Linux servers",
                                                              "D":  "MD5 passwords can be decrypted back to plain text with a secret key"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Standard hashes like SHA-256 are designed to be fast, making them vulnerable to rapid GPU brute-force attacks. Password hashing functions like bcrypt intentionally use slow work factors and salts."
                                          },
                                          {
                                              "id":  103052,
                                              "question_number":  2,
                                              "question":  "What are the three dot-separated components of a JSON Web Token (JWT)?",
                                              "options":  {
                                                              "A":  "User, Password, Hash",
                                                              "B":  "Header, Payload, Signature",
                                                              "C":  "Key, Value, Checksum",
                                                              "D":  "Algorithm, Domain, Expiration"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "A standard JWT consists of three Base64URL-encoded parts separated by periods: Header, Payload, and Signature."
                                          }
                                      ],
                  "summary":  "Master web security essentials: symmetric vs asymmetric encryption, TLS handshake, JSON Web Tokens (JWT), password hashing with bcrypt, and OWASP top vulnerabilities.",
                  "exam_tip":  "Placement Tip: When asked how to prevent SQL Injection, always answer: \u0027Use Prepared Statements and Parameterized Queries, never string concatenation.\u0027",
                  "subject_id":  103,
                  "subject_name":  "AI \u0026 Modern Tech Concepts",
                  "part2":  "* **Cryptography Cheat Sheet:**\n  - *Symmetric Encryption (AES):* Same secret key used to encrypt and decrypt. Fast, used for bulk data transfer.\n  - *Asymmetric Encryption (RSA/ECC):* Public key encrypts, Private key decrypts. Used in TLS handshakes to securely exchange symmetric keys.\n* **JWT Token Anatomy:**\n  - `Header`: Specifies algorithm (e.g. HS256, RS256).\n  - `Payload`: Contains claims (e.g. `user_id`, `role`, `exp`). Note: Payload is Base64-encoded, **NOT encrypted** (anyone can decode it, but tampering invalidates the signature!).\n  - `Signature`: Ensures payload integrity.\n* **OWASP Top Security Threats:**\n  - *SQL Injection (SQLi):* Attacker injects malicious SQL into input. Fix: Parameterized queries / Prepared statements.\n  - *Cross-Site Scripting (XSS):* Attacker injects malicious JS into web page. Fix: Sanitize and escape output.\n  - *CSRF:* Tricking authenticated browser into firing unwanted actions. Fix: Anti-CSRF tokens and SameSite cookies."
              },
    "10701":  {
                  "core_formulas":  [
                                        "Process has independent address space; Threads share Code, Data, and Heap",
                                        "Deadlock Coffman Conditions: Mutual Exclusion, Hold \u0026 Wait, No Preemption, Circular Wait",
                                        "Context switch time = Save CPU registers to PCB + Load new process registers + Invalidate TLB"
                                    ],
                  "syllabus":  [
                                   "Process vs Thread Memory Architecture",
                                   "Process Control Block (PCB) \u0026 Context Switching Overhead",
                                   "Race Conditions, Mutex, Semaphores \u0026 Critical Section",
                                   "Deadlock: Coffman\u0027s 4 Conditions \u0026 Banker\u0027s Algorithm"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nA process is an entire restaurant building with its own private kitchen and supplies. Threads are individual chefs working in that same kitchen, sharing pots and ingredients (memory) while doing distinct tasks!\n\n### âš¡ Core Rule \u0026 Syntax\n* **Process:** Isolated virtual address space. Inter-Process Communication (IPC) requires Pipes, Sockets, or Shared Memory.\n* **Thread:** Lightweight unit within a process. Shares heap and static memory, but has private Stack and Program Counter (PC).\n\n### ðŸŽ¯ Placement Interview Tip\nInterviewers test the **4 Coffman Conditions for Deadlock**:\n1. **Mutual Exclusion:** Resource held non-shareably.\n2. **Hold and Wait:** Process holds one resource while waiting for another.\n3. **No Preemption:** Resources cannot be forcibly taken away.\n4. **Circular Wait:** Closed chain of processes waiting on each other.\n*Breaking any single condition prevents deadlock entirely!*",
                  "chapter_id":  10701,
                  "title":  "Processes vs Threads, Concurrency \u0026 Deadlocks",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  107011,
                                              "question_number":  1,
                                              "question":  "Which of the following memory segments is SHARED among all threads of a single process?",
                                              "options":  {
                                                              "A":  "Call Stack",
                                                              "B":  "Program Counter",
                                                              "C":  "Heap Memory",
                                                              "D":  "CPU Register Set"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "Threads share the process Heap, Code, and Data segments, but maintain private Stacks and Program Counters."
                                          },
                                          {
                                              "id":  107012,
                                              "question_number":  2,
                                              "question":  "Which of the following is NOT one of Coffman\u0027s four necessary conditions for a Deadlock to occur?",
                                              "options":  {
                                                              "A":  "Mutual Exclusion",
                                                              "B":  "Preemptive Scheduling",
                                                              "C":  "Hold and Wait",
                                                              "D":  "Circular Wait"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "\u0027No Preemption\u0027 is the necessary condition. If preemptive resource reclamation is allowed, deadlocks cannot form."
                                          }
                                      ],
                  "summary":  "Master process memory layout, PCB, context switching, multithreading, race conditions, and Coffman\u0027s 4 deadlock conditions.",
                  "exam_tip":  "Placement Tip: When asked \u0027Why is thread context switching faster than process context switching?\u0027, reply: \u0027Threads share the same virtual memory space, so the MMU page table and TLB cache do not need to be flushed.\u0027",
                  "subject_id":  107,
                  "subject_name":  "OS \u0026 Computer Networks",
                  "part2":  "* **PCB:** Stores PID, CPU registers, program counter, open file descriptors.\n* **Mutex:** Binary mutual exclusion lock (ownership held by single locker).\n* **Counting Semaphore:** Integer counter regulating access to a finite pool of resources.\n* **Deadlock Prevention:** Impose total resource ordering to eliminate circular wait."
              },
    "10703":  {
                  "core_formulas":  [
                                        "PDU: L7-L5 (Data), L4 Transport (Segment), L3 Network (Packet), L2 Data Link (Frame), L1 Physical (Bits)",
                                        "ARP (Address Resolution Protocol): Resolves known IP address to physical MAC address on local network"
                                    ],
                  "syllabus":  [
                                   "OSI 7 Layers (Physical, Data Link, Network, Transport, Session, Presentation, Application)",
                                   "TCP/IP 4-Layer Model Mapping",
                                   "Data Encapsulation: Bits -\u003e Frames -\u003e Packets -\u003e Segments -\u003e Data",
                                   "MAC Addressing (Layer 2) vs IP Addressing (Layer 3) \u0026 ARP Protocol"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nThe OSI model is like postal delivery logistics: writing your letter (Application), translating language (Presentation), tracking envelope receipt (Transport), routing postal trucks across highways (Network), moving through neighborhood mail carriers (Data Link), and tires on asphalt road (Physical).\n\n### âš¡ Core Rule \u0026 Syntax\n* **OSI Mnemonic:** **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing (Application, Presentation, Session, Transport, Network, Data Link, Physical).\n* **Encapsulation:** Outgoing data is wrapped with headers down each layer; incoming data is unwrapped (decapsulated) up each layer.\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked \u0027At which layer does a Switch operate versus a Router?\u0027, reply: **\u0027A traditional network Switch operates at Layer 2 (Data Link) using MAC addresses, while a Router operates at Layer 3 (Network) using IP addresses.\u0027**",
                  "chapter_id":  10703,
                  "title":  "OSI vs TCP/IP Models \u0026 Network Layers",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  107031,
                                              "question_number":  1,
                                              "question":  "What is the Protocol Data Unit (PDU) at the Transport Layer (Layer 4) of the OSI model called?",
                                              "options":  {
                                                              "A":  "Frame",
                                                              "B":  "Packet",
                                                              "C":  "Segment",
                                                              "D":  "Bit"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "Layer 4 produces Segments (TCP) or Datagrams (UDP). Layer 3 produces Packets, and Layer 2 produces Frames."
                                          },
                                          {
                                              "id":  107032,
                                              "question_number":  2,
                                              "question":  "Which protocol is responsible for mapping a known Layer 3 IP address to a Layer 2 physical MAC address?",
                                              "options":  {
                                                              "A":  "DNS",
                                                              "B":  "DHCP",
                                                              "C":  "ARP (Address Resolution Protocol)",
                                                              "D":  "ICMP"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "ARP broadcasts on the local network segment to discover the hardware MAC address associated with an IPv4 address."
                                          }
                                      ],
                  "summary":  "Master the 7-Layer OSI model, 4-Layer TCP/IP suite, encapsulation, packet headers, MAC vs IP addressing, and ARP.",
                  "exam_tip":  "Placement Tip: When asked what ARP does, say: \u0027ARP broadcasts an ARP Request: Who has IP X.X.X.X? Tell MAC Y:Y:Y:Y and receives a unicast ARP Reply.\u0027",
                  "subject_id":  107,
                  "subject_name":  "OS \u0026 Computer Networks",
                  "part2":  "* **Layer 7 (Application):** HTTP, HTTPS, FTP, DNS, SMTP.\n* **Layer 4 (Transport):** TCP, UDP, port numbers (e.g. 80, 443).\n* **Layer 3 (Network):** IP, ICMP, ARP, Routers, logical addressing.\n* **Layer 2 (Data Link):** Ethernet, MAC addresses, Switches, Frames.\n* **Layer 1 (Physical):** Cables, fiber optics, Hubs, Bits."
              },
    "10604":  {
                  "core_formulas":  [
                                        "HashMap index: index = (n - 1) \u0026 hash",
                                        "Default capacity = 16, default load factor = 0.75, resize threshold = 12",
                                        "Java 8 Treeification: bucket converts from LinkedList to Red-Black Tree when length \u003e= 8"
                                    ],
                  "syllabus":  [
                                   "Collections Hierarchy: Collection -\u003e List, Set, Queue, and Map",
                                   "ArrayList vs LinkedList (Random Access vs Insertion)",
                                   "HashSet vs TreeSet (O(1) Hash vs O(log N) Red-Black Tree)",
                                   "HashMap Internals: Hash function, Buckets, Load Factor, Treeification"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nA HashMap is like a row of 16 mailboxes. You compute a hash code from the name on the envelope to determine which mailbox number to open, finding the letter inside in O(1) time!\n\n### âš¡ Core Rule \u0026 Syntax\n```java\n// HashMap Internals\nMap\u003cString, Integer\u003e map = new HashMap\u003c\u003e();\nmap.put(\"Kishore\", 98);\n\n// Key Contract Rule:\n// If two objects are equal according to equals(), \n// they MUST produce the exact same hashCode()!\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked \u0027What happens if you override equals() without overriding hashCode()?\u0027, answer: **\u0027The HashMap contract is broken. Two logically equal keys will generate different hashCodes, landing in different buckets, so map.get(key) returns null!\u0027**",
                  "chapter_id":  10604,
                  "title":  "Java Collections Framework (List, Set, Map, HashMap Internals)",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  106041,
                                              "question_number":  1,
                                              "question":  "What is the worst-case time complexity of searching a key in a Java 8 HashMap with heavy hash collisions?",
                                              "options":  {
                                                              "A":  "O(1)",
                                                              "B":  "O(N)",
                                                              "C":  "O(log N)",
                                                              "D":  "O(N^2)"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "In Java 8, when a bucket exceeds 8 nodes, it treeifies into a Red-Black Tree, bounding worst-case lookup to O(log N)."
                                          },
                                          {
                                              "id":  106042,
                                              "question_number":  2,
                                              "question":  "What happens if you override equals() in a custom class but FAIL to override hashCode() before using it as a HashMap key?",
                                              "options":  {
                                                              "A":  "Compiler error",
                                                              "B":  "Equal keys produce different hashcodes and cannot be retrieved via get()",
                                                              "C":  "HashMap crashes with NullPointerException",
                                                              "D":  "HashMap operates normally"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Equal keys will land in different bucket indices, causing get() to fail to locate previously inserted entries."
                                          }
                                      ],
                  "summary":  "Master ArrayList vs LinkedList, HashSet/TreeSet, HashMap internal bucket hashing, collision resolution, and treeification.",
                  "exam_tip":  "Placement Tip: When asked difference between HashMap and Hashtable, reply: \u0027HashMap allows 1 null key \u0026 multiple null values and is unsynchronized. Hashtable is legacy, synchronized, and permits zero nulls.\u0027",
                  "subject_id":  106,
                  "subject_name":  "Java \u0026 OOPs Mastery",
                  "part2":  "* **List:** ArrayList (fast random access O(1), slow resize/insertion), LinkedList (O(1) node insertion, O(N) access).\n* **Set:** HashSet (O(1) lookup, unordered), TreeSet (O(log N), sorted Red-Black Tree).\n* **Map:** HashMap (O(1) avg), TreeMap (O(log N) sorted keys), ConcurrentHashMap (thread-safe without locking whole map)."
              },
    "10504":  {
                  "core_formulas":  [
                                        "Stack: push O(1), pop O(1), peek O(1)",
                                        "Queue: enqueue O(1), dequeue O(1)",
                                        "Monotonic Stack: Each element pushed and popped at most once =\u003e O(N) total runtime"
                                    ],
                  "syllabus":  [
                                   "Stack (LIFO) \u0026 Queue (FIFO) Implementations",
                                   "Valid Parentheses Matching Algorithm",
                                   "Circular Queue \u0026 Deque (Double-Ended Queue)",
                                   "Monotonic Stack for Next Greater Element (NGE)"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nA stack is like a stack of cafeteria dinner plates: the plate placed on top last is the first one picked up (LIFO). A queue is like a cinema ticket line (FIFO).\nA monotonic stack is like a row of buildings: each newly constructed taller building blocks the view of shorter buildings behind it!\n\n### âš¡ Core Rule \u0026 Syntax\n```python\n# Next Greater Element via Monotonic Decreasing Stack O(N) time\ndef next_greater_elements(arr):\n    res = [-1] * len(arr)\n    stack = []  # stores indices\n    for i, num in enumerate(arr):\n        while stack and arr[stack[-1]] \u003c num:\n            idx = stack.pop()\n            res[idx] = num\n        stack.append(i)\n    return res\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhenever an interview problem asks for \u0027Next Greater Element\u0027, \u0027Stock Span\u0027, or \u0027Largest Rectangle in Histogram\u0027, use a Monotonic Stack to crush the problem in O(N) linear time.",
                  "chapter_id":  10504,
                  "title":  "Stacks, Queues \u0026 Monotonic Stack",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  105041,
                                              "question_number":  1,
                                              "question":  "What is the time complexity of finding the Next Greater Element for all elements in an array of size N using a Monotonic Stack?",
                                              "options":  {
                                                              "A":  "O(N^2)",
                                                              "B":  "O(N)",
                                                              "C":  "O(N log N)",
                                                              "D":  "O(log N)"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Every element is pushed onto and popped from the stack at most once, resulting in O(N) total linear time."
                                          },
                                          {
                                              "id":  105042,
                                              "question_number":  2,
                                              "question":  "Which data structure is fundamentally utilized to evaluate and validate balanced parentheses in a code compiler?",
                                              "options":  {
                                                              "A":  "Queue",
                                                              "B":  "Stack",
                                                              "C":  "Binary Search Tree",
                                                              "D":  "Min-Heap"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "A stack pushes opening brackets and pops matching closing brackets in LIFO order."
                                          }
                                      ],
                  "summary":  "Master LIFO/FIFO fundamentals, circular queues, valid parentheses, and monotonic stack for next greater element.",
                  "exam_tip":  "Placement Tip: When implementing a queue using two stacks, enqueue into Stack 1 and dequeue from Stack 2. Dequeue takes O(1) amortized time.",
                  "subject_id":  105,
                  "subject_name":  "Data Structures \u0026 Algorithms",
                  "part2":  "* **LIFO:** Stack (browser history, function calls).\n* **FIFO:** Queue (BFS, printer jobs, scheduling).\n* **Monotonic Stack:** Elements strictly increasing or decreasing. Every item pushed once, popped once =\u003e $O(N)$ amortized time."
              },
    "10605":  {
                  "core_formulas":  [
                                        "Checked Exception: subclass of Exception excluding RuntimeException (must be caught or declared)",
                                        "Unchecked Exception: subclass of RuntimeException (NullPointerException, ArrayIndexOutOfBounds)",
                                        "volatile ensures visibility across CPU caches; synchronized ensures both visibility AND mutual exclusion"
                                    ],
                  "syllabus":  [
                                   "Exception Hierarchy: Throwable -\u003e Error vs Exception",
                                   "Checked (Compile-time) vs Unchecked (Runtime) Exceptions",
                                   "Try-With-Resources \u0026 AutoCloseable (Java 7+)",
                                   "Multithreading: Thread lifecycle, synchronized, volatile, and Deadlocks"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nA checked exception is like a passport check before an international flight: the airline won\u0027t let you board unless you show it (compiler enforces handling).\nAn unchecked exception is tripping on a stair: an unexpected runtime stumble caused by a programming error.\n\n### âš¡ Core Rule \u0026 Syntax\n```java\n// Try-With-Resources automatically closes AutoCloseable streams\ntry (BufferedReader br = new BufferedReader(new FileReader(\"data.txt\"))) {\n    String line = br.readLine();\n} catch (IOException e) {\n    System.err.println(\"Read error: \" + e.getMessage());\n}\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen asked \u0027What is the difference between `volatile` and `synchronized`?\u0027, reply: **\u0027`volatile` guarantees visibility of variable updates across CPU caches without blocking, but does NOT guarantee atomicity. `synchronized` guarantees both visibility and mutual exclusion (atomicity) by locking.\u0027**",
                  "chapter_id":  10605,
                  "title":  "Exception Handling, Multithreading \u0026 Concurrency Basics",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  106051,
                                              "question_number":  1,
                                              "question":  "Which of the following is a CHECKED exception that must be handled or declared in the method signature?",
                                              "options":  {
                                                              "A":  "NullPointerException",
                                                              "B":  "IllegalArgumentException",
                                                              "C":  "IOException",
                                                              "D":  "ArithmeticException"
                                                          },
                                              "correct_option":  "C",
                                              "explanation":  "IOException is a checked exception directly subclassing Exception, so the compiler enforces try-catch or \u0027throws\u0027."
                                          },
                                          {
                                              "id":  106052,
                                              "question_number":  2,
                                              "question":  "What is the primary guarantee provided by the \u0027volatile\u0027 keyword on a variable in Java?",
                                              "options":  {
                                                              "A":  "Atomicity for compound operations like count++",
                                                              "B":  "Visibility: writes are immediately visible to all other threads via main memory",
                                                              "C":  "Prevents garbage collection",
                                                              "D":  "Locks the object monitor"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "volatile prevents CPU cache staleness by reading and writing directly to main memory, ensuring visibility without lock overhead."
                                          }
                                      ],
                  "summary":  "Master checked vs unchecked exceptions, try-with-resources, Thread lifecycle, synchronized blocks, and volatile keyword.",
                  "exam_tip":  "Placement Tip: When asked how to stop a thread safely, never say \u0027Thread.stop()\u0027! Reply: \u0027Use a volatile boolean flag or call Thread.interrupt() to cooperate with the running thread.\u0027",
                  "subject_id":  106,
                  "subject_name":  "Java \u0026 OOPs Mastery",
                  "part2":  "* **Exceptions:**\n  - *Checked:* `IOException`, `SQLException` (checked by compiler).\n  - *Unchecked:* `NullPointerException`, `ArithmeticException` (runtime).\n* **Concurrency:**\n  - Implement `Runnable` or `Callable` (preferred over extending `Thread`).\n  - `volatile`: CPU cache flush to main RAM.\n  - `synchronized`: Mutual exclusion lock."
              },
    "10402":  {
                  "core_formulas":  [
                                        "Speed = Distance / Time; Convert km/h to m/s: multiply by (5 / 18)",
                                        "Average Speed (Equal Distances): (2 * x * y) / (x + y)",
                                        "Together Time for A (x days) and B (y days): (x * y) / (x + y) days",
                                        "Relative Speed: Opposite Directions = S1 + S2; Same Direction = |S1 - S2|"
                                    ],
                  "syllabus":  [
                                   "Time \u0026 Work: The Total Units LCM Efficiency Method",
                                   "Pipes and Cisterns (Inlet vs Drain Outlet Rates)",
                                   "Speed, Distance, and Time (km/h to m/s conversions)",
                                   "Relative Speed (Opposite vs Same Direction) and Trains/Boats"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\n**Work rate** is like drinking a thick milkshake with straws:\nIf you can finish a milkshake alone in 10 minutes, you drink $1/10\\text{th}$ of the cup each minute.\nIf your friend finishes one in 15 minutes, they drink $1/15\\text{th}$ per minute.\nIf both of you drink from the same cup simultaneously:\n$$\\text{Combined Rate} = \\frac{1}{10} + \\frac{1}{15} = \\frac{3 + 2}{30} = \\frac{5}{30} = \\frac{1}{6} \\text{ cup per minute}$$\nTogether, you finish the entire milkshake in just **6 minutes**!\n\n### âš¡ Core Rule \u0026 Syntax\n**Use the LCM Method to Avoid Fractions!**\nIf Person A takes 12 days and Person B takes 15 days:\n1. Total Work = $\\text{LCM}(12, 15) = 60 \\text{ units}$.\n2. Efficiency of A = $60 / 12 = 5 \\text{ units/day}$.\n3. Efficiency of B = $60 / 15 = 4 \\text{ units/day}$.\n4. Combined Efficiency = $5 + 4 = 9 \\text{ units/day}$.\n5. Days together = $60 / 9 = 6.67 \\text{ days}$!\n\n### ðŸŽ¯ Placement Interview Tip\n**Train \u0026 Platform Problems:**\n- When a train crosses a pole or person: $\\text{Distance} = \\text{Length of Train}$.\n- When a train crosses a bridge or platform: $\\text{Distance} = \\text{Length of Train} + \\text{Length of Platform}$!\nAlways convert $\\text{km/h}$ to $\\text{m/s}$ immediately by multiplying by $\\frac{5}{18}$!",
                  "chapter_id":  10402,
                  "title":  "Quantitative: Time, Speed, Distance \u0026 Work",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  104021,
                                              "question_number":  1,
                                              "question":  "A can finish a work in 10 days and B can finish it in 15 days. How many days will they take working together?",
                                              "options":  {
                                                              "A":  "5 days",
                                                              "B":  "6 days",
                                                              "C":  "7.5 days",
                                                              "D":  "8 days"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Combined time = (x * y) / (x + y) = (10 * 15) / (10 + 15) = 150 / 25 = 6 days."
                                          },
                                          {
                                              "id":  104022,
                                              "question_number":  2,
                                              "question":  "A car travels from City A to City B at 60 km/h and returns at 40 km/h. What is the average speed for the round trip?",
                                              "options":  {
                                                              "A":  "50 km/h",
                                                              "B":  "48 km/h",
                                                              "C":  "52 km/h",
                                                              "D":  "45 km/h"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Average speed for equal distances = (2 * x * y) / (x + y) = (2 * 60 * 40) / (60 + 40) = 4800 / 100 = 48 km/h."
                                          }
                                      ],
                  "summary":  "Master the LCM efficiency method for Time \u0026 Work, speed unit conversions, average speed, relative speed of trains, and boats/streams.",
                  "exam_tip":  "Placement Tip: When a question says \u0027A car travels half the distance at 40 km/h and half at 60 km/h\u0027, never average 50! Use 2*40*60 / (40+60) = 48 km/h.",
                  "subject_id":  104,
                  "subject_name":  "Aptitude \u0026 Interview Prep",
                  "part2":  "* **Conversion \u0026 Average Speed:**\n  - $1\\text{ km/h} = \\frac{5}{18}\\text{ m/s}$ (e.g. $72\\text{ km/h} = 72 \\times \\frac{5}{18} = 20\\text{ m/s}$).\n  - Average speed for round trip at speeds $x$ and $y$: $\\frac{2xy}{x + y}$.\n* **Boats \u0026 Streams:**\n  - Downstream Speed $D = u + v$ (Boat speed in still water + Stream speed).\n  - Upstream Speed $U = u - v$.\n  - Boat speed in still water $u = \\frac{D + U}{2}$; Stream speed $v = \\frac{D - U}{2}$.\n* **Chain Rule Formula:**\n  - $\\frac{M_1 \\times D_1 \\times H_1}{W_1} = \\frac{M_2 \\times D_2 \\times H_2}{W_2}$ ($M$ = Men, $D$ = Days, $H$ = Hours, $W$ = Work units)."
              },
    "10502":  {
                  "core_formulas":  [
                                        "PrefixSum[R] - PrefixSum[L - 1] = sum of subarray from index L to R",
                                        "Two Pointers reduces O(N^2) pair matching to O(N) on sorted arrays",
                                        "Sliding Window invariant: expand right pointer R, shrink left pointer L when invalid"
                                    ],
                  "syllabus":  [
                                   "Array Memory Layout \u0026 Cache Locality",
                                   "Two Pointers on Sorted Arrays (Opposite \u0026 Same Direction)",
                                   "Fixed vs Variable Sliding Window Strategy",
                                   "Prefix Sum Arrays for O(1) Range Queries"
                               ],
                  "part1_title":  "2-Min Concept Card",
                  "part1":  "### ðŸ’¡ Real-Life Analogy\nTwo pointers are like two readers starting from the opposite ends of a dictionary searching for a matching word pair, meeting in the middle without rereading pages!\n\n### âš¡ Core Rule \u0026 Syntax\n```python\n# Two Pointers: 2-Sum in Sorted Array O(N) time, O(1) space\ndef two_sum_sorted(arr, target):\n    left, right = 0, len(arr) - 1\n    while left \u003c right:\n        curr_sum = arr[left] + arr[right]\n        if curr_sum == target:\n            return (left, right)\n        elif curr_sum \u003c target:\n            left += 1\n        else:\n            right -= 1\n    return None\n```\n\n### ðŸŽ¯ Placement Interview Tip\nWhen an interview problem asks for \u0027subarray with sum K\u0027, use Prefix Sum + Hash Map for arrays with negative numbers, but use Sliding Window for non-negative numbers to achieve O(1) auxiliary space.",
                  "chapter_id":  10502,
                  "title":  "Arrays, Two Pointers \u0026 Sliding Window",
                  "part2_title":  "Quick Cheat Sheet",
                  "estimated_minutes":  15,
                  "practice_checks":  [
                                          {
                                              "id":  105021,
                                              "question_number":  1,
                                              "question":  "What is the time complexity of the Two-Pointer technique to find two numbers that sum to target in a SORTED array?",
                                              "options":  {
                                                              "A":  "O(N^2)",
                                                              "B":  "O(N)",
                                                              "C":  "O(log N)",
                                                              "D":  "O(1)"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Since each pointer moves at most N times in one direction, total time is O(N)."
                                          },
                                          {
                                              "id":  105022,
                                              "question_number":  2,
                                              "question":  "Which data structure enables finding a subarray with sum K in O(N) time when elements can be NEGATIVE?",
                                              "options":  {
                                                              "A":  "Sliding Window",
                                                              "B":  "Prefix Sum + Hash Map",
                                                              "C":  "Binary Search Tree",
                                                              "D":  "Priority Queue"
                                                          },
                                              "correct_option":  "B",
                                              "explanation":  "Negative numbers break monotonicity needed for sliding window, so Prefix Sum + Hash Map storing previous prefix sums is required."
                                          }
                                      ],
                  "summary":  "Master array operations, two-pointer convergence, prefix sums, and fixed/dynamic sliding window patterns.",
                  "exam_tip":  "Placement Tip: If an array problem mentions \u0027consecutive elements\u0027 or \u0027contiguous subarray\u0027, think Sliding Window or Prefix Sum immediately.",
                  "subject_id":  105,
                  "subject_name":  "Data Structures \u0026 Algorithms",
                  "part2":  "* **Two Pointers:** Opposite ends (`left`, `right`), fast/slow (`slow`, `fast`).\n* **Sliding Window:** Expand `right`, update window state, contract `left` while constraint is violated.\n* **Prefix Sum:** `prefix[i] = prefix[i-1] + arr[i]`. Range sum `[L, R] = prefix[R] - (prefix[L-1] if L \u003e 0 else 0)`."
              }
};

export function getFallbackLesson(subjectId?: string, chapterId?: string): LessonData | null {
  const cid = Number(chapterId || 0);
  if (cid && LESSON_NOTES_BY_CHAPTER[cid]) {
    return LESSON_NOTES_BY_CHAPTER[cid];
  }
  const sid = Number(subjectId || 0);
  if (sid) {
    const firstForSubject = Object.values(LESSON_NOTES_BY_CHAPTER).find(
      (item) => Number(item.subject_id) === sid
    );
    if (firstForSubject) return firstForSubject;
  }
  return null;
}