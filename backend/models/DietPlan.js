const mongoose = require('mongoose');

const dietPlanSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  mealType: {
    type: String,
    enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
    required: true
  },
  calories: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  items: [{
    name: String,
    portion: String,
    calories: Number
  }],
  nutrients: {
    protein: String,
    carbs: String,
    fiber: String,
    sugar: String,
    sodium: String,
    omega3: String
  },
  instructions: {
    type: String,
    required: true
  },
  safetyNotes: [String],
  suitableFor: [{
    type: String,
    enum: ['Diabetes Type 1', 'Diabetes Type 2', 'Hypertension', 'Heart Disease', 
           'Arthritis', 'Osteoporosis', 'General']
  }],
  dietaryTags: [{
    type: String,
    enum: ['Vegetarian', 'Vegan', 'Low Sodium', 'Low Sugar', 'Gluten Free', 'Dairy Free']
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('DietPlan', dietPlanSchema);