export default {
  "beginner": {
    "id": "python-beginner",
    "language": "python",
    "skill": "Python Programming",
    "difficulty": "beginner",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which type is mutable?",
        "options": [
          "str",
          "int",
          "list",
          "tuple"
        ],
        "answer": "list"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which keyword defines a function?",
        "options": [
          "define",
          "def",
          "func",
          "function"
        ],
        "answer": "def"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which expression tests equality?",
        "options": [
          "a == b",
          "a = b",
          "a := b",
          "a is always b"
        ],
        "answer": "a == b"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "What is the output of print(len([4, 8, 12]))?",
        "options": [
          "2",
          "4",
          "12",
          "3"
        ],
        "answer": "3"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "How do you fix an IndexError in a loop using range(len(items) + 1) to access items[i]?",
        "options": [
          "Use range(len(items) + 2)",
          "Convert items to a tuple",
          "Use range(len(items))",
          "Start i at 1 and keep the same end"
        ],
        "answer": "Use range(len(items))"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Write a function count_even(numbers) that returns the number of even integers in a list. An empty list returns 0.",
        "options": [],
        "rubric": [
          {
            "criterion": "Defines a function and returns a count",
            "maxScore": 4
          },
          {
            "criterion": "correctly tests divisibility by two and counts all items",
            "maxScore": 3
          },
          {
            "criterion": "handles empty list and zero/negative even integers",
            "maxScore": 2
          },
          {
            "criterion": "code is clear and valid Python.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain why a dictionary is useful for looking up a student by ID, and explain what happens if an existing key is assigned a new value.",
        "options": [],
        "rubric": [
          {
            "criterion": "Explains key-value mapping and lookup",
            "maxScore": 4
          },
          {
            "criterion": "explains that keys are unique and assignment replaces the associated value",
            "maxScore": 4
          },
          {
            "criterion": "gives a concrete example or clear reasoning.",
            "maxScore": 2
          }
        ]
      }
    ]
  },
  "intermediate": {
    "id": "python-intermediate",
    "language": "python",
    "skill": "Python Programming",
    "difficulty": "intermediate",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "What does dict.get(key, default) return for a missing key?",
        "options": [
          "The first key",
          "Always None",
          "default",
          "A KeyError"
        ],
        "answer": "default"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "What does a generator expression produce?",
        "options": [
          "A dictionary",
          "A lazy iterator",
          "A sorted list",
          "A tuple of all values immediately"
        ],
        "answer": "A lazy iterator"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "What is a set useful for?",
        "options": [
          "Membership checks and unique values",
          "Preserving duplicate values",
          "Indexing by position",
          "Storing key-value pairs"
        ],
        "answer": "Membership checks and unique values"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "What is printed by x = [1, 2]; y = x; y.append(3); print(x)?",
        "options": [
          "[1, 2]",
          "[3]",
          "An error",
          "[1, 2, 3]"
        ],
        "answer": "[1, 2, 3]"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "A function uses def add(x, items=[]): items.append(x); return items. How should it avoid sharing a list between calls?",
        "options": [
          "Replace append with extend([x])",
          "Use items=[] and copy only after appending",
          "Use items=None and create a new list inside when items is None",
          "Use a global list instead"
        ],
        "answer": "Use items=None and create a new list inside when items is None"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Write a function frequencies(words) that returns a dictionary mapping each string to its count. Treat case as significant and return {} for an empty list.",
        "options": [],
        "rubric": [
          {
            "criterion": "Returns a dictionary with correct counts",
            "maxScore": 4
          },
          {
            "criterion": "processes every word including repetitions",
            "maxScore": 3
          },
          {
            "criterion": "handles empty input and case sensitivity",
            "maxScore": 2
          },
          {
            "criterion": "valid readable Python.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain the difference between aliasing and making a shallow copy of a list. What happens when the list contains another mutable list?",
        "options": [],
        "rubric": [
          {
            "criterion": "Explains shared references versus new outer list",
            "maxScore": 4
          },
          {
            "criterion": "explains nested mutable objects remain shared in a shallow copy",
            "maxScore": 4
          },
          {
            "criterion": "gives an example or clear consequence.",
            "maxScore": 2
          }
        ]
      }
    ]
  },
  "advanced": {
    "id": "python-advanced",
    "language": "python",
    "skill": "Python Programming",
    "difficulty": "advanced",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "What does yield do in a function?",
        "options": [
          "Starts a new thread",
          "Always raises StopIteration immediately",
          "Suspends execution and produces a value on iteration",
          "Returns a list immediately"
        ],
        "answer": "Suspends execution and produces a value on iteration"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "What is the usual average-case lookup complexity in a Python dictionary?",
        "options": [
          "O(n squared)",
          "O(1)",
          "O(n)",
          "O(log n)"
        ],
        "answer": "O(1)"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which method is called to enter a context manager?",
        "options": [
          "__enter__",
          "__init__",
          "__iter__",
          "__get__"
        ],
        "answer": "__enter__"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "What is printed by a = [[0] for _ in range(2)]; a[0].append(1); print(a)?",
        "options": [
          "[[0, 1], [0, 1]]",
          "[[1], [0]]",
          "An error",
          "[[0, 1], [0]]"
        ],
        "answer": "[[0, 1], [0]]"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "A cache uses if key in cache followed by a separate write across threads. What addresses the race on the combined operation?",
        "options": [
          "Convert cache keys to strings",
          "Call sleep before every write",
          "Protect the entire check-and-update operation with a shared lock",
          "Lock only the read and release before writing"
        ],
        "answer": "Protect the entire check-and-update operation with a shared lock"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Implement first_unique(text) returning the first character that appears exactly once, or None if none exists. Aim for O(n) time and handle the empty string.",
        "options": [],
        "rubric": [
          {
            "criterion": "Counts frequencies correctly",
            "maxScore": 4
          },
          {
            "criterion": "scans in original order and returns first unique or None",
            "maxScore": 3
          },
          {
            "criterion": "handles empty and repeated inputs in linear expected time",
            "maxScore": 2
          },
          {
            "criterion": "valid readable Python.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain why a two-pass frequency-map solution can achieve O(n) time, and state its extra space complexity in terms of distinct characters.",
        "options": [],
        "rubric": [
          {
            "criterion": "Explains two linear passes and average constant-time map access",
            "maxScore": 4
          },
          {
            "criterion": "identifies O(k) auxiliary space for k distinct characters",
            "maxScore": 4
          },
          {
            "criterion": "distinguishes time and space clearly.",
            "maxScore": 2
          }
        ]
      }
    ]
  }
};
