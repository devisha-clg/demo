import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ButtonConfig } from '../../interfaces/button-config.interface';

@Component({
  selector: 'app-outline-button',
  imports: [CommonModule, MatButtonModule, MatIcon],
  template: `
    <button 
      mat-stroked-button 
      [color]="outlineButtonConfig.color || 'primary'"
      [type]="outlineButtonConfig.type || 'button'"
      [disabled]="outlineButtonConfig.isDisabled || disabled"
      (click)="onButtonClick()"
      class="outline-button"
    >
      @if (outlineButtonConfig.icon) {
        <mat-icon>{{ outlineButtonConfig.icon }}</mat-icon>
      }
      {{ outlineButtonConfig.label }}
    </button>
  `,
  styles: [`
    .outline-button {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      font-weight: 500;
      border-radius: 8px;
      transition: all 0.3s ease;
      border-width: 2px;
    }
    
    .outline-button:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    .outline-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `]
})
export class OutlineButtonComponent {
  @Input() outlineButtonConfig!: ButtonConfig;
  @Input() disabled: boolean = false;
  @Output() buttonClicked = new EventEmitter<void>();

  onButtonClick(): void {
    if (!this.outlineButtonConfig.isDisabled && !this.disabled) {
      this.buttonClicked.emit();
    }
  }
}