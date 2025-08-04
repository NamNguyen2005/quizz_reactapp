export interface Question {
  id: string;
  question: string;
  type: 'multiple-choice' | 'essay';
  difficulty: 'easy' | 'medium' | 'hard';
  options?: string[];
  correctAnswer: string | number;
  userAnswer?: string | number;
}

export interface QuizConfig {
  title: string;
  duration: number; // in minutes
  questions: Question[];
}

export interface QuizResult {
  questionId: string;
  userAnswer: string | number;
  isCorrect?: boolean;
}