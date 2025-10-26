const mongoose = require('mongoose');

const healthCheckInSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now,
    required: true
  },
  bloodSugar: {
    type: Number,
    min: 0
  },
  bloodPressure: {
    systolic: {
      type: Number,
      min: 0
    },
    diastolic: {
      type: Number,
      min: 0
    }
  },
  weight: {
    type: Number,
    min: 0
  },
  heartRate: {
    type: Number,
    min: 0
  },
  mood: {
    type: String,
    enum: ['Great', 'Good', 'Fair', 'Poor', 'Very Poor']
  },
  energyLevel: {
    type: Number,
    min: 1,
    max: 10
  },
  sleepHours: {
    type: Number,
    min: 0,
    max: 24
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
healthCheckInSchema.index({ user: 1, date: -1 });

module.exports = mongoose.model('HealthCheckIn', healthCheckInSchema);