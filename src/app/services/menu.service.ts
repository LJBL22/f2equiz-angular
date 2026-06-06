import { Injectable, signal } from '@angular/core';
import { QuizData } from '../models/quiz.models';

/**
 * 取代原版 Redux 的 menuSlice。
 * Redux 的「state + reducers」在這裡變成「signal + 改 signal 的方法」。
 *
 * signal(x) 建一個可變的響應式值：
 *   - 讀值：this.theme()       （像呼叫函式）
 *   - 寫值：this.theme.set(v)  或 this.theme.update(fn)
 * 模板裡只要用到 someSignal()，值一變畫面就自動更新。
 */
@Injectable({ providedIn: 'root' })
export class MenuService {
  // 對應 menuSlice 的四個 state 欄位
  readonly quizTitle = signal('');
  readonly quizIcon = signal('');
  readonly quizzes = signal<QuizData[]>([]);
  readonly theme = signal<string | null>(null);

  // 對應 menuSlice 的 reducers
  chooseTitle(title: string) {
    this.quizTitle.set(title);
  }

  chooseIcon(icon: string) {
    this.quizIcon.set(icon);
  }

  setQuiz(quizzes: QuizData[]) {
    this.quizzes.set(quizzes);
  }

  setTheme(theme: string | null) {
    this.theme.set(theme);
  }

  /**
   * 對應原版 menuSlice 裡監聽 resetQuiz 的 extraReducer：
   * 重玩時一併清掉已選的標題與 icon。
   * （Result 頁的「Play Again」會同時呼叫這個與 QuizService.resetQuiz()）
   */
  clearSelection() {
    this.quizTitle.set('');
    this.quizIcon.set('');
  }
}
