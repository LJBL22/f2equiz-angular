import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { QuizData } from '../models/quiz.models';

/**
 * 取代原版 utils/api.ts。
 * 原版用 axios 打 '/api/quizzes'，這裡改用 Angular 內建的 HttpClient。
 *
 * @Injectable({ providedIn: 'root' }) = 這個 service 全 app 共用一份（singleton），
 * 不必在任何地方手動註冊，元件直接 inject 就能用。
 */
@Injectable({ providedIn: 'root' })
export class QuizApiService {
  // inject() 是 Angular 新版取得依賴的方式（取代 constructor 注入）
  private http = inject(HttpClient);

  // 回傳 Observable（RxJS 串流）。元件 subscribe 後才會真的發出請求。
  getQuiz(): Observable<QuizData[]> {
    return this.http.get<QuizData[]>('/api/quizzes');
  }
}
