export interface McqQuestion {
  id: string;
  subjectId: string;
  subjectName: string;
  question: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correct: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export const QUIZ_SUBJECTS = [
  { id: '101', name: 'Python & Coding Logic', short: 'Python' },
  { id: '102', name: 'SQL & Database Management', short: 'SQL' },
  { id: '103', name: 'AI & Modern Tech Concepts', short: 'AI & Tech' },
  { id: '104', name: 'Aptitude & Interview Prep', short: 'Aptitude' },
  { id: '105', name: 'Data Structures & Algorithms', short: 'DSA' },
  { id: '106', name: 'Java & OOPs Mastery', short: 'Java' },
  { id: '107', name: 'OS & Computer Networks', short: 'OS & CN' },
  { id: '108', name: 'Android & App Architecture', short: 'Android' },
];

export const QUESTION_BANK: McqQuestion[] = [
  {
    id: 'py_1',
    subjectId: '101',
    subjectName: 'Python & Coding Logic',
    question: 'Which Python data type is immutable and hashable (when containing immutable items)?',
    options: { A: 'list', B: 'dict', C: 'tuple', D: 'set' },
    correct: 'C',
    explanation: 'Tuples are immutable sequences and can be used as dictionary keys.',
  },
  {
    id: 'py_2',
    subjectId: '101',
    subjectName: 'Python & Coding Logic',
    question: 'What does the `is` operator compare in Python?',
    options: {
      A: 'Logical value equality',
      B: 'Object identity (memory address)',
      C: 'String length',
      D: 'Type hierarchy only',
    },
    correct: 'B',
    explanation: '`==` checks value equality while `is` checks if both references point to the same object.',
  },
  {
    id: 'py_3',
    subjectId: '101',
    subjectName: 'Python & Coding Logic',
    question: 'Which keyword creates a lazy generator function in Python?',
    options: { A: 'return', B: 'yield', C: 'async', D: 'lambda' },
    correct: 'B',
    explanation: '`yield` pauses execution and emits one value at a time without allocating the full list.',
  },
  {
    id: 'py_4',
    subjectId: '101',
    subjectName: 'Python & Coding Logic',
    question: 'What is the average time complexity of dictionary key lookup in Python?',
    options: { A: 'O(n)', B: 'O(log n)', C: 'O(1)', D: 'O(n log n)' },
    correct: 'C',
    explanation: 'Python dicts are hash tables with O(1) average lookup.',
  },
  {
    id: 'py_5',
    subjectId: '101',
    subjectName: 'Python & Coding Logic',
    question: 'In CPython, what does the GIL (Global Interpreter Lock) ensure?',
    options: {
      A: 'Automatic GPU acceleration',
      B: 'Only one thread executes Python bytecode at a time',
      C: 'Zero memory leaks',
      D: 'Static type checking at compile time',
    },
    correct: 'B',
    explanation: 'The GIL protects CPython memory management by serializing bytecode execution across threads.',
  },
  {
    id: 'sql_1',
    subjectId: '102',
    subjectName: 'SQL & Database Management',
    question: 'Which SQL clause filters aggregated groups after GROUP BY?',
    options: { A: 'WHERE', B: 'HAVING', C: 'ORDER BY', D: 'DISTINCT' },
    correct: 'B',
    explanation: 'WHERE filters rows before grouping; HAVING filters groups after GROUP BY.',
  },
  {
    id: 'sql_2',
    subjectId: '102',
    subjectName: 'SQL & Database Management',
    question: 'Which JOIN returns all rows from the left table and matching rows from the right table?',
    options: { A: 'INNER JOIN', B: 'CROSS JOIN', C: 'LEFT JOIN', D: 'SELF JOIN' },
    correct: 'C',
    explanation: 'LEFT JOIN preserves all left-table rows and fills NULLs when no right-table match exists.',
  },
  {
    id: 'sql_3',
    subjectId: '102',
    subjectName: 'SQL & Database Management',
    question: 'What does the "A" in ACID database transactions stand for?',
    options: { A: 'Availability', B: 'Atomicity', C: 'Authentication', D: 'Aggregation' },
    correct: 'B',
    explanation: 'Atomicity guarantees a transaction succeeds completely or rolls back completely.',
  },
  {
    id: 'sql_4',
    subjectId: '102',
    subjectName: 'SQL & Database Management',
    question: 'Which command removes all rows from a table without logging individual row deletions?',
    options: { A: 'DELETE', B: 'TRUNCATE', C: 'DROP', D: 'ALTER' },
    correct: 'B',
    explanation: 'TRUNCATE quickly deallocates table data pages while keeping the table schema intact.',
  },
  {
    id: 'sql_5',
    subjectId: '102',
    subjectName: 'SQL & Database Management',
    question: 'Which normal form eliminates transitive functional dependencies?',
    options: { A: '1NF', B: '2NF', C: '3NF', D: 'UNF' },
    correct: 'C',
    explanation: 'Third Normal Form (3NF) removes non-key attributes depending on other non-key attributes.',
  },
  {
    id: 'ai_1',
    subjectId: '103',
    subjectName: 'AI & Modern Tech Concepts',
    question: 'What does RAG stand for in modern LLM systems?',
    options: {
      A: 'Random Access Generation',
      B: 'Retrieval-Augmented Generation',
      C: 'Recursive Attention Graph',
      D: 'Reinforced Agent Gateway',
    },
    correct: 'B',
    explanation: 'RAG retrieves relevant external documents and injects them into the prompt context.',
  },
  {
    id: 'ai_2',
    subjectId: '103',
    subjectName: 'AI & Modern Tech Concepts',
    question: 'Which problem occurs when a model memorizes training noise and performs poorly on unseen test data?',
    options: { A: 'Underfitting', B: 'Overfitting', C: 'Quantization', D: 'Tokenization' },
    correct: 'B',
    explanation: 'Overfitting gives low training error but high validation/test error.',
  },
  {
    id: 'ai_3',
    subjectId: '103',
    subjectName: 'AI & Modern Tech Concepts',
    question: 'Which metric is the harmonic mean of Precision and Recall?',
    options: { A: 'ROC-AUC', B: 'MSE', C: 'F1-Score', D: 'Perplexity' },
    correct: 'C',
    explanation: 'F1-Score = 2 * (Precision * Recall) / (Precision + Recall).',
  },
  {
    id: 'apt_1',
    subjectId: '104',
    subjectName: 'Aptitude & Interview Prep',
    question: 'If A finishes a task in 10 days and B finishes it in 15 days, how many days will they take together?',
    options: { A: '5 days', B: '6 days', C: '8 days', D: '12.5 days' },
    correct: 'B',
    explanation: 'Combined rate = 1/10 + 1/15 = 5/30 = 1/6 per day, so 6 days.',
  },
  {
    id: 'apt_2',
    subjectId: '104',
    subjectName: 'Aptitude & Interview Prep',
    question: 'A car goes at 60 km/h and returns the same distance at 40 km/h. What is the average speed?',
    options: { A: '50 km/h', B: '48 km/h', C: '52 km/h', D: '45 km/h' },
    correct: 'B',
    explanation: 'Harmonic mean = (2 * 60 * 40) / (60 + 40) = 4800 / 100 = 48 km/h.',
  },
  {
    id: 'apt_3',
    subjectId: '104',
    subjectName: 'Aptitude & Interview Prep',
    question: 'A price increases by 20% and then decreases by 20%. What is the net percentage change?',
    options: { A: '0% (No change)', B: '4% decrease', C: '4% increase', D: '2% decrease' },
    correct: 'B',
    explanation: 'Successive percentage change: 20 - 20 - (20*20)/100 = -4%.',
  },
  {
    id: 'dsa_1',
    subjectId: '105',
    subjectName: 'Data Structures & Algorithms',
    question: 'What is the worst-case time complexity of Binary Search on a sorted array of n elements?',
    options: { A: 'O(1)', B: 'O(log n)', C: 'O(n)', D: 'O(n log n)' },
    correct: 'B',
    explanation: 'Binary Search halves the search range every step, taking O(log n) time.',
  },
  {
    id: 'dsa_2',
    subjectId: '105',
    subjectName: 'Data Structures & Algorithms',
    question: 'Which data structure follows FIFO (First-In, First-Out) order?',
    options: { A: 'Stack', B: 'Queue', C: 'Binary Heap', D: 'Trie' },
    correct: 'B',
    explanation: 'Queues enqueue at the rear and dequeue from the front (FIFO).',
  },
  {
    id: 'dsa_3',
    subjectId: '105',
    subjectName: 'Data Structures & Algorithms',
    question: 'Which traversal of a graph uses a Queue to find shortest paths in unweighted graphs?',
    options: { A: 'DFS', B: 'BFS', C: 'Postorder', D: 'Topological Sort' },
    correct: 'B',
    explanation: 'Breadth-First Search (BFS) explores level by level using a Queue.',
  },
  {
    id: 'java_1',
    subjectId: '106',
    subjectName: 'Java & OOPs Mastery',
    question: 'Which Java collection allows O(1) average-time key-value lookup?',
    options: { A: 'LinkedList', B: 'TreeSet', C: 'HashMap', D: 'Vector' },
    correct: 'C',
    explanation: 'HashMap hashes keys into buckets for O(1) average lookup.',
  },
  {
    id: 'os_1',
    subjectId: '107',
    subjectName: 'OS & Computer Networks',
    question: 'Which protocol is connection-oriented and guarantees ordered packet delivery?',
    options: { A: 'UDP', B: 'TCP', C: 'ICMP', D: 'ARP' },
    correct: 'B',
    explanation: 'TCP uses a 3-way handshake, sequence numbers, and acknowledgments.',
  },
  {
    id: 'and_1',
    subjectId: '108',
    subjectName: 'Android & App Architecture',
    question: 'Which Jetpack Compose function remembers state across configuration changes like screen rotation?',
    options: { A: 'remember', B: 'rememberSaveable', C: 'derivedStateOf', D: 'LaunchedEffect' },
    correct: 'B',
    explanation: 'rememberSaveable persists state in the Bundle across activity recreation.',
  },
];

export function getQuestionsForSubject(subjectId: string): McqQuestion[] {
  if (subjectId === 'MIXED') {
    return [...QUESTION_BANK].sort(() => Math.random() - 0.5).slice(0, 10);
  }
  const matched = QUESTION_BANK.filter((q) => q.subjectId === subjectId);
  if (matched.length >= 5) return matched;
  const extras = QUESTION_BANK.filter((q) => q.subjectId !== subjectId).slice(0, 5 - matched.length);
  return [...matched, ...extras];
}
