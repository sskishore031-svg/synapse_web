import aiKnowledgeBase from '../data/ai_knowledge_base.json';

export interface CopilotResult {
  reply: string;
  subject: string;
  topic: string;
  navigateTo?: string;
  navigateLabel?: string;
  canSaveToNotes?: boolean;
  suggestQuiz?: boolean;
}

const SCREEN_ROUTES = aiKnowledgeBase.navigation_commands;

const SUBJECT_QUIZ_MAP: Array<{ keywords: string[]; id: string; name: string }> = [
  { keywords: ['python'], id: '101', name: 'Python & Coding Logic' },
  { keywords: ['sql', 'dbms', 'database'], id: '102', name: 'SQL & Database Management' },
  { keywords: ['ai', 'ml', 'modern tech'], id: '103', name: 'AI & Modern Tech Concepts' },
  { keywords: ['aptitude', 'math', 'maths'], id: '104', name: 'Aptitude & Interview Prep' },
  { keywords: ['dsa', 'algorithm', 'data structure'], id: '105', name: 'Data Structures & Algorithms' },
  { keywords: ['java', 'oops'], id: '106', name: 'Java & OOPs Mastery' },
  { keywords: ['os', 'operating system', 'network'], id: '107', name: 'OS & Computer Networks' },
  { keywords: ['android'], id: '108', name: 'Android & App Architecture' },
];

function matchCodeGenerationIntent(rawPrompt: string): CopilotResult | null {
  const lower = rawPrompt.toLowerCase().trim();
  const asksForCode =
    /\b(give|write|generate|show|code for|program for|program to|script for)\b/i.test(lower) &&
    /\b(code|program|script|function|series|pattern|sort|search|factorial|palindrome|prime|reverse|fibonacci)\b/i.test(
      lower
    );
  if (!asksForCode) return null;

  const lang = /\bjava\b/i.test(lower)
    ? 'Java'
    : /\bc\+\+\b/i.test(lower)
      ? 'C++'
      : /\bc\b/i.test(lower)
        ? 'C'
        : /\bjavascript\b|\bjs\b/i.test(lower)
          ? 'JavaScript'
          : 'Python';

  if (/\bfibonacci\b/i.test(lower)) {
    if (lang === 'Java') {
      return {
        reply:
          '**Fibonacci Series in Java**\n\n' +
          '```java\npublic class Fibonacci {\n    public static void main(String[] args) {\n        int n = 7, a = 0, b = 1;\n        for (int i = 0; i < n; i++) {\n            System.out.print(a + " ");\n            int next = a + b;\n            a = b;\n            b = next;\n        }\n    }\n}\n```\n\n' +
          '**Sample Output:**\n```text\n0 1 1 2 3 5 8\n```\n\n' +
          '**Step-by-Step Explanation:**\n- Starts with `a = 0, b = 1`.\n- Each iteration prints `a` and shifts `(a, b) -> (b, a + b)` in `O(n)` time and `O(1)` space.',
        subject: 'Java',
        topic: 'Fibonacci Series',
        canSaveToNotes: true,
      };
    }
    return {
      reply:
        '**Fibonacci Series in Python**\n\n' +
        '```python\ndef fibonacci_series(n):\n    a, b = 0, 1\n    result = []\n    for _ in range(n):\n        result.append(a)\n        a, b = b, a + b\n    return result\n\nprint(fibonacci_series(7))\n```\n\n' +
        '**Sample Output:**\n```text\n[0, 1, 1, 2, 3, 5, 8]\n```\n\n' +
        '**Step-by-Step Explanation:**\n- Initializes `a, b = 0, 1`.\n- Loops `n` times, appending `a` and updating `a, b = b, a + b` in `O(n)` time and `O(1)` auxiliary space.',
      subject: 'Python',
      topic: 'Fibonacci Series',
      canSaveToNotes: true,
    };
  }

  if (/\bprime\b/i.test(lower)) {
    return {
      reply:
        '**Prime Number Check in Python**\n\n' +
        '```python\ndef is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nprint(is_prime(29), is_prime(15))\n```\n\n' +
        '**Sample Output:**\n```text\nTrue False\n```\n\n' +
        '**Step-by-Step Explanation:**\n- Numbers `< 2` are not prime.\n- Checks divisors only up to `sqrt(n)` for `O(sqrt(n))` time complexity.',
      subject: lang,
      topic: 'Prime Number',
      canSaveToNotes: true,
    };
  }

  if (/\bfactorial\b/i.test(lower)) {
    return {
      reply:
        '**Factorial in Python**\n\n' +
        '```python\ndef factorial(n):\n    res = 1\n    for i in range(2, n + 1):\n        res *= i\n    return res\n\nprint(factorial(5))\n```\n\n' +
        '**Sample Output:**\n```text\n120\n```\n\n' +
        '**Step-by-Step Explanation:**\n- Multiplies `res` by every integer from `2` to `n` in `O(n)` time and `O(1)` space.',
      subject: lang,
      topic: 'Factorial',
      canSaveToNotes: true,
    };
  }

  if (/\bpalindrome\b/i.test(lower)) {
    return {
      reply:
        '**Palindrome Check in Python**\n\n' +
        '```python\ndef is_palindrome(s):\n    clean = s.lower().replace(" ", "")\n    return clean == clean[::-1]\n\nprint(is_palindrome("racecar"), is_palindrome("hello"))\n```\n\n' +
        '**Sample Output:**\n```text\nTrue False\n```\n\n' +
        '**Step-by-Step Explanation:**\n- Normalizes case/spaces and compares the string with its slice-reversed copy `clean[::-1]`.',
      subject: lang,
      topic: 'Palindrome',
      canSaveToNotes: true,
    };
  }

  if (/\bbinary search\b/i.test(lower)) {
    return {
      reply:
        '**Binary Search in Python**\n\n' +
        '```python\ndef binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target:\n            return mid\n        if arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nprint(binary_search([2, 5, 8, 12, 16, 23], 12))\n```\n\n' +
        '**Sample Output:**\n```text\n3\n```\n\n' +
        '**Step-by-Step Explanation:**\n- Halves the sorted search range each step in `O(log n)` time and `O(1)` space.',
      subject: lang,
      topic: 'Binary Search',
      canSaveToNotes: true,
    };
  }

  return null;
}

