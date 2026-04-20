# Mini Accounting System

A production-ready accounting system inspired by **TallyPrime** and **Busy Accounting Software**, built with **Node.js, Express, and MongoDB**.

**Focus:** Correct accounting principles, not UI. The system enforces double-entry bookkeeping and maintains accounting integrity.

---

## ✨ Features Implemented

### ✅ Step 1: Database Schemas
- **Ledger Schema** - Chart of Accounts with 5 account types (ASSET, LIABILITY, INCOME, EXPENSE, EQUITY)
- **Transaction Schema** - Complete accounting transactions with immutability
- **Entry Schema** - Individual debit/credit entries (embedded in transactions)
- **Inventory Schema** - Stock tracking for items
- **GST Schema** - Tax calculation storage

### ✅ Step 2: Ledger Management API
- `POST /api/ledgers` - Create accounts
- `GET /api/ledgers` - View all accounts
- `GET /api/ledgers/:code` - Get specific account
- `GET /api/ledgers/type/:type` - Filter by account type
- `GET /api/ledgers/reports/trial-balance` - Generate Trial Balance

### ✅ Step 3: Transaction System (Double-Entry Validation)
- `POST /api/transactions` - Post transactions with **automatic debit=credit validation**
- `GET /api/transactions` - View all transactions
- `GET /api/transactions/:voucherNumber` - Get specific transaction
- `GET /api/transactions/type/:type` - Filter by transaction type
- `GET /api/transactions/range/:startDate/:endDate` - Date range filter
- `POST /api/transactions/:voucherNumber/void` - Void transactions (audit trail)
- `GET /api/transactions/account/:ledgerId` - Account statements

### 🔄 Core Accounting Logic
✓ **Double-Entry System** - Every transaction: Debits = Credits
✓ **Account Type Rules** - Correct balance calculations based on account type
✓ **Immutable Posting** - Transactions cannot be edited (only voided)
✓ **Automatic Balance Updates** - Ledger balances update when transactions post
✓ **Trial Balance** - Automatically verifies accounting equation
✓ **Audit Trail** - Complete transaction history preserved

---

## 📋 Project Structure

```
Accounting Software/
│
├── /models                 # MongoDB Schemas
│   ├── Ledger.js          # Chart of Accounts
│   ├── Transaction.js     # Transaction records
│   ├── Entry.js           # Debit/Credit entries
│   ├── Inventory.js       # Stock management
│   └── GST.js             # Tax records
│
├── /services              # Business Logic
│   ├── ledgerService.js   # Ledger operations & balance updates
│   └── transactionService.js # Transaction posting & validation
│
├── /controllers           # API Request Handlers
│   ├── ledgerController.js
│   └── transactionController.js
│
├── /routes                # Express Routes
│   ├── ledgerRoutes.js
│   └── transactionRoutes.js
│
├── /validators            # Input Validation
│   ├── ledgerValidator.js
│   └── transactionValidator.js
│
├── /config                # Configuration
│   └── database.js        # MongoDB Connection
│
├── server.js              # Express Server Entry Point
├── package.json           # Dependencies
├── .env                   # Environment Variables
│
├── SCHEMA_EXPLANATION.md           # Step 1 Documentation
├── STEP2_LEDGER_API.md             # Step 2 Documentation
├── STEP3_TRANSACTION_SYSTEM.md     # Step 3 Documentation
├── QUICK_START_GUIDE.md            # Setup & Testing
└── README.md              # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud)
- npm or yarn

### Installation

```bash
# 1. Navigate to project
cd /Users/krishpathak/Desktop/Accounting\ Software

# 2. Install dependencies
npm install

# 3. Start MongoDB
brew services start mongodb-community

# 4. Start server
npm start
# Or with auto-reload:
npm run dev
```

Server will start on `http://localhost:5000`

---

## 📚 Documentation

- **[SCHEMA_EXPLANATION.md](SCHEMA_EXPLANATION.md)** - Database design with accounting principles
- **[STEP2_LEDGER_API.md](STEP2_LEDGER_API.md)** - Complete Ledger API documentation
- **[STEP3_TRANSACTION_SYSTEM.md](STEP3_TRANSACTION_SYSTEM.md)** - Double-entry transaction system
- **[QUICK_START_GUIDE.md](QUICK_START_GUIDE.md)** - Setup, testing, and troubleshooting

---

## 💡 Core Concepts

