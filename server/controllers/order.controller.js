import Order from '../models/Order.model.js';
import Scooter from '../models/Scooter.model.js';
import razorpay from '../config/razorpay.js';
import { sendOrderConfirmation } from '../utils/sendEmail.js';
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// @desc    Create order
// @route   POST /api/orders
// @access  Private
export const createOrder = async (req, res) => {
  try {
    const { scooterId, quantity = 1, shippingAddress } = req.body;

    const scooter = await Scooter.findById(scooterId);
    if (!scooter || !scooter.inStock) {
      return res.status(400).json({
        success: false,
        message: 'Scooter not available',
      });
    }

    const totalAmount = scooter.price * quantity;

    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: totalAmount * 100, // Convert to paise
      currency: 'INR',
      receipt: `order_${Date.now()}`,
    });

    // Create order in database
    const order = await Order.create({
      user: req.user._id,
      scooter: scooterId,
      quantity,
      price: scooter.price,
      totalAmount,
      razorpayOrderId: razorpayOrder.id,
      shippingAddress,
      status: 'pending',
      paymentStatus: 'pending',
    });

    res.status(201).json({
      success: true,
      data: {
        order,
        razorpayOrderId: razorpayOrder.id,
        amount: totalAmount,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Verify payment
// @route   POST /api/orders/verify-payment
// @access  Private
export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    const crypto = await import('crypto');
    const generatedSignature = crypto.default
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: 'Payment verification failed',
      });
    }

    const order = await Order.findById(orderId).populate('user scooter');
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    order.paymentStatus = 'completed';
    order.status = 'confirmed';
    order.razorpayPaymentId = razorpay_payment_id;
    order.razorpaySignature = razorpay_signature;
    await order.save();

    // Update scooter stock
    const scooter = await Scooter.findById(order.scooter);
    if (scooter) {
      scooter.stockQuantity -= order.quantity;
      if (scooter.stockQuantity <= 0) {
        scooter.inStock = false;
      }
      await scooter.save();
    }

    // Send confirmation email
    await sendOrderConfirmation(order.user.email, order);

    res.json({
      success: true,
      message: 'Payment verified successfully',
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get user orders
// @route   GET /api/orders/my-orders
// @access  Private
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('scooter', 'name images price')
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

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
export const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('scooter')
      .populate('user', 'name email phone');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if user owns the order or is admin
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Generate invoice
// @route   GET /api/orders/:id/invoice
// @access  Private
export const generateInvoice = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('scooter')
      .populate('user');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    // Generate PDF invoice
    const doc = new PDFDocument({ margin: 50 });
    const filename = `invoice-${order.orderId}.pdf`;
    const filepath = path.join(__dirname, '../uploads', filename);

    // Ensure uploads directory exists
    const uploadsDir = path.dirname(filepath);
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    doc.pipe(fs.createWriteStream(filepath));

    // Header
    doc.fontSize(20).text('Ramani Bajaj', 50, 50);
    doc.fontSize(12).text('Gondia, Maharashtra, India', 50, 75);
    doc.moveDown();

    // Invoice details
    doc.fontSize(16).text('INVOICE', 50, 120);
    doc.fontSize(10);
    doc.text(`Order ID: ${order.orderId}`, 50, 150);
    doc.text(`Date: ${order.createdAt.toLocaleDateString()}`, 50, 165);

    // Customer details
    doc.moveDown();
    doc.fontSize(12).text('Bill To:', 50, 200);
    doc.fontSize(10);
    doc.text(order.user.name, 50, 220);
    doc.text(order.user.email, 50, 235);
    if (order.shippingAddress) {
      doc.text(order.shippingAddress.street, 50, 250);
      doc.text(`${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.pincode}`, 50, 265);
    }

    // Items
    doc.moveDown();
    const tableTop = 320;
    doc.fontSize(12).text('Item', 50, tableTop);
    doc.text('Quantity', 250, tableTop);
    doc.text('Price', 350, tableTop);
    doc.text('Total', 450, tableTop);

    doc.moveTo(50, tableTop + 20).lineTo(550, tableTop + 20).stroke();

    doc.fontSize(10);
    doc.text(order.scooter.name, 50, tableTop + 30);
    doc.text(order.quantity.toString(), 250, tableTop + 30);
    doc.text(`₹${order.price.toLocaleString()}`, 350, tableTop + 30);
    doc.text(`₹${order.totalAmount.toLocaleString()}`, 450, tableTop + 30);

    // Total
    doc.moveTo(50, tableTop + 60).lineTo(550, tableTop + 60).stroke();
    doc.fontSize(12).text('Total Amount:', 350, tableTop + 70);
    doc.fontSize(14).text(`₹${order.totalAmount.toLocaleString()}`, 450, tableTop + 70);

    // Footer
    doc.fontSize(10)
      .text('Thank you for your purchase!', 50, tableTop + 120)
      .text('© 2024 Ramani Bajaj. All rights reserved.', 50, tableTop + 140);

    doc.end();

    // Wait for PDF to be generated
    await new Promise((resolve) => {
      doc.on('end', resolve);
    });

    // Update order with invoice URL
    order.invoiceUrl = `/uploads/${filename}`;
    await order.save();

    res.download(filepath, filename, (err) => {
      if (err) {
        console.error('Error downloading invoice:', err);
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

