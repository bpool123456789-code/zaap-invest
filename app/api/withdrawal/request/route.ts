import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Withdrawal from '@/models/Withdrawal'
import User from '@/models/User'
import { requireAuth } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const authUser = requireAuth(request)
    await dbConnect()
    
    const { amount, paymentMethod, accountDetails, accountName } = await request.json()

    // Validate input
    if (!amount || !paymentMethod || !accountDetails || !accountName) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    if (amount <= 0) {
      return NextResponse.json(
        { error: 'Amount must be greater than 0' },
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

    // Check if user has sufficient balance
    if (user.balance < amount) {
      return NextResponse.json(
        { error: `Insufficient balance. Available: $${user.balance}` },
        { status: 400 }
      )
    }

    // Create withdrawal request
    const withdrawal = await Withdrawal.create({
      user: user._id,
      amount,
      paymentMethod,
      accountDetails,
      accountName,
      status: 'pending',
    })

    // Deduct amount from user balance (hold it)
    user.balance -= amount
    await user.save()

    return NextResponse.json({
      message: 'Withdrawal request submitted successfully',
      withdrawal: {
        id: withdrawal._id,
        amount: withdrawal.amount,
        paymentMethod: withdrawal.paymentMethod,
        status: withdrawal.status,
        createdAt: withdrawal.createdAt,
      },
      newBalance: user.balance,
    })

  } catch (error: any) {
    console.error('Withdrawal request error:', error)
    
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
