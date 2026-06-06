import { Component, effect, inject } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Router } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { QuizData } from '../../models/quiz.models';
import { Topic } from '../../components/topic/topic';

/**
 * 對應原版 Pages/Menu.tsx：首頁，載入主題清單、點選後進入測驗。
 */
@Component({
  selector: 'app-menu',
  imports: [Topic],
  templateUrl: './menu.html',
  host: { style: 'display: contents' },
})
export class Menu {
  protected menu = inject(MenuService);
  private router = inject(Router);

  // ✅ 新寫法：httpResource —— 把「GET /api/quizzes 的結果」直接變成一組 signal。
  //    quizzesResource.value()     → 回應資料（給了 defaultValue: [] 所以型別是 QuizData[]）
  //    quizzesResource.isLoading() → 是否載入中（模板可直接拿來顯示 Loading）
  //    quizzesResource.error()     → 錯誤（有的話）
  //    URL 寫成「函式」是因為它能讀 signal：之後若 URL 依某個 signal 變動，會自動重抓。
  //    它是 class field（在注入情境建立），不放在 ngOnInit。
  protected quizzesResource = httpResource<QuizData[]>(() => '/api/quizzes', {
    defaultValue: [],
  });

  constructor() {
    // 其他地方（Header / Quiz / Result）仍從 MenuService 讀 quizzes，
    // 所以把 resource 抓到的值同步進 service。資料一到位，這個 effect 就會自動跑。
    effect(() => this.menu.setQuiz(this.quizzesResource.value()));
  }

  /* ───────────────────────────────────────────────────────────────────
     ❌ 舊寫法（保留作對照）：ngOnInit + Observable.subscribe()
     這是忠實移植 React 版 Menu.tsx 的 useEffect + axios 做法：
       - 自己呼叫 API、在 next 回呼裡手動把資料塞進 service
       - loading / error 狀態都要自己加變數管理
     上面的 httpResource 等於把這整段濃縮成「一個 field + 一個 effect」，
     而且 loading / error 變成現成的 signal。

     （要用舊寫法的話，需要：
        import { OnInit } from '@angular/core';
        import { QuizApiService } from '../../services/quiz-api.service';
        export class Menu implements OnInit { ... }）

  private api = inject(QuizApiService);

  ngOnInit() {
    this.api.getQuiz().subscribe({
      next: (data) => {
        if (data) this.menu.setQuiz(data);
      },
      error: (err) => console.error(err),
    });
  }
  ─────────────────────────────────────────────────────────────────── */

  // 選了主題：記下 title / icon，導航到 /:topic
  setTopic(topic: QuizData) {
    this.menu.chooseTitle(topic.title);
    this.menu.chooseIcon(topic.icon);
    this.router.navigate(['/', topic.title]);
  }
}
