# Quick Start Guide - Mini Accounting System

## Setup Instructions

### 1. Install Dependencies
```bash
cd /Users/krishpathak/Desktop/Accounting\ Software
npm install
```

This installs:
- `express`: Web framework
- `mongoose`: MongoDB driver
- `joi`: Data validation
- `dotenv`: Environment variables
- `nodemon`: Auto-restart on changes

### 2. Install MongoDB

**On macOS:**
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Verify MongoDB is running:**
```bash
mongosh
> db.version()  # Should show version number
> exit()
```

### 3. Start the Server
```bash
npm start
# Or with auto-reload:
npm run dev
```

You should see:
```
✓ Server running on port 5000
✓ Environment: development
✓ MongoDB URI: mongodb://localhost:27017/accounting-system
MongoDB Connected: localhost
```

### 4. Test the API

**Health Check:**
```bash
curl http://localhost:5000/api/health
```

Response:
```json
{
  "success": true,
  "message": "Mini Accounting System is running",
  "timestamp": "2024-04-20T10:30:00Z"
}
```

---

## Complete Test Workflow

### Step 1: Create Chart of Accounts

```bash
# Create ASSET account - Cash
curl -X POST http://localhost:5000/api/ledgers \
  -H "Content-Type: application/json" \
  -d '{
    "code": "1001",
    "name": "Cash in Hand",
    "type": "ASSET",
    "openingBalance": 100000,
    "description": "Physical cash kept in office"
  }'

# Save the ledgerId from response: __Copy this ID__
```

```bash
# Create LIABILITY account - Accounts Payable
curl -X POST http://localhost:5000/api/ledgers \
  -H "Content-Type: application/json" \
  -d '{
    "code": "2001",
    "name": "Accounts Payable",
    "type": "LIABILITY",
    "openingBalance": 20000
  }'
```

```bash
# Create EQUITY account - Owner's Capital
curl -X POST http://localhost:5000/api/ledgers \
  -H "Content-Type: application/json" \
  -d '{
    "code": "3001",
    "name": "Owner Capital",
    "type": "EQUITY",
    "openingBalance": 80000
  }'
```

```bash
# Create INCOME account - Sales
curl -X POST http://localhost:5000/api/ledgers \
  -H "Content-Type: application/json" \
  -d '{
    "code": "4001",
    "name": "Sales Revenue",
    "type": "INCOME",
    "openingBalance": 0
  }'
```

```bash
# Create EXPENSE account - Rent
curl -X POST http://localhost:5000/api/ledgers \
  -H "Content-Type: application/json" \
  -d '{
    "code": "5001",
    "name": "Rent Expense",
    "type": "EXPENSE",
    "openingBalance": 0
  }'
```

### Step 2: Check Trial Balance

```bash
curl http://localhost:5000/api/ledgers/reports/trial-balance
```

Expected Response:
```json
{
  "success": true,
  "message": "Trial balance retrieved successfully",
  "data": {
    "totalDebit": 100000,    // Cash (ASSET)
    "totalCredit": 100000,   // Payable 20000 + Capital 80000
    "isBalanced": true,      // ✓ BALANCED
    "difference": 0,
    "balanceDetails": [
      { "code": "1001", "name": "Cash in Hand", "type": "ASSET", "balance": 100000 },
      { "code": "2001", "name": "Accounts Payable", "type": "LIABILITY", "balance": 20000 },
      { "code": "3001", "name": "Owner Capital", "type": "EQUITY", "balance": 80000 },
      { "code": "4001", "name": "Sales Revenue", "type": "INCOME", "balance": 0 },
      { "code": "5001", "name": "Rent Expense", "type": "EXPENSE", "balance": 0 }
    ]
  }
}
```

### Step 3: Post a Sales Transaction

Replace `LEDGER_ID_CASH` and `LEDGER_ID_SALES` with actual IDs from step 1:

