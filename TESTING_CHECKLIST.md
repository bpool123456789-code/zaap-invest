# Testing Checklist ✅

Use this checklist to verify everything is working correctly.

---

## 🔐 Authentication Tests

### User Registration
- [ ] Visit http://localhost:3000/auth/register
- [ ] Fill in all required fields
- [ ] Password must be at least 6 characters
- [ ] Passwords must match
- [ ] Optional: Add referral code `Q9ZRVL`
- [ ] Click "Create account"
- [ ] Should redirect to `/dashboard`
- [ ] Should see welcome message with your name
- [ ] Check localStorage has `token` and `user`

### User Login
- [ ] Visit http://localhost:3000/auth/login
- [ ] Enter registered email
- [ ] Enter password
- [ ] Click "Sign in"
- [ ] Should redirect to `/dashboard`
- [ ] Should see your dashboard with stats
- [ ] Logout button should be visible

### Admin Login
- [ ] Visit http://localhost:3000/admin/login
- [ ] Enter: `admin@zaap123`
- [ ] Enter: `admin123456`
- [ ] Click "Sign in as Admin"
- [ ] Should redirect to `/admin/dashboard`
- [ ] Should see admin dashboard (dark theme)
- [ ] Should see platform statistics

### Invalid Login Tests
- [ ] Try login with wrong email - should show error
- [ ] Try login with wrong password - should show error
- [ ] Try admin login with user credentials - should deny access
- [ ] Try user login with admin credentials - should redirect to admin dashboard

---

## 🔒 Protected Routes Tests

### User Dashboard Protection
- [ ] Logout if logged in
- [ ] Try to visit http://localhost:3000/dashboard
- [ ] Should redirect to `/auth/login`
- [ ] Login as user
- [ ] Should now access dashboard successfully

### Admin Dashboard Protection
- [ ] Logout if logged in
- [ ] Try to visit http://localhost:3000/admin/dashboard
- [ ] Should redirect to `/admin/login`
- [ ] Login as regular user
- [ ] Try to visit `/admin/dashboard`
- [ ] Should redirect to `/auth/login`
- [ ] Login as admin
- [ ] Should now access admin dashboard

---

## 🎨 UI/UX Tests

### Responsive Design
- [ ] Test on desktop (1920x1080)
- [ ] Test on laptop (1366x768)
- [ ] Test on tablet (768x1024)
- [ ] Test on mobile (375x667)
- [ ] All forms should be readable
- [ ] Buttons should be clickable
- [ ] Navigation should work

### Animations
- [ ] Page transitions are smooth
- [ ] Form inputs have focus states
- [ ] Buttons have hover effects
- [ ] Loading states appear correctly
- [ ] Toast notifications appear

### Forms
- [ ] All input fields are accessible
- [ ] Password toggle works (eye icon)
- [ ] Form validation shows errors
- [ ] Submit buttons disable during loading
- [ ] Success messages appear

---

## 🗄️ Database Tests

### User Creation
- [ ] Open MongoDB Compass or Atlas
- [ ] Connect to your database
- [ ] Check `users` collection
- [ ] Verify admin user exists
- [ ] Verify registered users appear
- [ ] Check password is hashed (not plain text)
- [ ] Verify referral codes are unique

### Data Integrity
- [ ] User emails are unique
- [ ] Referral codes are unique
- [ ] Passwords are hashed
- [ ] Roles are correct ('user' or 'admin')
- [ ] Timestamps are present
- [ ] Balance starts at 0
- [ ] isActive is true by default

---

## 🔑 Token Tests

### JWT Token
- [ ] Login as user
- [ ] Open browser DevTools
- [ ] Go to Application > Local Storage
- [ ] Check `token` exists
- [ ] Copy token value
- [ ] Go to https://jwt.io
- [ ] Paste token
- [ ] Verify payload contains userId and email
- [ ] Check expiration is 7 days from now

### Token Persistence
- [ ] Login as user
- [ ] Refresh the page
- [ ] Should stay logged in
- [ ] Close browser tab
- [ ] Open new tab to dashboard
- [ ] Should still be logged in

---

## 🚪 Logout Tests

### User Logout
- [ ] Login as user
- [ ] Click logout button
- [ ] Should redirect to `/auth/login`
- [ ] localStorage should be cleared
- [ ] Try to access `/dashboard`
- [ ] Should redirect to login

### Admin Logout
- [ ] Login as admin
- [ ] Click logout button
- [ ] Should redirect to `/admin/login`
- [ ] localStorage should be cleared
- [ ] Try to access `/admin/dashboard`
- [ ] Should redirect to admin login

---

