import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { Header } from '../../components/header/header';

/**
 * 對應原版 Pages/Layout.tsx。
 * 外框 + Header + <router-outlet/>（子頁面 Menu / Quiz / Result 會塞進這裡）。
 */
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Header],
  templateUrl: './layout.html',
  host: { style: 'display: block' },
})
export class Layout {
  protected menu = inject(MenuService);

  // 依主題決定背景圖 class
  readonly bgImg = computed(() =>
    this.menu.theme() === 'dark' ? 'dark-bg' : 'light-bg'
  );
}