```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "voucherNumber": "SLS/2024/001",
    "voucherType": "SALES",
    "transactionDate": "2024-04-20",
    "referenceNumber": "INV001",
    "description": "Sale of goods to customer ABC",
    "entries": [
      {
        "ledgerId": "LEDGER_ID_CASH",
        "type": "DEBIT",
        "amount": 5000,
        "description": "Cash received from customer"
      },
      {
        "ledgerId": "LEDGER_ID_SALES",
        "type": "CREDIT",
        "amount": 5000,
        "description": "Sales revenue"
      }
    ]
  }'
```

Expected Response:
```json
{
  "success": true,
  "message": "Transaction posted successfully",
  "data": {
    "voucherNumber": "SLS/2024/001",
    "voucherType": "SALES",
    "entries": [ ... ],
    "totalDebit": 5000,
    "totalCredit": 5000,
    "isBalanced": true,
    "status": "POSTED"
  }
}
```

### Step 4: Check Updated Trial Balance

```bash
curl http://localhost:5000/api/ledgers/reports/trial-balance
```

Expected Changes:
```json
{
  "totalDebit": 105000,    // Cash increased by 5000
  "totalCredit": 105000,   // Sales increased by 5000
  "isBalanced": true,      // Still balanced!
  "difference": 0
}
```

### Step 5: Post a Purchase Transaction

```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "voucherNumber": "PUR/2024/001",
    "voucherType": "PURCHASE",
    "transactionDate": "2024-04-21",
    "referenceNumber": "PO001",
    "description": "Purchase of goods from supplier",
    "entries": [
      {
        "ledgerId": "LEDGER_ID_EXPENSE",
        "type": "DEBIT",
        "amount": 2000,
        "description": "Goods purchased"
      },
      {
        "ledgerId": "LEDGER_ID_PAYABLE",
        "type": "CREDIT",
        "amount": 2000,
        "description": "Liability to supplier"
      }
    ]
  }'
```

### Step 6: Post a Payment Transaction

```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "voucherNumber": "PAY/2024/001",
    "voucherType": "PAYMENT",
    "transactionDate": "2024-04-22",
    "referenceNumber": "CHQ001",
    "description": "Paid rent for April",
    "entries": [
      {
        "ledgerId": "LEDGER_ID_RENT",
        "type": "DEBIT",
        "amount": 10000,
        "description": "Rent for April"
      },
      {
        "ledgerId": "LEDGER_ID_CASH",
        "type": "CREDIT",
        "amount": 10000,
        "description": "Cash paid out"
      }
    ]
  }'
```

### Step 7: Retrieve Transaction History

```bash
# Get all transactions
curl http://localhost:5000/api/transactions

# Get specific transaction
curl http://localhost:5000/api/transactions/SLS/2024/001

# Get all sales transactions
curl http://localhost:5000/api/transactions/type/SALES

# Get transactions in date range
curl http://localhost:5000/api/transactions/range/2024-04-01/2024-04-30
```

### Step 8: Get Account Statement

```bash
# Get Cash account statement (replace with actual ledger ID)
curl http://localhost:5000/api/transactions/account/LEDGER_ID_CASH
```

Response:
```json
{
  "success": true,
  "message": "Account statement retrieved successfully",
  "data": {
    "ledger": {
      "code": "1001",
      "name": "Cash in Hand",
      "type": "ASSET"
    },
    "openingBalance": 100000,
    "closingBalance": 95000,
    "statement": [
      {
        "date": "2024-04-20",
        "voucherNumber": "SLS/2024/001",
        "voucherType": "SALES",
        "debit": 5000,
        "credit": 0,
        "runningBalance": 105000
      },
      {
        "date": "2024-04-22",
        "voucherNumber": "PAY/2024/001",
        "voucherType": "PAYMENT",
        "debit": 0,
        "credit": 10000,
        "runningBalance": 95000
      }
    ]
  }
}
```

### Step 9: Void a Transaction

```bash
curl -X POST http://localhost:5000/api/transactions/SLS/2024/001/void \
  -H "Content-Type: application/json" \
  -d '{
    "voidReason": "Reversed due to customer return"
  }'
```

