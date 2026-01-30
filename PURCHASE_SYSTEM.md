# 💰 Purchase & Approval System

## ✅ Complete Implementation

A full purchase request and admin approval system with real-time data updates.

---

## 🎯 System Flow

```
USER FLOW:
1. Browse mining plans → /mining
2. Click investment option
3. Fill purchase form → /purchase/[planId]/[amount]
4. Submit with payment details
5. Wait for admin approval
6. View status in dashboard

ADMIN FLOW:
1. View all purchase requests → /admin/purchases
2. Review payment details
3. Approve or Reject
4. System automatically:
   - Adds balance to user
   - Starts mining
   - Sends notifications
```

---

## 📁 Files Created

### Models
- ✅ `models/Purchase.ts` - Purchase request schema

### API Routes
- ✅ `app/api/purchase/create/route.ts` - Create purchase request
- ✅ `app/api/purchase/my-purchases/route.ts` - Get user purchases
- ✅ `app/api/admin/purchases/route.ts` - Get all purchases (admin)
- ✅ `app/api/admin/purchases/approve/route.ts` - Approve purchase
- ✅ `app/api/admin/purchases/reject/route.ts` - Reject purchase

### Pages
- ✅ `app/purchase/[planId]/[amount]/page.tsx` - Purchase form
- ✅ `app/admin/purchases/page.tsx` - Admin purchase management
- ✅ Updated `app/dashboard/page.tsx` - Show user purchases
- ✅ Updated `app/mining/page.tsx` - Link to purchase
- ✅ Updated `app/admin/dashboard/page.tsx` - Link to purchases

---

## 🗄️ Database Schema

