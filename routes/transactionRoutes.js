/**
 * Transaction Routes
 * API endpoints for transaction operations
 */

const express = require('express');
const router = express.Router();
const TransactionController = require('../controllers/transactionController');

/**
 * POST /api/transactions
 * Post a new transaction with double-entry validation
 * Body: { voucherNumber, voucherType, transactionDate, entries[] }
 */
router.post('/', TransactionController.postTransaction);

/**
 * GET /api/transactions
 * Get all transactions
 */
router.get('/', TransactionController.getAllTransactions);

/**
 * GET /api/transactions/:voucherNumber
 * Get transaction by voucher number
 */
router.get('/:voucherNumber', TransactionController.getTransactionByNumber);

/**
 * GET /api/transactions/type/:type
 * Get transactions by voucher type (SALES, PURCHASE, etc.)
 */
router.get('/type/:type', TransactionController.getTransactionsByType);

/**
 * GET /api/transactions/range/:startDate/:endDate
 * Get transactions by date range
 */
router.get('/range/:startDate/:endDate', TransactionController.getTransactionsByDateRange);

/**
 * POST /api/transactions/:voucherNumber/void
 * Void a transaction
 * Body: { voidReason }
 */
router.post('/:voucherNumber/void', TransactionController.voidTransaction);

/**
 * GET /api/transactions/account/:ledgerId
 * Get account statement for a specific ledger
 */
router.get('/account/:ledgerId', TransactionController.getAccountStatement);

module.exports = router;
