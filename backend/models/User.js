const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Personal Information
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false
  },
  age: {
    type: Number,
    required: [true, 'Age is required']
  },
  phone: {
    type: String,
    trim: true
  },
  
  // Health Information
  chronicConditions: [{
    type: String,
    enum: ['Diabetes Type 1', 'Diabetes Type 2', 'Hypertension', 'Heart Disease', 
           'Arthritis', 'Osteoporosis', 'Asthma', 'COPD', 'Kidney Disease', 'None']
  }],
  medications: {
    type: String,
    trim: true
  },
  allergies: {
    type: String,
    trim: true
  },
  mobilityLevel: {
    type: String,
    enum: ['Low', 'Moderate', 'High'],
    required: [true, 'Mobility level is required']
  },
  bmi: {
    type: Number
  },
  
  // Preferences
  dietaryPreferences: [{
    type: String,
    enum: ['Vegetarian', 'Vegan', 'Low Sodium', 'Low Sugar', 'Gluten Free', 'Dairy Free', 'No Restrictions']
  }],
  
  // Emergency Contact
  emergencyContact: {
    name: String,
    relationship: String,
    phone: String
  },
  
  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  role: {
    type: String,
    enum: ['user', 'caregiver', 'admin'],
    default: 'user'
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get public profile
userSchema.methods.getPublicProfile = function() {
  const userObject = this.toObject();
  delete userObject.password;
  return userObject;
};

module.exports = mongoose.model('User', userSchema);