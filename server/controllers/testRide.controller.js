import TestRide from '../models/TestRide.model.js';
import { sendTestRideConfirmation } from '../utils/sendEmail.js';

// @desc    Book test ride
// @route   POST /api/test-rides
// @access  Private
export const bookTestRide = async (req, res) => {
  try {
    const { scooterId, date, time, notes } = req.body;

    const testRide = await TestRide.create({
      user: req.user._id,
      scooter: scooterId,
      date,
      time,
      notes,
      status: 'pending',
    });

    const populatedRide = await TestRide.findById(testRide._id)
      .populate('scooter', 'name images')
      .populate('user', 'name email phone');

    // Send confirmation email
    await sendTestRideConfirmation(req.user.email, populatedRide);

    res.status(201).json({
      success: true,
      message: 'Test ride booked successfully',
      data: populatedRide,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get user test rides
// @route   GET /api/test-rides/my-rides
// @access  Private
export const getMyTestRides = async (req, res) => {
  try {
    const testRides = await TestRide.find({ user: req.user._id })
      .populate('scooter', 'name images')
      .sort('-createdAt');

    res.json({
      success: true,
      data: testRides,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single test ride
// @route   GET /api/test-rides/:id
// @access  Private
export const getTestRide = async (req, res) => {
  try {
    const testRide = await TestRide.findById(req.params.id)
      .populate('scooter')
      .populate('user', 'name email phone');

    if (!testRide) {
      return res.status(404).json({
        success: false,
        message: 'Test ride not found',
      });
    }

    if (testRide.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    res.json({
      success: true,
      data: testRide,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