## 🌐 Navigation Tests

### Public Pages
- [ ] Visit homepage `/`
- [ ] Click "Get Started" - goes to register
- [ ] Click "Login" - goes to login
- [ ] Click "View Plans" - goes to plans
- [ ] All links work correctly

### User Navigation
- [ ] Login as user
- [ ] Dashboard is accessible
- [ ] Can navigate to plans
- [ ] Can return to dashboard
- [ ] Logout works

### Admin Navigation
- [ ] Login as admin
- [ ] Admin dashboard is accessible
- [ ] Quick action buttons are visible
- [ ] Logout works
- [ ] Cannot access user dashboard

---

## 🔄 Referral System Tests

### With Referral Code
- [ ] Register new user
- [ ] Enter referral code: `Q9ZRVL`
- [ ] Complete registration
- [ ] Check database
- [ ] User should have `referredBy` field
- [ ] Admin should have user in `referrals` array

### Without Referral Code
- [ ] Register new user
- [ ] Leave referral code empty
- [ ] Complete registration
- [ ] Check database
- [ ] User should have null `referredBy`
- [ ] User gets unique referral code

---

## 🐛 Error Handling Tests

### Registration Errors
- [ ] Try to register with existing email
- [ ] Should show "User already exists"
- [ ] Try password less than 6 characters
- [ ] Should show error
- [ ] Try mismatched passwords
- [ ] Should show "Passwords do not match"

### Login Errors
- [ ] Try login with non-existent email
- [ ] Should show "Invalid credentials"
- [ ] Try login with wrong password
- [ ] Should show "Invalid credentials"
- [ ] Network error handling works

### Form Validation
- [ ] Try to submit empty forms
- [ ] Required fields show validation
- [ ] Email format is validated
- [ ] Password strength is checked

---

## 📱 Browser Compatibility

### Desktop Browsers
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile Browsers
- [ ] Chrome Mobile
- [ ] Safari iOS
- [ ] Samsung Internet
- [ ] Firefox Mobile

---

## ⚡ Performance Tests

### Page Load
- [ ] Homepage loads quickly
- [ ] Login page loads quickly
- [ ] Dashboard loads quickly
- [ ] No console errors
- [ ] No 404 errors

### API Response
- [ ] Login API responds quickly
- [ ] Register API responds quickly
- [ ] No timeout errors
- [ ] Database queries are fast

---

## 🔐 Security Tests

### Password Security
- [ ] Passwords are hashed in database
- [ ] Passwords not visible in network tab
- [ ] Password toggle works
- [ ] No password in localStorage

### Token Security
- [ ] Token is stored securely
- [ ] Token expires after 7 days
- [ ] Invalid tokens are rejected
- [ ] Token required for protected routes

### Role Security
- [ ] Users cannot access admin routes
- [ ] Admins can access admin routes
- [ ] Role is verified server-side
- [ ] Role cannot be manipulated client-side

---

## 📊 Test Results

| Test Category | Status | Notes |
|--------------|--------|-------|
| User Registration | ⬜ | |
| User Login | ⬜ | |
| Admin Login | ⬜ | |
| Protected Routes | ⬜ | |
| UI/UX | ⬜ | |
| Database | ⬜ | |
| Tokens | ⬜ | |
| Logout | ⬜ | |
| Navigation | ⬜ | |
| Referrals | ⬜ | |
| Error Handling | ⬜ | |
| Browser Compatibility | ⬜ | |
| Performance | ⬜ | |
| Security | ⬜ | |

**Legend:**
- ⬜ Not tested
- ✅ Passed
- ❌ Failed
- ⚠️ Issues found

---

## 🎯 Priority Tests

If you're short on time, test these first:

1. **Admin Login** - Most critical
2. **User Registration** - Core functionality
3. **User Login** - Core functionality
4. **Protected Routes** - Security
5. **Database Connection** - Infrastructure

---

## 📝 Bug Report Template

If you find issues, document them:

```
**Bug Title:** [Short description]

**Steps to Reproduce:**
1. Go to...
2. Click on...
3. Enter...
4. See error

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**Screenshots:**
[If applicable]

**Browser/Device:**
[Chrome 120 / Windows 11]

**Console Errors:**
[Any errors from browser console]
```

---

## ✅ All Tests Passed?

If all tests pass:
- ✅ Your authentication system is working perfectly!
- ✅ Database is properly connected
- ✅ Security measures are in place
- ✅ Ready to build more features!

If some tests fail:
- Check the console for errors
- Verify MongoDB connection
- Clear browser cache and localStorage
- Restart the development server
- Review the documentation

---

**Happy Testing! 🧪**
