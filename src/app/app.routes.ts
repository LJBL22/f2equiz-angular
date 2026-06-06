import { Routes } from '@angular/router';
import { Layout } from './pages/layout/layout';
import { Menu } from './pages/menu/menu';
import { Quiz } from './pages/quiz/quiz';
import { Result } from './pages/result/result';

/**
 * 對應原版 App.tsx 的 createBrowserRouter。
 * Layout 是外框，底下三個子路由透過 Layout 裡的 <router-outlet/> 呈現。
 *
 * 注意順序：'result' 要排在 ':topic' 前面，
 * 否則 /result 會被當成「主題名稱 = result」吃掉。
 */
export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Menu },
      { path: 'result', component: Result },
      { path: ':topic', component: Quiz },
    ],
  },
];
