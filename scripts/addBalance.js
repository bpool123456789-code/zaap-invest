// Script to add balance to a user for testing
const mongoose = require('mongoose')
const fs = require('fs')
const path = require('path')

// Read .env.local file
const envPath = path.join(__dirname, '..', '.env.local')
const envContent = fs.readFileSync(envPath, 'utf8')
const envVars = {}

envContent.split('\n').forEach(line => {
  const [key, ...valueParts] = line.split('=')
  if (key && valueParts.length > 0) {
    envVars[key.trim()] = valueParts.join('=').trim()
  }
})

const MONGODB_URI = envVars.MONGODB_URI

const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  name: String,
  balance: Number,
  totalEarnings: Number,
  points: Number,
  isActive: Boolean,
  role: String,
}, {
  timestamps: true,
})

const User = mongoose.models.User || mongoose.model('User', UserSchema)

async function addBalance() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB\n')

    // Get email from command line or use default
    const email = process.argv[2] || 'test@example.com'
    const amountToAdd = parseFloat(process.argv[3]) || 100

    console.log('Adding balance to user:', email)
    console.log('Amount to add: $' + amountToAdd + '\n')

    // Find user
    const user = await User.findOne({ email })
    if (!user) {
      console.log('❌ User not found!')
      console.log('Available users:')
      const users = await User.find().select('email name role')
      users.forEach(u => {
        console.log(`  - ${u.email} (${u.name}) [${u.role}]`)
      })
      process.exit(1)
    }

    console.log('✅ User found:', user.name)
    console.log('Current balance: $' + (user.balance || 0))

    // Add balance
    user.balance = (user.balance || 0) + amountToAdd
    await user.save()

    console.log('New balance: $' + user.balance)
    console.log('\n✅ Balance added successfully!')
    console.log('\nYou can now:')
    console.log('- Make purchases')
    console.log('- Withdraw funds')
    console.log('- Start mining')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

console.log('💰 Add Balance to User\n')
console.log('Usage: node scripts/addBalance.js [email] [amount]')
console.log('Example: node scripts/addBalance.js test@example.com 100\n')

addBalance()
