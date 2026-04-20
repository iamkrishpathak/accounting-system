# Step 2: Ledger Creation API - Complete Documentation

## Overview

This step implements the **Ledger Management APIs** - the foundation of the accounting system.

A **Ledger** is an account in the Chart of Accounts. Every transaction must reference existing ledgers.

---

## API Endpoints

### 1. CREATE LEDGER
**Endpoint:** `POST /api/ledgers`

**Purpose:** Create a new account in the Chart of Accounts

**Request Body:**
```json
{
  "code": "1001",
  "name": "Cash in Hand",
  "type": "ASSET",
  "openingBalance": 100000,
  "description": "Cash kept in office"
}
```

**Required Fields:**
- `code` (string): Unique account code (alphanumeric, e.g., "1001")
- `name` (string): Account name (3-100 characters)
- `type` (enum): One of: ASSET, LIABILITY, INCOME, EXPENSE, EQUITY

**Optional Fields:**
- `openingBalance` (number): Starting balance (default: 0)
- `subType` (string): Sub-classification (e.g., "Current Asset")
- `description` (string): Notes (max 500 characters)
- `isActive` (boolean): Account active status (default: true)

**Success Response (201):**
```json
{
  "success": true,
  "message": "Ledger created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "code": "1001",
    "name": "Cash in Hand",
    "type": "ASSET",
    "subType": "",
    "openingBalance": 100000,
    "currentBalance": 100000,
    "description": "Cash kept in office",
    "isActive": true,
    "createdAt": "2024-04-20T10:30:00Z",
    "updatedAt": "2024-04-20T10:30:00Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Ledger code must be alphanumeric",
    "Ledger name must be at least 3 characters"
  ]
}
```

---

### 2. GET ALL LEDGERS
**Endpoint:** `GET /api/ledgers`

**Purpose:** Retrieve all active ledgers (Chart of Accounts)

**Query Parameters:** None

**Success Response (200):**
```json
{
  "success": true,
  "message": "Ledgers retrieved successfully",
  "count": 6,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "code": "1001",
      "name": "Cash in Hand",
      "type": "ASSET",
      "currentBalance": 100000
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "code": "2001",
      "name": "Accounts Payable",
      "type": "LIABILITY",
      "currentBalance": 20000
    }
    // ... more ledgers
  ]
}
```

---

### 3. GET LEDGER BY CODE
**Endpoint:** `GET /api/ledgers/:code`

**Purpose:** Retrieve a specific ledger by its code

**Path Parameters:**
- `code` (string): Ledger code (e.g., "1001")

**Success Response (200):**
```json
{
  "success": true,
  "message": "Ledger retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "code": "1001",
    "name": "Cash in Hand",
    "type": "ASSET",
    "subType": "Liquid Asset",
    "openingBalance": 100000,
    "currentBalance": 100000,
    "description": "Cash kept in office",
    "isActive": true
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Ledger with code \"1001\" not found"
}
```

---

### 4. GET LEDGERS BY TYPE
**Endpoint:** `GET /api/ledgers/type/:type`

**Purpose:** Get all accounts of a specific type (e.g., all ASSETS)

**Path Parameters:**
- `type` (enum): One of: ASSET, LIABILITY, INCOME, EXPENSE, EQUITY

**Example:** `GET /api/ledgers/type/ASSET`

**Success Response (200):**
```json
{
  "success": true,
  "message": "ASSET accounts retrieved successfully",
  "count": 3,
  "data": [
    {
      "code": "1001",
      "name": "Cash in Hand",
      "type": "ASSET",
      "currentBalance": 100000
    },
    {
      "code": "1002",
      "name": "Bank Account",
      "type": "ASSET",
      "currentBalance": 50000
    },
    {
      "code": "1003",
      "name": "Fixed Assets",
      "type": "ASSET",
      "currentBalance": 200000
    }
  ]
}
```

---

### 5. GET TRIAL BALANCE
**Endpoint:** `GET /api/ledgers/reports/trial-balance`

**Purpose:** Generate Trial Balance Report (CRITICAL for accounting)

**Description:**
- Sums all debit balances and credit balances
- Verifies that total debits = total credits
- If NOT balanced, there's an accounting error

**Query Parameters:** None

**Success Response (200):**
```json
{
  "success": true,
  "message": "Trial balance retrieved successfully",
  "data": {
    "totalDebit": 350000,
    "totalCredit": 350000,
    "isBalanced": true,
    "difference": 0,
    "balanceDetails": [
      {
        "code": "1001",
        "name": "Cash in Hand",
        "type": "ASSET",
        "balance": 100000
      },
      {
        "code": "1002",
        "name": "Bank Account",
        "type": "ASSET",
        "balance": 50000
      },
      {
        "code": "1003",
        "name": "Fixed Assets",
        "type": "ASSET",
        "balance": 200000
      },
      {
        "code": "2001",
        "name": "Accounts Payable",
        "type": "LIABILITY",
        "balance": 100000
      },
      {
        "code": "3001",
        "name": "Owner's Capital",
        "type": "EQUITY",
        "balance": 250000
      }
    ]
  }
}
```

