import { Injectable, signal } from '@angular/core';
import { QuizQuestion } from '../models/quiz.models';

/**
 * 取代原版 Redux 的 quizSlice。
 */
@Injectable({ providedIn: 'root' })
export class QuizService {
  readonly index = signal(0);
  readonly questions = signal<QuizQuestion[]>([]);
  readonly selectedAnswer = signal('');
  readonly correctAnswer = signal('');
  readonly score = signal(0);

  setQuestions(questions: QuizQuestion[]) {
    this.questions.set(questions);
  }

  setCorrectAnswer(answer: string) {
    this.correctAnswer.set(answer);
  }

  chooseAnswer(answer: string) {
    this.selectedAnswer.set(answer);
  }

  // 按第一次 submit、答對時 +1
  updateScore() {
    this.score.update((s) => s + 1);
  }

  // 按第二次 submit、進下一題
  updateIndex() {
    this.index.update((i) => i + 1);
  }

  // play again：全部歸零
  resetQuiz() {
    this.index.set(0);
    this.questions.set([]);
    this.selectedAnswer.set('');
    this.correctAnswer.set('');
    this.score.set(0);
  }
}
