import { Component, inject } from '@angular/core';
import { MenuService } from '../../services/menu.service';

/** 對應原版 Components/Switch.tsx：明暗主題切換開關。 */
@Component({
  selector: 'app-switch',
  templateUrl: './switch.html',
  host: { style: 'display: block' },
})
export class Switch {
  // protected：模板可以用，但對外部封閉
  protected menu = inject(MenuService);

  handleChange() {
    const newTheme = this.menu.theme() === 'dark' ? 'light' : 'dark';
    this.menu.setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  }
}
