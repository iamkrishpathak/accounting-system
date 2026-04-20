# Frontend Quick Start & Troubleshooting

## 📂 Your Frontend Files

```
/Users/krishpathak/Desktop/AccountingSystem/
├─ index.html                    ← Main HTML (structure)
├─ style.css                     ← CSS (styling)
├─ script.js                     ← JavaScript (logic)
├─ FRONTEND_GUIDE.md            ← Features & usage
├─ FRONTEND_EXPLANATION.md      ← Detailed breakdown
├─ QUICK_START.md              ← This file
├─ package.json                 ← Backend dependencies
├─ server.js                    ← Backend Express app
├─ config/
│  └─ database.js
├─ controllers/
│  ├─ ledgerController.js
│  └─ transactionController.js
├─ models/
│  ├─ Entry.js
│  ├─ GST.js
│  ├─ Inventory.js
│  ├─ Ledger.js
│  └─ Transaction.js
├─ routes/
│  ├─ ledgerRoutes.js
│  └─ transactionRoutes.js
└─ services/
   ├─ ledgerService.js
   └─ transactionService.js
```

---

## 🚀 Getting Started (2 Steps)

### **Step 1: Start Backend Server**
```bash
cd /Users/krishpathak/Desktop/AccountingSystem
npm start
```
Backend runs on: `http://localhost:5500`

### **Step 2: Start Frontend Server**
Open another terminal:
```bash
cd /Users/krishpathak/Desktop/AccountingSystem
python3 -m http.server 8000
```
Frontend runs on: `http://localhost:8000`

### **Step 3: Open in Browser**
```
http://localhost:8000
```

---

## 🎯 Quick Test Flow

1. **Open Dashboard** - See statistics and recent ledgers
2. **Go to Create Ledger** - Add a new ledger (e.g., "Bank Account")
3. **Go to Record Transaction** - Create a sample transaction
4. **Go to Reports** - View Trial Balance and Profit & Loss

---

## ⚠️ Troubleshooting

### **Problem: "Server Status shows Offline"**
```
Solution:
1. Check if backend is running: npm start
2. Verify port 5500 is correct (check .env file)
3. Check browser console (F12) for API errors
4. Refresh page (Ctrl+R or Cmd+R)
```

### **Problem: "Cannot create ledger (error message)"**
```
Solution:
1. Check all form fields are filled (Code, Name, Type)
2. Ensure Code is unique (no duplicates)
3. Check browser console for detailed error
4. Verify backend is running and responding
```

### **Problem: "Transaction submit fails"**
```
Solution:
1. Ensure Debit amount = Credit amount
2. Both Debit and Credit accounts must be selected
3. At least one debit and one credit entry needed
4. Check browser Network tab to see API response
```

### **Problem: "Frontend page won't load"**
```
Solution:
1. Check if HTTP server is running on port 8000
2. Verify you're accessing http://localhost:8000 (not https)
3. Check browser console for JavaScript errors
4. Clear browser cache and reload
```

### **Problem: "Tables show 'Loading...' forever"**
```
Solution:
1. Check if backend server is running (npm start)
2. Verify backend port matches API_BASE_URL in script.js
3. Check browser DevTools Network tab for failed requests
4. Look for CORS errors (if using different domains)
```

### **Problem: "CORS Error in Console"**
```
Solution: Backend should have CORS enabled
If needed, add to backend server.js:
```javascript
const cors = require('cors');
app.use(cors());
```
Then: npm install cors

---

## 🔧 Configuration

### **Change Backend Port**
Edit `script.js` line 6:
```javascript
const API_BASE_URL = 'http://localhost:5500/api';  // Change 5500
```

### **Change Frontend Port**
Run server on different port:
```bash
python3 -m http.server 9000  # Instead of 8000
```
Then access: `http://localhost:9000`

### **Database Connection**
Check `/config/database.js` for MongoDB connection string
Default: `mongodb://localhost:27017/mini-accounting`

---

## 💡 Browser DevTools Tips

### **Check API Calls**
1. Open DevTools: Press F12 (Windows) or Cmd+Option+I (Mac)
2. Go to "Network" tab
3. Perform action (create ledger, etc.)
4. See all API requests and responses

### **Check Console Errors**
1. Open DevTools
2. Go to "Console" tab
3. Look for red error messages
4. Click on error to see details

