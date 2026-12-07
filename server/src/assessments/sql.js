export default {
  "beginner": {
    "id": "sql-beginner",
    "language": "sql",
    "skill": "SQL and Databases",
    "difficulty": "beginner",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which clause selects rows matching a condition?",
        "options": [
          "GROUP BY",
          "WHERE",
          "ORDER BY",
          "SELECT"
        ],
        "answer": "WHERE"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which keyword removes duplicate result rows?",
        "options": [
          "DISTINCT",
          "UNIQUE ROWS",
          "GROUP",
          "ONLY"
        ],
        "answer": "DISTINCT"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which aggregate counts all rows?",
        "options": [
          "SUM(*)",
          "AVG(*)",
          "MAX(*)",
          "COUNT(*)"
        ],
        "answer": "COUNT(*)"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "For numbers 2, 4, 6, what does SELECT SUM(value) return?",
        "options": [
          "6",
          "3",
          "12",
          "4"
        ],
        "answer": "12"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "Which predicate correctly finds missing email values?",
        "options": [
          "email <> NULL",
          "email IS NULL",
          "email = NULL",
          "email == NULL"
        ],
        "answer": "email IS NULL"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Given Employees(id, name, department, salary), write a SQL query returning name and salary for employees in IT with salary greater than 50000, ordered by salary descending.",
        "options": [],
        "rubric": [
          {
            "criterion": "Selects the requested columns from Employees",
            "maxScore": 4
          },
          {
            "criterion": "filters both conditions correctly",
            "maxScore": 3
          },
          {
            "criterion": "sorts salary descending",
            "maxScore": 2
          },
          {
            "criterion": "valid readable SQL.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain the difference between WHERE and ORDER BY, with a simple example of what each changes.",
        "options": [],
        "rubric": [
          {
            "criterion": "Explains filtering versus ordering",
            "maxScore": 4
          },
          {
            "criterion": "provides a correct example or consequence",
            "maxScore": 4
          },
          {
            "criterion": "distinguishes row selection from presentation order.",
            "maxScore": 2
          }
        ]
      }
    ]
  },
  "intermediate": {
    "id": "sql-intermediate",
    "language": "sql",
    "skill": "SQL and Databases",
    "difficulty": "intermediate",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which join retains all rows from the left table?",
        "options": [
          "RIGHT JOIN",
          "LEFT JOIN",
          "INNER JOIN",
          "CROSS JOIN"
        ],
        "answer": "LEFT JOIN"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which clause filters groups after aggregation?",
        "options": [
          "HAVING",
          "WHERE",
          "ORDER BY",
          "DISTINCT"
        ],
        "answer": "HAVING"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "What does COUNT(column) exclude?",
        "options": [
          "Duplicate non-null values",
          "Zero values",
          "Negative values",
          "NULL values"
        ],
        "answer": "NULL values"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "A table has department values IT, IT, HR. What does SELECT department, COUNT(*) FROM Employees GROUP BY department return?",
        "options": [
          "One row with count 3 only",
          "Three rows each with count 3",
          "IT 2 and HR 1",
          "IT 1 and HR 1"
        ],
        "answer": "IT 2 and HR 1"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "A query uses WHERE COUNT(*) > 2 after GROUP BY. What is the correct aggregate filter?",
        "options": [
          "WHERE COUNT(*) = NULL",
          "HAVING COUNT(*) > 2",
          "ORDER BY COUNT(*) > 2",
          "SELECT COUNT(*) > 2 only"
        ],
        "answer": "HAVING COUNT(*) > 2"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Given Customers(id, name) and Orders(id, customer_id, amount), write a query returning each customer ID, name and order count, including customers with zero orders.",
        "options": [],
        "rubric": [
          {
            "criterion": "Uses LEFT JOIN with correct customer key",
            "maxScore": 4
          },
          {
            "criterion": "groups by customer id and name and selects them",
            "maxScore": 3
          },
          {
            "criterion": "counts a non-null order ID so zero orders are represented",
            "maxScore": 2
          },
          {
            "criterion": "valid readable SQL.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain why COUNT(Orders.id) rather than COUNT(*) is useful after a LEFT JOIN when counting orders for customers with no matches.",
        "options": [],
        "rubric": [
          {
            "criterion": "Explains null-extended rows from LEFT JOIN",
            "maxScore": 4
          },
          {
            "criterion": "distinguishes COUNT(*) from COUNT(non-null column)",
            "maxScore": 4
          },
          {
            "criterion": "explains zero-match behavior accurately.",
            "maxScore": 2
          }
        ]
      }
    ]
  },
  "advanced": {
    "id": "sql-advanced",
    "language": "sql",
    "skill": "SQL and Databases",
    "difficulty": "advanced",
    "version": "3.0",
    "questions": [
      {
        "id": 1,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which window function assigns the same rank to ties without leaving gaps?",
        "options": [
          "COUNT(*)",
          "DENSE_RANK()",
          "ROW_NUMBER()",
          "RANK()"
        ],
        "answer": "DENSE_RANK()"
      },
      {
        "id": 2,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which isolation level is defined to prevent dirty reads but may permit nonrepeatable reads?",
        "options": [
          "READ COMMITTED",
          "READ UNCOMMITTED",
          "SERIALIZABLE",
          "All isolation levels always do so"
        ],
        "answer": "READ COMMITTED"
      },
      {
        "id": 3,
        "type": "multiple-choice",
        "category": "knowledge",
        "points": 5,
        "question": "Which index is generally suited to equality lookup on an indexed column and range queries?",
        "options": [
          "A foreign key constraint alone",
          "A CHECK constraint",
          "A view without indexes",
          "B-tree index"
        ],
        "answer": "B-tree index"
      },
      {
        "id": 4,
        "type": "multiple-choice",
        "category": "interpretation",
        "points": 15,
        "question": "For salaries 100, 100, 80 ordered descending, what are DENSE_RANK values?",
        "options": [
          "1, 2, 3",
          "3, 2, 1",
          "1, 1, 2",
          "1, 1, 3"
        ],
        "answer": "1, 1, 2"
      },
      {
        "id": 5,
        "type": "multiple-choice",
        "category": "debugging",
        "points": 20,
        "question": "A NOT IN subquery returns NULL along with IDs, causing unexpected missing results. Which rewrite avoids that NULL trap?",
        "options": [
          "Use COUNT(*) in the outer SELECT only",
          "Use a correlated NOT EXISTS with equality on the IDs",
          "Use DISTINCT inside NOT IN only",
          "Use ORDER BY inside NOT IN"
        ],
        "answer": "Use a correlated NOT EXISTS with equality on the IDs"
      },
      {
        "id": 6,
        "type": "written",
        "category": "practical",
        "points": 35,
        "question": "Given Employees(id, department, salary), write a query returning employees whose salary is among the top two distinct salaries in their department, including ties. Assume salaries are non-null.",
        "options": [],
        "rubric": [
          {
            "criterion": "Uses DENSE_RANK or an equivalent correct approach partitioned by department",
            "maxScore": 4
          },
          {
            "criterion": "orders salary descending and filters top two distinct ranks in an outer query/CTE",
            "maxScore": 3
          },
          {
            "criterion": "includes ties and handles small departments",
            "maxScore": 2
          },
          {
            "criterion": "valid readable SQL.",
            "maxScore": 1
          }
        ]
      },
      {
        "id": 7,
        "type": "written",
        "category": "reasoning",
        "points": 15,
        "question": "Explain how DENSE_RANK differs from ROW_NUMBER and RANK when salaries are tied, and why it fits the top-two-distinct-salaries task.",
        "options": [],
        "rubric": [
          {
            "criterion": "Explains dense ranks have no gaps and ties share rank",
            "maxScore": 4
          },
          {
            "criterion": "distinguishes ROW_NUMBER and RANK",
            "maxScore": 4
          },
          {
            "criterion": "connects the differences to the required result.",
            "maxScore": 2
          }
        ]
      }
    ]
  }
};
