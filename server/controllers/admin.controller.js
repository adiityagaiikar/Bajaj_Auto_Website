import Scooter from '../models/Scooter.model.js';
import Order from '../models/Order.model.js';
import TestRide from '../models/TestRide.model.js';
import User from '../models/User.model.js';
import { upload } from '../config/cloudinary.js';

// @desc    Get dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalOrders = await Order.countDocuments();
    const totalTestRides = await TestRide.countDocuments();
    const totalScooters = await Scooter.countDocuments();

    const totalRevenue = await Order.aggregate([
      { $match: { paymentStatus: 'completed' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    const monthlySales = await Order.aggregate([
      { $match: { paymentStatus: 'completed' } },
      {
        $group: {
          _id: { $month: '$createdAt' },
          total: { $sum: '$totalAmount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const pendingTestRides = await TestRide.countDocuments({ status: 'pending' });
    const pendingOrders = await Order.countDocuments({ status: 'pending' });

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalOrders,
          totalTestRides,
          totalScooters,
          totalRevenue: totalRevenue[0]?.total || 0,
          pendingTestRides,
          pendingOrders,
        },
        monthlySales,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all scooters (admin)
// @route   GET /api/admin/scooters
// @access  Private/Admin
export const getAllScooters = async (req, res) => {
  try {
    const scooters = await Scooter.find().sort('-createdAt');
    res.json({
      success: true,
      data: scooters,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create scooter
// @route   POST /api/admin/scooters
// @access  Private/Admin
export const createScooter = async (req, res) => {
  try {
    const scooter = await Scooter.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Scooter created successfully',
      data: scooter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update scooter
// @route   PUT /api/admin/scooters/:id
// @access  Private/Admin
export const updateScooter = async (req, res) => {
  try {
    const scooter = await Scooter.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!scooter) {
      return res.status(404).json({
        success: false,
        message: 'Scooter not found',
      });
    }

    res.json({
      success: true,
      message: 'Scooter updated successfully',
      data: scooter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete scooter
// @route   DELETE /api/admin/scooters/:id
// @access  Private/Admin
export const deleteScooter = async (req, res) => {
  try {
    const scooter = await Scooter.findByIdAndDelete(req.params.id);

    if (!scooter) {
      return res.status(404).json({
        success: false,
        message: 'Scooter not found',
      });
    }

    res.json({
      success: true,
      message: 'Scooter deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Upload scooter images
// @route   POST /api/admin/scooters/:id/images
// @access  Private/Admin
export const uploadScooterImages = async (req, res) => {
  try {
    const scooter = await Scooter.findById(req.params.id);
    if (!scooter) {
      return res.status(404).json({
        success: false,
        message: 'Scooter not found',
      });
    }

    // Images are uploaded via multer middleware
    const images = req.files?.map(file => ({
      url: file.path,
      public_id: file.filename,
    })) || [];

    scooter.images = [...scooter.images, ...images];
    await scooter.save();

    res.json({
      success: true,
      message: 'Images uploaded successfully',
      data: scooter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all orders
// @route   GET /api/admin/orders
// @access  Private/Admin
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email phone')
      .populate('scooter', 'name images')
      .sort('-createdAt');

    res.json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update order status
// @route   PUT /api/admin/orders/:id
// @access  Private/Admin
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('user scooter');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({
      success: true,
      message: 'Order status updated',
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all test rides
// @route   GET /api/admin/test-rides
// @access  Private/Admin
export const getAllTestRides = async (req, res) => {
  try {
    const testRides = await TestRide.find()
      .populate('user', 'name email phone')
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

// @desc    Update test ride status
// @route   PUT /api/admin/test-rides/:id
// @access  Private/Admin
export const updateTestRideStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    const testRide = await TestRide.findByIdAndUpdate(
      req.params.id,
      { status, adminNotes },
      { new: true }
    ).populate('user scooter');

    if (!testRide) {
      return res.status(404).json({
        success: false,
        message: 'Test ride not found',
      });
    }

    res.json({
      success: true,
      message: 'Test ride status updated',
      data: testRide,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' })
      .select('-password -refreshToken')
      .sort('-createdAt');

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

