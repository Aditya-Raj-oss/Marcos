const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

function buildItemsHTML(items) {
  return items.map(i => `
    <tr>
      <td style="padding:8px 12px;border-bottom:1px solid #2e2e2e;">${i.emoji || ''} ${i.name}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #2e2e2e;text-align:center;">${i.qty}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #2e2e2e;text-align:right;">₹${(i.price * i.qty).toFixed(2)}</td>
    </tr>
  `).join('');
}

// Customer confirmation email
async function sendCustomerEmail(orderData) {
  const { orderId, customerName, mobile, items, subtotal, gst, serviceTax, grandTotal } = orderData;

  const html = `
  <div style="background:#111;color:#f5f0eb;font-family:'Helvetica Neue',sans-serif;max-width:560px;margin:0 auto;border-radius:12px;overflow:hidden;">
    <div style="background:#E8341C;padding:28px 32px;text-align:center;">
      <h1 style="margin:0;font-size:32px;letter-spacing:-1px;color:#fff;">Marcos.</h1>
      <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.8);letter-spacing:1px;text-transform:uppercase;">Premium Burgers & More</p>
    </div>

    <div style="padding:32px;">
      <h2 style="margin:0 0 4px;color:#f5f0eb;font-size:22px;">Order Confirmed! 🎉</h2>
      <p style="color:#b0a899;margin:0 0 24px;font-size:14px;">Hey ${customerName}, your food is being prepared!</p>

      <div style="background:#1e1e1e;border-radius:10px;padding:16px 20px;margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:11px;color:#7a7268;text-transform:uppercase;letter-spacing:1px;">Order ID</div>
            <div style="font-size:18px;font-weight:700;color:#E8341C;margin-top:2px;">${orderId}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:11px;color:#7a7268;text-transform:uppercase;letter-spacing:1px;">Mobile</div>
            <div style="font-size:14px;font-weight:600;margin-top:2px;">${mobile}</div>
          </div>
        </div>
      </div>

      <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
        <thead>
          <tr style="background:#1e1e1e;">
            <th style="padding:10px 12px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#7a7268;font-weight:600;">Item</th>
            <th style="padding:10px 12px;text-align:center;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#7a7268;font-weight:600;">Qty</th>
            <th style="padding:10px 12px;text-align:right;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#7a7268;font-weight:600;">Price</th>
          </tr>
        </thead>
        <tbody style="color:#f5f0eb;">
          ${buildItemsHTML(items)}
        </tbody>
      </table>

      <div style="border-top:1px dashed #2e2e2e;padding-top:16px;">
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#b0a899;margin-bottom:6px;">
          <span>Subtotal</span><span>₹${subtotal.toFixed(2)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#b0a899;margin-bottom:6px;">
          <span>GST (5%)</span><span>₹${gst.toFixed(2)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#b0a899;margin-bottom:12px;">
          <span>Service Tax (3%)</span><span>₹${serviceTax.toFixed(2)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:18px;font-weight:700;color:#f5f0eb;">
          <span>Grand Total</span><span style="color:#E8341C;">₹${grandTotal.toFixed(2)}</span>
        </div>
      </div>

      <div style="background:#1e1e1e;border-radius:10px;padding:16px 20px;margin-top:24px;text-align:center;">
        <div style="font-size:28px;margin-bottom:8px;">⏱️</div>
        <div style="font-size:16px;font-weight:700;color:#f5f0eb;">Ready in 10–15 minutes</div>
        <div style="font-size:13px;color:#b0a899;margin-top:4px;">We'll have your order piping hot!</div>
      </div>
    </div>

    <div style="padding:20px 32px;border-top:1px solid #2e2e2e;text-align:center;">
      <p style="color:#7a7268;font-size:12px;margin:0;">© ${new Date().getFullYear()} Marcos Restaurant · Thank you for ordering!</p>
    </div>
  </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Marcos Restaurant 🍔" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // send to restaurant email since we have mobile not customer email
      subject: `✅ Order Confirmed — ${orderId} | ${customerName}`,
      html,
    });
    console.log(`📧 Customer confirmation email sent for ${orderId}`);
    return true;
  } catch (err) {
    console.error('❌ Email error:', err.message);
    return false;
  }
}

// Kitchen notification email
async function sendKitchenEmail(orderData) {
  const { orderId, customerName, mobile, items, grandTotal } = orderData;

  const itemsText = items.map(i => `• ${i.emoji || ''} ${i.name} x${i.qty}`).join('\n');
  const itemsHTML = items.map(i => `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #eee;font-size:16px;">${i.emoji || ''} ${i.name}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:800;font-size:20px;color:#E8341C;text-align:center;">${i.qty}</td>
    </tr>
  `).join('');

  const html = `
  <div style="background:#fff;font-family:'Helvetica Neue',sans-serif;max-width:500px;margin:0 auto;border:3px solid #E8341C;border-radius:12px;overflow:hidden;">
    <div style="background:#E8341C;padding:20px;text-align:center;">
      <h1 style="margin:0;color:#fff;font-size:26px;">🔔 NEW ORDER — KITCHEN</h1>
    </div>
    <div style="padding:24px;">
      <div style="background:#fff3f0;border-radius:8px;padding:16px;margin-bottom:20px;">
        <div style="font-size:13px;color:#999;text-transform:uppercase;letter-spacing:1px;">Order ID</div>
        <div style="font-size:24px;font-weight:900;color:#E8341C;">${orderId}</div>
        <div style="margin-top:10px;font-size:15px;"><strong>Customer:</strong> ${customerName}</div>
        <div style="font-size:15px;"><strong>Mobile:</strong> ${mobile}</div>
        <div style="font-size:15px;"><strong>Total:</strong> ₹${grandTotal.toFixed(2)}</div>
      </div>
      <h3 style="margin:0 0 12px;color:#333;">Items to Prepare:</h3>
      <table style="width:100%;border-collapse:collapse;">
        <thead>
          <tr style="background:#f5f5f5;">
            <th style="padding:10px 14px;text-align:left;color:#666;font-size:12px;text-transform:uppercase;">Item</th>
            <th style="padding:10px 14px;text-align:center;color:#666;font-size:12px;text-transform:uppercase;">Qty</th>
          </tr>
        </thead>
        <tbody>${itemsHTML}</tbody>
      </table>
    </div>
    <div style="background:#E8341C;padding:14px;text-align:center;">
      <p style="margin:0;color:#fff;font-weight:700;font-size:16px;">⏱ Target: Ready in 10–15 minutes</p>
    </div>
  </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Marcos POS" <${process.env.EMAIL_USER}>`,
      to: process.env.KITCHEN_EMAIL,
      subject: `🔔 NEW ORDER ${orderId} — ${customerName} (${items.length} items)`,
      html,
      text: `NEW ORDER: ${orderId}\nCustomer: ${customerName}\nMobile: ${mobile}\n\nItems:\n${itemsText}\n\nTotal: ₹${grandTotal.toFixed(2)}`,
    });
    console.log(`🍳 Kitchen email sent for ${orderId}`);
    return true;
  } catch (err) {
    console.error('❌ Kitchen email error:', err.message);
    return false;
  }
}

module.exports = { sendCustomerEmail, sendKitchenEmail };
