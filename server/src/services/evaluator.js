
import { evaluateWrittenAnswer } from "./ai.js";

const questions = [
  {
    id: 1,
    question: "Which keyword is used to define a function in Python?",
    options: ["function", "def", "func", "method"],
    answer: "def"
  },
  {
    id: 2,
    question: "Which data structure stores key-value pairs?",
    options: ["List", "Tuple", "Dictionary", "Set"],
    answer: "Dictionary"
  },
  {
    id: 3,
    question: "What is the output of len([1, 2, 3])?",
    options: ["2", "3", "4", "Error"],
    answer: "3"
  },
  {
    id: 4,
    question: "Which keyword handles exceptions in Python?",
    options: ["catch", "error", "try", "throw"],
    answer: "try"
  },
  {
    id: 5,
    question: "Which symbol is used for exponentiation in Python?",
    options: ["^", "**", "//", "%%"],
    answer: "**"
  }
];

const writtenQuestion = {
  id: 6,
  type: "written",
  question:
    "Explain what a Python dictionary is, how it stores " +
    "data, and provide an example of accessing a value.",
  options: []
};

export function getQuestions() {
  return [
    ...questions.map(({ answer, ...question }) => ({
      ...question,
      type: "multiple-choice"
    })),
    writtenQuestion
  ];
}

export function validateAnswers(answers) {
  if (!answers || typeof answers !== "object") {
    return false;
  }

  const validMultipleChoice = questions.every(
    question =>
      question.options.includes(answers[question.id])
  );

  const writtenAnswer = answers[6];

  return (
    validMultipleChoice &&
    typeof writtenAnswer === "string" &&
    writtenAnswer.trim().length > 0 &&
    writtenAnswer.length <= 4000
  );
}

export async function evaluateSubmission(submittedAnswers) {
  let correct = 0;

  const results = questions.map((question) => {
    const selected = submittedAnswers[question.id];
    const isCorrect = selected === question.answer;

    if (isCorrect) correct++;

    return {
      questionId: question.id,
      selectedAnswer: selected ?? null,
      correctAnswer: question.answer,
      isCorrect
    };
  });

  const aiEvaluation = await evaluateWrittenAnswer(
    submittedAnswers[6]
  );

  const multipleChoiceScore =
    (correct / questions.length) * 50;

  const writtenScore =
    (aiEvaluation.score / aiEvaluation.maxScore) * 50;

  const score = Math.round(
    multipleChoiceScore + writtenScore
  );

  let proficiency;

  if (score >= 80) {
    proficiency = "Advanced";
  } else if (score >= 60) {
    proficiency = "Intermediate";
  } else {
    proficiency = "Beginner";
  }

  return {
    skill: "Python Programming",
    score,
    correct,
    total: questions.length,
    proficiency,
    passed: score >= 60,
    results,

    multipleChoiceScore,
    writtenScore,
    writtenAnswer: submittedAnswers[6],
    aiEvaluation,

    summary:
      `The candidate answered ${correct} out of 5 ` +
      `multiple-choice questions correctly and received ` +
      `${aiEvaluation.score}/10 from the AI evaluator. ` +
      `The combined assessment score is ${score}%. ` +
      `Proficiency: ${proficiency}.`,

    feedback: aiEvaluation.feedback
  };
}
