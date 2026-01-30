require('dotenv').config({ path: '.env.local' })
const mongoose = require('mongoose')

const MiningSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  planId: { type: String, required: true },
  planName: { type: String, required: true },
  investmentAmount: { type: Number, required: true },
  profitAmount: { type: Number, required: true },
  pointsAmount: { type: Number, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  status: { type: String, enum: ['active', 'completed'], default: 'active' },
  profitPaid: { type: Boolean, default: false },
  paidAt: { type: Date },
}, { timestamps: true })

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  balance: { type: Number, default: 0 },
  totalEarnings: { type: Number, default: 0 },
  points: { type: Number, default: 0 },
}, { timestamps: true })

const Mining = mongoose.models.Mining || mongoose.model('Mining', MiningSchema)
const User = mongoose.models.User || mongoose.model('User', UserSchema)

async function completeMining() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    const email = process.argv[2]
    if (!email) {
      console.log('Usage: node scripts/completeMining.js <email>')
      process.exit(1)
    }

    const user = await User.findOne({ email })
    if (!user) {
      console.log('❌ User not found')
      process.exit(1)
    }

    console.log(`\n👤 User: ${user.name} (${user.email})`)
    console.log(`💰 Current Balance: $${user.balance}`)
    console.log(`📊 Total Earnings: $${user.totalEarnings}`)
    console.log(`⭐ Points: ${user.points}`)

    // Find first active mining
    const mining = await Mining.findOne({
      user: user._id,
      status: 'active',
      profitPaid: false,
    }).sort({ createdAt: 1 })

    if (!mining) {
      console.log('\n❌ No active mining found to complete')
      process.exit(1)
    }

    console.log(`\n⛏️ Completing Mining:`)
    console.log(`   Plan: ${mining.planName}`)
    console.log(`   Investment: $${mining.investmentAmount}`)
    console.log(`   Profit: $${mining.profitAmount}`)
    console.log(`   Points: ${mining.pointsAmount}`)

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

    console.log(`\n✅ Mining Completed!`)
    console.log(`\n💰 Updated Balance: $${user.balance}`)
    console.log(`📊 Updated Earnings: $${user.totalEarnings}`)
    console.log(`⭐ Updated Points: ${user.points}`)

    await mongoose.connection.close()
    console.log('\n✅ Done')
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

completeMining()
