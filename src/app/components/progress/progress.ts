import { Component, computed, inject, input } from '@angular/core';
import { QuizService } from '../../services/quiz.service';

/**
 * 對應原版 Components/Progress.tsx。
 * isSubmitted 由父層（Quiz）以 input 傳入；index 則直接讀全域的 QuizService。
 */
@Component({
  selector: 'app-progress',
  templateUrl: './progress.html',
  host: { style: 'display: block' },
})
export class Progress {
  readonly isSubmitted = input.required<boolean>();
  protected quiz = inject(QuizService);

  // 已送出 → (index+1)*10；否則 index*10（製造進度條動畫效果）
  readonly value = computed(() =>
    this.isSubmitted() ? (this.quiz.index() + 1) * 10 : this.quiz.index() * 10
  );
}
