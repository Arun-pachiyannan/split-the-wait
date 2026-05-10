const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    match: [/^[6-9]\d{9}$/, 'Enter a valid Indian mobile number'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false,
  },
  aadhaarVerified: { type: Boolean, default: false },
  helmetRequired: { type: Boolean, default: true },
  bikeModel: { type: String, default: '' },
  upiId: { type: String, default: '' },
  avatar: { type: String, default: '' },
  rating: { type: Number, default: 4.0, min: 1, max: 5 },
  totalRides: { type: Number, default: 0 },
  role: { type: String, enum: ['rider', 'passenger', 'both'], default: 'both' },
  emergencyContact: {
    name: { type: String, default: '' },
    phone: { type: String, default: '' },
  },
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
