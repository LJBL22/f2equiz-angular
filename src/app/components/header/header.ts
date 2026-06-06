import { Component, inject } from '@angular/core';
import { MenuService } from '../../services/menu.service';
import { Topic } from '../topic/topic';
import { Switch } from '../switch/switch';

/** 對應原版 Components/Header.tsx：左邊顯示目前主題、右邊主題開關。 */
@Component({
  selector: 'app-header',
  imports: [Topic, Switch],
  templateUrl: './header.html',
  host: { style: 'display: block' },
})
export class Header {
  protected menu = inject(MenuService);
}