---

## Implementation Details

### File Structure
```
/validators
  └── ledgerValidator.js    → Validates request data

/services
  └── ledgerService.js      → Business logic for ledgers

/controllers
  └── ledgerController.js   → Handles API requests

/routes
  └── ledgerRoutes.js       → Express route definitions

/models
  └── Ledger.js             → MongoDB schema

/config
  └── database.js           → MongoDB connection

server.js                    → Main Express server
```

### Key Business Logic (in `ledgerService.js`)

#### 1. **Creating a Ledger**
- Validates unique `code`
- Sets `currentBalance = openingBalance`
- Stores account type for transaction processing

#### 2. **Updating Balance** (Called during transaction posting)
```javascript
// For ASSET/EXPENSE accounts:
// Debit increases balance, Credit decreases
balanceChange = debitAmount - creditAmount

// For LIABILITY/INCOME/EQUITY accounts:
// Credit increases balance, Debit decreases
balanceChange = creditAmount - debitAmount
```

#### 3. **Trial Balance Calculation**
- Sums all balances correctly based on account type
- ASSET/EXPENSE accounts: debit balances are positive
- LIABILITY/INCOME/EQUITY accounts: credit balances are positive
- Reports if balanced (Dr = Cr) or if there's a difference

---

## Example Usage Flow

### Scenario: Set up Chart of Accounts for a new business

**Step 1: Create ASSET accounts**
```bash
POST /api/ledgers
{
  "code": "1001",
  "name": "Cash in Hand",
  "type": "ASSET",
  "openingBalance": 100000
}
→ Response: Ledger created ✓
```

**Step 2: Create LIABILITY accounts**
```bash
POST /api/ledgers
{
  "code": "2001",
  "name": "Accounts Payable",
  "type": "LIABILITY",
  "openingBalance": 50000
}
→ Response: Ledger created ✓
```

**Step 3: Create EQUITY accounts**
```bash
POST /api/ledgers
{
  "code": "3001",
  "name": "Owner's Capital",
  "type": "EQUITY",
  "openingBalance": 150000
}
→ Response: Ledger created ✓
```

**Step 4: Create INCOME accounts**
```bash
POST /api/ledgers
{
  "code": "4001",
  "name": "Sales",
  "type": "INCOME",
  "openingBalance": 0
}
→ Response: Ledger created ✓
```

**Step 5: Check Trial Balance**
```bash
GET /api/ledgers/reports/trial-balance
→ Response:
{
  "totalDebit": 100000,      // ASSET: Cash 100000
  "totalCredit": 200000,     // LIABILITY 50000 + EQUITY 150000
  "isBalanced": false,       // ✗ NOT BALANCED! ERROR!
  "difference": -100000      // Missing 100000
}
```

🚨 **Error Found!** Must create more accounts to balance.

**Step 6: Fix - Add more EQUITY to balance**
```bash
POST /api/ledgers
{
  "code": "3002",
  "name": "Retained Earnings",
  "type": "EQUITY",
  "openingBalance": 100000
}

GET /api/ledgers/reports/trial-balance
→ Response:
{
  "totalDebit": 100000,
  "totalCredit": 100000,  // 50000 (Liability) + 150000 + 100000 (Equity) = 300000... wait that's wrong
}
```

Let me recalculate:
- Assets (DEBIT): Cash 100000
- Liabilities (CREDIT): Accounts Payable 50000
- Equity (CREDIT): Capital 150000 + Retained Earnings 100000 = 250000
- Total Credit: 50000 + 250000 = 300000

This still doesn't balance. Trial Balance equation: **Assets = Liabilities + Equity**
- Assets = 100000
- Liabilities + Equity = 50000 + 250000 = 300000 ❌

This is a **business logic error**, not a ledger error. Need to adjust opening balances.

**Corrected Setup:**
- Cash (ASSET): 100000
- Payable (LIABILITY): 20000
- Capital (EQUITY): 80000
- **Trial Balance: 100000 (Dr) = 20000 + 80000 (Cr) ✓**

---

## Validation Rules Implemented

✓ **Code Uniqueness** - No duplicate account codes
✓ **Type Classification** - Only valid account types allowed
✓ **Name Length** - 3-100 characters
✓ **Balance Validation** - Positive balances only
✓ **Active Status** - Can mark accounts as inactive

---

## Next Steps

✅ **Step 1 Complete:** Database schemas designed
✅ **Step 2 Complete:** Ledger creation API built
📍 **Step 3 Next:** Transaction system with double-entry validation and ledger updates

In Step 3, we'll:
1. Create Transaction API
2. Validate double-entry (Dr = Cr)
3. Update ledger balances automatically
4. Prevent invalid transactions

