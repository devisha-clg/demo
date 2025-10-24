# Admin Profile Component

This Angular component provides a complete admin profile management interface with profile picture upload/delete functionality, form validation, and OTP verification.

## Features

### Profile Picture Management
- **Upload Profile Picture**: Users can upload new profile pictures with file type and size validation
- **Delete Profile Picture**: Users can delete their current profile picture with confirmation dialog
- **Image Error Handling**: Graceful fallback to default profile picture on image load errors
- **Real-time Preview**: Immediate preview of uploaded images before server confirmation

### Form Management
- **Dynamic Form Fields**: Configurable form fields with validation
- **Email Verification**: OTP-based email verification system
- **Form Validation**: Client-side and server-side validation with error messages
- **Auto-save Prevention**: Prevents saving without email verification when email is changed

### OTP System
- **Send OTP**: Send OTP to new email addresses
- **Resend OTP**: Resend OTP with countdown timer
- **OTP Verification**: Verify OTP codes
- **Attempt Limiting**: Configurable maximum OTP attempts per email
- **Auto-verification**: Skip OTP for already verified emails

## File Structure

```
admin-profile/
├── admin-profile.component.ts          # Main component logic
├── admin-profile.component.html        # Template
├── admin-profile.component.scss        # Styles
├── configs/
│   └── admin-profile.component.config.ts  # Configuration objects
└── interface/
    └── admin-profile.component.interface.ts  # TypeScript interfaces
```

## Key Improvements Made

### 1. Profile Picture Upload
- Added file size validation (5MB limit)
- Improved error handling with specific error messages
- Added input reset to allow re-selecting the same file
- Enhanced user feedback with loading states

### 2. Profile Picture Delete
- Implemented proper delete functionality with confirmation dialog
- Added service method call (commented in original code)
- Improved state management for profile picture display
- Added proper error handling

### 3. UI/UX Enhancements
- Better responsive design for mobile devices
- Improved button styling and hover effects
- Added loading states and animations
- Better error state handling

### 4. Code Organization
- Separated configuration into dedicated files
- Created proper TypeScript interfaces
- Improved code readability and maintainability
- Added comprehensive error handling

## Usage

### Basic Implementation
```typescript
import { AdminProfileComponent } from './admin-profile.component';

@Component({
  // ... component configuration
  imports: [AdminProfileComponent]
})
export class YourComponent {}
```

### Required Services
The component requires these services to be available:
- `UserProfileService`: For API calls
- `SnackbarService`: For user notifications
- `ValidationErrorService`: For form validation

### Required Constants
Make sure these constants are available:
- `allowedImageTypes`: Array of allowed image MIME types
- `defaultProfilePic`: Default profile picture URL
- `maxOtpAttempts`: Maximum OTP attempts allowed
- `platformMessages`: Platform-specific messages

## Configuration

### Form Fields
Form fields can be configured in `admin-profile.component.config.ts`:

```typescript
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
  // ... more fields
];
```

### Button Configurations
All buttons can be customized in the config file:

```typescript
export const uploadProfilePicBtnConfig: ButtonConfig = {
  text: 'Upload Photo',
  icon: 'photo_camera',
  type: 'button',
  variant: 'filled',
  size: 'medium',
  isDisabled: false,
  tooltip: 'Click to upload a new profile picture',
};
```

## API Integration

### Required Service Methods
The component expects these methods in `UserProfileService`:

```typescript
// Upload profile picture
updateProfilePic(formData: FormData): Observable<ProfilePicUploadResponse>

// Delete profile picture
deleteProfilePic(): Observable<ProfilePicDeleteResponse>

// Get admin profile
getAdminProfile(): Observable<AdminProfileResponse>

// Update admin profile
updateAdminProfile(payload: AdminProfileUpdatedData): Observable<AdminProfileResponse>

// Check email availability
checkEmailAvailable(email: string): Observable<EmailAvailabilityResponse>

// Send OTP
sendOtp(request: OtpSendRequest): Observable<any>

// Verify OTP
verifyOtp(request: OtpVerificationRequest): Observable<any>
```

## Styling

The component includes comprehensive SCSS styling with:
- Responsive design for mobile and desktop
- Hover effects and animations
- Loading states
- Error states
- Modern UI design with proper spacing and colors

## Error Handling

The component includes comprehensive error handling for:
- File upload errors
- Network errors
- Validation errors
- Server errors
- Image loading errors

## Browser Support

- Modern browsers with ES6+ support
- File API support for image uploads
- CSS Grid and Flexbox support