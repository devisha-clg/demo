import { Validators } from '@angular/forms';
import { DynamicFormField } from '../../../../shared/interfaces/dynamic-form-field.interface';
import { ButtonConfig } from '../../../../shared/interfaces/button-config.interface';

export const adminProfilePageHeader = {
  icon: 'person',
  title: 'Admin Profile',
  subtitle: 'Manage your profile information',
  theme: 'primary'
};

export const adminProfileFormFields: DynamicFormField[] = [
  {
    name: 'fullName',
    label: 'Full Name',
    type: 'text',
    placeholder: 'Enter your full name',
    icon: 'person',
    validators: [Validators.required, Validators.minLength(2)],
    validationMessages: {
      required: 'Full name is required',
      minlength: 'Full name must be at least 2 characters'
    }
  },
  {
    name: 'username',
    label: 'Username',
    type: 'text',
    placeholder: 'Enter your username',
    icon: 'alternate_email',
    validators: [Validators.required, Validators.minLength(3)],
    validationMessages: {
      required: 'Username is required',
      minlength: 'Username must be at least 3 characters'
    }
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your email',
    icon: 'email',
    validators: [Validators.required, Validators.email],
    validationMessages: {
      required: 'Email is required',
      email: 'Please enter a valid email address'
    }
  },
  {
    name: 'otp',
    label: 'OTP',
    type: 'text',
    placeholder: 'Enter OTP',
    icon: 'security',
    validators: [Validators.required, Validators.pattern(/^\d{6}$/)],
    validationMessages: {
      required: 'OTP is required',
      pattern: 'OTP must be 6 digits'
    }
  },
  {
    name: 'bio',
    label: 'Bio',
    type: 'textarea',
    placeholder: 'Tell us about yourself',
    icon: 'description',
    validators: [Validators.maxLength(500)],
    validationMessages: {
      maxlength: 'Bio cannot exceed 500 characters'
    }
  }
];

export const updateAdminProfileButtonConfig: ButtonConfig = {
  label: 'Update Profile',
  icon: 'save',
  type: 'submit',
  color: 'primary'
};

export const uploadProfilePicBtnConfig: ButtonConfig = {
  label: 'Upload Photo',
  icon: 'cloud_upload',
  color: 'primary'
};

export const deleteProfilePicBtnConfig: ButtonConfig = {
  label: 'Delete',
  icon: 'delete',
  color: 'warn'
};