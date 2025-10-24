import { Injectable } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ValidationErrorService {

  getErrorMessage(
    control: AbstractControl, 
    messages: { [key: string]: string }, 
    fieldName: string
  ): string | null {
    if (!control || !control.errors) {
      return null;
    }

    const errors = control.errors;
    
    // Check for custom validation messages first
    for (const errorKey in errors) {
      if (messages[errorKey]) {
        return messages[errorKey];
      }
    }

    // Default error messages
    if (errors['required']) {
      return `${fieldName} is required`;
    }
    
    if (errors['email']) {
      return 'Please enter a valid email address';
    }
    
    if (errors['minlength']) {
      const requiredLength = errors['minlength'].requiredLength;
      return `${fieldName} must be at least ${requiredLength} characters long`;
    }
    
    if (errors['maxlength']) {
      const requiredLength = errors['maxlength'].requiredLength;
      return `${fieldName} cannot exceed ${requiredLength} characters`;
    }
    
    if (errors['pattern']) {
      return `${fieldName} format is invalid`;
    }
    
    if (errors['server']) {
      return 'Server validation error';
    }

    // Generic error message
    return `${fieldName} is invalid`;
  }
}