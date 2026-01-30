# Routes Guide

## 🗺️ Application Routes Map

### Public Routes (No Authentication Required)

```
┌─────────────────────────────────────────┐
│  /  (Home Page)                         │
│  - Landing page                         │
│  - Features showcase                    │
│  - Call to action                       │
│  - Links to login/register              │
└─────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
┌──────────────────┐    ┌──────────────────┐
│ /auth/register   │    │ /auth/login      │
│ - User signup    │    │ - User login     │
│ - Referral code  │    │ - Email/password │
│ - Auto-login     │    │ - Remember me    │
└──────────────────┘    └──────────────────┘
                               │
                    ┌──────────┴──────────┐
                    │ Link to admin login │
                    └──────────┬──────────┘
                               ▼
                    ┌──────────────────────┐
                    │ /admin/login         │
                    │ - Admin only         │
                    │ - Dark theme         │
                    │ - Role verification  │
                    └──────────────────────┘

┌─────────────────────────────────────────┐
│  /plans                                 │
│  - View investment plans                │
│  - Plan comparison                      │
│  - Pricing details                      │
└─────────────────────────────────────────┘
```

### Protected Routes (Authentication Required)

```
USER ROUTES (role: 'user')
┌─────────────────────────────────────────┐
│  /dashboard                             │
│  - User dashboard                       │
│  - Balance & earnings                   │
│  - Active investments                   │
│  - Recent transactions                  │
│  - Referral stats                       │
│  - Logout button                        │
└─────────────────────────────────────────┘

ADMIN ROUTES (role: 'admin')
┌─────────────────────────────────────────┐
│  /admin/dashboard                       │
│  - Admin dashboard                      │
│  - Total users stats                    │
│  - Investment overview                  │
│  - Platform statistics                  │
│  - Quick actions                        │
│  - Logout button                        │
└─────────────────────────────────────────┘
```

### API Routes

```
POST /api/auth/register
├─ Body: { name, email, password, referralCode? }
├─ Returns: { user, token }
└─ Creates new user account

POST /api/auth/login
├─ Body: { email, password }
├─ Returns: { user, token }
└─ Authenticates user

GET /api/plans
├─ Returns: List of investment plans
└─ Public endpoint
```

## 🔐 Route Protection Logic

### User Login Flow
```
User enters credentials
        ↓
POST /api/auth/login
        ↓
    Valid user?
    ├─ Yes → Generate JWT token
    │         ↓
    │    Check role
    │    ├─ 'user' → Redirect to /dashboard
    │    └─ 'admin' → Redirect to /admin/dashboard
    │
    └─ No → Show error message
```

### Admin Login Flow
```
Admin enters credentials
        ↓
POST /api/auth/login
        ↓
    Valid user?
    ├─ Yes → Check role
    │    ├─ 'admin' → Generate token → /admin/dashboard
    │    └─ 'user' → Show "Access Denied"
    │
    └─ No → Show error message
```

### Route Access Control
```
User visits /dashboard
        ↓
    Has token?
    ├─ No → Redirect to /auth/login
    │
    └─ Yes → Check role
         ├─ 'user' → Show dashboard
         └─ 'admin' → Redirect to /admin/dashboard

User visits /admin/dashboard
        ↓
    Has token?
    ├─ No → Redirect to /admin/login
    │
    └─ Yes → Check role
         ├─ 'admin' → Show admin dashboard
         └─ 'user' → Redirect to /auth/login
```

## 📱 Navigation Paths

### For New Users
```
1. Visit homepage (/)
2. Click "Get Started" or "Sign up"
3. Fill registration form (/auth/register)
4. Auto-redirect to dashboard (/dashboard)
```

### For Existing Users
```
1. Visit homepage (/)
2. Click "Login"
3. Enter credentials (/auth/login)
4. Redirect to dashboard (/dashboard)
```

### For Admins
```
1. Visit homepage (/)
2. Click "Login"
3. Click "Admin Login →"
4. Enter admin credentials (/admin/login)
5. Redirect to admin dashboard (/admin/dashboard)
```

### Direct Access
```
Users can directly visit:
- http://localhost:3000/auth/login
- http://localhost:3000/auth/register
- http://localhost:3000/admin/login
- http://localhost:3000/plans
```

## 🔄 Redirect Rules

| From | To | Condition |
|------|-----|-----------|
| /dashboard | /auth/login | No token |
| /dashboard | /admin/dashboard | User is admin |
| /admin/dashboard | /admin/login | No token |
| /admin/dashboard | /auth/login | User is not admin |
| /auth/login | /dashboard | Already logged in (user) |
| /auth/login | /admin/dashboard | Already logged in (admin) |

## 🎯 Quick Access URLs

### Development (localhost:3000)
- **Home:** http://localhost:3000
- **User Login:** http://localhost:3000/auth/login
- **User Register:** http://localhost:3000/auth/register
- **Admin Login:** http://localhost:3000/admin/login
- **Plans:** http://localhost:3000/plans
- **User Dashboard:** http://localhost:3000/dashboard (protected)
- **Admin Dashboard:** http://localhost:3000/admin/dashboard (protected)

## 🚪 Logout Behavior

```
User clicks Logout
        ↓
Clear localStorage
├─ Remove 'token'
└─ Remove 'user'
        ↓
Redirect based on current page
├─ From /dashboard → /auth/login
└─ From /admin/dashboard → /admin/login
```

## 📊 Route Summary

| Route | Type | Auth | Role | Description |
|-------|------|------|------|-------------|
| / | Public | No | - | Landing page |
| /auth/login | Public | No | - | User login |
| /auth/register | Public | No | - | User signup |
| /admin/login | Public | No | - | Admin login |
| /plans | Public | No | - | Investment plans |
| /dashboard | Protected | Yes | user | User dashboard |
| /admin/dashboard | Protected | Yes | admin | Admin dashboard |

## 🔧 Testing Routes

### Test User Routes
```bash
# 1. Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'

# 2. Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

### Test Admin Routes
```bash
# Login as admin
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@investpro.com","password":"admin123456"}'
```

## 💡 Tips

1. **Bookmark these URLs** for quick access during development
2. **Use browser dev tools** to inspect localStorage for tokens
3. **Clear localStorage** if you encounter auth issues
4. **Check console** for any error messages
5. **Use different browsers** to test multiple user sessions

## 🐛 Troubleshooting Routes

| Issue | Solution |
|-------|----------|
| Redirect loop | Clear localStorage and cookies |
| Can't access dashboard | Check if token exists in localStorage |
| Admin can't login | Verify role is 'admin' in database |
| 404 error | Ensure dev server is running |
| API not responding | Check MongoDB connection |