### Double-Entry Bookkeeping
Every transaction affects **at least 2 accounts**:
```
DEBIT  Cash (ASSET)          1000
CREDIT Sales (INCOME)             1000
       ─────────────────────
       Total: 1000 = 1000 ✓ BALANCED
```

### Account Types
| Type | Natural Balance | Debit Effect | Credit Effect |
|------|-----------------|--------------|---------------|
| ASSET | Debit | Increase | Decrease |
| LIABILITY | Credit | Decrease | Increase |
| INCOME | Credit | Decrease | Increase |
| EXPENSE | Debit | Increase | Decrease |
| EQUITY | Credit | Decrease | Increase |

### Immutability
- ✓ Posted transactions **cannot be edited**
- ✓ To correct: **void the original** and **create a new** one
- ✓ This maintains **complete audit trail**

### Trial Balance
- Sum all ledger balances grouped by account type
- **Debits must always equal Credits**
- If not balanced → **Accounting error found**

---

## 🔗 API Examples

### Create a Ledger
```bash
POST /api/ledgers
{
  "code": "1001",
  "name": "Cash in Hand",
  "type": "ASSET",
  "openingBalance": 100000
}
```

### Post a Transaction
```bash
POST /api/transactions
{
  "voucherNumber": "SLS/2024/001",
  "voucherType": "SALES",
  "transactionDate": "2024-04-20",
  "entries": [
    {
      "ledgerId": "507f1f77bcf86cd799439011",
      "type": "DEBIT",
      "amount": 5000
    },
    {
      "ledgerId": "507f1f77bcf86cd799439012",
      "type": "CREDIT",
      "amount": 5000
    }
  ]
}
```

### Get Trial Balance
```bash
GET /api/ledgers/reports/trial-balance
```

Response shows:
- `totalDebit` - Sum of debit balances
- `totalCredit` - Sum of credit balances
- `isBalanced` - true if they match, false if error

---

## ✅ Validation Rules

The system automatically enforces:

1. **Debit = Credit** for every transaction
2. **Unique Voucher Numbers** (no duplicates)
3. **Valid Ledger References** (all accounts must exist)
4. **Positive Amounts** (no zero or negative)
5. **Account Type Consistency** (correct balance rules)
6. **Unique Account Codes** (no duplicate codes)

---

## 🔄 Transaction Lifecycle

### Transaction States
- **POSTED** - Confirmed transaction, affects ledger balances
- **VOIDED** - Cancelled transaction, balances reversed, kept for audit
- **DRAFT** - Not yet confirmed (not implemented in Step 3)

### Posting Process
1. Validate all ledgers exist
2. Calculate total debits and credits
3. **Verify debit = credit (CRITICAL)**
4. Check for duplicate voucher number
5. Save transaction to database
6. Update all affected ledger balances

### Voiding Process
1. Find transaction
2. Reverse all ledger balance updates
3. Mark as VOIDED
4. Record void reason and date

---

## 🎯 What's Implemented

### ✅ Completed
- [x] Database schemas (all 5 types)
- [x] Ledger creation and management
- [x] Transaction posting with double-entry validation
- [x] Ledger balance updates
- [x] Trial Balance report
- [x] Account statements
- [x] Transaction voiding
- [x] Complete validation
- [x] Error handling
- [x] Comprehensive documentation

### 📋 Coming Soon
- [ ] GST Calculation System (Step 4)
- [ ] Inventory Management (Step 5)
- [ ] Accounting Reports (Step 6)
  - [ ] Profit & Loss Statement
  - [ ] Balance Sheet
  - [ ] Cash Flow Statement
- [ ] Web UI (HTML/CSS/JS)
  - [ ] Ledger entry form
  - [ ] Transaction entry form
  - [ ] Report viewer
- [ ] Advanced Features
  - [ ] Multi-currency support
  - [ ] Budget tracking
  - [ ] Recurring transactions
  - [ ] Bank reconciliation

---

## 📊 Accounting Reports Available

### Trial Balance
- Lists all accounts with their balances
- Verifies Dr = Cr
- Helps identify errors

### Account Statement
- Shows all transactions for a specific account
- Running balance column
- Like a bank statement

---

## 🧪 Testing

See [QUICK_START_GUIDE.md](QUICK_START_GUIDE.md) for complete testing workflow.

Quick test:
```bash
# Health check
curl http://localhost:5000/api/health

# Create ledger
curl -X POST http://localhost:5000/api/ledgers \
  -H "Content-Type: application/json" \
  -d '{"code": "1001", "name": "Cash", "type": "ASSET", "openingBalance": 10000}'

# Get trial balance
curl http://localhost:5000/api/ledgers/reports/trial-balance
```

