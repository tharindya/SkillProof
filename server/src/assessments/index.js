import python from "./python.js";
import java from "./java.js";
import javascript from "./javascript.js";
import sql from "./sql.js";

const banks = { python, java, javascript, sql };

export function listAssessments() {
  return Object.values(banks).flatMap(bank => Object.values(bank).map(({ questions, ...meta }) => ({
    ...meta, questionCount: questions.length
  })));
}

export function getAssessment(language = "python", difficulty = "beginner") {
  if (typeof language !== "string" || typeof difficulty !== "string" ||
      !Object.hasOwn(banks, language) || !Object.hasOwn(banks[language], difficulty)) {
    return null;
  }
  return structuredClone(banks[language][difficulty]);
}

export function getPublicQuestions(language, difficulty) {
  const assessment = getAssessment(language, difficulty);
  if (!assessment) return null;
  return assessment.questions.map(({ answer, rubric, ...question }) => question);
}
