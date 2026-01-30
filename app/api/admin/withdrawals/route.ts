import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Withdrawal from '@/models/Withdrawal'
import User from '@/models/User'
import { requireAuth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const authUser = requireAuth(request)
    await dbConnect()

    // Check if user is admin
    const admin = await User.findById(authUser.userId)
    if (!admin || admin.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 403 }
      )
    }

    // Get all withdrawals with user details
    const withdrawals = await Withdrawal.find()
      .populate('user', 'name email')
      .populate('processedBy', 'name')
      .sort({ createdAt: -1 })
      .lean()

    // Calculate summary
    const pending = withdrawals.filter(w => w.status === 'pending').length
    const approved = withdrawals.filter(w => w.status === 'approved').length
    const rejected = withdrawals.filter(w => w.status === 'rejected').length
    const totalAmount = withdrawals
      .filter(w => w.status === 'approved')
      .reduce((sum, w) => sum + w.amount, 0)

    return NextResponse.json({
      withdrawals: withdrawals.map(w => ({
        id: w._id.toString(),
        userName: w.user?.name || 'Unknown',
        userEmail: w.user?.email || 'Unknown',
        amount: w.amount,
        amountPKR: Math.round(w.amount * 278), // USD to PKR conversion
        accountTitle: w.accountName,
        accountNumber: w.accountDetails,
        bankName: w.paymentMethod.replace('_', ' ').toUpperCase(),
        status: w.status,
        adminNote: w.adminNote,
        processedBy: w.processedBy?.name,
        createdAt: w.createdAt,
        processedAt: w.processedAt,
      })),
      summary: {
        pending,
        approved,
        rejected,
        totalAmount,
      }
    })

  } catch (error: any) {
    console.error('Get admin withdrawals error:', error)
    
    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
