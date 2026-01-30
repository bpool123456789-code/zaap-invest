import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import User from '@/models/User'
import Mining from '@/models/Mining'
import Purchase from '@/models/Purchase'
import Withdrawal from '@/models/Withdrawal'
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

    // Get total users (excluding admins)
    const totalUsers = await User.countDocuments({ role: 'user' })

    // Get active mining operations
    const activeMining = await Mining.countDocuments({ status: 'active' })

    // Get total invested amount from all purchases
    const purchases = await Purchase.find({ status: 'approved' })
    const totalInvested = purchases.reduce((sum, p) => sum + p.investmentAmount, 0)

    // Get total earnings from completed mining
    const completedMining = await Mining.find({ status: 'completed' })
    const totalEarnings = completedMining.reduce((sum, m) => sum + m.profitAmount, 0)

    // Get pending counts
    const pendingPurchases = await Purchase.countDocuments({ status: 'pending' })
    const pendingWithdrawals = await Withdrawal.countDocuments({ status: 'pending' })

    // Get total withdrawals
    const approvedWithdrawals = await Withdrawal.find({ status: 'approved' })
    const totalWithdrawn = approvedWithdrawals.reduce((sum, w) => sum + w.amount, 0)

    return NextResponse.json({
      stats: {
        totalUsers,
        activeMining,
        totalInvested,
        totalEarnings,
        pendingPurchases,
        pendingWithdrawals,
        totalWithdrawn,
      }
    })

  } catch (error: any) {
    console.error('Get admin stats error:', error)
    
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