### Purchase Model
```javascript
{
  user: ObjectId,              // Reference to User
  planId: Number,              // 1, 2, or 3
  planName: String,            // "Starter Mining", etc.
  investmentAmount: Number,    // Amount to invest
  profitAmount: Number,        // Expected profit
  pointsAmount: Number,        // Points to earn
  roi: Number,                 // Return on investment %
  paymentMethod: String,       // bank_transfer, crypto, card, other
  transactionId: String,       // Payment reference
  paymentProof: String,        // URL or details
  status: String,              // pending, approved, rejected, cancelled
  adminNote: String,           // Admin's note
  approvedBy: ObjectId,        // Admin who approved
  approvedAt: Date,            // Approval timestamp
  rejectedAt: Date,            // Rejection timestamp
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔄 Purchase Process

### 1. User Creates Purchase Request

**Endpoint:** `POST /api/purchase/create`

**Request:**
```json
{
  "planId": 1,
  "investmentAmount": 10,
  "paymentMethod": "bank_transfer",
  "transactionId": "TXN123456",
  "paymentProof": "https://example.com/proof.jpg"
}
```

**Response:**
```json
{
  "message": "Purchase request submitted successfully",
  "purchase": {
    "id": "...",
    "planName": "Starter Mining",
    "investmentAmount": 10,
    "profitAmount": 10,
    "pointsAmount": 1000,
    "status": "pending",
    "createdAt": "2024-01-29T..."
  }
}
```

### 2. Admin Reviews Purchase

**Endpoint:** `GET /api/admin/purchases`

**Response:**
```json
{
  "purchases": [
    {
      "id": "...",
      "user": {
        "name": "John Doe",
        "email": "john@example.com"
      },
      "planName": "Starter Mining",
      "investmentAmount": 10,
      "profitAmount": 10,
      "pointsAmount": 1000,
      "roi": 100,
      "paymentMethod": "bank_transfer",
      "transactionId": "TXN123456",
      "paymentProof": "...",
      "status": "pending",
      "createdAt": "..."
    }
  ],
  "summary": {
    "pending": 5,
    "approved": 20,
    "rejected": 2,
    "totalAmount": 5000
  }
}
```

### 3. Admin Approves Purchase

**Endpoint:** `POST /api/admin/purchases/approve`

**Request:**
```json
{
  "purchaseId": "...",
  "adminNote": "Payment verified"
}
```

**What Happens:**
1. ✅ Purchase status → approved
2. ✅ User balance += investment amount
3. ✅ Mining record created (7 days)
4. ✅ User balance -= investment amount (mining started)
5. ✅ Timestamps updated

**Response:**
```json
{
  "message": "Purchase approved and mining started",
  "purchase": {
    "id": "...",
    "status": "approved",
    "approvedAt": "..."
  },
  "mining": {
    "id": "...",
    "endDate": "..."
  }
}
```

### 4. Admin Rejects Purchase

**Endpoint:** `POST /api/admin/purchases/reject`

**Request:**
```json
{
  "purchaseId": "...",
  "adminNote": "Invalid payment proof"
}
```

**Response:**
```json
{
  "message": "Purchase rejected",
  "purchase": {
    "id": "...",
    "status": "rejected",
    "rejectedAt": "...",
    "adminNote": "Invalid payment proof"
  }
}
```

---

## 📱 User Interface

### Purchase Form (`/purchase/[planId]/[amount]`)

**Features:**
- Plan summary with investment details
- Payment method selection
- Transaction ID input
- Payment proof field
- Important notices
- Submit button

**Fields:**
- Payment Method (dropdown)
- Transaction ID (required)
- Payment Proof (optional)

### User Dashboard (`/dashboard`)

**New Section: Recent Purchases**
- Shows last 5 purchases
- Status badges (pending/approved/rejected)
- Admin notes displayed
- Summary counts

### Admin Purchases Page (`/admin/purchases`)

**Features:**
- Real-time data (auto-refresh every 10 seconds)
- Summary cards (pending, approved, rejected, total)
- Filter tabs (all, pending, approved, rejected)
- Purchase cards with full details
- Approve/Reject buttons
- Action modal with notes
- User information displayed

---

## 🎨 Status Badges

| Status | Color | Icon |
|--------|-------|------|
| Pending | Yellow | ⏱️ Clock |
| Approved | Green | ✅ Check |
| Rejected | Red | ❌ X |

---

## 🔐 Security

### User Endpoints
- ✅ JWT authentication required
- ✅ User can only see their own purchases
- ✅ Cannot approve/reject purchases

### Admin Endpoints
- ✅ JWT authentication required
- ✅ Role verification (must be admin)
- ✅ Can see all purchases
- ✅ Can approve/reject any purchase

---

## ⚡ Real-Time Features

### User Dashboard
- Purchases update when page loads
- Shows latest status
- Admin notes visible immediately

### Admin Dashboard
- Auto-refresh every 10 seconds
- Real-time purchase count
- Instant status updates
- No page reload needed

---

## 🧪 Testing Flow

### 1. Create Test User
```bash
node scripts/testRegistration.js
```

### 2. Login as User
- Go to: http://localhost:3000/auth/login
- Email: test@example.com
- Password: test123456

### 3. Make Purchase
1. Go to: http://localhost:3000/mining
2. Click any investment option
3. Fill purchase form
4. Submit

### 4. Login as Admin
- Go to: http://localhost:3000/admin/login
- Email: admin@zaap123
- Password: admin123456

### 5. Review Purchase
1. Go to: http://localhost:3000/admin/purchases
2. See pending purchase
3. Click "Approve"
4. Add note (optional)
5. Confirm

### 6. Check User Dashboard
1. Login as user again
2. Go to dashboard
3. See approved purchase
4. Check mining started

---

## 📊 Admin Statistics

**Summary Cards:**
- 🟡 Pending Purchases
- 🟢 Approved Purchases
- 🔴 Rejected Purchases
- 🔵 Total Approved Amount

---

## 🎯 Payment Methods

Supported methods:
- Bank Transfer
- Cryptocurrency
- Credit/Debit Card
- Other

---

## 📝 Admin Notes

Admins can add notes when:
- Approving purchase (optional)
- Rejecting purchase (required)

Notes are visible to users in their dashboard.

---

## 🔄 Status Transitions

```
pending → approved → mining started
pending → rejected → no action
```

**Cannot:**
- Approve already approved purchase
- Reject already rejected purchase
- Change status after processing

---

## 💡 Key Features

1. **Complete Purchase Flow** - From selection to approval
2. **Real-Time Updates** - Auto-refresh for admin
3. **Payment Tracking** - Transaction ID and proof
4. **Admin Control** - Full approval/rejection system
5. **User Visibility** - See all purchase statuses
6. **Automatic Mining** - Starts immediately after approval
7. **Notes System** - Communication between admin and user
8. **Summary Statistics** - Quick overview for both sides

---

## 🚀 Next Steps

To enhance the system:

1. **Email Notifications**
   - Notify user when purchase approved/rejected
   - Notify admin when new purchase created

2. **File Upload**
   - Direct image upload for payment proof
   - Store in cloud storage

3. **Payment Gateway**
   - Integrate Stripe/PayPal
   - Automatic verification

4. **Bulk Actions**
   - Approve multiple purchases at once
   - Export purchase reports

5. **Advanced Filters**
   - Filter by date range
   - Filter by payment method
   - Search by user

---

## 📞 Support

**For Users:**
- Submit purchase with correct transaction ID
- Wait for admin approval (usually 24 hours)
- Check dashboard for status updates

**For Admins:**
- Review payment details carefully
- Verify transaction ID
- Add clear notes when rejecting
- Monitor pending purchases regularly

---

## ✅ System Status

- ✅ Purchase creation working
- ✅ Admin approval working
- ✅ Admin rejection working
- ✅ Mining auto-start working
- ✅ Real-time updates working
- ✅ User dashboard showing purchases
- ✅ Admin dashboard showing all purchases

**The complete purchase and approval system is fully functional!** 🎉
