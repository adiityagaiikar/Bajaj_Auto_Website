import mongoose from 'mongoose';

const testRideSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  scooter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scooter',
    required: true,
  },
  date: {
    type: Date,
    required: [true, 'Test ride date is required'],
  },
  time: {
    type: String,
    required: [true, 'Test ride time is required'],
  },
  location: {
    type: String,
    default: 'Ramani Bajaj, Gondia, Maharashtra',
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'completed', 'cancelled'],
    default: 'pending',
  },
  notes: String,
  adminNotes: String,
}, {
  timestamps: true,
});

const TestRide = mongoose.model('TestRide', testRideSchema);

export default TestRide;

