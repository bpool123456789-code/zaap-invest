'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { 
  ArrowRightIcon, 
  ChartBarIcon, 
  ShieldCheckIcon, 
  CurrencyDollarIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                Zaap
              </h1>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center space-x-3">
              <Link 
                href="/auth/login"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-gray-100"
              >
                Login
              </Link>
              <Link 
                href="/auth/register"
                className="bg-gradient-to-r from-primary-600 to-purple-600 hover:from-primary-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="sm:hidden py-4 space-y-2"
            >
              <Link 
                href="/auth/login"
                className="block text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link 
                href="/auth/register"
                className="block bg-gradient-to-r from-primary-600 to-purple-600 text-white px-3 py-2 rounded-lg text-sm font-medium text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-8 sm:pt-12 md:pt-20 pb-8 sm:pb-12 md:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-48 h-48 sm:w-72 sm:h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-48 h-48 sm:w-72 sm:h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-48 h-48 sm:w-72 sm:h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg mb-4 sm:mb-6 border border-green-100"
            >
              <span className="text-green-600 text-xs sm:text-sm font-semibold">✓ Trusted by 1000+ Investors</span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold text-gray-900 mb-3 sm:mb-4 md:mb-6 leading-tight px-2">
              Smart Investment
              <span className="bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 bg-clip-text text-transparent block mt-1 sm:mt-2">
                Made Simple
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 mb-5 sm:mb-6 md:mb-8 max-w-3xl mx-auto px-2 sm:px-4 leading-relaxed">
              Start your investment journey with our professional platform. 
              Earn daily returns with flexible plans designed for every investor.
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8 px-2">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center bg-white/60 backdrop-blur-sm rounded-xl px-4 py-2 sm:px-6 sm:py-3 shadow-md"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">$2.5M+</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Total Invested</div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-center bg-white/60 backdrop-blur-sm rounded-xl px-4 py-2 sm:px-6 sm:py-3 shadow-md"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">1000+</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Active Users</div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-center bg-white/60 backdrop-blur-sm rounded-xl px-4 py-2 sm:px-6 sm:py-3 shadow-md"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">98%</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Satisfaction</div>
              </motion.div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2 sm:px-4 max-w-md sm:max-w-none mx-auto">
              <Link 
                href="/auth/register"
                className="group bg-gradient-to-r from-primary-600 to-purple-600 hover:from-primary-700 hover:to-purple-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold flex items-center justify-center transition-all shadow-lg hover:shadow-2xl text-sm sm:text-base transform hover:scale-105 active:scale-95"
              >
                Start Investing
                <ArrowRightIcon className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/mining"
                className="group bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-300 hover:border-primary-400 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold transition-all shadow-md hover:shadow-lg text-sm sm:text-base active:scale-95"
              >
                ⛏️ View Mining Plans
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                Why Choose Zaap?
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Our platform combines security, transparency, and profitability with lifetime mining plans.
              </p>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group text-center p-6 sm:p-8 rounded-2xl hover:bg-gradient-to-br hover:from-primary-50 hover:to-purple-50 transition-all duration-300 border-2 border-transparent hover:border-primary-200 hover:shadow-xl"
            >
              <div className="bg-gradient-to-br from-primary-100 to-purple-100 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <ChartBarIcon className="h-7 w-7 sm:h-8 sm:w-8 text-primary-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                Lifetime Mining
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Start mining with our 7-day plans and earn consistent profits with lifetime access.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group text-center p-6 sm:p-8 rounded-2xl hover:bg-gradient-to-br hover:from-green-50 hover:to-emerald-50 transition-all duration-300 border-2 border-transparent hover:border-green-200 hover:shadow-xl"
            >
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <ShieldCheckIcon className="h-7 w-7 sm:h-8 sm:w-8 text-green-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                Secure Platform
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Your investments are protected with bank-level security and encryption.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group text-center p-6 sm:p-8 rounded-2xl hover:bg-gradient-to-br hover:from-yellow-50 hover:to-orange-50 transition-all duration-300 border-2 border-transparent hover:border-yellow-200 hover:shadow-xl sm:col-span-2 lg:col-span-1"
            >
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <CurrencyDollarIcon className="h-7 w-7 sm:h-8 sm:w-8 text-yellow-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                Dual Earnings
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Earn both dollars and points from mining. Use points for bonuses and rewards.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4 px-4">
              Ready to Start Your Investment Journey?
            </h2>
            <p className="text-primary-100 mb-6 sm:mb-8 text-sm sm:text-base md:text-lg px-4">
              Join thousands of investors who trust our platform for their financial growth.
            </p>
            <Link 
              href="/auth/register"
              className="bg-white hover:bg-gray-100 text-primary-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold inline-flex items-center transition-all shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              Create Account Now
              <ArrowRightIcon className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
            Zaap
          </h3>
          <p className="text-sm sm:text-base text-gray-400 mb-6 sm:mb-8 px-4">
            Professional investment platform for smart investors.
          </p>
          <div className="border-t border-gray-800 pt-6 sm:pt-8">
            <p className="text-gray-500 text-xs sm:text-sm">
              © 2024 Zaap. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}