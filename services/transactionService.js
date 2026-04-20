/**
 * Transaction Service
 * Business logic for transaction posting with double-entry validation
 */

const Transaction = require('../models/Transaction');
const Ledger = require('../models/Ledger');
const LedgerService = require('./ledgerService');

class TransactionService {
  /**
   * Post a new transaction
   * CRITICAL: This is where double-entry logic is enforced
   * 
   * @param {Object} transactionData - Transaction data with entries
   * @returns {Promise<Object>} - Posted transaction
   */
  static async postTransaction(transactionData) {
    try {
      // Step 1: Validate ledger references
      for (const entry of transactionData.entries) {
        const ledger = await Ledger.findById(entry.ledgerId);
        if (!ledger) {
          throw new Error(`Ledger with ID "${entry.ledgerId}" not found`);
        }
        // Cache ledger info in entry
        entry.ledgerCode = ledger.code;
        entry.ledgerName = ledger.name;
        entry.ledgerType = ledger.type;
      }

      // Step 2: Calculate totals
      let totalDebit = 0;
      let totalCredit = 0;

      for (const entry of transactionData.entries) {
        if (entry.type === 'DEBIT') {
          totalDebit += entry.amount;
        } else if (entry.type === 'CREDIT') {
          totalCredit += entry.amount;
        }
      }

      // Step 3: CRITICAL - Verify double-entry principle
      const difference = Math.abs(totalDebit - totalCredit);
      const isBalanced = difference < 0.01; // Allow for floating point errors

      if (!isBalanced) {
        throw new Error(
          `Transaction not balanced. Total Debit: ${totalDebit}, Total Credit: ${totalCredit}, Difference: ${difference}. 
          Double-entry principle violated: Debits must equal Credits!`
        );
      }

      // Step 4: Check for duplicate voucher number
      const existingTransaction = await Transaction.findOne({ 
        voucherNumber: transactionData.voucherNumber 
      });
      if (existingTransaction) {
        throw new Error(`Voucher number "${transactionData.voucherNumber}" already exists`);
      }

      // Step 5: Create transaction
      const transaction = new Transaction({
        voucherNumber: transactionData.voucherNumber,
        voucherType: transactionData.voucherType,
        transactionDate: transactionData.transactionDate,
        referenceNumber: transactionData.referenceNumber || '',
        description: transactionData.description || '',
        entries: transactionData.entries,
        totalDebit,
        totalCredit,
        isBalanced: true, // We've already verified this
        status: 'POSTED'
      });

      await transaction.save();

      // Step 6: Update ledger balances
      for (const entry of transactionData.entries) {
        const debitAmount = entry.type === 'DEBIT' ? entry.amount : 0;
        const creditAmount = entry.type === 'CREDIT' ? entry.amount : 0;

        await LedgerService.updateBalance(entry.ledgerId, debitAmount, creditAmount);
      }

      return transaction;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all transactions
   * @returns {Promise<Array>} - All transactions
   */
  static async getAllTransactions() {
    try {
      return await Transaction.find()
        .populate('entries.ledgerId')
        .sort({ transactionDate: -1 });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get transaction by voucher number
   * @param {string} voucherNumber - Voucher number
   * @returns {Promise<Object>} - Transaction details
   */
  static async getTransactionByNumber(voucherNumber) {
    try {
      const transaction = await Transaction.findOne({ voucherNumber })
        .populate('entries.ledgerId');
      if (!transaction) {
        throw new Error(`Transaction with voucher number "${voucherNumber}" not found`);
      }
      return transaction;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get transactions by type
   * @param {string} voucherType - Voucher type (SALES, PURCHASE, etc.)
   * @returns {Promise<Array>} - Transactions of that type
   */
  static async getTransactionsByType(voucherType) {
    try {
      return await Transaction.find({ voucherType, status: 'POSTED' })
        .populate('entries.ledgerId')
        .sort({ transactionDate: -1 });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get transactions by date range
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {Promise<Array>} - Transactions in date range
   */
  static async getTransactionsByDateRange(startDate, endDate) {
    try {
      return await Transaction.find({
        transactionDate: {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        },
        status: 'POSTED'
      })
        .populate('entries.ledgerId')
        .sort({ transactionDate: -1 });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Void a transaction (can't delete, only void for audit trail)
   * @param {string} voucherNumber - Voucher number
   * @param {string} voidReason - Reason for voiding
   * @returns {Promise<Object>} - Voided transaction
   */
  static async voidTransaction(voucherNumber, voidReason) {
    try {
      const transaction = await Transaction.findOne({ voucherNumber });
      if (!transaction) {
        throw new Error(`Transaction not found`);
      }

      if (transaction.status === 'VOIDED') {
        throw new Error(`Transaction is already voided`);
      }

      // Reverse the ledger balance updates
      for (const entry of transaction.entries) {
        const debitAmount = entry.type === 'DEBIT' ? entry.amount : 0;
        const creditAmount = entry.type === 'CREDIT' ? entry.amount : 0;

        // Reverse: debit becomes credit, credit becomes debit
        await LedgerService.updateBalance(entry.ledgerId, creditAmount, debitAmount);
      }

      // Mark transaction as voided
      transaction.status = 'VOIDED';
      transaction.voidedDate = new Date();
      transaction.voidedReason = voidReason;

      await transaction.save();

      return transaction;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get ledger account details with all transactions
   * This is used to generate account statements
   * @param {string} ledgerId - Ledger ID
   * @returns {Promise<Object>} - Account statement
   */
  static async getAccountStatement(ledgerId) {
    try {
      const ledger = await Ledger.findById(ledgerId);
      if (!ledger) {
        throw new Error(`Ledger not found`);
      }

      // Find all transactions that involve this ledger
      const transactions = await Transaction.find({
        'entries.ledgerId': ledgerId,
        status: 'POSTED'
      }).sort({ transactionDate: 1 });

      let runningBalance = ledger.openingBalance;
      const statement = [];

      for (const transaction of transactions) {
        const entryForLedger = transaction.entries.find(e => e.ledgerId.toString() === ledgerId);
        
        if (entryForLedger) {
          const debitAmount = entryForLedger.type === 'DEBIT' ? entryForLedger.amount : 0;
          const creditAmount = entryForLedger.type === 'CREDIT' ? entryForLedger.amount : 0;

          // Calculate balance change based on account type
          let balanceChange = 0;
          if (ledger.type === 'ASSET' || ledger.type === 'EXPENSE') {
            balanceChange = debitAmount - creditAmount;
          } else {
            balanceChange = creditAmount - debitAmount;
          }

          runningBalance += balanceChange;

          statement.push({
            date: transaction.transactionDate,
            voucherNumber: transaction.voucherNumber,
            voucherType: transaction.voucherType,
            description: transaction.description,
            debit: debitAmount,
            credit: creditAmount,
            runningBalance
          });
        }
      }

      return {
        ledger: {
          code: ledger.code,
          name: ledger.name,
          type: ledger.type
        },
        openingBalance: ledger.openingBalance,
        closingBalance: ledger.currentBalance,
        statement
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = TransactionService;
