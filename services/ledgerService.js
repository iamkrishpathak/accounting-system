/**
 * Ledger Service
 * Business logic for ledger operations
 */

const Ledger = require('../models/Ledger');

class LedgerService {
  /**
   * Create a new ledger account
   * @param {Object} ledgerData - Ledger creation data
   * @returns {Promise<Object>} - Created ledger
   */
  static async createLedger(ledgerData) {
    try {
      // Check if code already exists
      const existingLedger = await Ledger.findOne({ code: ledgerData.code });
      if (existingLedger) {
        throw new Error(`Ledger with code "${ledgerData.code}" already exists`);
      }

      // Create new ledger
      const ledger = new Ledger({
        code: ledgerData.code,
        name: ledgerData.name,
        type: ledgerData.type,
        subType: ledgerData.subType || '',
        openingBalance: ledgerData.openingBalance || 0,
        currentBalance: ledgerData.openingBalance || 0, // Initially, current = opening
        description: ledgerData.description || '',
        isActive: ledgerData.isActive !== false
      });

      await ledger.save();
      return ledger;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all ledgers
   * @returns {Promise<Array>} - All ledgers
   */
  static async getAllLedgers() {
    try {
      return await Ledger.find({ isActive: true });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get ledger by code
   * @param {string} code - Ledger code
   * @returns {Promise<Object>} - Ledger details
   */
  static async getLedgerByCode(code) {
    try {
      const ledger = await Ledger.findOne({ code, isActive: true });
      if (!ledger) {
        throw new Error(`Ledger with code "${code}" not found`);
      }
      return ledger;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get ledger by ID
   * @param {string} id - Ledger MongoDB ID
   * @returns {Promise<Object>} - Ledger details
   */
  static async getLedgerById(id) {
    try {
      const ledger = await Ledger.findById(id);
      if (!ledger) {
        throw new Error(`Ledger with ID "${id}" not found`);
      }
      return ledger;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get ledgers by type (ASSET, LIABILITY, etc.)
   * @param {string} type - Account type
   * @returns {Promise<Array>} - Ledgers of that type
   */
  static async getLedgersByType(type) {
    try {
      return await Ledger.find({ type, isActive: true });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update ledger balance
   * CRITICAL: This is called when transactions are posted
   * @param {string} ledgerId - Ledger ID
   * @param {number} debitAmount - Debit amount (if any)
   * @param {number} creditAmount - Credit amount (if any)
   * @returns {Promise<Object>} - Updated ledger
   */
  static async updateBalance(ledgerId, debitAmount = 0, creditAmount = 0) {
    try {
      const ledger = await Ledger.findById(ledgerId);
      if (!ledger) {
        throw new Error(`Ledger not found`);
      }

      // Calculate balance change based on account type
      // ASSET/EXPENSE: Debit increases, Credit decreases
      // LIABILITY/INCOME/EQUITY: Credit increases, Debit decreases
      let balanceChange = 0;

      if (ledger.type === 'ASSET' || ledger.type === 'EXPENSE') {
        balanceChange = debitAmount - creditAmount;
      } else if (ledger.type === 'LIABILITY' || ledger.type === 'INCOME' || ledger.type === 'EQUITY') {
        balanceChange = creditAmount - debitAmount;
      }

      ledger.currentBalance += balanceChange;
      await ledger.save();

      return ledger;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get trial balance (sum of all debits vs credits)
   * CRITICAL ACCOUNTING REPORT
   * @returns {Promise<Object>} - Trial balance data
   */
  static async getTrialBalance() {
    try {
      const ledgers = await Ledger.find({ isActive: true });

      let totalDebit = 0;
      let totalCredit = 0;
      const balanceDetails = [];

      for (const ledger of ledgers) {
        if (ledger.type === 'ASSET' || ledger.type === 'EXPENSE') {
          // These naturally have debit balances
          if (ledger.currentBalance > 0) {
            totalDebit += ledger.currentBalance;
          } else {
            totalCredit += Math.abs(ledger.currentBalance);
          }
        } else {
          // LIABILITY, INCOME, EQUITY naturally have credit balances
          if (ledger.currentBalance > 0) {
            totalCredit += ledger.currentBalance;
          } else {
            totalDebit += Math.abs(ledger.currentBalance);
          }
        }

        balanceDetails.push({
          code: ledger.code,
          name: ledger.name,
          type: ledger.type,
          balance: ledger.currentBalance
        });
      }

      return {
        totalDebit,
        totalCredit,
        isBalanced: Math.abs(totalDebit - totalCredit) < 0.01, // Allow for floating point errors
        difference: totalDebit - totalCredit,
        balanceDetails
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = LedgerService;
