import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuService } from './services/menu.service';

/**
 * 根元件。對應原版 App.tsx：只負責「初始化主題」與掛上 <router-outlet/>。
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  private menu = inject(MenuService);

  constructor() {
    // 對應原版 App.tsx 的兩個 useEffect：
    // 1) 讀系統明暗偏好，寫進 <html data-theme> 與 localStorage
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches;
    const initialTheme = prefersDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', initialTheme);
    localStorage.setItem('theme', initialTheme);

    // 2) 從 localStorage 取回，設定到全域狀態
    const currentTheme = localStorage.getItem('theme');
    this.menu.setTheme(currentTheme);
  }
}
