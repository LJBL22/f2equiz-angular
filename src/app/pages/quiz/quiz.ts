import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { QuizService } from '../../services/quiz.service';
import { Button } from '../../components/button/button';
import { Progress } from '../../components/progress/progress';

/** 對應原版 Pages/Quiz.tsx：答題頁。 */
@Component({
  selector: 'app-quiz',
  imports: [Button, Progress],
  templateUrl: './quiz.html',
  host: { style: 'display: contents' },
})
export class Quiz {
  protected menu = inject(MenuService);
  protected quiz = inject(QuizService);
  private router = inject(Router);

  // 原版用 useState 的兩個本地狀態
  protected isAnswered = signal(true);
  protected isSubmitted = signal(false);

  // 依目前主題，從題庫找出對應資料
  protected selectedData = computed(() =>
    this.menu.quizzes().find((q) => q.title === this.menu.quizTitle())
  );

  // 目前題目 / 選項 / 正解（會隨 index 改變而重新計算）
  protected currentQuestion = computed(
    () => this.selectedData()?.questions[this.quiz.index()]?.question ?? ''
  );
  protected options = computed(
    () => this.selectedData()?.questions[this.quiz.index()]?.options ?? []
  );
  protected answer = computed(
    () => this.selectedData()?.questions[this.quiz.index()]?.answer ?? ''
  );

  // 按鈕文字：依是否已送出 / 是否最後一題
  protected buttonContent = computed(() => {
    if (this.isSubmitted() && this.quiz.index() < 9) return 'Next Question';
    if (this.isSubmitted()) return 'Finished';
    return 'Submit Answer';
  });

  constructor() {
    // 直接重新整理 /:topic 時題庫是空的（state 只在記憶體）→ 回首頁避免錯誤
    if (this.menu.quizzes().length === 0) {
      this.router.navigate(['/']);
    }

    // 對應原版 useEffect：把題目與正解同步進 QuizService（index 一變就重跑）
    effect(() => {
      const data = this.selectedData();
      if (data) {
        this.quiz.setQuestions(data.questions);
        this.quiz.setCorrectAnswer(this.answer());
      }
    });
  }

  handleSetAnswer(option: string) {
    if (this.isSubmitted()) return;
    this.quiz.chooseAnswer(option);
    this.isAnswered.set(true);
  }

  handleSubmit() {
    if (this.quiz.selectedAnswer() === '') {
      this.isAnswered.set(false);
      return;
    }
    if (this.quiz.selectedAnswer() === this.quiz.correctAnswer()) {
      this.quiz.updateScore();
    }
    this.isSubmitted.update((v) => !v);
  }

  handleNextMove() {
    if (this.quiz.index() === this.quiz.questions().length - 1) {
      this.router.navigate(['/result']);
      return;
    }
    this.quiz.updateIndex();
    this.quiz.chooseAnswer('');
    this.isSubmitted.update((v) => !v);
  }

  // 選項字母 A / B / C / D
  letter(i: number): string {
    return String.fromCharCode(65 + i);
  }

  // 依答題狀態算出每個選項的 class（對應原版 getOptionClassName）
  getOptionClassName(option: string): string {
    const base =
      'flex flex-row items-center w-full p-3 font-medium text-lg tablet:text-2xl desktop:text-3xl rounded-xl bg-box-bg';
    const selected = this.quiz.selectedAnswer();
    const correct = this.quiz.correctAnswer();

    if (this.isSubmitted()) {
      if (option === selected && option === correct) {
        return `${base} pointer-events-none shadow-[0_0_0_2px_#26D782_inset] [&>div]:bg-green [&>div]:text-pure-white`;
      }
      if (option === selected) {
        return `${base} pointer-events-none shadow-[0_0_0_2px_#EE5454_inset] [&>div]:bg-red [&>div]:text-pure-white`;
      }
      return `${base} pointer-events-none`;
    }

    if (option === selected) {
      return `${base} shadow-[0_0_0_2px_#A729F5_inset] [&>div]:bg-purple [&>div]:text-pure-white`;
    }

    return `${base} [&>div]:hover:text-purple [&>div]:hover:bg-[#E6E7FF] [&>div]:focus:text-pure-white [&>div]:focus:bg-purple`;
  }
}
