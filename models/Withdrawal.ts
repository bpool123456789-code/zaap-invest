import mongoose from 'mongoose'

const WithdrawalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  paymentMethod: {
    type: String,
    enum: ['jazzcash', 'easypaisa', 'sadapay', 'nayapay', 'bank_transfer', 'other'],
    required: true,
  },
  accountDetails: {
    type: String,
    required: true, // Phone number or account number
  },
  accountName: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'cancelled'],
    default: 'pending',
  },
  adminNote: {
    type: String,
  },
  processedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  processedAt: {
    type: Date,
  },
}, {
  timestamps: true,
})

// Index for faster queries
WithdrawalSchema.index({ user: 1, status: 1 })
WithdrawalSchema.index({ status: 1, createdAt: -1 })

export default mongoose.models.Withdrawal || mongoose.model('Withdrawal', WithdrawalSchema)
