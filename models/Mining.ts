import mongoose from 'mongoose'

const MiningSchema = new mongoose.Schema({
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
  duration: {
    type: Number,
    default: 7, // days
  },
  startDate: {
    type: Date,
    default: Date.now,
  },
  endDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'cancelled'],
    default: 'active',
  },
  profitPaid: {
    type: Boolean,
    default: false,
  },
  paidAt: {
    type: Date,
  },
}, {
  timestamps: true,
})

// Index for faster queries
MiningSchema.index({ user: 1, status: 1 })
MiningSchema.index({ endDate: 1, status: 1 })

export default mongoose.models.Mining || mongoose.model('Mining', MiningSchema)
