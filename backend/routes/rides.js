const express = require('express');
const router = express.Router();
const Ride = require('../models/Ride');
const RideRequest = require('../models/RideRequest');
const { protect } = require('../middleware/auth');

// GET /api/rides — list active rides (optional ?from=&to= filter)
router.get('/', protect, async (req, res) => {
  try {
    const filter = { status: 'active' };
    if (req.query.from) filter.from = new RegExp(req.query.from, 'i');
    if (req.query.to) filter.to = new RegExp(req.query.to, 'i');
    const rides = await Ride.find(filter)
      .populate('rider', 'name phone aadhaarVerified bikeModel rating avatar')
      .sort({ departureTime: 1 });
    res.json({ success: true, count: rides.length, data: rides });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/rides/:id — get single ride
router.get('/:id', protect, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id)
      .populate('rider', 'name phone aadhaarVerified bikeModel rating avatar upiId')
      .populate('passengers', 'name phone avatar');
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found.' });
    res.json({ success: true, data: ride });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/rides — create ride
router.post('/', protect, async (req, res) => {
  try {
    const { from, to, departureTime, seats, petrolCost, notes } = req.body;
    const ride = await Ride.create({
      rider: req.user._id,
      from, to, departureTime, seats, petrolCost, notes,
    });
    await ride.populate('rider', 'name phone aadhaarVerified bikeModel rating');
    res.status(201).json({ success: true, data: ride });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/rides/:id/status — update status
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found.' });
    if (ride.rider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    ride.status = req.body.status;
    await ride.save();
    res.json({ success: true, data: ride });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/rides/:id — soft-cancel
router.delete('/:id', protect, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found.' });
    if (ride.rider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    ride.status = 'cancelled';
    await ride.save();
    res.json({ success: true, message: 'Ride cancelled.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
