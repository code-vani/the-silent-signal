export type ActiveTab = 'story' | 'lab' | 'simulator' | 'treatment' | 'quiz';

export interface Chapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  content: string[];
  scientificNote: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
