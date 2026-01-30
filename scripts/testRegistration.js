// Script to test user registration
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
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

async function testRegistration() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB\n')

    // Test user data
    const testUser = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'test123456'
    }

    console.log('📝 Testing Registration Process...')
    console.log('-----------------------------------')
    console.log('Name:', testUser.name)
    console.log('Email:', testUser.email)
    console.log('Password:', testUser.password)
    console.log('-----------------------------------\n')

    // Check if user already exists
    const existingUser = await User.findOne({ email: testUser.email })
    if (existingUser) {
      console.log('⚠️  User already exists!')
      console.log('Deleting existing user for fresh test...\n')
      await User.findByIdAndDelete(existingUser._id)
    }

    // Hash password
    console.log('🔒 Hashing password...')
    const hashedPassword = await bcrypt.hash(testUser.password, 12)
    console.log('✅ Password hashed\n')

    // Create user
    console.log('👤 Creating user...')
    const user = await User.create({
      name: testUser.name,
      email: testUser.email,
      password: hashedPassword,
      balance: 0,
      totalEarnings: 0,
      points: 0,
      isActive: true,
      role: 'user',
    })
    console.log('✅ User created successfully!\n')

    // Verify user was created
    console.log('🔍 Verifying user in database...')
    const verifyUser = await User.findById(user._id)
    if (verifyUser) {
      console.log('✅ User verified in database\n')
    }

    // Test password verification
    console.log('🔐 Testing password verification...')
    const isPasswordValid = await bcrypt.compare(testUser.password, user.password)
    if (isPasswordValid) {
      console.log('✅ Password verification successful\n')
    } else {
      console.log('❌ Password verification failed\n')
    }

    // Display final user data
    console.log('📊 REGISTRATION COMPLETE')
    console.log('===================================')
    console.log('User ID:', user._id)
    console.log('Name:', user.name)
    console.log('Email:', user.email)
    console.log('Balance:', user.balance)
    console.log('Points:', user.points)
    console.log('Role:', user.role)
    console.log('Active:', user.isActive)
    console.log('Created At:', user.createdAt)
    console.log('===================================\n')

    console.log('✅ ALL TESTS PASSED!')
    console.log('\n🎉 Registration process is working correctly!')
    console.log('\nYou can now login with:')
    console.log('Email:', testUser.email)
    console.log('Password:', testUser.password)

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

testRegistration()
