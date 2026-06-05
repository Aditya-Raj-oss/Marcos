async function sendSMS(mobile, orderData) {
  const { orderId, customerName, items, grandTotal } = orderData;
  const cleanMobile = String(mobile).replace(/^\+91|^91|^0/, '').trim();
  const itemsList = items.map(i => `${i.name} x${i.qty}`).join(', ');
  const message = `Hi ${customerName}! Your Marcos order is confirmed. Order ID: ${orderId}. Items: ${itemsList}. Total: Rs.${grandTotal.toFixed(2)}. Ready in 10-15 mins. Enjoy!`;

  const apiKey = process.env.FAST2SMS_API_KEY;
  if (!apiKey) { console.log('⚠️ SMS skipped - no API key'); return false; }

  console.log(`📱 Sending SMS to ${cleanMobile}...`);
  try {
    const url = `https://www.fast2sms.com/dev/bulkV2?authorization=${apiKey}&route=q&message=${encodeURIComponent(message)}&language=english&flash=0&numbers=${cleanMobile}`;
    const response = await fetch(url, { method: 'GET' });
    const data = await response.json();
    console.log('📱 SMS Response:', JSON.stringify(data));

    if (data.return === true) {
      console.log(`✅ SMS sent to ${cleanMobile}`);
      return true;
    }
    // Fast2SMS requires ₹100 recharge for API - log clearly
    if (data.message && data.message.includes('transaction')) {
      console.log('⚠️  SMS needs ₹100 Fast2SMS recharge to activate API. Skipping SMS.');
    } else {
      console.error('❌ SMS failed:', data.message);
    }
    return false;
  } catch (err) {
    console.error('❌ SMS error:', err.message);
    return false;
  }
}

module.exports = { sendSMS };
