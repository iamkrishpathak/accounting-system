/**
 * LEDGER SCHEMA
 * 
 * Represents a chart of accounts in the accounting system.
 * Every ledger has a code, name, type, and running balance.
 * 
 * Account Types:
 * - ASSET: Resources owned (Bank, Cash, Fixed Assets)
 * - LIABILITY: Obligations (Accounts Payable, Loans)
 * - INCOME: Revenue earned (Sales, Service Income)
 * - EXPENSE: Costs incurred (Salaries, Rent)
 * - EQUITY: Owner's stake (Capital, Retained Earnings)
 * 
 * Accounting Rule: Balance calculation depends on account type
 * - ASSET/EXPENSE: Debit increases, Credit decreases (Dr + Cr-)
 * - LIABILITY/INCOME/EQUITY: Credit increases, Debit decreases (Cr + Dr-)
 */

const mongoose = require('mongoose');

const ledgerSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      description: 'Unique account code (e.g., 1001, 2001)'
    },
    name: {
      type: String,
      required: true,
      trim: true,
      description: 'Account name (e.g., "Sales Account", "Cash in Hand")'
    },
    type: {
      type: String,
      enum: ['ASSET', 'LIABILITY', 'INCOME', 'EXPENSE', 'EQUITY'],
      required: true,
      description: 'Classification for accounting rules'
    },
    subType: {
      type: String,
      description: 'Optional sub-classification (e.g., "Current Asset", "Operating Expense")'
    },
    openingBalance: {
      type: Number,
      default: 0,
      description: 'Balance at the start of the financial year'
    },
    currentBalance: {
      type: Number,
      default: 0,
      description: 'Running balance after all transactions'
    },
    description: {
      type: String,
      description: 'Optional notes about the ledger'
    },
    isActive: {
      type: Boolean,
      default: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Ledger', ledgerSchema);
