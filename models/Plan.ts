import mongoose from 'mongoose'

const PlanSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  minAmount: {
    type: Number,
    required: true,
  },
  maxAmount: {
    type: Number,
    required: true,
  },
  dailyReturn: {
    type: Number,
    required: true, // percentage
  },
  duration: {
    type: Number,
    required: true, // days
  },
  description: {
    type: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
})

export default mongoose.models.Plan || mongoose.model('Plan', PlanSchema)