/**
 * Transaction Controller
 * Handles transaction API requests
 */

const TransactionService = require('../services/transactionService');
const { validateCreateTransaction } = require('../validators/transactionValidator');

class TransactionController {
  /**
   * POST /api/transactions
   * Post a new transaction with double-entry validation
   */
  static async postTransaction(req, res) {
    try {
      // Validate request body
      const { error, value } = validateCreateTransaction(req.body);

      if (error) {
        const messages = error.details.map(detail => detail.message);
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: messages
        });
      }

      // Post transaction
      const transaction = await TransactionService.postTransaction(value);

      return res.status(201).json({
        success: true,
        message: 'Transaction posted successfully',
        data: transaction
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/transactions
   * Get all transactions
   */
  static async getAllTransactions(req, res) {
    try {
      const transactions = await TransactionService.getAllTransactions();

      return res.status(200).json({
        success: true,
        message: 'Transactions retrieved successfully',
        count: transactions.length,
        data: transactions
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/transactions/:voucherNumber
   * Get transaction by voucher number
   */
  static async getTransactionByNumber(req, res) {
    try {
      const { voucherNumber } = req.params;
      const transaction = await TransactionService.getTransactionByNumber(voucherNumber);

      return res.status(200).json({
        success: true,
        message: 'Transaction retrieved successfully',
        data: transaction
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/transactions/type/:type
   * Get transactions by voucher type
   */
  static async getTransactionsByType(req, res) {
    try {
      const { type } = req.params;

      const validTypes = ['SALES', 'PURCHASE', 'PAYMENT', 'RECEIPT', 'JOURNAL'];
      if (!validTypes.includes(type)) {
        return res.status(400).json({
          success: false,
          message: `Invalid voucher type. Must be one of: ${validTypes.join(', ')}`
        });
      }

      const transactions = await TransactionService.getTransactionsByType(type);

      return res.status(200).json({
        success: true,
        message: `${type} transactions retrieved successfully`,
        count: transactions.length,
        data: transactions
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/transactions/range/:startDate/:endDate
   * Get transactions by date range
   */
  static async getTransactionsByDateRange(req, res) {
    try {
      const { startDate, endDate } = req.params;

      const transactions = await TransactionService.getTransactionsByDateRange(startDate, endDate);

      return res.status(200).json({
        success: true,
        message: 'Transactions retrieved successfully',
        count: transactions.length,
        data: transactions
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * POST /api/transactions/:voucherNumber/void
   * Void a transaction (can't delete, only void)
   */
  static async voidTransaction(req, res) {
    try {
      const { voucherNumber } = req.params;
      const { voidReason } = req.body;

      const transaction = await TransactionService.voidTransaction(voucherNumber, voidReason);

      return res.status(200).json({
        success: true,
        message: 'Transaction voided successfully',
        data: transaction
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/transactions/account/:ledgerId
   * Get account statement for a ledger
   */
  static async getAccountStatement(req, res) {
    try {
      const { ledgerId } = req.params;

      const statement = await TransactionService.getAccountStatement(ledgerId);

      return res.status(200).json({
        success: true,
        message: 'Account statement retrieved successfully',
        data: statement
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = TransactionController;
