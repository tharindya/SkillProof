import { evaluateWrittenAnswer, suspiciousAnswer } from "./ai.js";
import { getAssessment, getPublicQuestions, listAssessments } from "../assessments/index.js";

export { getAssessment, listAssessments };
export function getQuestions(language, difficulty) {
  return getPublicQuestions(language, difficulty);
}

export function validateAnswers(answers, assessment) {
  if (!assessment || !answers || typeof answers !== "object" || Array.isArray(answers)) return false;
  if (Object.keys(answers).length !== assessment.questions.length) return false;
  return assessment.questions.every(question => {
    if (!Object.hasOwn(answers, question.id)) return false;
    const answer = answers[question.id];
    return question.type === "multiple-choice"
      ? question.options.includes(answer)
      : typeof answer === "string" && answer.trim().length > 0 && answer.length <= 4000;
  });
}

const round = n => Math.round(n * 100) / 100;
const categoryLabels = {
  knowledge: "Technical knowledge", interpretation: "Code interpretation",
  debugging: "Debugging", practical: "Practical programming", reasoning: "Technical reasoning"
};

export async function evaluateSubmission(answers, assessment) {
  if (!validateAnswers(answers, assessment)) throw new Error("Invalid assessment answers.");
  const categories = {};
  const results = [];
  const writtenResults = [];
  let correct = 0, total = 0, objectivePoints = 0, writtenPoints = 0;
  let objectiveMax = 0, writtenMax = 0;
  // Reject obvious grader-directed instructions without sending any such answer to the AI.
  const requiresReview = assessment.questions.some(q => q.type === "written" && suspiciousAnswer(answers[q.id]));
  for (const question of assessment.questions) {
    const answer = answers[question.id];
    const category = categories[question.category] ??= { category: question.category, label: categoryLabels[question.category], score: 0, maxScore: 0 };
    category.maxScore += question.points;
    let earned;
    if (question.type === "multiple-choice") {
      total++;
      const isCorrect = answer === question.answer;
      if (isCorrect) correct++;
      earned = isCorrect ? question.points : 0;
      objectivePoints += earned;
      objectiveMax += question.points;
      results.push({ questionId: question.id, question: question.question, category: question.category, selectedAnswer: answer, correctAnswer: question.answer, isCorrect, score: earned, maxScore: question.points });
    } else {
      const ai = await evaluateWrittenAnswer(answer, question, assessment);
      earned = round(ai.score / ai.maxScore * question.points);
      writtenPoints += earned;
      writtenMax += question.points;
      writtenResults.push({ questionId: question.id, question: question.question, category: question.category, answer, score: earned, maxScore: question.points, aiEvaluation: ai });
    }
    category.score = round(category.score + earned);
  }
  const competencies = Object.values(categories).map(item => ({ ...item, percentage: round(item.score / item.maxScore * 100) }));
  const score = round(objectivePoints + writtenPoints);
  const practical = categories.practical;
  const practicalPassed = !!practical && practical.score >= practical.maxScore * 0.5;
  const passed = score >= 60 && practicalPassed && !requiresReview && !writtenResults.some(item => item.aiEvaluation.flagged);
  const proficiency = passed ? assessment.difficulty[0].toUpperCase() + assessment.difficulty.slice(1) : "Not certified";
  const feedback = writtenResults.map(item => `${categoryLabels[item.category]}: ${item.aiEvaluation.feedback}`).join("\n");
  const aiEvaluation = {
    model: writtenResults[0].aiEvaluation.model,
    score: round(writtenResults.reduce((sum, item) => sum + item.aiEvaluation.score, 0)),
    maxScore: writtenResults.reduce((sum, item) => sum + item.aiEvaluation.maxScore, 0),
    evaluationTimeMs: writtenResults.reduce((sum, item) => sum + item.aiEvaluation.evaluationTimeMs, 0),
    feedback, flagged: requiresReview || writtenResults.some(item => item.aiEvaluation.flagged)
  };
  const reason = requiresReview ? "Review required: possible grader-directed instructions." : !practicalPassed ? "Practical minimum not met." : score < 60 ? "Overall minimum not met." : "Passing requirements met.";
  return {
    assessmentId: assessment.id, assessmentVersion: assessment.version,
    language: assessment.language, difficulty: assessment.difficulty, skill: assessment.skill,
    score, correct, total, proficiency, passed, practicalPassed, requiresReview,
    results, writtenResults, competencies,
    multipleChoiceScore: objectivePoints, multipleChoiceMax: objectiveMax,
    writtenScore: round(writtenPoints), writtenMax, aiEvaluation,
    writtenAnswer: writtenResults.map(item => item.answer).join("\n\n"),
    feedback,
    summary: `${assessment.skill} (${assessment.difficulty}, assessment ${assessment.id} v${assessment.version}): ${score}/100. ${correct}/${total} objective answers correct. Practical: ${practical?.score ?? 0}/${practical?.maxScore ?? 0}. Proficiency: ${proficiency}. ${reason} Competencies: ${competencies.map(item => `${item.label} ${item.score}/${item.maxScore}`).join("; ")}.`
  };
}
