/**
 * ENTRY SCHEMA
 * 
 * Represents a single debit or credit entry in a transaction.
 * Each transaction must have at least 2 entries (one debit, one credit).
 * 
 * Example:
 * Entry 1: Cash Account (ASSET) - DEBIT 1000
 * Entry 2: Sales Account (INCOME) - CREDIT 1000
 * 
 * This maintains the double-entry principle: Debit = Credit
 */

const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema(
  {
    ledgerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Ledger',
      required: true,
      description: 'Reference to the ledger account'
    },
    ledgerCode: {
      type: String,
      required: true,
      description: 'Cached ledger code for easy reference'
    },
    ledgerName: {
      type: String,
      required: true,
      description: 'Cached ledger name for easy reference'
    },
    ledgerType: {
      type: String,
      enum: ['ASSET', 'LIABILITY', 'INCOME', 'EXPENSE', 'EQUITY'],
      required: true,
      description: 'Cached ledger type'
    },
    type: {
      type: String,
      enum: ['DEBIT', 'CREDIT'],
      required: true,
      description: 'Type of entry'
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01,
      description: 'Amount in this entry'
    },
    description: {
      type: String,
      description: 'Specific description for this entry'
    }
  }
);

// Don't create a separate collection - this is used as a subdocument
module.exports = entrySchema;
