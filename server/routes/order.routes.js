import express from 'express';
import {
  createOrder,
  verifyPayment,
  getMyOrders,
  getOrder,
  generateInvoice,
} from '../controllers/order.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.use(protect);

router.post('/', createOrder);
router.post('/verify-payment', verifyPayment);
router.get('/my-orders', getMyOrders);
router.get('/:id', getOrder);
router.get('/:id/invoice', generateInvoice);

export default router;

