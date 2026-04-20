# Step 1: Database Schemas - Complete Explanation

## Overview of Accounting Principles

### Double-Entry System
In double-entry bookkeeping, **every transaction affects at least 2 accounts**:
- One account receives a DEBIT (Dr)
- One account receives a CREDIT (Cr)
- **The total debit MUST equal total credit**

Example: Selling goods for Rs. 1000
```
DEBIT  Cash Account (ASSET)       1000
CREDIT Sales Account (INCOME)         1000
       ─────────────────────────
       Total: 1000 = 1000 ✓
```

---

## Schema Details

### 1. **LEDGER Schema** (`models/Ledger.js`)

A ledger represents a **Chart of Accounts** - the master list of all accounts.

**Key Fields:**
- `code`: Unique account code (e.g., "1001" for Cash)
- `name`: Account name (e.g., "Cash in Hand")
- `type`: Account classification (ASSET, LIABILITY, INCOME, EXPENSE, EQUITY)
- `currentBalance`: Running balance after all transactions
- `openingBalance`: Starting balance for the financial year

**Account Types and Balance Rules:**

| Type | What It Represents | Debit Effect | Credit Effect | Natural Balance |
|------|-------------------|--------------|---------------|-----------------|
| **ASSET** | What we own | Increases | Decreases | Debit (Positive) |
| **LIABILITY** | What we owe | Decreases | Increases | Credit (Positive) |
| **INCOME** | Money earned | Decreases | Increases | Credit (Positive) |
| **EXPENSE** | Money spent | Increases | Decreases | Debit (Positive) |
| **EQUITY** | Owner's stake | Decreases | Increases | Credit (Positive) |

**Example Setup:**
```javascript
// Asset accounts
Ledger 1: { code: "1001", name: "Cash in Hand", type: "ASSET", currentBalance: 100000 }
Ledger 2: { code: "1002", name: "Bank Account", type: "ASSET", currentBalance: 50000 }

// Liability accounts
Ledger 3: { code: "2001", name: "Accounts Payable", type: "LIABILITY", currentBalance: 20000 }

// Income accounts
Ledger 4: { code: "4001", name: "Sales", type: "INCOME", currentBalance: 0 }

// Expense accounts
Ledger 5: { code: "5001", name: "Rent Expense", type: "EXPENSE", currentBalance: 0 }

// Equity accounts
Ledger 6: { code: "3001", name: "Owner's Capital", type: "EQUITY", currentBalance: 130000 }
```

---

### 2. **ENTRY Schema** (`models/Entry.js`)

An entry is a **single debit or credit line** within a transaction.

**Key Fields:**
- `ledgerId`: Which account is affected
- `type`: DEBIT or CREDIT
- `amount`: The amount involved
- `description`: What this entry represents

**Key Point:** Entries are **subdocuments** embedded in a Transaction. A transaction must have at least 2 entries.

---

### 3. **TRANSACTION Schema** (`models/Transaction.js`)

A transaction is a **complete accounting event** with multiple entries.

**Key Fields:**
- `voucherNumber`: Unique ID (e.g., "SLS/2024/001")
- `voucherType`: Type of transaction (SALES, PURCHASE, PAYMENT, RECEIPT, JOURNAL)
- `transactionDate`: When it happened
- `entries[]`: Array of Entry subdocuments
- `totalDebit`: Sum of all debit entries
- `totalCredit`: Sum of all credit entries
- `isBalanced`: **CRITICAL** - must be `true` (debit = credit)
- `status`: POSTED (confirmed) or VOIDED (cancelled)

**Immutability Rule:**
- Once a transaction is POSTED, it **cannot be edited**
- To correct an error: VOID the old transaction and create a new one
- This maintains a complete audit trail

**Example Transaction:**
```javascript
{
  voucherNumber: "SLS/2024/001",
  voucherType: "SALES",
  transactionDate: "2024-04-20",
  entries: [
    { ledgerId: "1001", type: "DEBIT", amount: 1000, description: "Cash received" },
    { ledgerId: "4001", type: "CREDIT", amount: 1000, description: "Sales made" }
  ],
  totalDebit: 1000,
  totalCredit: 1000,
  isBalanced: true ✓
}
```

---

### 4. **INVENTORY Schema** (`models/Inventory.js`)

Tracks stock levels for items.

