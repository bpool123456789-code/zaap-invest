import mongoose from 'mongoose'

const PurchaseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  planId: {
    type: Number,
    required: true,
  },
  planName: {
    type: String,
    required: true,
  },
  investmentAmount: {
    type: Number,
    required: true,
  },
  profitAmount: {
    type: Number,
    required: true,
  },
  pointsAmount: {
    type: Number,
    required: true,
  },
  roi: {
    type: Number,
    required: true,
  },
  paymentMethod: {
    type: String,
    enum: ['jazzcash', 'easypaisa', 'sadapay', 'nayapay', 'bank_transfer', 'other'],
    default: 'jazzcash',
  },
  transactionId: {
    type: String,
  },
  paymentProof: {
    type: String, // URL or base64 of uploaded image
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'cancelled'],
    default: 'pending',
  },
  adminNote: {
    type: String,
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  approvedAt: {
    type: Date,
  },
  rejectedAt: {
    type: Date,
  },
}, {
  timestamps: true,
})

// Index for faster queries
PurchaseSchema.index({ user: 1, status: 1 })
PurchaseSchema.index({ status: 1, createdAt: -1 })

export default mongoose.models.Purchase || mongoose.model('Purchase', PurchaseSchema)