### **Check Stored Data**
1. Open DevTools
2. Go to "Application" tab
3. Check "Cookies", "Local Storage" (if used)

---

## 📊 Sample Data to Test

### **Create Sample Ledger**
```
Ledger Name: Bank Account
Code: BANK001
Type: Asset
Opening Balance: 10000.00
```

### **Create Sample Transaction**
```
Voucher Number: TXN001
Type: Journal Entry
Date: Today's date
Debit: Bank Account (BANK001) - 1000.00
Credit: Sales Account (SALES001) - 1000.00
```

---

## 🎨 Customization Ideas

### **Change Colors**
Edit `style.css`:
- Primary color (blue): Change `#3498db` to your color
- Sidebar color: Change `#2c3e50`
- Success color: Change `#27ae60`
- Error color: Change `#e74c3c`

### **Add New Page**
1. Add template in `index.html`:
```html
<template id="newpage-page">
    <div>New Page Content</div>
</template>
```

2. Add nav link:
```html
<li><a href="#" class="nav-link" data-page="newpage">New Page</a></li>
```

3. Add to `pages` object in `script.js`:
```javascript
const pages = {
    dashboard: 'dashboard-page',
    ledger: 'ledger-page',
    newpage: 'newpage-page'  // Add this
};
```

4. Add data loader function:
```javascript
async function loadNewpageData() {
    // Your logic here
}
```

---

## 📱 Mobile Testing

### **Test on Different Devices**
1. Open Chrome DevTools (F12)
2. Click "Toggle device toolbar" (Ctrl+Shift+M)
3. Select device (iPhone, iPad, Android)
4. Test responsiveness

### **Known Mobile Behavior**
- Sidebar becomes horizontal on < 768px
- Forms stack vertically
- Tables may scroll horizontally
- All buttons remain clickable

---

## 🔒 Security Notes

### **Current Setup (Development Only)**
⚠️ No authentication/authorization yet
⚠️ No data encryption
⚠️ Not suitable for production

### **For Production**
1. Add user authentication (JWT, OAuth)
2. Validate all inputs server-side
3. Use HTTPS instead of HTTP
4. Add CORS restrictions
5. Implement rate limiting
6. Add audit logging

---

## 📈 Performance Tips

### **Optimize for Slow Network**
1. Add loading spinners (already done)
2. Implement request timeouts
3. Show cached data while fetching
4. Disable buttons during submission

### **Monitor Performance**
1. Open DevTools
2. Go to "Performance" tab
3. Record actions
4. Analyze timing

---

## 🆘 Getting Help

### **Check These First**
1. Backend running? → `npm start`
2. Port correct? → Check 5500 (backend), 8000 (frontend)
3. Browser console? → Any red errors?
4. Network tab? → API responses?

### **Common Issues Log**
```
✅ Page loads but no data
   → Check backend is running and API is responding

✅ Form submits but nothing happens
   → Check Network tab for API errors
   → Check form validation in console

✅ Page navigation broken
   → Check nav links have data-page attributes
   → Verify page templates exist

✅ Styling looks broken
   → Refresh with Ctrl+F5 (clear cache)
   → Check style.css is loaded (Network tab)
```

---

## 🎓 Learning Resources

### **Files to Read**
1. **index.html** - Understand page structure and templates
2. **style.css** - See how layout and styling works
3. **script.js** - Learn the JavaScript logic flow

### **Recommended Study Order**
1. HTML structure (index.html) - 15 min
2. CSS styling (style.css) - 10 min
3. JavaScript logic (script.js) - 20 min
4. API integration (apiCall function) - 10 min
5. Page-specific logic (dashboard, ledger, etc.) - 20 min

---

## ✅ Verification Checklist

Before considering the frontend complete, verify:

- [ ] Backend runs without errors
- [ ] Frontend loads at http://localhost:8000
- [ ] Dashboard shows statistics (not "Loading...")
- [ ] Can create a new ledger successfully
- [ ] Ledgers table updates after creation
- [ ] Can see ledger in the list
- [ ] Filter by type works
- [ ] Transaction form shows ledger dropdowns
- [ ] Trial Balance report displays data
- [ ] Server status shows "Connected"

---

## 🎉 You're All Set!

Your Mini Accounting System frontend is ready to use.
Start creating ledgers and recording transactions!

**Questions? Check the browser console (F12) for detailed error messages.**
