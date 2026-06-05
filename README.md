# 🍔 Marcos Restaurant — Full Stack Project
### React Frontend + Node.js Backend + Razorpay + Google Sheets + SMS

---

## 📁 Project Structure
```
marcos-final/
├── frontend/          ← React app (UI)
└── backend/           ← Node.js server (API + payments)
```

---

## 🚀 HOW TO RUN — Open 2 terminals

### Terminal 1 — Backend (run first)
```bash
cd backend
npm install
npm start
```
✅ Runs at: http://localhost:3001

### Terminal 2 — Frontend
```bash
cd frontend
npm install
npm start
```
✅ Opens at: http://localhost:3000

---

## 💳 Test Payment
- Card: `4111 1111 1111 1111`
- Expiry: `12/26`  CVV: `123`
- UPI: `success@razorpay`

---

## ✅ What happens on payment
1. Order saved to Google Sheet automatically
2. Kitchen email sent to ra773789209@gmail.com
3. SMS sent to customer mobile (needs Fast2SMS ₹100 recharge)

---

## 🔧 Tech Stack
- Frontend: React 18
- Backend: Node.js + Express
- Payment: Razorpay
- Database: Google Sheets API
- SMS: Fast2SMS
- Email: Nodemailer (Gmail)
