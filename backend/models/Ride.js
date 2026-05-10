const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
  rider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  from: {
    type: String,
    required: [true, 'Start location is required'],
    trim: true,
  },
  to: {
    type: String,
    required: [true, 'Destination is required'],
    trim: true,
  },
  departureTime: {
    type: Date,
    required: [true, 'Departure time is required'],
  },
  seats: {
    type: Number,
    required: true,
    min: 1,
    max: 2,
    default: 1,
  },
  petrolCost: {
    type: Number,
    required: [true, 'Petrol cost is required'],
    min: 0,
  },
  petrolShare: {
    type: Number,
  },
  status: {
    type: String,
    enum: ['active', 'full', 'completed', 'cancelled'],
    default: 'active',
  },
  passengers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  aadhaarRequired: { type: Boolean, default: true },
  helmetRequired: { type: Boolean, default: true },
  notes: { type: String, default: '' },
}, { timestamps: true });

// Auto-calculate petrol share before save
rideSchema.pre('save', function (next) {
  if (this.petrolCost && this.seats) {
    this.petrolShare = Math.round(this.petrolCost / (this.seats + 1));
  }
  next();
});

module.exports = mongoose.model('Ride', rideSchema);
