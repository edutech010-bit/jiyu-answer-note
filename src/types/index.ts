export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export interface Problem {
  question: string;
  type: 'multiple_choice' | 'short_answer';
  options?: string[];
  answer: string;
  explanation: string;
}

export interface FillInBlank {
  sentence: string;
  blanks: string[];
  answer: string;
}

export interface GenerateResult {
  topic: string;
  analysis: string;
  concepts: string[];
  conceptSummary: string;
  generatedProblems: Problem[];
  fillInBlanks: FillInBlank[];
}
