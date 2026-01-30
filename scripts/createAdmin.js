// Script to create an admin user
// Run with: node scripts/createAdmin.js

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

async function createAdmin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB')

    // Admin credentials
    const adminEmail = 'admin@zaap123'
    const adminPassword = 'admin123456' // Change this to a secure password
    const adminName = 'Zaap Admin'

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail })
    if (existingAdmin) {
      console.log('Admin user already exists!')
      console.log('Email:', adminEmail)
      process.exit(0)
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(adminPassword, 12)

    // Create admin user
    const admin = await User.create({
      email: adminEmail,
      password: hashedPassword,
      name: adminName,
      balance: 0,
      totalEarnings: 0,
      points: 0,
      isActive: true,
      role: 'admin',
    })

    console.log('✅ Admin user created successfully!')
    console.log('-----------------------------------')
    console.log('Email:', adminEmail)
    console.log('Password:', adminPassword)
    console.log('-----------------------------------')
    console.log('⚠️  Please change the password after first login!')

    process.exit(0)
  } catch (error) {
    console.error('Error creating admin:', error)
    process.exit(1)
  }
}

createAdmin()
