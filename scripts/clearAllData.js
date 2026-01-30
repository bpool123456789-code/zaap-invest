const mongoose = require('mongoose')
require('dotenv').config({ path: '.env.local' })

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI not found in .env.local')
  process.exit(1)
}

// Define schemas
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  balance: Number,
  points: Number,
  createdAt: Date
})

const purchaseSchema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  planId: String,
  planName: String,
  investmentAmount: Number,
  profitAmount: Number,
  pointsAmount: Number,
  roi: Number,
  paymentMethod: String,
  transactionId: String,
  paymentProof: String,
  status: String,
  adminNote: String,
  createdAt: Date,
  approvedAt: Date,
  rejectedAt: Date
})

const miningSchema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  planId: String,
  planName: String,
  investmentAmount: Number,
  profitAmount: Number,
  pointsAmount: Number,
  roi: Number,
  duration: Number,
  status: String,
  startDate: Date,
  endDate: Date,
  completedAt: Date,
  createdAt: Date
})

const withdrawalSchema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  amount: Number,
  method: String,
  accountDetails: String,
  accountName: String,
  status: String,
  adminNote: String,
  createdAt: Date,
  processedAt: Date
})

const User = mongoose.models.User || mongoose.model('User', userSchema)
const Purchase = mongoose.models.Purchase || mongoose.model('Purchase', purchaseSchema)
const Mining = mongoose.models.Mining || mongoose.model('Mining', miningSchema)
const Withdrawal = mongoose.models.Withdrawal || mongoose.model('Withdrawal', withdrawalSchema)

async function clearAllData() {
  try {
    console.log('🔌 Connecting to MongoDB...')
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB\n')

    // Get counts before deletion
    const totalUsers = await User.countDocuments()
    const adminUsers = await User.countDocuments({ role: 'admin' })
    const regularUsers = totalUsers - adminUsers
    const totalPurchases = await Purchase.countDocuments()
    const totalMining = await Mining.countDocuments()
    const totalWithdrawals = await Withdrawal.countDocuments()

    console.log('📊 Current Database Status:')
    console.log(`   Total Users: ${totalUsers} (${adminUsers} admin, ${regularUsers} regular)`)
    console.log(`   Total Purchases: ${totalPurchases}`)
    console.log(`   Total Mining: ${totalMining}`)
    console.log(`   Total Withdrawals: ${totalWithdrawals}\n`)

    if (regularUsers === 0 && totalPurchases === 0 && totalMining === 0 && totalWithdrawals === 0) {
      console.log('✨ Database is already clean! Nothing to delete.')
      await mongoose.connection.close()
      return
    }

    console.log('🗑️  Starting cleanup...\n')

    // Delete all regular users (keep admins)
    const deletedUsers = await User.deleteMany({ role: { $ne: 'admin' } })
    console.log(`✅ Deleted ${deletedUsers.deletedCount} regular users (kept admins)`)

    // Delete all purchases
    const deletedPurchases = await Purchase.deleteMany({})
    console.log(`✅ Deleted ${deletedPurchases.deletedCount} purchases`)

    // Delete all mining records
    const deletedMining = await Mining.deleteMany({})
    console.log(`✅ Deleted ${deletedMining.deletedCount} mining records`)

    // Delete all withdrawals
    const deletedWithdrawals = await Withdrawal.deleteMany({})
    console.log(`✅ Deleted ${deletedWithdrawals.deletedCount} withdrawals`)

    console.log('\n📊 Final Database Status:')
    const remainingUsers = await User.countDocuments()
    const remainingAdmins = await User.countDocuments({ role: 'admin' })
    console.log(`   Remaining Users: ${remainingUsers} (${remainingAdmins} admin)`)
    console.log(`   Remaining Purchases: ${await Purchase.countDocuments()}`)
    console.log(`   Remaining Mining: ${await Mining.countDocuments()}`)
    console.log(`   Remaining Withdrawals: ${await Withdrawal.countDocuments()}`)

    console.log('\n✨ Database cleanup completed successfully!')
    console.log('🎉 Your database is now fresh and ready!')

    await mongoose.connection.close()
    console.log('\n🔌 Disconnected from MongoDB')
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

clearAllData()
