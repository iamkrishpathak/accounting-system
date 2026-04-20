/**
 * GST SCHEMA
 * 
 * Stores GST calculation details for transactions.
 * Supports Indian GST structure: CGST (Central) + SGST (State) or IGST (Integrated)
 * 
 * GST Rules:
 * - Intra-state transactions: CGST (9%) + SGST (9%) = 18%
 * - Inter-state transactions: IGST (18%) only
 * - Special rates apply to specific items (5%, 12%, 28%)
 * 
 * Accounting Impact:
 * - GST payable/receivable tracked in separate accounts
 * - Invoice shows gross amount (amount + GST)
 */

const mongoose = require('mongoose');

const gstSchema = new mongoose.Schema(
  {
    transactionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Transaction',
      required: true,
      description: 'Reference to the transaction'
    },
    gstType: {
      type: String,
      enum: ['CGST_SGST', 'IGST', 'EXEMPT'],
      required: true,
      description: 'Type of GST applied'
    },
    baseAmount: {
      type: Number,
      required: true,
      description: 'Amount before GST'
    },
    cgstRate: {
      type: Number,
      default: 0,
      description: 'CGST rate (%)'
    },
    cgstAmount: {
      type: Number,
      default: 0,
      description: 'CGST amount calculated'
    },
    sgstRate: {
      type: Number,
      default: 0,
      description: 'SGST rate (%)'
    },
    sgstAmount: {
      type: Number,
      default: 0,
      description: 'SGST amount calculated'
    },
    igstRate: {
      type: Number,
      default: 0,
      description: 'IGST rate (%)'
    },
    igstAmount: {
      type: Number,
      default: 0,
      description: 'IGST amount calculated'
    },
    totalTaxAmount: {
      type: Number,
      required: true,
      description: 'Total tax (CGST + SGST or IGST)'
    },
    finalAmount: {
      type: Number,
      required: true,
      description: 'Base amount + total tax'
    },
    description: {
      type: String,
      description: 'GST details note'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('GST', gstSchema);
