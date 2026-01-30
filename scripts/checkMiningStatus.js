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

async function checkMiningStatus() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    const email = process.argv[2]
    if (!email) {
      console.log('Usage: node scripts/checkMiningStatus.js <email>')
      process.exit(1)
    }

    const user = await User.findOne({ email })
    if (!user) {
      console.log('❌ User not found')
      process.exit(1)
    }

    console.log('\n📊 User Info:')
    console.log(`Email: ${user.email}`)
    console.log(`Balance: $${user.balance}`)
    console.log(`Total Earnings: $${user.totalEarnings}`)
    console.log(`Points: ${user.points}`)

    const minings = await Mining.find({ user: user._id }).sort({ createdAt: -1 })
    
    console.log(`\n⛏️ Total Mining Operations: ${minings.length}`)
    
    const now = new Date()
    
    console.log('\n🟢 Active Mining:')
    const activeMinings = minings.filter(m => m.status === 'active')
    if (activeMinings.length === 0) {
      console.log('  None')
    } else {
      activeMinings.forEach(m => {
        const timeLeft = m.endDate - now
        const isReady = timeLeft <= 0
        console.log(`  - ${m.planName}`)
        console.log(`    Investment: $${m.investmentAmount}`)
        console.log(`    Expected Profit: $${m.profitAmount}`)
        console.log(`    Points: ${m.pointsAmount}`)
        console.log(`    Started: ${m.startDate.toLocaleString()}`)
        console.log(`    Ends: ${m.endDate.toLocaleString()}`)
        console.log(`    Status: ${isReady ? '✅ READY TO COMPLETE' : `⏳ ${Math.ceil(timeLeft / 1000 / 60)} minutes left`}`)
        console.log(`    Profit Paid: ${m.profitPaid ? 'Yes' : 'No'}`)
      })
    }

    console.log('\n✅ Completed Mining:')
    const completedMinings = minings.filter(m => m.status === 'completed')
    if (completedMinings.length === 0) {
      console.log('  None')
    } else {
      completedMinings.forEach(m => {
        console.log(`  - ${m.planName}`)
        console.log(`    Profit: $${m.profitAmount}`)
        console.log(`    Points: ${m.pointsAmount}`)
        console.log(`    Completed: ${m.endDate.toLocaleString()}`)
        console.log(`    Paid: ${m.profitPaid ? 'Yes' : 'No'}`)
      })
    }

    // Check for ready-to-complete minings
    const readyToComplete = await Mining.find({
      user: user._id,
      status: 'active',
      endDate: { $lte: now },
      profitPaid: false,
    })

    if (readyToComplete.length > 0) {
      console.log(`\n🎉 ${readyToComplete.length} mining(s) ready to complete!`)
      console.log('Run this to complete them:')
      console.log('  curl -X POST http://localhost:3000/api/mining/complete')
    }

    await mongoose.connection.close()
    console.log('\n✅ Done')
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

checkMiningStatus()
