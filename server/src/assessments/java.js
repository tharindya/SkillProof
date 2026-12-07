export default {
  "beginner": {
    "id": "java-beginner",
    "language": "java",
    "skill": "Java Programming",
    "difficulty": "beginner",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which type stores a true or false value?",
        "options": [
          "boolean",
          "int",
          "String",
          "char"
        ],
        "answer": "boolean"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which keyword creates an object?",
        "options": [
          "create",
          "class",
          "make",
          "new"
        ],
        "answer": "new"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which statement declares an integer array of length 3?",
        "options": [
          "int[] a = new int(3);",
          "array a = int[3];",
          "int[] a = new int[3];",
          "int a = new int[3];"
        ],
        "answer": "int[] a = new int[3];"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "What is printed by System.out.println(7 / 2);?",
        "options": [
          "2",
          "3",
          "3.5",
          "4"
        ],
        "answer": "3"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "A loop accesses a[i] while i <= a.length. What fixes the out-of-bounds access?",
        "options": [
          "Use i < a.length",
          "Start i at 1 and keep <=",
          "Use i <= a.length + 1",
          "Change the array to String[]"
        ],
        "answer": "Use i < a.length"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Write a Java static method sumPositive(int[] numbers) that returns the sum of positive integers. Return 0 for an empty array; assume the sum fits in int and the array is not null.",
        "options": [],
        "rubric": [
          {
            "criterion": "Uses valid static method and returns int",
            "maxScore": 4
          },
          {
            "criterion": "iterates over all values and adds only positives",
            "maxScore": 3
          },
          {
            "criterion": "handles empty array and excludes zero/negatives",
            "maxScore": 2
          },
          {
            "criterion": "readable Java.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain the difference between a class and an object. Give an example of a field and a method.",
        "options": [],
        "rubric": [
          {
            "criterion": "Distinguishes class definition from instance",
            "maxScore": 4
          },
          {
            "criterion": "identifies a sensible field and method",
            "maxScore": 4
          },
          {
            "criterion": "gives a coherent example.",
            "maxScore": 2
          }
        ]
      }
    ]
  },
  "intermediate": {
    "id": "java-intermediate",
    "language": "java",
    "skill": "Java Programming",
    "difficulty": "intermediate",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which collection enforces unique elements?",
        "options": [
          "Set",
          "List",
          "ArrayList",
          "Deque"
        ],
        "answer": "Set"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which keyword allows a class to inherit another class?",
        "options": [
          "implements",
          "inherits",
          "super",
          "extends"
        ],
        "answer": "extends"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which exception is checked?",
        "options": [
          "ArithmeticException",
          "IndexOutOfBoundsException",
          "IOException",
          "NullPointerException"
        ],
        "answer": "IOException"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "If Animal a = new Dog(); and Dog overrides speak(), which implementation does a.speak() invoke?",
        "options": [
          "Neither; compilation always fails",
          "Dog.speak()",
          "Animal.speak() always",
          "Both methods automatically"
        ],
        "answer": "Dog.speak()"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "Two distinct String objects contain the same characters. How should you compare their contents?",
        "options": [
          "Use equals()",
          "Use ==",
          "Compare hashCode() only",
          "Use !="
        ],
        "answer": "Use equals()"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Write a Java static method uniqueInOrder(List<Integer> values) returning a List<Integer> with duplicates removed while preserving first occurrence order. Assume the list is not null.",
        "options": [],
        "rubric": [
          {
            "criterion": "Removes duplicates and preserves order",
            "maxScore": 4
          },
          {
            "criterion": "returns appropriate List using a suitable collection or algorithm",
            "maxScore": 3
          },
          {
            "criterion": "handles empty list and repeated values",
            "maxScore": 2
          },
          {
            "criterion": "valid readable Java.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain method overriding versus overloading, and how runtime polymorphism applies to overriding.",
        "options": [],
        "rubric": [
          {
            "criterion": "Distinguishes same signature overriding from different parameter lists overloading",
            "maxScore": 4
          },
          {
            "criterion": "explains dynamic dispatch",
            "maxScore": 4
          },
          {
            "criterion": "provides a clear example or consequence.",
            "maxScore": 2
          }
        ]
      }
    ]
  },
  "advanced": {
    "id": "java-advanced",
    "language": "java",
    "skill": "Java Programming",
    "difficulty": "advanced",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which property must equal objects satisfy for HashMap correctness?",
        "options": [
          "Equal objects have equal hash codes",
          "All unequal objects have different hash codes",
          "Hash codes are always positive",
          "equals must compare references only"
        ],
        "answer": "Equal objects have equal hash codes"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "What does a volatile field guarantee in Java?",
        "options": [
          "Atomicity of every compound operation",
          "Mutual exclusion for all methods",
          "That the field can never change",
          "Visibility of writes and related ordering guarantees"
        ],
        "answer": "Visibility of writes and related ordering guarantees"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which interface represents a single-argument function returning a value?",
        "options": [
          "Supplier<T>",
          "Runnable",
          "Function<T,R>",
          "Consumer<T>"
        ],
        "answer": "Function<T,R>"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "Given List<Integer> a = List.of(1,2,3); what does a.stream().filter(n -> n > 1).count() return?",
        "options": [
          "0",
          "2",
          "3",
          "1"
        ],
        "answer": "2"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "Multiple threads call count++ on the same int. Which change makes this increment atomic?",
        "options": [
          "Use AtomicInteger.incrementAndGet()",
          "Declare count volatile only",
          "Change int to long only",
          "Read count twice before incrementing"
        ],
        "answer": "Use AtomicInteger.incrementAndGet()"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Implement a Java static method firstUnique(int[] values) returning OptionalInt with the first value that occurs exactly once, or OptionalInt.empty() when none exists. Aim for O(n) expected time.",
        "options": [],
        "rubric": [
          {
            "criterion": "Counts occurrences correctly",
            "maxScore": 4
          },
          {
            "criterion": "returns the first unique value in original order or empty",
            "maxScore": 3
          },
          {
            "criterion": "handles empty input and uses a linear expected-time approach",
            "maxScore": 2
          },
          {
            "criterion": "valid readable Java.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain why overriding equals without a compatible hashCode can break HashMap lookups, and why distinct objects may still share a hash code.",
        "options": [],
        "rubric": [
          {
            "criterion": "Explains equality/hashCode contract and bucket lookup",
            "maxScore": 4
          },
          {
            "criterion": "explains collisions are allowed for unequal objects",
            "maxScore": 4
          },
          {
            "criterion": "gives a relevant consequence or example.",
            "maxScore": 2
          }
        ]
      }
    ]
  }
};
