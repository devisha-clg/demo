export interface AdminProfileUpdatedData {
  fullName: string;
  userName: string;
  email: string;
  bio?: string;
}

export interface AdminUserProfileFormData {
  fullName: string;
  userName: string;
  email: string;
  bio?: string;
  profilePic?: string;
}

export interface ApiResponse<T = any> {
  result: boolean;
  message: string;
  data?: T;
}

export interface OtpRequest {
  email: string;
}

export interface OtpVerifyRequest {
  otp: string;
}