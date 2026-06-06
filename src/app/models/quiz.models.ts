// 原版 Redux slice 裡的型別，集中放這裡共用。

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

export interface QuizData {
  title: string;
  icon: string;
  questions: QuizQuestion[];
}
