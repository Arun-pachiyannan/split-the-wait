const express = require('express');
const router = express.Router();
const RideRequest = require('../models/RideRequest');
const Ride = require('../models/Ride');
const { protect } = require('../middleware/auth');

// GET /api/requests/ride/:rideId — all requests for a ride (rider view)
router.get('/ride/:rideId', protect, async (req, res) => {
  try {
    const requests = await RideRequest.find({ ride: req.params.rideId })
      .populate('passenger', 'name phone avatar rating aadhaarVerified');
    res.json({ success: true, data: requests });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/requests/my — current user's requests
router.get('/my', protect, async (req, res) => {
  try {
    const requests = await RideRequest.find({ passenger: req.user._id })
      .populate({ path: 'ride', populate: { path: 'rider', select: 'name phone avatar rating aadhaarVerified bikeModel upiId' } });
    res.json({ success: true, data: requests });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/requests — passenger requests a ride
router.post('/', protect, async (req, res) => {
  try {
    const { rideId, message } = req.body;
    const ride = await Ride.findById(rideId);
    if (!ride || ride.status !== 'active') {
      return res.status(400).json({ success: false, message: 'Ride not available.' });
    }
    if (ride.rider.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot request your own ride.' });
    }
    const request = await RideRequest.create({
      ride: rideId,
      passenger: req.user._id,
      message,
    });
    await request.populate('passenger', 'name phone avatar rating');
    res.status(201).json({ success: true, data: request });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'You already requested this ride.' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/requests/:id — accept/reject/mark paid
router.patch('/:id', protect, async (req, res) => {
  try {
    const request = await RideRequest.findById(req.params.id).populate('ride');
    if (!request) return res.status(404).json({ success: false, message: 'Request not found.' });

    const { status, paymentMethod, amountPaid } = req.body;

    // Accept/reject: only the rider can do this
    if (['accepted', 'rejected'].includes(status)) {
      if (request.ride.rider.toString() !== req.user._id.toString()) {
        return res.status(403).json({ success: false, message: 'Only the rider can accept/reject.' });
      }
      request.status = status;
      if (status === 'accepted') {
        // Add passenger to ride
        await Ride.findByIdAndUpdate(request.ride._id, {
          $addToSet: { passengers: request.passenger },
        });
      }
    }

    // Mark paid: only the passenger can do this
    if (status === 'paid') {
      if (request.passenger.toString() !== req.user._id.toString()) {
        return res.status(403).json({ success: false, message: 'Only the passenger can mark as paid.' });
      }
      request.status = 'paid';
      request.paymentMethod = paymentMethod || '';
      request.amountPaid = amountPaid || 0;
    }

    await request.save();
    res.json({ success: true, data: request });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
