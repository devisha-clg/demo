import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-page-header',
  imports: [CommonModule, MatIcon],
  template: `
    <div class="page-header" [class]="theme">
      <div class="header-content">
        <mat-icon class="header-icon">{{ icon }}</mat-icon>
        <div class="header-text">
          <h1 class="header-title">{{ title }}</h1>
          <p class="header-subtitle">{{ subtitle }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      padding: 24px 0;
      border-bottom: 1px solid #e2e8f0;
      margin-bottom: 24px;
    }
    
    .header-content {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .header-icon {
      font-size: 32px;
      color: #3b82f6;
    }
    
    .header-title {
      font-size: 28px;
      font-weight: 600;
      color: #1e293b;
      margin: 0;
    }
    
    .header-subtitle {
      font-size: 16px;
      color: #64748b;
      margin: 4px 0 0 0;
    }
  `]
})
export class PageHeaderComponent {
  @Input() icon: string = '';
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() theme: string = 'primary';
}