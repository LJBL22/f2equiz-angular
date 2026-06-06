import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { QuizService } from '../../services/quiz.service';
import { Button } from '../../components/button/button';
import { Topic } from '../../components/topic/topic';

/** 對應原版 Pages/Result.tsx：結算頁。 */
@Component({
  selector: 'app-result',
  imports: [Button, Topic],
  templateUrl: './result.html',
  host: { style: 'display: contents' },
})
export class Result {
  protected menu = inject(MenuService);
  protected quiz = inject(QuizService);
  private router = inject(Router);

  // Play Again：重設測驗 + 清掉已選主題（對應原版 resetQuiz 連動 menuSlice）
  handleReset() {
    this.quiz.resetQuiz();
    this.menu.clearSelection();
    this.router.navigate(['/']);
  }
}
