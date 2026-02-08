import express from 'express';
import {
  getDashboardStats,
  getAllScooters,
  createScooter,
  updateScooter,
  deleteScooter,
  uploadScooterImages,
  getAllOrders,
  updateOrderStatus,
  getAllTestRides,
  updateTestRideStatus,
  getAllUsers,
} from '../controllers/admin.controller.js';
import { protect, admin } from '../middlewares/auth.middleware.js';
import { upload } from '../config/cloudinary.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(admin);

router.get('/dashboard', getDashboardStats);
router.get('/scooters', getAllScooters);
router.post('/scooters', createScooter);
router.put('/scooters/:id', updateScooter);
router.delete('/scooters/:id', deleteScooter);
router.post('/scooters/:id/images', upload.array('images', 10), uploadScooterImages);
router.get('/orders', getAllOrders);
router.put('/orders/:id', updateOrderStatus);
router.get('/test-rides', getAllTestRides);
router.put('/test-rides/:id', updateTestRideStatus);
router.get('/users', getAllUsers);

export default router;

