# UI Layout Visual Guide

## 🎨 Application Layout

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         MINI ACCOUNTING SYSTEM                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────────┐  ┌────────────────────────────────────────────────┐ │
│  │  SIDEBAR     │  │          MAIN CONTENT AREA                     │ │
│  │  (250px)     │  │                                                │ │
│  │              │  │  ┌──────────────────────────────────────────┐ │ │
│  │ Accounting   │  │  │ Dashboard  (title)                       │ │ │
│  │ Mini System  │  │  │ Welcome to Mini Accounting System (sub)  │ │ │
│  │              │  │  └──────────────────────────────────────────┘ │ │
│  │ • Dashboard  │  │                                                │ │
│  │ • Ledger ►   │  │  ┌──────────────────────────────────────────┐ │ │
│  │ • Transact...│  │  │ [Success/Error Alerts]                   │ │ │
│  │ • Reports    │  │  └──────────────────────────────────────────┘ │ │
│  │              │  │                                                │ │
│  │              │  │  ┌──────────┐ ┌──────────┐ ┌──────────┐       │ │
│  │              │  │  │ 3 Ledgers│ │ 12 Trans │ │  Active  │       │ │
│  │              │  │  │   [STAT] │ │ [STAT]   │ │ [STATUS] │       │ │
│  │              │  │  └──────────┘ └──────────┘ └──────────┘       │ │
│  │              │  │                                                │ │
│  │              │  │  Recent Ledgers                               │ │
│  │              │  │  ┌──────────────────────────────────────────┐ │ │
│  │              │  │  │ Code  │ Name        │ Type   │ Balance  │ │ │
│  │              │  │  ├──────────────────────────────────────────┤ │ │
│  │              │  │  │ BANK  │ Bank Accnt  │ ASSET  │ 50000.00 │ │ │
│  │              │  │  │ SALE  │ Sales Acct  │ INCOME │ 10000.00 │ │ │
│  │              │  │  └──────────────────────────────────────────┘ │ │
│  │              │  │                                                │ │
│  │ Status:      │  │                                                │ │
│  │ ● Connected  │  │                                                │ │
│  └──────────────┘  └────────────────────────────────────────────────┘ │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 📋 Create Ledger Page Layout

```
┌─────────────────────────────────────────────────────────────────────────┐
│ Create Ledger                                                           │
│ Add new ledger accounts                                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────────────────────┐  ┌──────────────────────────────────┐   │
│  │ CREATE NEW LEDGER        │  │ EXISTING LEDGERS                 │   │
│  │                          │  │                                  │   │
│  │ [Ledger Name______]      │  │ [Filter: All Types ▼]           │   │
│  │ [Ledger Code______]      │  │                                  │   │
│  │ [Account Type ▼]         │  │ ┌──────────────────────────────┐ │   │
│  │   - Asset                │  │ │Code │Name    │Type  │Bal(O) │ │   │
│  │   - Liability            │  │ ├──────────────────────────────┤ │   │
│  │   - Equity               │  │ │BANK │Bank    │ASSET │10000  │ │   │
│  │   - Income               │  │ │SALE │Sales   │INCOM │5000   │ │   │
│  │   - Expense              │  │ │EXPE │Expense │EXPEN │2000   │ │   │
│  │                          │  │ │LIAB │Loan    │LIAB  │30000  │ │   │
│  │ [Opening Balance: 0.00]  │  │ └──────────────────────────────┘ │   │
│  │ [Description_________]   │  │                                  │   │
│  │ [_____________________]  │  │                                  │   │
│  │                          │  │                                  │   │
│  │ [Create Ledger Button]   │  │                                  │   │
│  │                          │  │                                  │   │
│  └──────────────────────────┘  └──────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 📝 Record Transaction Page Layout

```
┌─────────────────────────────────────────────────────────────────────────┐
│ Record Transaction                                                      │
│ Record financial transactions                                           │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────────────────────┐  ┌──────────────────────────────────┐   │
│  │ TRANSACTION FORM         │  │ RECENT TRANSACTIONS              │   │
│  │                          │  │                                  │   │
│  │ [Voucher Number: TXN001] │  │ ┌──────────────────────────────┐ │   │
│  │ [Voucher Type: ▼]        │  │ │Vouch│Type  │Date      │Amount│ │   │
│  │   - Sales                │  │ ├──────────────────────────────┤ │   │
│  │   - Purchase             │  │ │TXN01│SALES │2024-01-15│1000  │ │   │
│  │   - Journal              │  │ │TXN02│PURCH │2024-01-14│5000  │ │   │
│  │   - Receipt              │  │ │TXN03│JOURN │2024-01-13│2500  │ │   │
│  │   - Payment              │  │ └──────────────────────────────┘ │   │
│  │                          │  │                                  │   │
│  │ [Date: 2024-01-15]       │  │                                  │   │
│  │                          │  │                                  │   │
│  │ DEBIT ENTRY              │  │                                  │   │
│  │ [Account: Bank ▼]        │  │                                  │   │
│  │ [Amount: 1000.00]        │  │                                  │   │
│  │                          │  │                                  │   │
│  │ CREDIT ENTRY             │  │                                  │   │
│  │ [Account: Sales ▼]       │  │                                  │   │
│  │ [Amount: 1000.00] [❌]   │  │                                  │   │
│  │                          │  │                                  │   │
│  │ [+ Add Another Entry]    │  │                                  │   │
│  │                          │  │                                  │   │
│  │ [Record Transaction]     │  │                                  │   │
│  │                          │  │                                  │   │
│  └──────────────────────────┘  └──────────────────────────────────┘   │
│                                                                         │
│  ✓ Debits must equal Credits                                           │
│  ✓ All fields validated                                                │
│  ✓ Success message on submit                                           │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Reports Page Layout

