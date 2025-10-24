import { ButtonConfig } from '../../shared/interfaces/button-config.interface';
import { DynamicFormField } from '../../shared/interfaces/dynamic-form-field.interface';

// Page Header Configuration
export const adminProfilePageHeader = {
  icon: 'person',
  title: 'Admin Profile',
  subtitle: 'Manage your profile information and settings',
  theme: 'primary' as const,
};

// Form Fields Configuration
export const adminProfileFormFields: DynamicFormField[] = [
  {
    name: 'fullName',
    label: 'Full Name',
    type: 'text',
    placeholder: 'Enter your full name',
    icon: 'person',
    validators: ['required'],
    validationMessages: {
      required: 'Full name is required',
    },
    gridClass: 'col-span-1',
  },
  {
    name: 'username',
    label: 'Username',
    type: 'text',
    placeholder: 'Enter your username',
    icon: 'account_circle',
    validators: ['required'],
    validationMessages: {
      required: 'Username is required',
    },
    gridClass: 'col-span-1',
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'Enter your email address',
    icon: 'email',
    validators: ['required', 'email'],
    validationMessages: {
      required: 'Email is required',
      email: 'Please enter a valid email address',
    },
    gridClass: 'col-span-1',
  },
  {
    name: 'bio',
    label: 'Bio',
    type: 'textarea',
    placeholder: 'Tell us about yourself...',
    icon: 'description',
    validators: [],
    validationMessages: {},
    gridClass: 'col-span-1',
  },
  {
    name: 'otp',
    label: 'OTP Code',
    type: 'text',
    placeholder: 'Enter OTP code',
    icon: 'security',
    validators: [],
    validationMessages: {
      required: 'OTP is required',
    },
    gridClass: 'col-span-1',
  },
];

// Button Configurations
export const uploadProfilePicBtnConfig: ButtonConfig = {
  text: 'Upload Photo',
  icon: 'photo_camera',
  type: 'button',
  variant: 'filled',
  size: 'medium',
  isDisabled: false,
  tooltip: 'Click to upload a new profile picture',
};

export const deleteProfilePicBtnConfig: ButtonConfig = {
  text: 'Delete Photo',
  icon: 'delete',
  type: 'button',
  variant: 'outline',
  size: 'medium',
  isDisabled: false,
  tooltip: 'Click to delete your current profile picture',
  color: 'warn',
};

export const updateAdminProfileButtonConfig: ButtonConfig = {
  text: 'Update Profile',
  icon: 'save',
  type: 'submit',
  variant: 'filled',
  size: 'large',
  isDisabled: false,
  tooltip: 'Save your profile changes',
};

export const sendOtpButtonConfig: ButtonConfig = {
  text: 'Send OTP',
  icon: 'send',
  type: 'button',
  variant: 'outline',
  size: 'small',
  isDisabled: false,
  tooltip: 'Send OTP to verify email',
};

export const resendOtpButtonConfig: ButtonConfig = {
  text: 'Resend OTP',
  icon: 'refresh',
  type: 'button',
  variant: 'outline',
  size: 'small',
  isDisabled: false,
  tooltip: 'Resend OTP code',
};

export const verifyOtpButtonConfig: ButtonConfig = {
  text: 'Verify OTP',
  icon: 'verified',
  type: 'button',
  variant: 'outline',
  size: 'small',
  isDisabled: false,
  tooltip: 'Verify the OTP code',
};

export const cancelButtonConfig: ButtonConfig = {
  text: 'Cancel',
  icon: 'close',
  type: 'button',
  variant: 'outline',
  size: 'large',
  isDisabled: false,
  tooltip: 'Cancel changes and revert to original values',
  color: 'secondary',
};