const { google } = require('googleapis');

async function appendOrderToSheet(orderData) {
  try {
    const raw = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
    if (!raw) { console.error('❌ GOOGLE_SERVICE_ACCOUNT_KEY missing'); return false; }

    let credentials;
    try { credentials = JSON.parse(raw); }
    catch (e) { console.error('❌ Invalid JSON in GOOGLE_SERVICE_ACCOUNT_KEY:', e.message); return false; }

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const SHEET_ID = process.env.GOOGLE_SHEET_ID;

    // Auto-detect first sheet tab name
    const meta = await sheets.spreadsheets.get({ spreadsheetId: SHEET_ID });
    const tabName = meta.data.sheets[0].properties.title;
    console.log(`📊 Writing to tab: "${tabName}"`);

    const { orderId, customerName, mobile, items, grandTotal } = orderData;
    const itemsSummary = items.map(i => `${i.name} x${i.qty}`).join(', ');
    const now = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    // Columns: Order_ID | Customer_Name | Mobile | Items | Total_Price | Status | Timestamp
    const row = [orderId, customerName, mobile, itemsSummary, grandTotal.toFixed(2), 'Confirmed ✅', now];

    const result = await sheets.spreadsheets.values.append({
      spreadsheetId: SHEET_ID,
      range: `${tabName}!A1`,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: { values: [row] },
    });

    console.log(`✅ Sheet updated: ${result.data.updates.updatedRange}`);
    return true;
  } catch (err) {
    console.error('❌ Sheets error:', err.message);
    if (err.response?.data) console.error('   API:', JSON.stringify(err.response.data));
    return false;
  }
}

module.exports = { appendOrderToSheet };
