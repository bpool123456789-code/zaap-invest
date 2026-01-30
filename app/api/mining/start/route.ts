import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Mining from '@/models/Mining'
import User from '@/models/User'
import { requireAuth } from '@/lib/auth'
import miningPlansData from '@/data/miningPlans.json'

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const authUser = requireAuth(request)
    
    await dbConnect()
    
    const { planId, investmentAmount } = await request.json()

    // Validate input
    if (!planId || !investmentAmount) {
      return NextResponse.json(
        { error: 'Plan ID and investment amount are required' },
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

    // Check if user has enough balance
    if (user.balance < investmentAmount) {
      return NextResponse.json(
        { error: 'Insufficient balance' },
        { status: 400 }
      )
    }

    // Calculate end date (7 days from now)
    const startDate = new Date()
    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + plan.duration)

    // Deduct investment from user balance
    user.balance -= investmentAmount
    await user.save()

    // Create mining record
    const mining = await Mining.create({
      user: user._id,
      planId: plan.id,
      planName: plan.name,
      investmentAmount: investment.amount,
      profitAmount: investment.profit,
      pointsAmount: investment.points,
      roi: investment.roi,
      duration: plan.duration,
      startDate,
      endDate,
      status: 'active',
    })

    return NextResponse.json({
      message: 'Mining started successfully',
      mining: {
        id: mining._id,
        planName: mining.planName,
        investmentAmount: mining.investmentAmount,
        profitAmount: mining.profitAmount,
        pointsAmount: mining.pointsAmount,
        roi: mining.roi,
        startDate: mining.startDate,
        endDate: mining.endDate,
        status: mining.status,
      },
      balance: user.balance,
    })

  } catch (error: any) {
    console.error('Start mining error:', error)
    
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