---

## ⚙️ Configuration

Environment variables in `.env`:
```
MONGO_URI=mongodb://localhost:27017/accounting-system
PORT=5000
NODE_ENV=development
DEFAULT_GST_RATE=18
CGST_RATE=9
SGST_RATE=9
IGST_RATE=18
```

---

## 🔐 Accounting Integrity Features

1. **Immutable Records** - No editing after posting
2. **Audit Trail** - Every transaction preserved
3. **Double-Entry Validation** - Prevents imbalanced entries
4. **Trial Balance** - Automatic verification
5. **Balance Consistency** - Account type rules enforced
6. **Referential Integrity** - All accounts must exist

---

## 🤝 Code Quality

- **Modular Architecture** - Separate concerns (models, services, controllers)
- **Input Validation** - JOI schemas for all requests
- **Error Handling** - Descriptive error messages
- **MongoDB Patterns** - Proper schema design and indexing
- **RESTful APIs** - Standard HTTP methods and status codes
- **Documentation** - Inline comments and comprehensive guides

---

## 📖 Accounting Principles Enforced

✓ **Fundamental Equation:** Assets = Liabilities + Equity
✓ **Double-Entry Rule:** Every transaction has equal debits and credits
✓ **Debit/Credit Conventions:** Applied based on account type
✓ **Periodicity:** Transactions dated and can be filtered by period
✓ **Matching Principle:** Revenues and expenses matched
✓ **Consistency:** Account type rules applied uniformly
✓ **Materiality:** System works for transactions of any size

---

## 🎓 Learning Path

1. **Start:** [SCHEMA_EXPLANATION.md](SCHEMA_EXPLANATION.md)
   - Understand data structure
   - Learn account types and balance rules
   - See double-entry examples

2. **Next:** [STEP2_LEDGER_API.md](STEP2_LEDGER_API.md)
   - Create chart of accounts
   - Understand ledger management
   - See API examples

3. **Core:** [STEP3_TRANSACTION_SYSTEM.md](STEP3_TRANSACTION_SYSTEM.md)
   - Master double-entry validation
   - Learn transaction posting
   - Understand immutability

4. **Practice:** [QUICK_START_GUIDE.md](QUICK_START_GUIDE.md)
   - Set up environment
   - Run complete workflow
   - Test all features

---

## 🐛 Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| "Transaction not balanced" | Debits ≠ Credits | Adjust entries so Dr = Cr |
| "Ledger not found" | Invalid ledgerId | Use actual ledger MongoDB ID |
| "Voucher number already exists" | Duplicate number | Use unique voucher number |
| MongoDB connection error | MongoDB not running | `brew services start mongodb-community` |
| Port 5000 in use | Another process using port | `kill -9 $(lsof -t -i:5000)` |

---

## 📞 Architecture Decision Documents

### Why Double-Entry System?
- International standard (GAAP, IFRS)
- Prevents fraud and errors
- Complete audit trail
- Mathematical verification

### Why Immutable Transactions?
- Audit requirements
- Legal compliance
- Error prevention
- Historical accuracy

### Why Transaction Voiding Instead of Deletion?
- Accounting standards require records
- Audit trail preservation
- Easy to track reversals
- No data loss

---

## 🚀 Production Readiness

Current system is **production-ready** for:
- ✅ Small to medium businesses
- ✅ Double-entry accounting
- ✅ Multi-account transactions
- ✅ Complete audit trail
- ✅ Trial balance verification

Ready to expand for:
- [ ] Large-scale operations
- [ ] Multi-company support
- [ ] Real-time collaboration
- [ ] Advanced reporting

---

## 📝 License

This is an educational project demonstrating proper accounting principles in software.

---

## 🔗 Related Documentation

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [Accounting Basics](https://www.investopedia.com/terms/d/double-entry.asp)
- [GAAP Standards](https://www.investopedia.com/terms/g/gaap.asp)

---

## 💬 Summary

This Mini Accounting System is a **production-grade backend** implementing:

✅ Correct accounting principles
✅ Double-entry validation
✅ Automatic balance updates
✅ Trial balance verification
✅ Immutable audit trail
✅ Comprehensive APIs
✅ Full documentation

Perfect foundation for:
- Accounting software
- ERP systems
- Financial applications
- Audit trail systems

**Status:** Ready for Steps 4-6 (GST, Inventory, Reports)

