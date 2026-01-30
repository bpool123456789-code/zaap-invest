'use client'

import { motion } from 'framer-motion'
import { CheckIcon, SparklesIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import miningPlansData from '@/data/miningPlans.json'

export default function MiningPlans() {
  const router = useRouter()

  const getColorClasses = (color: string, popular: boolean) => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        border: popular ? 'border-blue-500' : 'border-blue-200',
        button: 'bg-blue-600 hover:bg-blue-700',
        text: 'text-blue-600',
        badge: 'bg-blue-100 text-blue-800'
      },
      purple: {
        bg: 'bg-purple-50',
        border: popular ? 'border-purple-500' : 'border-purple-200',
        button: 'bg-purple-600 hover:bg-purple-700',
        text: 'text-purple-600',
        badge: 'bg-purple-100 text-purple-800'
      },
      gold: {
        bg: 'bg-yellow-50',
        border: popular ? 'border-yellow-500' : 'border-yellow-200',
        button: 'bg-yellow-600 hover:bg-yellow-700',
        text: 'text-yellow-600',
        badge: 'bg-yellow-100 text-yellow-800'
      }
    }
    return colors[color as keyof typeof colors]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50">
      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5" />
          <span className="font-medium">Back</span>
        </button>
      </div>

      {/* Plans Grid */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="space-y-8">
          {miningPlansData.plans.map((plan, index) => {
            const colorClasses = getColorClasses(plan.color, plan.popular || false)
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl shadow-xl border-2 ${colorClasses.border} ${
                  plan.popular ? 'ring-4 ring-purple-500 ring-opacity-50' : ''
                } transition-all duration-300 hover:shadow-2xl`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg">
                      <SparklesIcon className="h-4 w-4" />
                      MOST POPULAR
                    </span>
                  </div>
                )}

                {/* Duration Badge - Top Right Corner */}
                <div className="absolute top-4 right-4 bg-gray-900 text-white px-4 py-2 rounded-full shadow-lg z-10">
                  <span className="text-sm font-bold">{plan.duration} Days</span>
                </div>

                <div className={`${colorClasses.bg} p-6 pt-8 rounded-t-2xl`}>
                  <div className="text-center pr-24">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-sm text-gray-600">{plan.description}</p>
                  </div>
                </div>

                <div className="p-6">
                  {/* Investment Options */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Investment Options</h4>
                    <div className="space-y-3">
                      {plan.investments.map((inv: any, idx: number) => (
                        <Link 
                          key={idx}
                          href={`/purchase/${plan.id}/${inv.amount}`}
                          className="block bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border-2 border-gray-200 hover:border-primary-500 transition-all cursor-pointer hover:shadow-lg group"
                        >
                          <div className="flex justify-between items-center mb-3">
                            <div>
                              <span className="text-gray-900 font-bold text-xl">${inv.amount}</span>
                              <span className="text-green-600 text-sm ml-2">Rs {(inv.amount * 290).toLocaleString()}</span>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                            <div>
                              <span className="text-gray-600">Profit:</span>
                              <span className="text-green-600 font-bold ml-1">${inv.profit}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Points:</span>
                              <span className="text-yellow-600 font-bold ml-1">{inv.points.toLocaleString()}</span>
                            </div>
                          </div>
                          {/* Highlighted Purchase Button */}
                          <div className="bg-gradient-to-r from-primary-600 to-purple-600 hover:from-primary-700 hover:to-purple-700 text-white text-center py-3 rounded-lg font-bold text-sm shadow-lg group-hover:shadow-xl transition-all">
                            Purchase Now →
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mt-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Features</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature: string, featureIndex: number) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <CheckIcon className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-700"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              How Mining Works
            </h2>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Simple, transparent, and profitable. Start earning in just 3 steps.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Choose Plan</h3>
              <p className="text-gray-400 text-sm">
                Select from Starter, Pro, or Elite mining plans
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-600 to-purple-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Invest Amount</h3>
              <p className="text-gray-400 text-sm">
                Pick your investment from available options
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-green-600 to-green-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Mine for 7 Days</h3>
              <p className="text-gray-400 text-sm">
                Your mining runs automatically for one week
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Get Profits</h3>
              <p className="text-gray-400 text-sm">
                Receive dollars + points after completion
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
