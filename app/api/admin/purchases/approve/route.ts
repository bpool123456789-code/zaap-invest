import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Purchase from '@/models/Purchase'
import User from '@/models/User'
import Mining from '@/models/Mining'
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

    const { purchaseId, adminNote } = await request.json()

    if (!purchaseId) {
      return NextResponse.json(
        { error: 'Purchase ID is required' },
        { status: 400 }
      )
    }

    // Get purchase
    const purchase = await Purchase.findById(purchaseId)
    if (!purchase) {
      return NextResponse.json(
        { error: 'Purchase not found' },
        { status: 404 }
      )
    }

    if (purchase.status !== 'pending') {
      return NextResponse.json(
        { error: 'Purchase already processed' },
        { status: 400 }
      )
    }

    // Update purchase status
    purchase.status = 'approved'
    purchase.approvedBy = admin._id
    purchase.approvedAt = new Date()
    purchase.adminNote = adminNote || ''
    await purchase.save()

    // Get user
    const user = await User.findById(purchase.user)
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Add balance to user
    user.balance += purchase.investmentAmount
    await user.save()

    // Create mining record
    const startDate = new Date()
    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + 7) // 7 days

    const mining = await Mining.create({
      user: user._id,
      planId: purchase.planId,
      planName: purchase.planName,
      investmentAmount: purchase.investmentAmount,
      profitAmount: purchase.profitAmount,
      pointsAmount: purchase.pointsAmount,
      roi: purchase.roi,
      duration: 7,
      startDate,
      endDate,
      status: 'active',
    })

    // Deduct investment from balance (since mining started)
    user.balance -= purchase.investmentAmount
    await user.save()

    return NextResponse.json({
      message: 'Purchase approved and mining started',
      purchase: {
        id: purchase._id,
        status: purchase.status,
        approvedAt: purchase.approvedAt,
      },
      mining: {
        id: mining._id,
        endDate: mining.endDate,
      }
    })

  } catch (error: any) {
    console.error('Approve purchase error:', error)
    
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
