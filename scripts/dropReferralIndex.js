// Script to drop the referralCode index from users collection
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

async function dropIndex() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB\n')

    const db = mongoose.connection.db
    const collection = db.collection('users')

    // List all indexes
    console.log('📋 Current indexes:')
    const indexes = await collection.indexes()
    indexes.forEach(index => {
      console.log(`  - ${index.name}:`, index.key)
    })
    console.log('')

    // Drop referralCode index if it exists
    try {
      await collection.dropIndex('referralCode_1')
      console.log('✅ Successfully dropped referralCode_1 index\n')
    } catch (error) {
      if (error.code === 27) {
        console.log('ℹ️  referralCode_1 index does not exist (already removed)\n')
      } else {
        throw error
      }
    }

    // List indexes after dropping
    console.log('📋 Indexes after cleanup:')
    const newIndexes = await collection.indexes()
    newIndexes.forEach(index => {
      console.log(`  - ${index.name}:`, index.key)
    })

    console.log('\n✅ Database cleanup complete!')
    console.log('You can now register users without referral code issues.')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

dropIndex()
