# Authentication Setup Guide

## Overview
The investment platform now has a complete authentication system with separate login pages for users and administrators, integrated with MongoDB.

## Features Implemented

### User Authentication
- ✅ User registration with email/password
- ✅ User login with JWT tokens
- ✅ Referral code system during registration
- ✅ Password hashing with bcryptjs
- ✅ Token-based authentication (7-day expiry)
- ✅ Protected dashboard routes

### Admin Authentication
- ✅ Separate admin login page with dark theme
- ✅ Role-based access control
- ✅ Admin dashboard with statistics
- ✅ Admin-only route protection

## Setup Instructions

### 1. Configure MongoDB

Update your `.env.local` file with your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/investment-platform?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this
NEXTAUTH_SECRET=your-nextauth-secret-key
NEXTAUTH_URL=http://localhost:3000
```

**Important:** Replace the placeholder values with your actual MongoDB credentials.

### 2. Create Admin User

Run the admin creation script:

```bash
node scripts/createAdmin.js
```

This will create an admin user with:
- **Email:** admin@investpro.com
- **Password:** admin123456 (change this after first login!)

### 3. Start the Development Server

```bash
npm run dev
```

## Routes

### User Routes
- `/auth/login` - User login page
- `/auth/register` - User registration page
- `/dashboard` - User dashboard (protected)
- `/plans` - Investment plans

### Admin Routes
- `/admin/login` - Admin login page (dark theme)
- `/admin/dashboard` - Admin dashboard (protected)

## API Endpoints

### POST `/api/auth/register`
Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "referralCode": "ABC123" // optional
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "referralCode": "XYZ789",
    "balance": 0,
    "totalEarnings": 0
  },
  "token": "jwt-token-here"
}
```

### POST `/api/auth/login`
Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "balance": 0,
    "totalEarnings": 0
  },
  "token": "jwt-token-here"
}
```

## User Model Schema

```typescript
{
  email: String (unique, required)
  password: String (hashed, required)
  name: String (required)
  balance: Number (default: 0)
  totalEarnings: Number (default: 0)
  referralCode: String (unique)
  referredBy: ObjectId (ref: User)
  referrals: [ObjectId] (ref: User)
  isActive: Boolean (default: true)
  role: String (enum: ['user', 'admin'], default: 'user')
  createdAt: Date
  updatedAt: Date
}
```

## Authentication Flow

### User Registration
1. User fills registration form
2. System validates password match and length
3. API checks if email already exists
4. Password is hashed with bcrypt
5. Unique referral code is generated
6. If referral code provided, link to referrer
7. User is created in database
8. JWT token is generated and returned
9. User is redirected to dashboard

### User Login
1. User enters email and password
2. API finds user by email
3. Password is verified with bcrypt
4. Account active status is checked
5. JWT token is generated
6. User data (without password) is returned
7. Token and user data stored in localStorage
8. User redirected based on role (admin/user)

### Admin Login
1. Admin enters credentials on admin login page
2. Same login API is used
3. System verifies role is 'admin'
4. If not admin, access is denied
5. Admin is redirected to admin dashboard

## Security Features

- ✅ Passwords hashed with bcrypt (12 rounds)
- ✅ JWT tokens with 7-day expiration
- ✅ Role-based access control
- ✅ Account activation status check
- ✅ Client-side route protection
- ✅ Secure token storage in localStorage
- ✅ Password validation (minimum 6 characters)

## Testing

### Test User Registration
1. Go to `http://localhost:3000/auth/register`
2. Fill in the form
3. Click "Create account"
4. You should be redirected to `/dashboard`

### Test User Login
1. Go to `http://localhost:3000/auth/login`
2. Enter registered email and password
3. Click "Sign in"
4. You should be redirected to `/dashboard`

### Test Admin Login
1. Go to `http://localhost:3000/admin/login`
2. Enter admin credentials (from createAdmin script)
3. Click "Sign in as Admin"
4. You should be redirected to `/admin/dashboard`

## Next Steps

To complete the platform, you should implement:

1. **Password Reset** - Forgot password functionality
2. **Email Verification** - Verify email addresses
3. **Profile Management** - Update user profile
4. **Session Management** - Refresh tokens, logout
5. **Admin Features** - User management, investment approval
6. **Security Enhancements** - Rate limiting, CSRF protection

## Troubleshooting

### "Please define the MONGODB_URI environment variable"
- Make sure `.env.local` exists in the root directory
- Verify the MongoDB URI is correct
- Restart the development server

### "Invalid credentials"
- Check email and password are correct
- Verify user exists in database
- Check if account is active

### "Access denied. Admin credentials required"
- Make sure you're using an admin account
- Verify the user's role is set to 'admin' in database

### Token not persisting
- Check browser localStorage
- Verify token is being saved after login
- Check for JavaScript errors in console

## Support

For issues or questions, check the main README.md or create an issue in the repository.
