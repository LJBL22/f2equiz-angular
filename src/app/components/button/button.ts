import { Component, input, output } from '@angular/core';

/** 對應原版 Components/Button.tsx：紫色大按鈕。 */
@Component({
  selector: 'app-button',
  templateUrl: './button.html',
  host: { style: 'display: block' },
})
export class Button {
  readonly content = input.required<string>();
  readonly clicked = output<void>();
}
