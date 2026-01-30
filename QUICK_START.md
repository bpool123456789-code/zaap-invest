# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Configure MongoDB
Edit `.env.local` and add your MongoDB connection string:
```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/investment-platform
JWT_SECRET=your-secret-key-here
```

### Step 2: Create Admin User
```bash
npm run create-admin
```
This creates an admin account:
- Email: `admin@investpro.com`
- Password: `admin123456`

### Step 3: Start the Server
```bash
npm run dev
```

Visit: `http://localhost:3000`

## 📱 Access Points

### For Users:
- **Home:** http://localhost:3000
- **Register:** http://localhost:3000/auth/register
- **Login:** http://localhost:3000/auth/login
- **Dashboard:** http://localhost:3000/dashboard (after login)

### For Admins:
- **Admin Login:** http://localhost:3000/admin/login
- **Admin Dashboard:** http://localhost:3000/admin/dashboard (after login)

## ✅ What's Working

- ✅ User registration with referral codes
- ✅ User login with JWT authentication
- ✅ Admin login with role verification
- ✅ Separate dashboards for users and admins
- ✅ MongoDB integration
- ✅ Password hashing and security
- ✅ Protected routes
- ✅ Responsive design

## 📝 Test It Out

1. **Register a new user:**
   - Go to registration page
   - Fill in your details
   - Optionally add a referral code
   - Submit and you'll be logged in automatically

2. **Login as admin:**
   - Go to admin login page
   - Use the credentials from Step 2
   - Access the admin dashboard

3. **Login as user:**
   - Go to user login page
   - Use your registered credentials
   - Access the user dashboard

## 🔐 Default Admin Credentials

```
Email: admin@investpro.com
Password: admin123456
```

**⚠️ Change this password immediately after first login!**

## 📚 More Information

- Full authentication details: See `AUTH_SETUP.md`
- Project overview: See `README.md`
