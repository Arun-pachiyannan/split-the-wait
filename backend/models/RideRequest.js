const mongoose = require('mongoose');

const rideRequestSchema = new mongoose.Schema({
  ride: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ride',
    required: true,
  },
  passenger: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected', 'paid', 'cancelled'],
    default: 'pending',
  },
  paymentMethod: {
    type: String,
    enum: ['gpay', 'phonepay', 'paytm', 'cash', ''],
    default: '',
  },
  amountPaid: { type: Number, default: 0 },
  message: { type: String, default: '' },
}, { timestamps: true });

// Prevent duplicate requests
rideRequestSchema.index({ ride: 1, passenger: 1 }, { unique: true });

module.exports = mongoose.model('RideRequest', rideRequestSchema);
