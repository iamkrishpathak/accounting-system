/**
 * Ledger Controller
 * Handles ledger API requests
 */

const LedgerService = require('../services/ledgerService');
const { validateCreateLedger } = require('../validators/ledgerValidator');

class LedgerController {
  /**
   * POST /api/ledgers
   * Create a new ledger account
   */
  static async createLedger(req, res) {
    try {
      // Validate request body
      const { error, value } = validateCreateLedger(req.body);

      if (error) {
        const messages = error.details.map(detail => detail.message);
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: messages
        });
      }

      // Create ledger
      const ledger = await LedgerService.createLedger(value);

      return res.status(201).json({
        success: true,
        message: 'Ledger created successfully',
        data: ledger
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/ledgers
   * Get all ledgers
   */
  static async getAllLedgers(req, res) {
    try {
      const ledgers = await LedgerService.getAllLedgers();

      return res.status(200).json({
        success: true,
        message: 'Ledgers retrieved successfully',
        count: ledgers.length,
        data: ledgers
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/ledgers/:code
   * Get ledger by code
   */
  static async getLedgerByCode(req, res) {
    try {
      const { code } = req.params;
      const ledger = await LedgerService.getLedgerByCode(code);

      return res.status(200).json({
        success: true,
        message: 'Ledger retrieved successfully',
        data: ledger
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/ledgers/type/:type
   * Get ledgers by account type
   */
  static async getLedgersByType(req, res) {
    try {
      const { type } = req.params;

      const validTypes = ['ASSET', 'LIABILITY', 'INCOME', 'EXPENSE', 'EQUITY'];
      if (!validTypes.includes(type)) {
        return res.status(400).json({
          success: false,
          message: `Invalid account type. Must be one of: ${validTypes.join(', ')}`
        });
      }

      const ledgers = await LedgerService.getLedgersByType(type);

      return res.status(200).json({
        success: true,
        message: `${type} accounts retrieved successfully`,
        count: ledgers.length,
        data: ledgers
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/trial-balance
   * Get trial balance (critical accounting report)
   */
  static async getTrialBalance(req, res) {
    try {
      const trialBalance = await LedgerService.getTrialBalance();

      return res.status(200).json({
        success: true,
        message: 'Trial balance retrieved successfully',
        data: trialBalance
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = LedgerController;
