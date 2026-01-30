import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Purchase from '@/models/Purchase'
import { requireAuth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const authUser = requireAuth(request)
    await dbConnect()

    // Get all purchases for the user
    const purchases = await Purchase.find({ user: authUser.userId })
      .sort({ createdAt: -1 })
      .lean()

    // Calculate summary
    const pending = purchases.filter(p => p.status === 'pending').length
    const approved = purchases.filter(p => p.status === 'approved').length
    const rejected = purchases.filter(p => p.status === 'rejected').length
    const totalInvested = purchases
      .filter(p => p.status === 'approved')
      .reduce((sum, p) => sum + p.investmentAmount, 0)

    return NextResponse.json({
      purchases: purchases.map(p => ({
        id: p._id,
        planName: p.planName,
        investmentAmount: p.investmentAmount,
        profitAmount: p.profitAmount,
        pointsAmount: p.pointsAmount,
        roi: p.roi,
        paymentMethod: p.paymentMethod,
        transactionId: p.transactionId,
        status: p.status,
        adminNote: p.adminNote,
        createdAt: p.createdAt,
        approvedAt: p.approvedAt,
        rejectedAt: p.rejectedAt,
      })),
      summary: {
        pending,
        approved,
        rejected,
        totalInvested,
      }
    })

  } catch (error: any) {
    console.error('Get purchases error:', error)
    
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
