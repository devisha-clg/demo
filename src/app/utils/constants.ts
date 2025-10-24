export const allowedImageTypes = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp'
];

export const defaultProfilePic = 'assets/images/default-avatar.png';

export const maxOtpAttempts = 3;

export const platformMessages = {
  // Success messages
  successTitle: 'Success',
  uploadSuccess: 'Profile picture uploaded successfully',
  deleteSuccess: 'Profile picture deleted successfully',
  otpSendSuccess: 'OTP sent successfully',
  otpVerifySuccess: 'OTP verified successfully',
  
  // Error messages
  errorTitle: 'Error',
  errorMessage: 'Something went wrong. Please try again.',
  uploadFailed: 'Failed to upload profile picture',
  deleteFailed: 'Failed to delete profile picture',
  otpSendFailed: 'Failed to send OTP',
  otpVerifyFailed: 'Invalid OTP. Please try again.',
  invalidImageType: 'Please select a valid image file (JPEG, PNG, GIF, WebP)',
  fileSizeExceeded: 'File size should be less than 5MB',
  
  // Info messages
  emailAlreadyVerified: 'Email is already verified',
  verifyEmailBeforeSave: 'Please verify your email before saving',
  
  // Warning messages
  otpLimitReached: 'OTP limit reached for this email'
};