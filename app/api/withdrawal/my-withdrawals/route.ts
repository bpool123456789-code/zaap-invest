import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Withdrawal from '@/models/Withdrawal'
import { requireAuth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const authUser = requireAuth(request)
    await dbConnect()

    // Get all withdrawals for the user
    const withdrawals = await Withdrawal.find({ user: authUser.userId })
      .sort({ createdAt: -1 })
      .lean()

    // Calculate summary
    const pending = withdrawals.filter(w => w.status === 'pending').length
    const approved = withdrawals.filter(w => w.status === 'approved').length
    const rejected = withdrawals.filter(w => w.status === 'rejected').length
    const totalWithdrawn = withdrawals
      .filter(w => w.status === 'approved')
      .reduce((sum, w) => sum + w.amount, 0)

    return NextResponse.json({
      withdrawals: withdrawals.map(w => ({
        id: w._id,
        amount: w.amount,
        paymentMethod: w.paymentMethod,
        accountDetails: w.accountDetails,
        accountName: w.accountName,
        status: w.status,
        adminNote: w.adminNote,
        createdAt: w.createdAt,
        processedAt: w.processedAt,
      })),
      summary: {
        pending,
        approved,
        rejected,
        totalWithdrawn,
      }
    })

  } catch (error: any) {
    console.error('Get withdrawals error:', error)
    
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
