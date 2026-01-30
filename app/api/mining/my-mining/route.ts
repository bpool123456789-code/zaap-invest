import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Mining from '@/models/Mining'
import { requireAuth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const authUser = requireAuth(request)
    
    await dbConnect()

    // Get all mining activities for the user
    const minings = await Mining.find({ user: authUser.userId })
      .sort({ createdAt: -1 })
      .lean()

    // Calculate time remaining for active minings
    const now = new Date()
    const miningSummary = minings.map(mining => {
      const timeRemaining = mining.status === 'active' 
        ? Math.max(0, new Date(mining.endDate).getTime() - now.getTime())
        : 0
      
      const daysRemaining = Math.ceil(timeRemaining / (1000 * 60 * 60 * 24))
      const hoursRemaining = Math.ceil(timeRemaining / (1000 * 60 * 60))
      
      return {
        id: mining._id,
        planName: mining.planName,
        investmentAmount: mining.investmentAmount,
        profitAmount: mining.profitAmount,
        pointsAmount: mining.pointsAmount,
        roi: mining.roi,
        startDate: mining.startDate,
        endDate: mining.endDate,
        status: mining.status,
        profitPaid: mining.profitPaid,
        daysRemaining,
        hoursRemaining,
        isCompleted: now >= new Date(mining.endDate),
      }
    })

    // Calculate totals
    const activeMining = miningSummary.filter(m => m.status === 'active')
    const completedMining = miningSummary.filter(m => m.status === 'completed')
    
    const totalInvested = minings.reduce((sum, m) => sum + m.investmentAmount, 0)
    const totalProfit = completedMining.reduce((sum, m) => sum + m.profitAmount, 0)
    const totalPoints = completedMining.reduce((sum, m) => sum + m.pointsAmount, 0)
    const pendingProfit = activeMining.reduce((sum, m) => sum + m.profitAmount, 0)

    return NextResponse.json({
      minings: miningSummary,
      summary: {
        totalInvested,
        totalProfit,
        totalPoints,
        pendingProfit,
        activeMining: activeMining.length,
        completedMining: completedMining.length,
      }
    })

  } catch (error: any) {
    console.error('Get mining error:', error)
    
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