export function matchCopilotIntent(rawPrompt: string): CopilotResult | null {
  const q = rawPrompt.trim();
  const lower = q.toLowerCase();

  // 1. Start <subject> quiz
  if (/\b(start|launch|open|take|give)\b.*\bquiz\b/i.test(lower)) {
    const matchedSub = SUBJECT_QUIZ_MAP.find((s) =>
      s.keywords.some((kw) => new RegExp(`\\b${kw}\\b`, 'i').test(lower))
    );
    if (matchedSub) {
      return {
        reply: `Launching **${matchedSub.name} — 10-Minute Timed Quiz** now! Good luck!`,
        subject: matchedSub.name,
        topic: 'Timed Quiz',
        navigateTo: `/quiz/${matchedSub.id}/1`,
        navigateLabel: `Open ${matchedSub.name} Quiz`,
        suggestQuiz: true,
      };
    }
    return {
      reply: 'Launching your **10-Minute Mixed Placement Quiz** now!',
      subject: 'Timed Quiz',
      topic: 'Quick Launch',
      navigateTo: '/quiz/MIXED/1',
      navigateLabel: 'Start 10-Min Timed Quiz',
      suggestQuiz: true,
    };
  }

  // 2. Open <screen>
  if (/^\s*(open|go to|navigate to|show)\s+/i.test(lower)) {
    const screen = SCREEN_ROUTES.find((r) => r.keywords.some((kw) => lower.includes(kw)));
    if (screen) {
      return {
        reply: `Opening **${screen.label}** for you now.`,
        subject: 'Navigation',
        topic: screen.label,
        navigateTo: screen.path,
        navigateLabel: `Go to ${screen.label}`,
      };
    }
  }

  // 3. Project Origin, Builder & Start-to-End Version Story
  if (
    /\b(who built you|who is build|who made you|about synapse|start to end version|version history)\b/i.test(
      lower
    )
  ) {
    return {
      reply:
        '**SYNAPSE AI — Intelligent Learning Companion**\n\n' +
        'Built by **Tharun / Kishore & Team** as an end-to-end full-stack & mobile AI education ecosystem:\n\n' +
        '- **v1.0 Foundation:** Core curriculum modules, interactive lessons, and chapter quizzes.\n' +
        '- **v2.0 Cross-Platform Sync:** Full React Web App + Native Android (Kotlin & Jetpack Compose) powered by a unified PHP & MySQL backend (`daily_tasks`, `study_sessions`, `user_progress`, `notes`).\n' +
        '- **v3.0 Pro AI Copilot (Current):** Offline on-device LLM capability on Android + Pro AI Tutor on Web with instant quiz/screen navigation, smart short-notes generation, formula sheets, and active-recall flashcards.',
      subject: 'SYNAPSE AI',
      topic: 'v1.0 → v3.0 Story',
    };
  }

  // 4. Casual / Fun / Motivation / Study Tips
  if (/\b(coding joke|tell me a joke|fun talks|joke)\b/i.test(lower)) {
    return {
      reply:
        'Why do programmers prefer dark mode?\n\nBecause **light attracts bugs!**\n\nReady to squash a few placement questions or flip some flashcards?',
      subject: 'Fun & Motivation',
      topic: 'Coding Humor',
    };
  }

  if (/\b(motivate me|i feel tired|feeling tired|tired)\b/i.test(lower)) {
    return {
      reply:
        'Every 15-minute session compounds! Even **one chapter or 5 flashcards today** keeps your streak alive and puts you ahead of yesterday. Take a quick sip of water, and let us knock out one easy win together.',
      subject: 'Motivation',
      topic: 'Study Boost',
    };
  }

  if (/\bstudy tips\b/i.test(lower)) {
    return {
      reply:
        '**5 High-Impact Placement Study Tips**\n\n' +
        '1. **Active Recall First:** Flip flashcards or solve 5 MCQs before re-reading notes.\n' +
        '2. **25-Minute Sprints:** Use focused 25-min blocks with 5-min breaks.\n' +
        '3. **Mistake Vault Loop:** Re-test every missed quiz question within 24 hours.\n' +
        '4. **Code by Hand:** Trace loops, pointers, and SQL joins without an IDE.\n' +
        '5. **Explain Out Loud:** If you can teach a concept in 3 sentences, you own it.',
      subject: 'Study Strategy',
      topic: 'Study Tips',
      canSaveToNotes: true,
    };
  }

  if (/\bstudy plan\b/i.test(lower)) {
    return {
      reply:
        '**Smart 3-Step Daily Study Plan**\n\n' +
        '1. **Learn (15 min):** Read 1 core chapter and click **Save to Notes** for key rules.\n' +
        '2. **Practice (10 min):** Run a **10-Minute Timed Quiz** to test speed and accuracy.\n' +
        '3. **Revise (5 min):** Flip 10 **Active Recall Flashcards** and clear your **Mistake Vault**.',
      subject: 'Study Plan',
      topic: 'Daily Schedule',
      canSaveToNotes: true,
    };
  }

  // 5. Important Formulas & Cheat Sheets
  if (/\b(important formulas|formulas|formula sheet|cheat sheet)\b/i.test(lower)) {
    if (/\b(aptitude|math|maths)\b/i.test(lower)) {
      return {
        reply:
          '**Aptitude & Mathematics — Important Formulas**\n\n' +
          '- **Quadratic Roots:** `x = (-b ± sqrt(b^2 - 4ac)) / (2a)`\n' +
          '- **Permutations & Combinations:** `nPr = n! / (n - r)!`, `nCr = n! / (r! * (n - r)!)`\n' +
          '- **Successive % Change:** `a + b + (a * b) / 100`%\n' +
          '- **Time & Work (A + B):** `(x * y) / (x + y)` days\n' +
          '- **Average Speed (equal distance):** `(2 * u * v) / (u + v)`\n' +
          '- **Compound Interest:** `A = P * (1 + R / 100)^T`',
        subject: 'Aptitude & Math',
        topic: 'Formula Sheet',
        canSaveToNotes: true,
      };
    }
    if (/\b(dsa|algorithm)\b/i.test(lower)) {
      return {
        reply:
          '**DSA — Complexity & Formula Cheat Sheet**\n\n' +
          '- **Binary Search:** `O(log n)` time, `O(1)` iterative space\n' +
          '- **Hash Map Lookup:** `O(1)` average, `O(n)` worst-case\n' +
          '- **Merge Sort:** `O(n log n)` guaranteed, `O(n)` space (stable)\n' +
          '- **Quick Sort:** `O(n log n)` average, `O(n^2)` worst-case\n' +
          '- **BFS / DFS:** `O(V + E)` time',
        subject: 'DSA',
        topic: 'Complexity Formulas',
        canSaveToNotes: true,
      };
    }
  }

  // 6. Short Notes for Java / OS / AI (Python, SQL, DSA handled by Python LLM too)
  if (/\bshort notes\b/i.test(lower)) {
    if (/\bjava\b/i.test(lower)) {
      return {
        reply:
          '**Java & OOPs — Short Revision Notes**\n\n' +
          '- **JVM / JRE / JDK:** JVM runs bytecode; JRE = JVM + libraries; JDK = JRE + `javac`.\n' +
          '- **OOP Pillars:** Encapsulation, Inheritance, Polymorphism (Overloading vs Overriding), Abstraction (`abstract` class vs `interface`).\n' +
          '- **Strings:** `String` is immutable; `StringBuilder` is mutable & fast.\n' +
          '- **Collections:** `ArrayList` (`O(1)` access) vs `LinkedList` (`O(1)` ends), `HashMap` (Red-Black Tree after 8 collisions in Java 8+).',
        subject: 'Java & OOPs',
        topic: 'Short Notes',
        canSaveToNotes: true,
      };
    }
  }

  return matchCodeGenerationIntent(rawPrompt);
}

export function fallbackFromKnowledgeBase(rawPrompt: string): CopilotResult {
  const lower = rawPrompt.toLowerCase();
  const matched = aiKnowledgeBase.subjects.find(
    (s) => lower.includes(s.key.toLowerCase()) || lower.includes(s.name.toLowerCase())
  );
  if (matched) {
    let reply = `**${matched.name}**\n\n${matched.explanation}`;
    if (matched.short_notes) reply += `\n\n${matched.short_notes}`;
    if (matched.code_example) reply += `\n\n\`\`\`\n${matched.code_example}\n\`\`\``;
    return { reply, subject: matched.name, topic: 'Study Guide', canSaveToNotes: true };
  }
  return {
    reply:
      'I can help with **Python, Java, C, SQL/DBMS, DSA, OS, Computer Networks, AI/ML, and Aptitude**! ' +
      'Ask for a concept explanation, short notes, important formulas, or paste code to run.',
    subject: 'SYNAPSE AI',
    topic: 'Study Assistant',
  };
}
