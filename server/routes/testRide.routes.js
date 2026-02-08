import express from 'express';
import {
  bookTestRide,
  getMyTestRides,
  getTestRide,
} from '../controllers/testRide.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.use(protect);

router.post('/', bookTestRide);
router.get('/my-rides', getMyTestRides);
router.get('/:id', getTestRide);

export default router;

