import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Mining from '@/models/Mining'
import User from '@/models/User'

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    // Find all active minings that have reached their end date
    const now = new Date()
    const completedMinings = await Mining.find({
      status: 'active',
      endDate: { $lte: now },
      profitPaid: false,
    })

    if (completedMinings.length === 0) {
      return NextResponse.json({
        message: 'No minings to complete',
        completed: 0,
      })
    }

    let completedCount = 0
    const results = []

    // Process each completed mining
    for (const mining of completedMinings) {
      try {
        // Get user
        const user = await User.findById(mining.user)
        if (!user) {
          console.error(`User not found for mining ${mining._id}`)
          continue
        }

        // Add profit to user balance
        user.balance += mining.profitAmount
        user.totalEarnings += mining.profitAmount
        user.points = (user.points || 0) + mining.pointsAmount
        await user.save()

        // Update mining status
        mining.status = 'completed'
        mining.profitPaid = true
        mining.paidAt = new Date()
        await mining.save()

        completedCount++
        results.push({
          miningId: mining._id,
          userId: user._id,
          profit: mining.profitAmount,
          points: mining.pointsAmount,
        })
      } catch (error) {
        console.error(`Error processing mining ${mining._id}:`, error)
      }
    }

    return NextResponse.json({
      message: `Completed ${completedCount} minings`,
      completed: completedCount,
      results,
    })

  } catch (error) {
    console.error('Complete mining error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
