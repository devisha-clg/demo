// Interface for admin profile form data
export interface AdminUserProfileFormData {
  fullName: string;
  userName: string;
  email: string;
  bio?: string;
  profilePic?: string;
}

// Interface for admin profile update payload
export interface AdminProfileUpdatedData {
  fullName: string;
  userName: string;
  email: string;
  bio?: string;
}

// Interface for profile picture upload response
export interface ProfilePicUploadResponse {
  result: boolean;
  message: string;
  data?: {
    profilePicUrl: string;
  };
}

// Interface for profile picture delete response
export interface ProfilePicDeleteResponse {
  result: boolean;
  message: string;
}

// Interface for admin profile response
export interface AdminProfileResponse {
  result: boolean;
  message: string;
  data?: AdminUserProfileFormData;
}

// Interface for OTP verification request
export interface OtpVerificationRequest {
  otp: string;
}

// Interface for OTP send request
export interface OtpSendRequest {
  email: string;
}

// Interface for email availability check response
export interface EmailAvailabilityResponse {
  result: boolean;
  message: string;
  available: boolean;
}

// Interface for form validation state
export interface FormValidationState {
  isValid: boolean;
  errors: { [key: string]: string };
  touched: { [key: string]: boolean };
}

// Interface for profile picture state
export interface ProfilePictureState {
  url: string;
  isError: boolean;
  isLoading: boolean;
  hasCustomPic: boolean;
}

// Interface for OTP state
export interface OtpState {
  sent: boolean;
  verified: boolean;
  countdown: number;
  attempts: number;
  maxAttempts: number;
  verifiedEmail: string | null;
}