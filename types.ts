
export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  rationale: string;
}

export interface ModuleData {
  id: string;
  title: string;
  content: string;
}

export interface UserAnswer {
  questionIndex: number;
  selectedIndex: number;
}

export type AppState = 'HOME' | 'QUIZ' | 'RESULT' | 'REVIEW';

export interface QuizProgress {
  currentModule: ModuleData | null;
  questions: QuizQuestion[];
  userAnswers: UserAnswer[];
  score: number;
}
