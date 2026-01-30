import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Withdrawal from '@/models/Withdrawal'
import User from '@/models/User'
import { requireAuth } from '@/lib/auth'

export async function POST(request: NextRequest) {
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

    const { withdrawalId, reason } = await request.json()

    if (!withdrawalId) {
      return NextResponse.json(
        { error: 'Withdrawal ID is required' },
        { status: 400 }
      )
    }

    // Get withdrawal
    const withdrawal = await Withdrawal.findById(withdrawalId)
    if (!withdrawal) {
      return NextResponse.json(
        { error: 'Withdrawal not found' },
        { status: 404 }
      )
    }

    if (withdrawal.status !== 'pending') {
      return NextResponse.json(
        { error: 'Withdrawal already processed' },
        { status: 400 }
      )
    }

    // Get user to refund the amount
    const user = await User.findById(withdrawal.user)
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Refund the amount back to user balance
    user.balance += withdrawal.amount
    await user.save()

    // Update withdrawal status
    withdrawal.status = 'rejected'
    withdrawal.processedBy = admin._id
    withdrawal.processedAt = new Date()
    withdrawal.adminNote = reason || 'Rejected'
    await withdrawal.save()

    return NextResponse.json({
      message: 'Withdrawal rejected and amount refunded',
      withdrawal: {
        id: withdrawal._id,
        status: withdrawal.status,
        processedAt: withdrawal.processedAt,
      }
    })

  } catch (error: any) {
    console.error('Reject withdrawal error:', error)
    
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
