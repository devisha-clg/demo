import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  
  showSuccess(title: string, message?: string): void {
    console.log(`SUCCESS: ${title}`, message);
    // Implement your snackbar logic here
    // Example: this.snackBar.open(`${title}: ${message}`, 'Close', { duration: 3000, panelClass: 'success-snackbar' });
  }

  showError(title: string, message?: string): void {
    console.error(`ERROR: ${title}`, message);
    // Implement your snackbar logic here
    // Example: this.snackBar.open(`${title}: ${message}`, 'Close', { duration: 5000, panelClass: 'error-snackbar' });
  }

  showInfo(message: string): void {
    console.info(`INFO: ${message}`);
    // Implement your snackbar logic here
    // Example: this.snackBar.open(message, 'Close', { duration: 3000, panelClass: 'info-snackbar' });
  }

  showWarning(message: string): void {
    console.warn(`WARNING: ${message}`);
    // Implement your snackbar logic here
    // Example: this.snackBar.open(message, 'Close', { duration: 4000, panelClass: 'warning-snackbar' });
  }
}