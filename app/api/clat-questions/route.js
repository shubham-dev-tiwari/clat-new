import { NextResponse } from "next/server";

const MOCK_QUESTIONS = [
  {
    id: "1",
    question: "Which Article of the Indian Constitution deals with the Right to Constitutional Remedies?",
    options: {
      A: "Article 19",
      B: "Article 21",
      C: "Article 32",
      D: "Article 226"
    },
    correctAnswer: "C",
    explanation: "Article 32 provides the Right to Constitutional Remedies, allowing citizens to approach the Supreme Court for enforcement of fundamental rights. Dr. B.R. Ambedkar called it the 'heart and soul' of the Constitution.",
    subject: "Legal Aptitude",
    difficulty: "Medium",
    source: "Constitutional Law",
  },
  {
    id: "2",
    question: "In a certain code, CHAIR is written as DIBJS. How is TABLE written in that code?",
    options: {
      A: "UBCMF",
      B: "UBCKF",
      C: "UACMF",
      D: "TBAMF"
    },
    correctAnswer: "A",
    explanation: "Each letter is shifted by +1 in the alphabet. T→U, A→B, B→C, L→M, E→F = UBCMF. This is a simple Caesar cipher pattern.",
    subject: "Logical Reasoning",
    difficulty: "Easy",
    source: "Pattern Recognition",
  },
  {
    id: "3",
    question: "Choose the word that is most similar in meaning to 'PRUDENT':",
    options: {
      A: "Reckless",
      B: "Cautious",
      C: "Hasty",
      D: "Careless"
    },
    correctAnswer: "B",
    explanation: "Prudent means showing care and thought for the future, which is synonymous with cautious. The other options are antonyms.",
    subject: "English Language",
    difficulty: "Easy",
    source: "Vocabulary",
  },
  {
    id: "4",
    question: "Who is the current Chief Justice of India (as of October 2025)?",
    options: {
      A: "DY Chandrachud",
      B: "Sanjiv Khanna",
      C: "NV Ramana",
      D: "SA Bobde"
    },
    correctAnswer: "B",
    explanation: "Justice Sanjiv Khanna became the Chief Justice of India in November 2024, succeeding Justice DY Chandrachud.",
    subject: "Current Affairs",
    difficulty: "Medium",
    source: "Judiciary",
  },
  {
    id: "5",
    question: "If 3x + 7 = 22, what is the value of x?",
    options: {
      A: "3",
      B: "5",
      C: "7",
      D: "9"
    },
    correctAnswer: "B",
    explanation: "3x + 7 = 22. Subtract 7 from both sides: 3x = 15. Divide by 3: x = 5.",
    subject: "Quantitative Aptitude",
    difficulty: "Easy",
    source: "Basic Algebra",
  },
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "5");
  const subject = searchParams.get("subject");
  const difficulty = searchParams.get("difficulty");

  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // Filter questions
  let filtered = [...MOCK_QUESTIONS];
  
  if (subject && subject !== "all") {
    filtered = filtered.filter(q => q.subject === subject);
  }
  
  if (difficulty && difficulty !== "all") {
    filtered = filtered.filter(q => q.difficulty === difficulty);
  }

  // Paginate
  const start = (page - 1) * limit;
  const end = start + limit;
  const questions = filtered.slice(start, end);

  return NextResponse.json({
    questions,
    total: filtered.length,
    page,
    limit,
    hasMore: end < filtered.length,
  });
}
