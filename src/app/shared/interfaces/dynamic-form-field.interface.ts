import { ValidatorFn } from '@angular/forms';

export interface DynamicFormField {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  icon?: string;
  validators?: ValidatorFn[];
  validationMessages?: { [key: string]: string };
  gridClass?: string;
}