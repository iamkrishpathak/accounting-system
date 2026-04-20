/**
 * TRANSACTION SCHEMA
 * 
 * Represents a complete accounting transaction with multiple entries.
 * Core principle: Sum of all DEBIT entries = Sum of all CREDIT entries
 * 
 * Voucher Types:
 * - SALES: Sale of goods/services (debit cash/bank, credit sales)
 * - PURCHASE: Purchase of goods/services (debit purchase, credit cash/bank)
 * - PAYMENT: Payment made (debit expense/liability, credit cash/bank)
 * - RECEIPT: Payment received (debit cash/bank, credit income/liability)
 * - JOURNAL: Manual journal entry (any valid debit=credit combination)
 * 
 * Immutability: Transactions are never updated; only voided and recreated.
 * This ensures audit trail integrity.
 */

const mongoose = require('mongoose');
const entrySchema = require('./Entry');

const transactionSchema = new mongoose.Schema(
  {
    voucherNumber: {
      type: String,
      required: true,
      unique: true,
      description: 'Unique identifier for this transaction (e.g., SLS/2024/001)'
    },
    voucherType: {
      type: String,
      enum: ['SALES', 'PURCHASE', 'PAYMENT', 'RECEIPT', 'JOURNAL'],
      required: true,
      description: 'Type of transaction'
    },
    transactionDate: {
      type: Date,
      required: true,
      description: 'Date when transaction occurred'
    },
    referenceNumber: {
      type: String,
      description: 'External reference (e.g., Invoice #, Cheque #)'
    },
    description: {
      type: String,
      description: 'Transaction description'
    },
    entries: [entrySchema],
    totalDebit: {
      type: Number,
      required: true,
      description: 'Sum of all debit entries'
    },
    totalCredit: {
      type: Number,
      required: true,
      description: 'Sum of all credit entries'
    },
    isBalanced: {
      type: Boolean,
      required: true,
      description: 'true if debit = credit (should always be true)'
    },
    status: {
      type: String,
      enum: ['POSTED', 'VOIDED', 'DRAFT'],
      default: 'POSTED',
      description: 'Transaction status'
    },
    voidedDate: {
      type: Date,
      description: 'If voided, when it was voided'
    },
    voidedReason: {
      type: String,
      description: 'Reason for voiding'
    },
    createdAt: {
      type: Date,
      default: Date.now,
      immutable: true
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Prevent modification of posted transactions
transactionSchema.pre('findByIdAndUpdate', function (next) {
  if (this.getUpdate().status !== 'VOIDED') {
    return next(new Error('Cannot modify a posted transaction. Void it instead.'));
  }
  next();
});

module.exports = mongoose.model('Transaction', transactionSchema);