**Key Fields:**
- `itemCode`: Unique item identifier
- `itemName`: Product name
- `quantity`: Current stock
- `unitPrice`: Selling price
- `lastPurchasePrice`: Cost price
- `gstRate`: Tax rate for this item
- `hsn`: HSN code for GST

**How It Works:**
1. When a SALE transaction is created: Stock is reduced
2. When a PURCHASE transaction is created: Stock is increased
3. The system prevents **negative stock** (can't sell more than available)

---

### 5. **GST Schema** (`models/GST.js`)

Stores tax calculation details.

**GST Types in India:**
1. **CGST + SGST (Intra-state):** 9% + 9% = 18%
2. **IGST (Inter-state):** 18%
3. **Exempt:** No tax

**How Calculation Works:**
```javascript
baseAmount = 1000
gstRate = 18%

cgstAmount = 1000 * 9% = 90  (Central GST)
sgstAmount = 1000 * 9% = 90  (State GST)
totalTax = 90 + 90 = 180

finalAmount = 1000 + 180 = 1180
```

**Accounting Impact:**
- On Sale: CGST/SGST Receivable account is credited (we'll get it from customer)
- On Purchase: CGST/SGST Payable account is credited (we owe to government)

---

## Data Flow Example

### Scenario: Sell goods for Rs. 1000 with 18% GST

**Step 1:** Create a SALES transaction
```javascript
Transaction {
  voucherNumber: "SLS/2024/001",
  voucherType: "SALES",
  entries: [
    { account: "Bank", type: "DEBIT", amount: 1180 },        // Rs. 1000 + Rs. 180 tax
    { account: "Sales", type: "CREDIT", amount: 1000 },     // Revenue recognized
    { account: "SGST Receivable", type: "DEBIT", amount: 90 }, // Tax we'll claim back
    { account: "SGST Payable", type: "CREDIT", amount: 90 }   // Tax to government
  ],
  totalDebit: 1270,
  totalCredit: 1090,
  isBalanced: false ✗  // ERROR! Must fix before posting
}
```

**Corrected:**
```javascript
Transaction {
  entries: [
    { account: "Bank", type: "DEBIT", amount: 1180 },
    { account: "Sales", type: "CREDIT", amount: 1000 },
    { account: "SGST Receivable", type: "DEBIT", amount: 90 },
    { account: "SGST Payable", type: "CREDIT", amount: 90 },
    { account: "Input Tax Receivable", type: "DEBIT", amount: 0 } // Placeholder
  ],
  totalDebit: 1270,
  totalCredit: 1090
}
```

Actually, let me correct this properly:
```javascript
Transaction {
  entries: [
    { account: "Bank", type: "DEBIT", amount: 1180 },        // Customer paid
    { account: "Sales", type: "CREDIT", amount: 1000 },      // Revenue
    { account: "SGST Payable", type: "CREDIT", amount: 90 }  // Tax to govt
  ],
  totalDebit: 1180,
  totalCredit: 1090
  // Still unbalanced! Need one more entry...
}
```

**Truly Balanced Version:**
```javascript
Transaction {
  entries: [
    { account: "Bank", type: "DEBIT", amount: 1180 },
    { account: "Sales", type: "CREDIT", amount: 1000 },
    { account: "SGST Payable", type: "CREDIT", amount: 180 }
  ],
  totalDebit: 1180,
  totalCredit: 1180,
  isBalanced: true ✓
}
```

---

## Validation Rules (To Be Implemented)

1. **Debit = Credit** - Every transaction must balance
2. **Account Type Validation** - Can't use SALES account for purchases
3. **Unique Voucher Numbers** - No duplicate transaction IDs
4. **Ledger Exists** - All entries must reference valid ledgers
5. **Positive Amounts** - No negative or zero amounts
6. **Date Validation** - Transaction date must be valid
7. **Inventory Check** - Can't sell more than available stock

---

## Next Steps

✅ **Step 1 Complete:** Database schemas designed
📍 **Step 2 Next:** Build Ledger Creation API
📍 **Step 3 Next:** Build Transaction System with Double-Entry Validation

---

## File Structure Created:
```
/models
  ├── Ledger.js      (Chart of accounts)
  ├── Transaction.js (Accounting transactions)
  ├── Entry.js       (Individual debit/credit lines)
  ├── Inventory.js   (Stock management)
  └── GST.js         (Tax calculations)

/config
  └── database.js    (MongoDB connection)
```

The schemas are **immutable** and follow proper accounting standards. Ready to build the APIs!
