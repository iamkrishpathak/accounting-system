/**
 * INVENTORY SCHEMA
 * 
 * Tracks stock levels for items sold or purchased.
 * Used for:
 * - Reducing stock on sales
 * - Increasing stock on purchases
 * - Preventing negative stock
 * 
 * Accounting Impact:
 * - On Sale: Debit COGS (Cost of Goods Sold), Credit Inventory
 * - On Purchase: Debit Inventory, Credit Cash/Payable
 */

const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema(
  {
    itemCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      description: 'Unique item code'
    },
    itemName: {
      type: String,
      required: true,
      trim: true,
      description: 'Item name'
    },
    description: {
      type: String,
      description: 'Detailed description'
    },
    category: {
      type: String,
      description: 'Product category'
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
      description: 'Current stock quantity'
    },
    reorderLevel: {
      type: Number,
      default: 0,
      description: 'Minimum stock level'
    },
    unitPrice: {
      type: Number,
      required: true,
      min: 0,
      description: 'Standard unit price'
    },
    lastPurchasePrice: {
      type: Number,
      description: 'Cost price from last purchase'
    },
    unit: {
      type: String,
      default: 'PCS',
      description: 'Unit of measurement (PCS, KG, LTR, etc.)'
    },
    hsn: {
      type: String,
      description: 'HSN code for GST classification'
    },
    gstRate: {
      type: Number,
      default: 0,
      description: 'GST rate applicable (%)'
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

module.exports = mongoose.model('Inventory', inventorySchema);
