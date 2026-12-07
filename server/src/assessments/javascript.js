export default {
  "beginner": {
    "id": "javascript-beginner",
    "language": "javascript",
    "skill": "JavaScript Programming",
    "difficulty": "beginner",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which keyword declares a block-scoped reassignable variable?",
        "options": [
          "static",
          "define",
          "let",
          "const"
        ],
        "answer": "let"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which method adds an item to the end of an array?",
        "options": [
          "slice",
          "push",
          "pop",
          "shift"
        ],
        "answer": "push"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which operator compares values without type coercion?",
        "options": [
          "===",
          "==",
          "=",
          "!="
        ],
        "answer": "==="
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "What does console.log([2, 4, 6].length) print?",
        "options": [
          "6",
          "2",
          "undefined",
          "3"
        ],
        "answer": "3"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "A loop uses i <= arr.length to read arr[i]. What fixes the extra undefined access?",
        "options": [
          "Start i at 1 with the same end",
          "Change arr to a string",
          "Use i < arr.length",
          "Use i <= arr.length + 1"
        ],
        "answer": "Use i < arr.length"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Write a function countPositive(numbers) that returns how many array elements are greater than zero. Return 0 for an empty array.",
        "options": [],
        "rubric": [
          {
            "criterion": "Defines a function returning a number",
            "maxScore": 4
          },
          {
            "criterion": "tests each element using > 0 and counts correctly",
            "maxScore": 3
          },
          {
            "criterion": "handles empty input and excludes zero/negatives",
            "maxScore": 2
          },
          {
            "criterion": "valid readable JavaScript.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain the difference between let and const. Can you push a value into an array declared with const, and why?",
        "options": [],
        "rubric": [
          {
            "criterion": "Explains reassignment difference",
            "maxScore": 4
          },
          {
            "criterion": "distinguishes constant binding from mutable array contents",
            "maxScore": 4
          },
          {
            "criterion": "provides a clear example or explanation.",
            "maxScore": 2
          }
        ]
      }
    ]
  },
  "intermediate": {
    "id": "javascript-intermediate",
    "language": "javascript",
    "skill": "JavaScript Programming",
    "difficulty": "intermediate",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which array method creates a new array with transformed elements?",
        "options": [
          "push",
          "sort",
          "map",
          "forEach"
        ],
        "answer": "map"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "What does an async function always return?",
        "options": [
          "undefined",
          "A Promise",
          "A plain string",
          "A callback"
        ],
        "answer": "A Promise"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "What is a closure?",
        "options": [
          "A function retaining access to its lexical environment",
          "An object without properties",
          "A loop that never ends",
          "A JSON parser"
        ],
        "answer": "A function retaining access to its lexical environment"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "What does [1,2,3].filter(x => x > 1).map(x => x * 2) return?",
        "options": [
          "[2, 3]",
          "[2, 4, 6]",
          "[6]",
          "[4, 6]"
        ],
        "answer": "[4, 6]"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "A function uses fetch(url).then(r => r.json()) but never returns that promise. How can callers await its result?",
        "options": [
          "Declare url with let",
          "Use setTimeout without returning anything",
          "Return the promise chain",
          "Add console.log to the callback"
        ],
        "answer": "Return the promise chain"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Write a function groupByCategory(items) taking objects with category and name properties. Return a Map from each category to an array of names in original order. Return an empty Map for empty input.",
        "options": [],
        "rubric": [
          {
            "criterion": "Groups by correct category and returns a Map",
            "maxScore": 4
          },
          {
            "criterion": "accumulates names in order without overwriting earlier entries",
            "maxScore": 3
          },
          {
            "criterion": "handles empty input and multiple categories",
            "maxScore": 2
          },
          {
            "criterion": "valid readable JavaScript.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain how Promise.all behaves when one input rejects, and how Promise.allSettled differs.",
        "options": [],
        "rubric": [
          {
            "criterion": "Explains Promise.all rejection behavior",
            "maxScore": 4
          },
          {
            "criterion": "explains allSettled waits for all outcomes with status",
            "maxScore": 4
          },
          {
            "criterion": "gives a relevant use case or clear distinction.",
            "maxScore": 2
          }
        ]
      }
    ]
  },
  "advanced": {
    "id": "javascript-advanced",
    "language": "javascript",
    "skill": "JavaScript Programming",
    "difficulty": "advanced",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which operation queues a microtask?",
        "options": [
          "A synchronous function call",
          "A plain assignment",
          "Promise.resolve().then(callback)",
          "setTimeout(callback, 0)"
        ],
        "answer": "Promise.resolve().then(callback)"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which structure allows object keys without string coercion?",
        "options": [
          "JSON string",
          "Map",
          "Plain object only",
          "Array length"
        ],
        "answer": "Map"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "What does Object.freeze do to nested objects by default?",
        "options": [
          "It freezes only the outer object",
          "It recursively freezes everything",
          "It clones and freezes the object",
          "It deletes nested objects"
        ],
        "answer": "It freezes only the outer object"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "What is the order of logs in console.log('A'); Promise.resolve().then(() => console.log('B')); console.log('C');?",
        "options": [
          "A, B, C",
          "B, A, C",
          "C, B, A",
          "A, C, B"
        ],
        "answer": "A, C, B"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "An async loop calls tasks.forEach(async task => await task()) but the outer function returns immediately. How can it await all tasks in parallel?",
        "options": [
          "Add async to the array",
          "Use tasks.map without awaiting its result",
          "await Promise.all(tasks.map(task => task()))",
          "await tasks.forEach(async task => task())"
        ],
        "answer": "await Promise.all(tasks.map(task => task()))"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Write an async function mapSequential(items, fn) that awaits fn for each item in input order, returns the resulting array, and propagates a rejection without starting later items.",
        "options": [],
        "rubric": [
          {
            "criterion": "Uses sequential loop with await and preserves output order",
            "maxScore": 4
          },
          {
            "criterion": "propagates rejection and does not start later items after failure",
            "maxScore": 3
          },
          {
            "criterion": "handles empty input and returns array",
            "maxScore": 2
          },
          {
            "criterion": "valid readable JavaScript.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain the difference between sequential awaiting and Promise.all for independent asynchronous operations, including error behavior.",
        "options": [],
        "rubric": [
          {
            "criterion": "Explains sequential start versus concurrent promise initiation",
            "maxScore": 4
          },
          {
            "criterion": "explains rejection behavior and that Promise.all does not cancel already-started operations",
            "maxScore": 4
          },
          {
            "criterion": "gives a meaningful tradeoff.",
            "maxScore": 2
          }
        ]
      }
    ]
  }
};
