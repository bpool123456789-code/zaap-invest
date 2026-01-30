// Script to check admin user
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

async function checkAdmin() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB\n')

    // Find admin user
    const admin = await User.findOne({ email: 'admin@zaap123' })
    
    if (!admin) {
      console.log('❌ Admin user not found!')
      console.log('Run: npm run create-admin')
      process.exit(1)
    }

    console.log('✅ Admin user found!')
    console.log('-----------------------------------')
    console.log('Email:', admin.email)
    console.log('Name:', admin.name)
    console.log('Role:', admin.role)
    console.log('Active:', admin.isActive)
    console.log('-----------------------------------\n')

    // Test password
    const testPassword = 'admin123456'
    const isMatch = await bcrypt.compare(testPassword, admin.password)
    
    if (isMatch) {
      console.log('✅ Password verification: SUCCESS')
      console.log('Password "admin123456" is correct!')
    } else {
      console.log('❌ Password verification: FAILED')
      console.log('The password "admin123456" does not match!')
      console.log('\nTrying to reset password...')
      
      const newHashedPassword = await bcrypt.hash('admin123456', 12)
      await User.findByIdAndUpdate(admin._id, { password: newHashedPassword })
      console.log('✅ Password has been reset to: admin123456')
    }

    process.exit(0)
  } catch (error) {
    console.error('Error:', error)
    process.exit(1)
  }
}

checkAdmin()
