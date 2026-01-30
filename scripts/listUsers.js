require('dotenv').config({ path: '.env.local' })
const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  balance: { type: Number, default: 0 },
  totalEarnings: { type: Number, default: 0 },
  points: { type: Number, default: 0 },
}, { timestamps: true })

const User = mongoose.models.User || mongoose.model('User', UserSchema)

async function listUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    const users = await User.find({}).select('email name role balance totalEarnings points')
    
    console.log(`\n📋 Total Users: ${users.length}\n`)
    
    users.forEach(user => {
      console.log(`👤 ${user.name} (${user.role})`)
      console.log(`   Email: ${user.email}`)
      console.log(`   Balance: $${user.balance}`)
      console.log(`   Earnings: $${user.totalEarnings}`)
      console.log(`   Points: ${user.points}`)
      console.log('')
    })

    await mongoose.connection.close()
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

listUsers()
