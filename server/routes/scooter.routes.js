import express from 'express';
import {
  getScooters,
  getScooter,
  getScootersByType,
} from '../controllers/scooter.controller.js';

const router = express.Router();

router.get('/', getScooters);
router.get('/type/:type', getScootersByType);
router.get('/:slug', getScooter);

export default router;

