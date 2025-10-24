import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  AdminProfileUpdatedData, 
  AdminUserProfileFormData, 
  ApiResponse, 
  OtpRequest, 
  OtpVerifyRequest 
} from '../../../pages/admin/admin-profile/interface/admin-profile.component.interface';
import { environment } from '../../../../environments/environment.dev';

@Injectable({
  providedIn: 'root'
})
export class UserProfileService {
  private readonly baseUrl = environment.apiBaseUrl || 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  /**
   * Get admin profile data
   */
  getAdminProfile(): Observable<ApiResponse<AdminUserProfileFormData>> {
    return this.http.get<ApiResponse<AdminUserProfileFormData>>(`${this.baseUrl}/admin/profile`);
  }

  /**
   * Update admin profile
   */
  updateAdminProfile(data: AdminProfileUpdatedData): Observable<ApiResponse> {
    return this.http.put<ApiResponse>(`${this.baseUrl}/admin/profile`, data);
  }

  /**
   * Upload profile picture
   */
  updateProfilePic(formData: FormData): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/admin/profile/upload-picture`, formData);
  }

  /**
   * Delete profile picture
   */
  deleteProfilePic(): Observable<ApiResponse> {
    return this.http.delete<ApiResponse>(`${this.baseUrl}/admin/profile/delete-picture`);
  }

  /**
   * Check if email is available
   */
  checkEmailAvailable(email: string): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/admin/check-email`, { email });
  }

  /**
   * Send OTP to email
   */
  sendOtp(data: OtpRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/admin/send-otp`, data);
  }

  /**
   * Verify OTP
   */
  verifyOtp(data: OtpVerifyRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/admin/verify-otp`, data);
  }
}