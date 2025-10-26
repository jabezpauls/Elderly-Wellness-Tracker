const mongoose = require('mongoose');

const exercisePlanSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  difficulty: {
    type: String,
    enum: ['Low', 'Low-Moderate', 'Moderate', 'Moderate-High', 'High'],
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  mobilityLevel: {
    type: String,
    enum: ['Low', 'Low to Moderate', 'Moderate', 'Moderate to High', 'High'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  exercises: [{
    name: String,
    duration: String,
    reps: String,
    instructions: String,
    benefits: [String]
  }],
  safetyTips: [String],
  caloriesBurned: {
    type: Number,
    default: 0
  },
  equipment: [String],
  suitableFor: [{
    type: String,
    enum: ['Diabetes Type 1', 'Diabetes Type 2', 'Hypertension', 'Heart Disease', 
           'Arthritis', 'Osteoporosis', 'General']
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ExercisePlan', exercisePlanSchema);