// Script to test user login
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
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
const JWT_SECRET = envVars.JWT_SECRET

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

async function testLogin() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB\n')

    // Test credentials
    const credentials = {
      email: 'test@example.com',
      password: 'test123456'
    }

    console.log('🔐 Testing Login Process...')
    console.log('-----------------------------------')
    console.log('Email:', credentials.email)
    console.log('Password:', credentials.password)
    console.log('-----------------------------------\n')

    // Find user by email
    console.log('🔍 Looking for user...')
    const user = await User.findOne({ email: credentials.email })
    
    if (!user) {
      console.log('❌ User not found!')
      console.log('Please run: node scripts/testRegistration.js first')
      process.exit(1)
    }
    console.log('✅ User found:', user.name, '\n')

    // Check password
    console.log('🔐 Verifying password...')
    const isPasswordValid = await bcrypt.compare(credentials.password, user.password)
    
    if (!isPasswordValid) {
      console.log('❌ Invalid password!')
      process.exit(1)
    }
    console.log('✅ Password is correct\n')

    // Check if user is active
    console.log('🔍 Checking account status...')
    if (!user.isActive) {
      console.log('❌ Account is deactivated!')
      process.exit(1)
    }
    console.log('✅ Account is active\n')

    // Generate JWT token
    console.log('🎫 Generating JWT token...')
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    )
    console.log('✅ Token generated\n')

    // Verify token
    console.log('🔍 Verifying token...')
    const decoded = jwt.verify(token, JWT_SECRET)
    console.log('✅ Token is valid\n')

    // Display login success
    console.log('📊 LOGIN SUCCESSFUL')
    console.log('===================================')
    console.log('User ID:', user._id)
    console.log('Name:', user.name)
    console.log('Email:', user.email)
    console.log('Role:', user.role)
    console.log('Balance:', user.balance)
    console.log('Points:', user.points)
    console.log('===================================\n')

    console.log('🎫 JWT TOKEN')
    console.log('===================================')
    console.log(token)
    console.log('===================================\n')

    console.log('📝 Token Payload:')
    console.log('-----------------------------------')
    console.log('User ID:', decoded.userId)
    console.log('Email:', decoded.email)
    console.log('Expires:', new Date(decoded.exp * 1000).toLocaleString())
    console.log('-----------------------------------\n')

    console.log('✅ ALL TESTS PASSED!')
    console.log('\n🎉 Login process is working correctly!')
    console.log('\nYou can use this token for API requests:')
    console.log('Authorization: Bearer ' + token.substring(0, 50) + '...')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

testLogin()
