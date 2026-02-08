import User from '../models/User.model.js';
import Scooter from '../models/Scooter.model.js';

// @desc    Get user profile
// @route   GET /api/user/profile
// @access  Private
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password -refreshToken')
      .populate('wishlist');

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/user/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, address },
      { new: true, runValidators: true }
    ).select('-password -refreshToken');

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Add to wishlist
// @route   POST /api/user/wishlist/:scooterId
// @access  Private
export const addToWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const scooterId = req.params.scooterId;

    if (user.wishlist.includes(scooterId)) {
      return res.status(400).json({
        success: false,
        message: 'Scooter already in wishlist',
      });
    }

    user.wishlist.push(scooterId);
    await user.save();

    const updatedUser = await User.findById(req.user._id).populate('wishlist');

    res.json({
      success: true,
      message: 'Added to wishlist',
      data: updatedUser.wishlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Remove from wishlist
// @route   DELETE /api/user/wishlist/:scooterId
// @access  Private
export const removeFromWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const scooterId = req.params.scooterId;

    user.wishlist = user.wishlist.filter(
      id => id.toString() !== scooterId
    );
    await user.save();

    const updatedUser = await User.findById(req.user._id).populate('wishlist');

    res.json({
      success: true,
      message: 'Removed from wishlist',
      data: updatedUser.wishlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get wishlist
// @route   GET /api/user/wishlist
// @access  Private
export const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('wishlist');
    res.json({
      success: true,
      data: user.wishlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

