import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async (to, subject, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Ramani Bajaj" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log('Email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Email error:', error);
    return false;
  }
};

export const sendOrderConfirmation = async (userEmail, order) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #003A8F; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .order-details { background: white; padding: 15px; margin: 15px 0; border-left: 4px solid #003A8F; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Ramani Bajaj</h1>
          <p>Order Confirmation</p>
        </div>
        <div class="content">
          <h2>Thank you for your order!</h2>
          <p>Dear Customer,</p>
          <p>Your order has been confirmed. Order details:</p>
          <div class="order-details">
            <p><strong>Order ID:</strong> ${order.orderId}</p>
            <p><strong>Scooter:</strong> ${order.scooter.name}</p>
            <p><strong>Amount:</strong> ₹${order.totalAmount.toLocaleString()}</p>
            <p><strong>Status:</strong> ${order.status}</p>
          </div>
          <p>We will process your order and contact you soon.</p>
        </div>
        <div class="footer">
          <p>Ramani Bajaj, Gondia, Maharashtra</p>
          <p>© 2024 Ramani Bajaj. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  return sendEmail(userEmail, 'Order Confirmation - Ramani Bajaj', html);
};

export const sendTestRideConfirmation = async (userEmail, testRide) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #003A8F; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .details { background: white; padding: 15px; margin: 15px 0; border-left: 4px solid #003A8F; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Ramani Bajaj</h1>
          <p>Test Ride Booking</p>
        </div>
        <div class="content">
          <h2>Test Ride Request Received</h2>
          <p>Dear Customer,</p>
          <p>Your test ride request has been received. Details:</p>
          <div class="details">
            <p><strong>Scooter:</strong> ${testRide.scooter.name}</p>
            <p><strong>Date:</strong> ${new Date(testRide.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${testRide.time}</p>
            <p><strong>Status:</strong> ${testRide.status}</p>
          </div>
          <p>We will contact you to confirm your test ride.</p>
        </div>
        <div class="footer">
          <p>Ramani Bajaj, Gondia, Maharashtra</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  return sendEmail(userEmail, 'Test Ride Booking - Ramani Bajaj', html);
};

