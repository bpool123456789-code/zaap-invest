# 🔐 Login Credentials

## ✅ Admin Account (Ready to Use)

**Login URL:** http://localhost:3000/admin/login

```
Email: admin@zaap123
Password: admin123456
Referral Code: 3ZVQPH
```

**Status:** ✅ Verified and working!

---

## 👤 User Account (Create Your Own)

**Register URL:** http://localhost:3000/auth/register

You need to create a user account first by registering.

**Example Registration:**
```
Name: Test User
Email: test@example.com
Password: test123456
Confirm Password: test123456
Referral Code: 3ZVQPH (optional - links to admin)
```

After registration, login at: http://localhost:3000/auth/login

---

## 🚀 Quick Start

### 1. Login as Admin
1. Go to: http://localhost:3000/admin/login
2. Enter email: `admin@zaap123`
3. Enter password: `admin123456`
4. Click "Sign in as Admin"
5. You'll see the admin dashboard!

### 2. Create a User Account
1. Go to: http://localhost:3000/auth/register
2. Fill in your details
3. Use referral code: `3ZVQPH` (optional)
4. Click "Create account"
5. You'll be auto-logged in!

### 3. Login as User
1. Go to: http://localhost:3000/auth/login
2. Enter your registered email
3. Enter your password
4. Click "Sign in"
5. You'll see your dashboard!

---

## 🔄 If Login Fails

If you get a 401 error, run this command to verify:

```bash
node scripts/checkAdmin.js
```

This will check if the admin exists and verify the password.

---

## 🔒 Security Note

⚠️ **Change the admin password after first login!**

The default password `admin123456` should be changed to something more secure in production.

---

## 📱 Access Points

| Page | URL |
|------|-----|
| Home | http://localhost:3000 |
| User Login | http://localhost:3000/auth/login |
| User Register | http://localhost:3000/auth/register |
| Admin Login | http://localhost:3000/admin/login |
| User Dashboard | http://localhost:3000/dashboard |
| Admin Dashboard | http://localhost:3000/admin/dashboard |
| Plans | http://localhost:3000/plans |

---

## ✅ Verified Working

- ✅ Admin user created in database
- ✅ Password hash verified
- ✅ Email: admin@zaap123
- ✅ Password: admin123456
- ✅ Role: admin
- ✅ Status: active

**You can now login successfully!** 🎉