The system will:
1. Reverse the Cash account balance (-5000)
2. Reverse the Sales account balance (-5000)
3. Mark transaction as VOIDED
4. Keep it in database for audit trail

---

## Key Testing Scenarios

### Scenario 1: Valid Transaction ✓
```json
{
  "entries": [
    { "type": "DEBIT", "amount": 1000 },
    { "type": "CREDIT", "amount": 1000 }
  ]
}
// ✓ PASSED: 1000 = 1000
```

### Scenario 2: Unbalanced Transaction ❌
```json
{
  "entries": [
    { "type": "DEBIT", "amount": 1000 },
    { "type": "CREDIT", "amount": 500 }
  ]
}
// ✗ FAILED: 1000 ≠ 500
// Error: "Transaction not balanced"
```

### Scenario 3: Multiple Debits and Credits ✓
```json
{
  "entries": [
    { "type": "DEBIT", "amount": 1000 },   // Sale 1
    { "type": "DEBIT", "amount": 2000 },   // Sale 2
    { "type": "CREDIT", "amount": 2000 },  // Tax
    { "type": "CREDIT", "amount": 1000 }   // Discount reversal
  ]
}
// ✓ PASSED: 3000 = 3000
```

### Scenario 4: Duplicate Voucher ❌
```bash
POST /api/transactions { "voucherNumber": "SLS/2024/001", ... }
POST /api/transactions { "voucherNumber": "SLS/2024/001", ... }  # Same number!
// ✗ FAILED: "Voucher number already exists"
```

### Scenario 5: Invalid Ledger ❌
```json
{
  "entries": [
    { "ledgerId": "INVALID_ID", "type": "DEBIT", "amount": 1000 },
    { "ledgerId": "VALID_ID", "type": "CREDIT", "amount": 1000 }
  ]
}
// ✗ FAILED: "Ledger not found"
```

---

## Verification Checklist

After running tests, verify:

- [ ] Server starts without errors
- [ ] MongoDB connection successful
- [ ] Ledgers created with correct codes
- [ ] Trial Balance shows all accounts
- [ ] Trial Balance is always balanced (Dr = Cr)
- [ ] Sales transaction posted
- [ ] Ledger balances updated correctly
- [ ] Account statement shows running balance
- [ ] Transaction voiding reverses balances
- [ ] Cannot post unbalanced transactions
- [ ] Cannot duplicate voucher numbers

---

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB
```bash
brew services start mongodb-community
```

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution:** Kill the process or use different port
```bash
kill -9 $(lsof -t -i:5000)
# Or change port in .env file
```

### Validation Errors
```
"errors": ["Ledger code must be alphanumeric"]
```
**Solution:** Check request data matches schema

### Unbalanced Transaction Error
```
"Transaction not balanced. Total Debit: 1000, Total Credit: 500"
```
**Solution:** Ensure sum of debits = sum of credits

---

## File Structure Created

```
Accounting Software/
├── models/
│   ├── Ledger.js
│   ├── Transaction.js
│   ├── Entry.js
│   ├── Inventory.js
│   └── GST.js
├── services/
│   ├── ledgerService.js
│   └── transactionService.js
├── controllers/
│   ├── ledgerController.js
│   └── transactionController.js
├── routes/
│   ├── ledgerRoutes.js
│   └── transactionRoutes.js
├── validators/
│   ├── ledgerValidator.js
│   └── transactionValidator.js
├── config/
│   └── database.js
├── server.js
├── package.json
├── .env
├── SCHEMA_EXPLANATION.md
├── STEP2_LEDGER_API.md
├── STEP3_TRANSACTION_SYSTEM.md
└── QUICK_START_GUIDE.md (this file)
```

---

## What's Next?

The foundation is complete! Next steps:

1. **GST Calculation System** - Add tax calculations
2. **Inventory Management** - Track stock levels
3. **Accounting Reports** - P&L, Balance Sheet
4. **API Improvements** - Batch transactions, bulk operations
5. **UI Development** - HTML/CSS/JS forms for data entry

The core double-entry accounting system is ready for production use!

