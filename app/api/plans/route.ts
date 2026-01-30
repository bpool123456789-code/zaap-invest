import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Plan from '@/models/Plan'

export async function GET() {
  try {
    await dbConnect()
    
    const plans = await Plan.find({ isActive: true }).sort({ minAmount: 1 })
    
    return NextResponse.json({ plans })
  } catch (error) {
    console.error('Get plans error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect()
    
    const { name, minAmount, maxAmount, dailyReturn, duration, description } = await request.json()

    const plan = await Plan.create({
      name,
      minAmount,
      maxAmount,
      dailyReturn,
      duration,
      description
    })

    return NextResponse.json({
      message: 'Plan created successfully',
      plan
    })

  } catch (error) {
    console.error('Create plan error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}