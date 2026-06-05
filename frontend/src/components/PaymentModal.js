import React, { useState, useEffect } from 'react';

const BACKEND = 'http://localhost:3001';

export default function PaymentModal({
  open, onClose, grandTotal, cartItems,
  subtotal, gst, serviceTax,
  clearCart, setCartOpen
}) {
  const [step, setStep] = useState('details');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [errors, setErrors] = useState({});
  const [orderId, setOrderId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (open) { setStep('details'); setErrors({}); setErrorMsg(''); }
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const validate = () => {
    const errs = {};
    if (!name.trim() || name.trim().length < 2) errs.name = 'Please enter your full name';
    const cleanMobile = mobile.replace(/^\+91|^91|^0/, '').trim();
    if (!/^\d{10}$/.test(cleanMobile)) errs.mobile = 'Enter a valid 10-digit mobile number';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePay = async () => {
    if (!validate()) return;
    setStep('processing');
    try {
      const createRes = await fetch(`${BACKEND}/api/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: grandTotal,
          customerName: name.trim(),
          mobile: mobile.trim(),
          items: cartItems,
        }),
      });
      const orderData = await createRes.json();
      if (!createRes.ok) throw new Error(orderData.error || 'Failed to create order');
      await openRazorpayCheckout(orderData);
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
      setStep('error');
    }
  };

  const openRazorpayCheckout = (orderData) => {
    return new Promise((resolve, reject) => {
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Marcos Restaurant',
        description: `Order — ${cartItems.length} item(s)`,
        order_id: orderData.orderId,
        prefill: { name: name.trim(), contact: mobile.trim() },
        theme: { color: '#E8341C' },
        modal: {
          ondismiss: () => { setStep('details'); reject(new Error('cancelled')); },
        },
        handler: async (response) => {
          try {
            setStep('processing');
            const verifyRes = await fetch(`${BACKEND}/api/verify-payment`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                customerName: name.trim(),
                mobile: mobile.trim(),
                items: cartItems,
                subtotal, gst, serviceTax, grandTotal,
              }),
            });
            const result = await verifyRes.json();
            if (!verifyRes.ok) throw new Error(result.error || 'Verification failed');
            setOrderId(result.orderId);
            setStep('success');
            resolve(result);
          } catch (err) { reject(err); }
        },
      };
      const launch = () => { const rzp = new window.Razorpay(options); rzp.open(); };
      if (window.Razorpay) { launch(); }
      else {
        const s = document.createElement('script');
        s.src = 'https://checkout.razorpay.com/v1/checkout.js';
        s.onload = launch;
        s.onerror = () => reject(new Error('Failed to load Razorpay SDK'));
        document.body.appendChild(s);
      }
    });
  };

  const handleNewOrder = () => {
    clearCart(); setStep('details'); setName(''); setMobile('');
    onClose(); setCartOpen(false);
  };

  if (!open) return null;

  return (
    <div className="modal-overlay open" onClick={step === 'details' ? onClose : undefined}>
      <div className="modal" onClick={e => e.stopPropagation()}>

        {step === 'details' && (<>
          <span className="modal-icon">🍔</span>
          <div className="modal-title">Almost There!</div>
          <div className="modal-sub">Enter your details before payment</div>

          <div className="modal-order-summary">
            <div className="mos-row"><span>{cartItems.length} item(s)</span><span>₹{subtotal.toFixed(2)}</span></div>
            <div className="mos-row muted"><span>GST (5%) + Service (3%)</span><span>₹{(gst + serviceTax).toFixed(2)}</span></div>
            <div className="mos-row total-row"><span>Total Payable</span><span>₹{grandTotal.toFixed(2)}</span></div>
          </div>

          <div className="form-group">
            <label className="form-label">Your Name</label>
            <input className={`form-input${errors.name ? ' input-error' : ''}`}
              type="text" placeholder="e.g. Rahul Sharma" value={name} autoFocus
              onChange={e => { setName(e.target.value); setErrors(p => ({...p, name: ''})); }} />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number</label>
            <div className="phone-wrap">
              <span className="phone-prefix">🇮🇳 +91</span>
              <input className={`form-input phone-input${errors.mobile ? ' input-error' : ''}`}
                type="tel" placeholder="9876543210" value={mobile} maxLength={10}
                onChange={e => { setMobile(e.target.value.replace(/\D/g,'')); setErrors(p => ({...p, mobile:''})); }} />
            </div>
            {errors.mobile && <span className="form-error">{errors.mobile}</span>}
            <span className="form-hint">📱 You'll receive an SMS confirmation</span>
          </div>

          <button className="modal-confirm-btn" onClick={handlePay}>
            Pay ₹{grandTotal.toFixed(2)} via Razorpay →
          </button>
          <button className="modal-cancel-btn" onClick={onClose}>Cancel</button>
          <div className="rzp-badge" style={{marginTop:'14px'}}>🔒 Secured by Razorpay · 100% Safe</div>
        </>)}

        {step === 'processing' && (<>
          <div className="spinner" />
          <div className="modal-title">Processing...</div>
          <div className="modal-sub">Verifying your payment<br/><small>Please don't close this window</small></div>
        </>)}

        {step === 'success' && (<>
          <span className="success-check">✅</span>
          <div className="modal-title" style={{color:'#27AE60'}}>Order Placed!</div>
          <div className="modal-sub">
            Hey <strong>{name}</strong>, your food is being prepared 🍳<br/>
            SMS sent to <strong>+91 {mobile}</strong>
          </div>
          <div className="modal-amount" style={{fontSize:'26px'}}>₹{grandTotal.toFixed(2)}</div>
          <div className="order-id-tag">📋 Order ID: {orderId}</div>
          <div style={{background:'var(--green-bg)',border:'1px solid var(--green)',borderRadius:'var(--radius-sm)',padding:'12px 16px',marginBottom:'20px',fontSize:'14px',color:'var(--text2)',lineHeight:1.6}}>
            ⏱️ <strong>Ready in 10–15 minutes</strong><br/>Kitchen has been notified!
          </div>
          <div className="rzp-badge">🔒 Razorpay · Payment Verified</div>
          <button className="modal-confirm-btn" style={{background:'#27AE60',marginTop:'16px'}} onClick={handleNewOrder}>
            Place New Order
          </button>
        </>)}

        {step === 'error' && (<>
          <span className="modal-icon">❌</span>
          <div className="modal-title">Payment Failed</div>
          <div className="modal-sub" style={{color:'var(--primary)'}}>{errorMsg}</div>
          <button className="modal-confirm-btn" onClick={() => setStep('details')}>Try Again</button>
          <button className="modal-cancel-btn" onClick={onClose}>Cancel</button>
        </>)}

      </div>
    </div>
  );
}