```
┌─────────────────────────────────────────────────────────────────────────┐
│ Reports                                                                 │
│ View financial reports and statements                                   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  [Trial Balance] [Profit & Loss]  ← Tab Navigation                     │
│  ─────────────────────────────────                                     │
│                                                                         │
│  TRIAL BALANCE REPORT                                                  │
│  ┌────────────────────────────────────────────────────────────────┐   │
│  │ Ledger Name        │ Type     │ Debit      │ Credit             │   │
│  ├────────────────────────────────────────────────────────────────┤   │
│  │ Bank Account       │ ASSET    │ 50,000.00  │                   │   │
│  │ Cash               │ ASSET    │ 10,000.00  │                   │   │
│  │ Sales              │ INCOME   │            │ 30,000.00         │   │
│  │ Expense            │ EXPENSE  │  8,000.00  │                   │   │
│  │ Loan               │ LIABILITY│            │ 35,000.00         │   │
│  ├────────────────────────────────────────────────────────────────┤   │
│  │ TOTAL              │          │ 68,000.00  │ 65,000.00         │   │
│  └────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  NOTE: Trial balance should show Debit = Credit when system is healthy │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│  [Trial Balance] [Profit & Loss] ← Switched Tab                         │
│  ─────────────────────────────────                                      │
│                                                                         │
│  PROFIT & LOSS STATEMENT                                               │
│  ┌──────────────────────────────────┐                                  │
│  │ Income Accounts      │ Amount     │                                  │
│  ├──────────────────────────────────┤                                  │
│  │ Sales Revenue        │ 30,000.00  │                                  │
│  │ Service Income       │  5,000.00  │                                  │
│  ├──────────────────────────────────┤                                  │
│  │ TOTAL INCOME         │ 35,000.00  │                                  │
│  └──────────────────────────────────┘                                  │
│                                                                         │
│  ┌──────────────────────────────────┐                                  │
│  │ Expense Accounts     │ Amount     │                                  │
│  ├──────────────────────────────────┤                                  │
│  │ Office Expense       │  2,000.00  │                                  │
│  │ Utilities            │  1,000.00  │                                  │
│  │ Salaries             │  5,000.00  │                                  │
│  ├──────────────────────────────────┤                                  │
│  │ TOTAL EXPENSE        │  8,000.00  │                                  │
│  └──────────────────────────────────┘                                  │
│                                                                         │
│  ┌──────────────────────────────────┐                                  │
│  │ NET PROFIT           │ 27,000.00  │  ← Green if profit, red if loss │
│  └──────────────────────────────────┘                                  │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Scheme

```
PRIMARY COLORS:
├─ Dark Sidebar:     #2c3e50  (dark blue-gray)
├─ White BG:         #ffffff  (pure white)
├─ Light Gray BG:    #f5f5f5  (content background)
├─ Border Color:     #e0e0e0  (light gray)
└─ Text Color:       #333333  (dark gray)

ACTION COLORS:
├─ Primary Button:   #3498db  (bright blue)
├─ Success Alert:    #27ae60  (green)
├─ Error Alert:      #e74c3c  (red)
├─ Warning Alert:    #f39c12  (orange)
└─ Info Alert:       #3498db  (blue)

