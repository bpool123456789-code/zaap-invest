# Admin Withdrawal Management

## Overview
Admin page to review and process user withdrawal requests.

## Access
- URL: `http://localhost:3000/admin/withdrawals`
- Login: Use admin credentials at `/admin/login`

## Features

### 1. Dashboard Stats
- **Total Requests**: All withdrawal requests
- **Pending**: Awaiting admin action
- **Approved**: Successfully processed
- **Rejected**: Declined requests
- **Total Paid**: Sum of all approved withdrawals

### 2. Filter Options
- View All withdrawals
- Filter by Pending
- Filter by Approved
- Filter by Rejected

### 3. Withdrawal Details
Each withdrawal shows:
- User name and email
- Amount in USD and PKR
- Account details (title, number, bank)
- Request timestamp
- Current status

### 4. Admin Actions

#### Approve Withdrawal
1. Click "Approve" button
2. Confirm the action
3. Withdrawal is marked as approved
4. User keeps the withdrawn amount

#### Reject Withdrawal
1. Click "Reject" button
2. Enter rejection reason
3. Amount is refunded to user's balance
4. Withdrawal is marked as rejected

## API Endpoints

### Get All Withdrawals
```
GET /api/admin/withdrawals
Authorization: Bearer <admin_token>
```

### Approve Withdrawal
```
POST /api/admin/withdrawals/approve
Authorization: Bearer <admin_token>
Body: { "withdrawalId": "..." }
```

### Reject Withdrawal
```
POST /api/admin/withdrawals/reject
Authorization: Bearer <admin_token>
Body: { "withdrawalId": "...", "reason": "..." }
```

## Navigation
- Dashboard → View overview
- Purchases → Manage purchase requests
- Withdrawals → Manage withdrawal requests (current page)

## Notes
- Only admins can access this page
- Rejected withdrawals automatically refund the user
- Approved withdrawals are final and cannot be reversed
- All actions are logged with admin ID and timestamp
