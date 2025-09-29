import { Component, Input } from '@angular/core';

@Component({
  selector: 'bb-loading-spinner',
  template: `
    <div class="loading-spinner" [class.overlay]="overlay">
      <div class="spinner" [style.width.px]="size" [style.height.px]="size">
        <div class="circle"></div>
      </div>
      <p *ngIf="message" class="loading-message">{{ message }}</p>
    </div>
  `,
  styleUrls: ['./loading-spinner.component.scss']
})
export class LoadingSpinnerComponent {
  @Input() size: number = 40;
  @Input() message?: string;
  @Input() overlay: boolean = false;
}