STATES:
├─ Hover:            #34495e  (darker sidebar)
├─ Focus:            #3498db  (blue border)
├─ Active:           #3498db  (blue)
├─ Disabled:         opacity 0.6
└─ Loading:          spinner animation
```

---

## 📱 Responsive Behavior

### **Desktop (1024px+)**
```
┌─────────┬──────────────────────────────────┐
│         │                                  │
│ Sidebar │     Two-Column Layout            │
│ (250px) │  [Form]      │   [List/Table]    │
│         │              │                  │
└─────────┴──────────────────────────────────┘
```

### **Tablet (768px - 1024px)**
```
┌─────────┬──────────────────────────────────┐
│         │                                  │
│ Sidebar │     Single Column Layout         │
│ (250px) │  [Form]                          │
│         │  [List/Table below]              │
│         │                                  │
└─────────┴──────────────────────────────────┘
```

### **Mobile (< 768px)**
```
┌──────────────────────────────────────┐
│ [☰ Menu] | Accounting                │
├──────────────────────────────────────┤
│ Single Column Layout                 │
│ [Sidebar collapses/scrolls]          │
│                                      │
│ [Form Elements]                      │
│ [List/Table below]                   │
│                                      │
└──────────────────────────────────────┘
```

---

## 🎯 Form Elements

### **Input Field**
```
┌─────────────────────────────────────┐
│ Ledger Name *                       │
│ ┌─────────────────────────────────┐ │
│ │ [Enter ledger name]             │ │
│ └─────────────────────────────────┘ │
│ Focus: Blue border + shadow         │
└─────────────────────────────────────┘
```

### **Dropdown Select**
```
┌─────────────────────────────────────┐
│ Account Type *                      │
│ ┌─────────────────────────────────┐ │
│ │ [-- Select Type --        ▼]   │ │
│ │ ┌─────────────────────────────┐ │ │
│ │ │ Asset                       │ │ │
│ │ │ Liability                   │ │ │
│ │ │ Equity                      │ │ │
│ │ │ Income                      │ │ │
│ │ │ Expense                     │ │ │
│ │ └─────────────────────────────┘ │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

### **Button States**
```
Primary Button:
[Create Ledger]  ← Normal (blue)
[Create Ledger]  ← Hover (darker blue)
[Creating...]    ← Loading (disabled, spinner)

Secondary Button:
[+ Add Entry]    ← Normal (gray)
[+ Add Entry]    ← Hover (darker gray)

Danger Button:
[Remove]         ← Normal (red)
[Remove]         ← Hover (darker red)
```

---

## 🚨 Alert Messages

```
SUCCESS ALERT:
┌──────────────────────────────────────────┐
│ ✓ Ledger created successfully!           │ (green background)
└──────────────────────────────────────────┘

ERROR ALERT:
┌──────────────────────────────────────────┐
│ ✗ Error: Voucher number already exists   │ (red background)
└──────────────────────────────────────────┘

INFO ALERT:
┌──────────────────────────────────────────┐
│ ⓘ System is checking server connection   │ (blue background)
└──────────────────────────────────────────┘

WARNING ALERT:
┌──────────────────────────────────────────┐
│ ⚠ Debit and Credit totals do not match   │ (yellow background)
└──────────────────────────────────────────┘
```

---

## 📊 Table Styling

```
DATA TABLE:
┌────────────────────────────────────────────────────────┐
│ Code    │ Name           │ Type     │ Balance          │ (Header row)
├────────────────────────────────────────────────────────┤
│ BANK001 │ Bank Account   │ ASSET    │ 50,000.00        │
│ SALE001 │ Sales Revenue  │ INCOME   │ 10,000.00        │ (hover gray)
│ EXPE001 │ Office Exp     │ EXPENSE  │  5,000.00        │
├────────────────────────────────────────────────────────┤ (Total row)
│         │                │ TOTAL    │ 65,000.00        │
└────────────────────────────────────────────────────────┘
```

---

## 🔔 Navigation Flow

```
Dashboard
    ↓
[Create Ledger]  →  [Create Ledger Form]
                 →  [Ledgers List Table]
    ↓
[Record Transaction]  →  [Transaction Form]
                      →  [Recent Transactions]
    ↓
[Reports]  →  [Trial Balance Tab] (default)
           →  [Profit & Loss Tab]

Click any sidebar link: Smooth transition (no page reload)
```

---

## ✨ Key Visual Features

✅ **Clear Visual Hierarchy**: Headings, subheadings, body text
✅ **Professional Color Palette**: Blue/gray/white (accounting standard)
✅ **Consistent Spacing**: 20-30px padding/margins throughout
✅ **Form Focus States**: Clear visual feedback on input focus
✅ **Table Alternation**: Hover effect on rows for better readability
✅ **Button States**: Normal, Hover, Active, Disabled clearly distinct
✅ **Alert Messages**: Color-coded (green/red/blue/yellow)
✅ **Responsive Grids**: Layouts adapt to screen size
✅ **Loading States**: Spinners and "Loading..." messages
✅ **Border Accents**: Blue left border on active nav items

---

## 🎯 User Experience Flow

```
1. LOAD PAGE
   ↓
2. CHECK SERVER STATUS
   Server status → Connected ✓ (green indicator)
   ↓
3. LOAD DASHBOARD
   See statistics and recent data
   ↓
4. NAVIGATE TO LEDGER
   Create new ledger with form
   See list of existing ledgers
   Filter by type
   ↓
5. NAVIGATE TO TRANSACTION
   Create double-entry transaction
   Validation: Debit = Credit
   See recent transactions
   ↓
6. NAVIGATE TO REPORTS
   View Trial Balance
   Switch to Profit & Loss
   Analyze financial data
   ↓
7. BACK TO DASHBOARD
   See updated statistics
```

---

**This frontend provides a clean, professional, accounting-software-like interface!** 🎉
