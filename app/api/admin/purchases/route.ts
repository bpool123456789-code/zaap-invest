import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Purchase from '@/models/Purchase'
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

    // Get all purchases with user details
    const purchases = await Purchase.find()
      .populate('user', 'name email')
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 })
      .lean()

    // Calculate summary
    const pending = purchases.filter(p => p.status === 'pending').length
    const approved = purchases.filter(p => p.status === 'approved').length
    const rejected = purchases.filter(p => p.status === 'rejected').length
    const totalAmount = purchases
      .filter(p => p.status === 'approved')
      .reduce((sum, p) => sum + p.investmentAmount, 0)

    return NextResponse.json({
      purchases: purchases.map(p => ({
        id: p._id,
        user: p.user,
        planName: p.planName,
        investmentAmount: p.investmentAmount,
        profitAmount: p.profitAmount,
        pointsAmount: p.pointsAmount,
        roi: p.roi,
        paymentMethod: p.paymentMethod,
        transactionId: p.transactionId,
        paymentProof: p.paymentProof,
        status: p.status,
        adminNote: p.adminNote,
        approvedBy: p.approvedBy,
        createdAt: p.createdAt,
        approvedAt: p.approvedAt,
        rejectedAt: p.rejectedAt,
      })),
      summary: {
        pending,
        approved,
        rejected,
        totalAmount,
      }
    })

  } catch (error: any) {
    console.error('Get admin purchases error:', error)
    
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
