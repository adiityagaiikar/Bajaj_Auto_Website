import Scooter from '../models/Scooter.model.js';

// @desc    Get all scooters
// @route   GET /api/scooters
// @access  Public
export const getScooters = async (req, res) => {
  try {
    const {
      type,
      minPrice,
      maxPrice,
      category,
      search,
      sort = 'name',
      page = 1,
      limit = 12,
    } = req.query;

    const query = { isActive: true };

    if (type) query.type = type;
    if (category) query.category = category;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const sortOptions = {
      name: 'name',
      price: 'price',
      'price-desc': '-price',
      newest: '-createdAt',
    };

    const scooters = await Scooter.find(query)
      .sort(sortOptions[sort] || 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Scooter.countDocuments(query);

    res.json({
      success: true,
      data: {
        scooters,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single scooter
// @route   GET /api/scooters/:slug
// @access  Public
export const getScooter = async (req, res) => {
  try {
    const scooter = await Scooter.findOne({
      slug: req.params.slug,
      isActive: true,
    });

    if (!scooter) {
      return res.status(404).json({
        success: false,
        message: 'Scooter not found',
      });
    }

    res.json({
      success: true,
      data: scooter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get scooters by type
// @route   GET /api/scooters/type/:type
// @access  Public
export const getScootersByType = async (req, res) => {
  try {
    const { type } = req.params;
    const scooters = await Scooter.find({
      type,
      isActive: true,
    }).select('-__v');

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

