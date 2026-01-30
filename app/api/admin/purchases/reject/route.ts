import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Purchase from '@/models/Purchase'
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
    purchase.status = 'rejected'
    purchase.approvedBy = admin._id
    purchase.rejectedAt = new Date()
    purchase.adminNote = adminNote || 'Payment verification failed'
    await purchase.save()

    return NextResponse.json({
      message: 'Purchase rejected',
      purchase: {
        id: purchase._id,
        status: purchase.status,
        rejectedAt: purchase.rejectedAt,
        adminNote: purchase.adminNote,
      }
    })

  } catch (error: any) {
    console.error('Reject purchase error:', error)
    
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
