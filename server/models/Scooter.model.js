import mongoose from 'mongoose';

const scooterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Scooter name is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  model: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['petrol', 'electric'],
    required: true,
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price must be positive'],
  },
  images: [{
    url: String,
    public_id: String,
  }],
  description: {
    type: String,
    required: true,
  },
  specifications: {
    engine: String,
    power: String,
    torque: String,
    mileage: String,
    fuelCapacity: String,
    batteryCapacity: String,
    chargingTime: String,
    range: String,
    topSpeed: String,
    weight: String,
    dimensions: String,
    colors: [String],
  },
  features: [String],
  inStock: {
    type: Boolean,
    default: true,
  },
  stockQuantity: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  category: {
    type: String,
    enum: ['scooter', 'motorcycle'],
    default: 'scooter',
  },
  offers: [{
    title: String,
    description: String,
    discount: Number,
    validTill: Date,
  }],
}, {
  timestamps: true,
});

// Generate slug before saving
scooterSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
  }
  next();
});

const Scooter = mongoose.model('Scooter', scooterSchema);

export default Scooter;

