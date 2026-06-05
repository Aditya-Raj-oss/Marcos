require('dotenv').config();
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const Razorpay = require('razorpay');

const { appendOrderToSheet } = require('./services/sheets');
const { sendCustomerEmail, sendKitchenEmail } = require('./services/email');
const { sendSMS } = require('./services/sms');

const app = express();
const PORT = process.env.PORT || 3001;

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', credentials: true }));
app.use('/api/webhook/razorpay', express.raw({ type: 'application/json' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Marcos Backend', time: new Date().toISOString() });
});

app.post('/api/create-order', async (req, res) => {
  try {
    const { amount, customerName, mobile, items } = req.body;
    if (!amount || !customerName || !mobile || !items?.length) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const amountInPaise = Math.round(parseFloat(amount) * 100);
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: `marcos_${Date.now()}`,
      notes: { customerName, mobile },
    });
    console.log(`🆕 Order created: ${order.id} | ₹${amount} | ${customerName} | ${mobile}`);
    res.json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    console.error('❌ Create order error:', err.message);
    res.status(500).json({ error: 'Failed to create payment order' });
  }
});

app.post('/api/verify-payment', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature,
      customerName, mobile, items, subtotal, gst, serviceTax, grandTotal } = req.body;

    const expectedSig = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSig !== razorpay_signature) {
      console.error('❌ Signature mismatch!');
      return res.status(400).json({ error: 'Payment verification failed' });
    }

    const orderId = 'MRC' + Date.now().toString(36).toUpperCase();
    const orderData = {
      orderId, razorpayOrderId: razorpay_order_id, razorpayPaymentId: razorpay_payment_id,
      customerName, mobile, items,
      subtotal: parseFloat(subtotal), gst: parseFloat(gst),
      serviceTax: parseFloat(serviceTax), grandTotal: parseFloat(grandTotal),
      paymentMethod: 'Razorpay',
    };

    console.log(`✅ Payment verified: ${orderId} | ${customerName} | ₹${grandTotal}`);

    const [sheetsResult, emailResult, kitchenResult, smsResult] = await Promise.allSettled([
      appendOrderToSheet(orderData),
      sendCustomerEmail(orderData),
      sendKitchenEmail(orderData),
      sendSMS(mobile, orderData),
    ]);

    console.log(`📊 Sheets: ${sheetsResult.value ? '✅' : '❌'} | 📧 Email: ${emailResult.value ? '✅' : '❌'} | 🍳 Kitchen: ${kitchenResult.value ? '✅' : '❌'} | 📱 SMS: ${smsResult.value ? '✅' : '❌'}`);

    res.json({ success: true, orderId, message: 'Order confirmed!' });
  } catch (err) {
    console.error('❌ Verify error:', err.message);
    res.status(500).json({ error: 'Payment verification failed' });
  }
});

app.post('/api/webhook/razorpay', async (req, res) => {
  try {
    const signature = req.headers['x-razorpay-signature'];
    const expectedSig = crypto.createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
      .update(req.body).digest('hex');
    if (expectedSig !== signature) return res.status(400).json({ error: 'Invalid signature' });
    const event = JSON.parse(req.body.toString());
    console.log(`🔔 Webhook: ${event.event}`);
    res.json({ status: 'ok' });
  } catch (err) {
    res.status(500).json({ error: 'Webhook failed' });
  }
});

app.listen(PORT, () => {
  console.log('\n🍔 ══════════════════════════════════════');
  console.log(`   Marcos Backend → http://localhost:${PORT}`);
  console.log(`   Razorpay : ${process.env.RAZORPAY_KEY_ID ? '✅' : '❌'}`);
  console.log(`   Sheets   : ${process.env.GOOGLE_SHEET_ID ? '✅' : '❌'}`);
  console.log(`   Email    : ${process.env.EMAIL_USER ? '✅ ' + process.env.EMAIL_USER : '❌'}`);
  console.log(`   SMS      : ${process.env.FAST2SMS_API_KEY ? '✅ Fast2SMS' : '⚠️  Not configured'}`);
  console.log('🍔 ══════════════════════════════════════\n');
});
