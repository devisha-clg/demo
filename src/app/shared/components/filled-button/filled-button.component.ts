import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ButtonConfig } from '../../interfaces/button-config.interface';

@Component({
  selector: 'app-filled-button',
  imports: [CommonModule, MatButtonModule, MatIcon],
  template: `
    <button 
      mat-raised-button 
      [color]="filledButtonConfig.color || 'primary'"
      [type]="filledButtonConfig.type || 'button'"
      [disabled]="filledButtonConfig.isDisabled || disabled"
      (click)="onButtonClick()"
      class="filled-button"
    >
      @if (filledButtonConfig.icon) {
        <mat-icon>{{ filledButtonConfig.icon }}</mat-icon>
      }
      {{ filledButtonConfig.label }}
    </button>
  `,
  styles: [`
    .filled-button {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      font-weight: 500;
      border-radius: 8px;
      transition: all 0.3s ease;
    }
    
    .filled-button:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    .filled-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `]
})
export class FilledButtonComponent {
  @Input() filledButtonConfig!: ButtonConfig;
  @Input() disabled: boolean = false;
  @Output() buttonClicked = new EventEmitter<void>();

  onButtonClick(): void {
    if (!this.filledButtonConfig.isDisabled && !this.disabled) {
      this.buttonClicked.emit();
    }
  }
}