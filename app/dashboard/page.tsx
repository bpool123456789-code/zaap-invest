'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  CurrencyDollarIcon, 
  ChartBarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowRightOnRectangleIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline'

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [purchases, setPurchases] = useState<any[]>([])
  const [purchaseSummary, setPurchaseSummary] = useState({ pending: 0, approved: 0, rejected: 0, totalInvested: 0 })
  const [minings, setMinings] = useState<any[]>([])
  const [miningSummary, setMiningSummary] = useState({ totalInvested: 0, totalProfit: 0, totalPoints: 0, pendingProfit: 0, activeMining: 0, completedMining: 0 })
  const [withdrawals, setWithdrawals] = useState<any[]>([])
  const [withdrawalSummary, setWithdrawalSummary] = useState({ pending: 0, approved: 0, rejected: 0 })
  const [currentTime, setCurrentTime] = useState(new Date())
  const [realBalance, setRealBalance] = useState(0)

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user')
    const token = localStorage.getItem('token')
    
    if (!userData || !token) {
      router.push('/auth/login')
      return
    }

    const parsedUser = JSON.parse(userData)

    setUser(parsedUser)
    setLoading(false)
    
    // Fetch all data in parallel for faster loading
    Promise.all([
      fetchPurchases(),
      fetchMinings(),
      fetchWithdrawals(),
      fetchBalance()
    ])
    
    // Auto-refresh data every 10 seconds
    const dataInterval = setInterval(() => {
      Promise.all([
        fetchPurchases(),
        fetchMinings(),
        fetchWithdrawals(),
        fetchBalance()
      ])
    }, 10000)
    
    // Update time every second for live countdown
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    
    return () => {
      clearInterval(dataInterval)
      clearInterval(timeInterval)
    }
  }, [router])

  const fetchBalance = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/user/balance', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if (response.ok) {
        const data = await response.json()
        setRealBalance(data.balance)
      }
    } catch (error) {
      console.error('Fetch balance error:', error)
    }
  }

  const fetchPurchases = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/purchase/my-purchases', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if (response.ok) {
        const data = await response.json()
        setPurchases(data.purchases.slice(0, 5)) // Show last 5
        setPurchaseSummary(data.summary)
      }
    } catch (error) {
      console.error('Fetch purchases error:', error)
    }
  }

  const fetchMinings = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/mining/my-mining', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if (response.ok) {
        const data = await response.json()
        setMinings(data.minings.slice(0, 5)) // Show last 5
        setMiningSummary(data.summary)
      }
    } catch (error) {
      console.error('Fetch minings error:', error)
    }
  }

  const fetchWithdrawals = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/withdrawal/my-withdrawals', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if (response.ok) {
        const data = await response.json()
        setWithdrawals(data.withdrawals.slice(0, 5)) // Show last 5
        
        // Calculate summary
        const summary = {
          pending: data.withdrawals.filter((w: any) => w.status === 'pending').length,
          approved: data.withdrawals.filter((w: any) => w.status === 'approved').length,
          rejected: data.withdrawals.filter((w: any) => w.status === 'rejected').length
        }
        setWithdrawalSummary(summary)
      }
    } catch (error) {
      console.error('Fetch withdrawals error:', error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/auth/login')
  }

  const getTimeRemaining = (endDate: string) => {
    const end = new Date(endDate).getTime()
    const now = currentTime.getTime()
    const diff = end - now

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 }
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diff % (1000 * 60)) / 1000)

    return { days, hours, minutes, seconds, total: diff }
  }

  const getProgressPercentage = (startDate: string, endDate: string) => {
    const start = new Date(startDate).getTime()
    const end = new Date(endDate).getTime()
    const now = currentTime.getTime()
    const total = end - start
    const elapsed = now - start
    return Math.min(100, Math.max(0, (elapsed / total) * 100))
  }

  // Calculate live earnings based on mining progress
  const calculateLiveEarnings = () => {
    let totalDollars = 0
    let totalPoints = 0

    minings.filter(m => m.status === 'active').forEach(mining => {
      const progress = getProgressPercentage(mining.startDate, mining.endDate)
      const earnedDollars = (mining.profitAmount * progress) / 100
      const earnedPoints = (mining.pointsAmount * progress) / 100
      totalDollars += earnedDollars
      totalPoints += earnedPoints
    })

    return { dollars: totalDollars, points: totalPoints }
  }

  const liveEarnings = calculateLiveEarnings()

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }
  // Real-time data from API
  const stats = {
    balance: user?.balance || 0,
    totalEarnings: miningSummary.totalProfit,
    activeInvestments: miningSummary.activeMining
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:h-16 gap-3 sm:gap-0">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-xs sm:text-sm text-gray-600">
                Welcome back, {user?.name} | Balance: <span className="font-bold text-green-600">${realBalance.toFixed(2)}</span>
              </p>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto">
              <Link href="/mining" className="flex-1 sm:flex-none bg-primary-600 hover:bg-primary-700 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors text-center">
                New Investment
              </Link>
              <Link href="/withdraw" className="flex-1 sm:flex-none bg-green-600 hover:bg-green-700 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors text-center">
                💰 Withdraw
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center space-x-1 sm:space-x-2 text-gray-600 hover:text-gray-900 px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors"
              >
                <ArrowRightOnRectangleIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Live Earnings in USD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-lg p-4 sm:p-6 border-2 border-green-300"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="bg-green-500 p-2 sm:p-3 rounded-lg">
                <CurrencyDollarIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <span className="text-xs font-medium text-green-700 bg-green-200 px-2 py-1 rounded-full animate-pulse">
                🔴 LIVE
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-green-700 mb-1">💰 Live Earnings</p>
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-green-900 break-all">
              USD {liveEarnings.dollars.toFixed(8)}
            </p>
            <p className="text-xs text-green-600 mt-2">
              Accumulating from {miningSummary.activeMining} active mining
            </p>
          </motion.div>
        </div>

        {/* WhatsApp Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl shadow-lg p-4 sm:p-6 border-2 border-green-300 mb-6 sm:mb-8"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-gradient-to-br from-green-600 to-emerald-500 p-2 sm:p-3 rounded-lg shadow-lg">
              <svg className="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-gray-900">💬 Need Help?</h2>
              <p className="text-xs sm:text-sm text-gray-700">Contact us on WhatsApp for support</p>
            </div>
          </div>
          
          <a 
            href="https://wa.me/971568241484" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 text-white px-4 py-3 rounded-lg font-bold text-base sm:text-lg transition-all shadow-lg hover:shadow-xl"
          >
            <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Chat on WhatsApp: +971 56 824 1484
          </a>
          <p className="text-xs text-gray-600 mt-2 text-center">
            Get instant support for any questions or issues
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Active Mining */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Active Mining</h3>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {miningSummary.activeMining} Active
              </span>
            </div>
            <div className="p-6">
              {minings.filter(m => m.status === 'active').length > 0 ? (
                <div className="space-y-4">
                  {minings.filter(m => m.status === 'active').map((mining) => {
                    const timeLeft = getTimeRemaining(mining.endDate)
                    const progress = getProgressPercentage(mining.startDate, mining.endDate)
                    
                    return (
                      <div key={mining.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors bg-gradient-to-r from-green-50 to-blue-50">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-medium text-gray-900">{mining.planName}</h4>
                            <p className="text-xs text-gray-500">Started: {new Date(mining.startDate).toLocaleDateString()}</p>
                          </div>
                          <div className="text-right">
                            <div className="bg-green-100 px-3 py-1 rounded-full">
                              <span className="text-sm font-bold text-green-700">⛏️ Mining</span>
                            </div>
                          </div>
                        </div>

                        {/* Live Countdown */}
                        <div className="bg-white rounded-lg p-3 mb-3 border-2 border-blue-200">
                          <p className="text-xs text-gray-600 mb-2 text-center">⏱️ Time Remaining</p>
                          <div className="grid grid-cols-4 gap-2">
                            <div className="text-center">
                              <div className="bg-blue-600 text-white rounded-lg py-2 px-1">
                                <div className="text-xl font-bold">{timeLeft.days}</div>
                              </div>
                              <div className="text-xs text-gray-600 mt-1">Days</div>
                            </div>
                            <div className="text-center">
                              <div className="bg-blue-600 text-white rounded-lg py-2 px-1">
                                <div className="text-xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                              </div>
                              <div className="text-xs text-gray-600 mt-1">Hours</div>
                            </div>
                            <div className="text-center">
                              <div className="bg-blue-600 text-white rounded-lg py-2 px-1">
                                <div className="text-xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                              </div>
                              <div className="text-xs text-gray-600 mt-1">Mins</div>
                            </div>
                            <div className="text-center">
                              <div className="bg-blue-600 text-white rounded-lg py-2 px-1">
                                <div className="text-xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                              </div>
                              <div className="text-xs text-gray-600 mt-1">Secs</div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                          <div>
                            <p className="text-gray-600">Investment</p>
                            <p className="font-bold text-gray-900">${mining.investmentAmount}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Expected Profit</p>
                            <p className="font-bold text-green-600">${mining.profitAmount}</p>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-2">
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Mining Progress</span>
                            <span>{progress.toFixed(1)}%</span>
                          </div>
                          <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                            <div 
                              className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000 relative"
                              style={{ width: `${progress}%` }}
                            >
                              <div className="absolute inset-0 bg-white opacity-30 animate-pulse"></div>
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Completes: {new Date(mining.endDate).toLocaleString()}</span>
                          <span className="text-yellow-600 font-medium">+{mining.pointsAmount} points</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No active mining</p>
                  <Link href="/mining" className="text-primary-600 hover:text-primary-700 text-sm mt-2 inline-block">
                    Start Mining →
                  </Link>
                </div>
              )}
            </div>
          </motion.div>

          {/* Recent Purchases */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Recent Purchases</h3>
              <div className="flex gap-2">
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium">
                  {purchaseSummary.pending} Pending
                </span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                  {purchaseSummary.approved} Approved
                </span>
              </div>
            </div>
            <div className="p-6">
              {purchases.length > 0 ? (
                <div className="space-y-3">
                  {purchases.map((purchase) => (
                    <div key={purchase.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900">{purchase.planName}</h4>
                          <p className="text-sm text-gray-500">${purchase.investmentAmount}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          purchase.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          purchase.status === 'approved' ? 'bg-green-100 text-green-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {purchase.status === 'pending' && <ClockIcon className="h-3 w-3 inline mr-1" />}
                          {purchase.status === 'approved' && <CheckCircleIcon className="h-3 w-3 inline mr-1" />}
                          {purchase.status === 'rejected' && <XCircleIcon className="h-3 w-3 inline mr-1" />}
                          {purchase.status}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(purchase.createdAt).toLocaleDateString()}
                      </div>
                      {purchase.adminNote && (
                        <div className="mt-2 text-xs text-gray-600 bg-gray-50 p-2 rounded">
                          Note: {purchase.adminNote}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No purchases yet</p>
                  <Link href="/mining" className="text-primary-600 hover:text-primary-700 text-sm mt-2 inline-block">
                    Browse Mining Plans →
                  </Link>
                </div>
              )}
            </div>
          </motion.div>

          {/* Completed Mining */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Completed Mining</h3>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {miningSummary.completedMining} Completed
              </span>
            </div>
            <div className="p-6">
              {minings.filter(m => m.status === 'completed').length > 0 ? (
                <div className="space-y-4">
                  {minings.filter(m => m.status === 'completed').map((mining) => (
                    <div key={mining.id} className="flex items-center justify-between border-b border-gray-100 pb-3">
                      <div className="flex items-center">
                        <div className="bg-green-100 p-2 rounded-lg">
                          <CheckCircleIcon className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">{mining.planName}</p>
                          <p className="text-xs text-gray-500">Completed on {new Date(mining.endDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-green-600">+${mining.profitAmount}</p>
                        <p className="text-xs text-yellow-600">+{mining.pointsAmount} pts</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No completed mining yet</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Recent Withdrawals */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.25 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Recent Withdrawals</h3>
              <div className="flex gap-2">
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium">
                  {withdrawalSummary.pending} Pending
                </span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                  {withdrawalSummary.approved} Approved
                </span>
              </div>
            </div>
            <div className="p-6">
              {withdrawals.length > 0 ? (
                <div className="space-y-3">
                  {withdrawals.map((withdrawal) => (
                    <div key={withdrawal._id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900">${withdrawal.amount}</h4>
                          <p className="text-xs text-gray-500">{withdrawal.method}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          withdrawal.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          withdrawal.status === 'approved' ? 'bg-green-100 text-green-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {withdrawal.status === 'pending' && <ClockIcon className="h-3 w-3 inline mr-1" />}
                          {withdrawal.status === 'approved' && <CheckCircleIcon className="h-3 w-3 inline mr-1" />}
                          {withdrawal.status === 'rejected' && <XCircleIcon className="h-3 w-3 inline mr-1" />}
                          {withdrawal.status}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(withdrawal.createdAt).toLocaleDateString()}
                      </div>
                      {withdrawal.accountDetails && (
                        <div className="mt-2 text-xs text-gray-600 bg-gray-50 p-2 rounded">
                          Account: {withdrawal.accountDetails}
                        </div>
                      )}
                      {withdrawal.adminNote && (
                        <div className="mt-2 text-xs text-gray-600 bg-gray-50 p-2 rounded">
                          Note: {withdrawal.adminNote}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No withdrawals yet</p>
                  <Link href="/withdraw" className="text-primary-600 hover:text-primary-700 text-sm mt-2 inline-block">
                    Request Withdrawal →
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}