# Admin Profile Management Component

A comprehensive Angular component for managing admin profiles with image upload/delete functionality and email verification via OTP.

## Features

### ✨ Profile Picture Management
- **Upload**: Support for JPEG, PNG, GIF, and WebP formats
- **Delete**: Remove custom profile pictures with confirmation
- **Validation**: File type and size validation (max 5MB)
- **Loading States**: Visual feedback during upload/delete operations
- **Error Handling**: Graceful error handling with user-friendly messages
- **Fallback**: Automatic fallback to default avatar on errors

### 📧 Email Verification
- **OTP System**: Secure email verification with 6-digit OTP
- **Rate Limiting**: Maximum 3 OTP attempts per email
- **Countdown Timer**: 60-second cooldown between OTP requests
- **Smart Validation**: Only require OTP for changed email addresses
- **Real-time Feedback**: Dynamic button states and validation messages

### 🎨 User Experience
- **Responsive Design**: Mobile-first responsive layout
- **Loading Indicators**: Visual feedback for all async operations
- **Form Validation**: Real-time form validation with custom error messages
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Modern UI**: Material Design components with custom styling

## Implementation Details

### Component Structure

```
src/app/pages/admin/admin-profile/
├── admin-profile.component.ts          # Main component logic
├── admin-profile.component.html        # Template
├── admin-profile.component.scss        # Styles
├── configs/
│   └── admin-profile.component.config.ts  # Configuration
└── interface/
    └── admin-profile.component.interface.ts  # TypeScript interfaces
```

### Key Improvements Made

#### 1. Enhanced Upload Functionality
- **File Validation**: Comprehensive validation for file type and size
- **Loading States**: Visual feedback during upload process
- **Error Recovery**: Proper error handling and user feedback
- **Input Reset**: Automatic file input cleanup after operations

#### 2. Complete Delete Implementation
- **Service Method**: Implemented `deleteProfilePic()` in UserProfileService
- **Confirmation Dialog**: User confirmation before deletion
- **Loading States**: Visual feedback during delete process
- **State Management**: Proper cleanup and state reset after deletion

#### 3. Improved User Interface
- **Upload Instructions**: Clear guidance on supported formats and size limits
- **Loading Overlays**: Visual indicators during image operations
- **Disabled States**: Proper button states during operations
- **Responsive Layout**: Mobile-optimized design

#### 4. Better Error Handling
- **Validation Messages**: User-friendly error messages
- **Network Errors**: Graceful handling of API failures
- **File Errors**: Clear feedback for invalid files
- **Recovery**: Easy recovery from error states

### Service Integration

The component integrates with `UserProfileService` which provides:

```typescript
// Upload profile picture
updateProfilePic(formData: FormData): Observable<ApiResponse>

// Delete profile picture  
deleteProfilePic(): Observable<ApiResponse>

// Other profile operations
getAdminProfile(): Observable<ApiResponse<AdminUserProfileFormData>>
updateAdminProfile(data: AdminProfileUpdatedData): Observable<ApiResponse>
```

### Configuration

The component uses a configuration-driven approach:

- **Form Fields**: Dynamic form field configuration
- **Button Configs**: Reusable button configurations
- **Validation**: Centralized validation rules and messages
- **Constants**: Shared constants for file types, limits, and messages

### Usage Example

```html
<app-admin-profile></app-admin-profile>
```

The component is fully self-contained and requires no additional props or configuration.

### Dependencies

- Angular 17+ (Standalone components)
- Angular Material
- RxJS
- Angular Reactive Forms

### API Endpoints

The component expects the following API endpoints:

```
POST /api/admin/profile/upload-picture  # Upload profile picture
DELETE /api/admin/profile/delete-picture # Delete profile picture
GET /api/admin/profile                   # Get profile data
PUT /api/admin/profile                   # Update profile data
POST /api/admin/send-otp                 # Send OTP
POST /api/admin/verify-otp               # Verify OTP
POST /api/admin/check-email              # Check email availability
```

### Environment Configuration

```typescript
// environments/environment.dev.ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3000/api',
  imageBaseUrl: 'http://localhost:3000/uploads'
};
```

## Security Considerations

- **File Validation**: Client-side validation is supplemented by server-side validation
- **OTP Security**: Rate limiting prevents brute force attacks
- **Image Processing**: Server should validate and process uploaded images
- **CSRF Protection**: Ensure CSRF tokens are implemented on the backend
- **File Size Limits**: Both client and server enforce size limits

## Performance Optimizations

- **Lazy Loading**: Component uses standalone imports for optimal bundle size
- **Image Optimization**: Local preview generation for immediate feedback
- **Debounced Validation**: Email validation is debounced to reduce API calls
- **Memory Management**: Proper subscription cleanup prevents memory leaks

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

When contributing to this component:

1. Maintain the existing configuration-driven approach
2. Add proper TypeScript types for new features
3. Include comprehensive error handling
4. Update tests for new functionality
5. Follow the existing code style and patterns

## License

This component is part of the larger application and follows the same licensing terms.