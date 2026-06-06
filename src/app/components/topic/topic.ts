import { Component, computed, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/**
 * 對應原版 Components/Topic.tsx。
 * 兩種樣貌：isBtn=true → 可點的選單按鈕；isBtn=false → 純顯示（Header / Result 用）。
 *
 * Angular 的「props」叫 input()，是 signal：模板用 text() 讀值。
 * 「往外送事件」叫 output()，用 clicked.emit() 觸發（取代 React 的 handleClick prop）。
 */
@Component({
  selector: 'app-topic',
  imports: [NgTemplateOutlet],
  templateUrl: './topic.html',
  // 自訂元素預設是 inline，設 block 讓它能撐滿寬度、套用 space-y 間距
  host: { style: 'display: block' },
})
export class Topic {
  readonly img = input.required<string>();
  readonly text = input.required<string>();
  readonly isBtn = input.required<boolean>();
  readonly extraClass = input<string>(''); // 對應原版的 children（額外 class）
  readonly clicked = output<void>();

  // 每個主題的小圖示底色
  private bgColors: Record<string, string> = {
    HTML: '#FFF1E9',
    CSS: '#E0FDEF',
    JavaScript: '#EBF0FF',
    Accessibility: '#F6E7FF',
  };

  readonly bgColor = computed(() => this.bgColors[this.text()] ?? 'transparent');
}
