import mongoose from 'mongoose'

const TransactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['deposit', 'withdrawal', 'investment', 'earning', 'referral'],
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending',
  },
  description: {
    type: String,
  },
  reference: {
    type: String,
  },
}, {
  timestamps: true,
})

export default mongoose.models.Transaction || mongoose.model('Transaction', TransactionSchema)