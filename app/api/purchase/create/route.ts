import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Purchase from '@/models/Purchase'
import User from '@/models/User'
import { requireAuth } from '@/lib/auth'
import miningPlansData from '@/data/miningPlans.json'

export async function POST(request: NextRequest) {
  try {
    const authUser = requireAuth(request)
    await dbConnect()
    
    const { planId, investmentAmount, paymentMethod, transactionId, paymentProof } = await request.json()

    // Validate input
    if (!planId || !investmentAmount || !paymentMethod) {
      return NextResponse.json(
        { error: 'Plan ID, investment amount, and payment method are required' },
        { status: 400 }
      )
    }

    // Find the plan
    const plan = miningPlansData.plans.find(p => p.id === planId)
    if (!plan) {
      return NextResponse.json(
        { error: 'Invalid plan' },
        { status: 400 }
      )
    }

    // Find the investment option
    const investment = plan.investments.find((inv: any) => inv.amount === investmentAmount)
    if (!investment) {
      return NextResponse.json(
        { error: 'Invalid investment amount for this plan' },
        { status: 400 }
      )
    }

    // Get user
    const user = await User.findById(authUser.userId)
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Create purchase request
    const purchase = await Purchase.create({
      user: user._id,
      planId: plan.id,
      planName: plan.name,
      investmentAmount: investment.amount,
      profitAmount: investment.profit,
      pointsAmount: investment.points,
      roi: investment.roi,
      paymentMethod,
      transactionId: transactionId || '',
      paymentProof: paymentProof || '',
      status: 'pending',
    })

    return NextResponse.json({
      message: 'Purchase request submitted successfully',
      purchase: {
        id: purchase._id,
        planName: purchase.planName,
        investmentAmount: purchase.investmentAmount,
        profitAmount: purchase.profitAmount,
        pointsAmount: purchase.pointsAmount,
        status: purchase.status,
        createdAt: purchase.createdAt,
      }
    })

  } catch (error: any) {
    console.error('Create purchase error:', error)
    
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
