/**
 * Transaction Validator
 * Validates transaction creation with double-entry rules
 */

const Joi = require('joi');

const entrySchema = Joi.object({
  ledgerId: Joi.string()
    .required()
    .messages({
      'any.required': 'Ledger ID is required for each entry'
    }),
  type: Joi.string()
    .valid('DEBIT', 'CREDIT')
    .required()
    .messages({
      'any.only': 'Entry type must be DEBIT or CREDIT'
    }),
  amount: Joi.number()
    .required()
    .min(0.01)
    .messages({
      'number.min': 'Amount must be greater than 0'
    }),
  description: Joi.string()
    .optional()
});

const createTransactionSchema = Joi.object({
  voucherNumber: Joi.string()
    .required()
    .messages({
      'any.required': 'Voucher number is required'
    }),
  voucherType: Joi.string()
    .valid('SALES', 'PURCHASE', 'PAYMENT', 'RECEIPT', 'JOURNAL')
    .required()
    .messages({
      'any.only': 'Voucher type must be one of: SALES, PURCHASE, PAYMENT, RECEIPT, JOURNAL'
    }),
  transactionDate: Joi.date()
    .required()
    .messages({
      'any.required': 'Transaction date is required'
    }),
  referenceNumber: Joi.string()
    .optional(),
  description: Joi.string()
    .optional()
    .max(500),
  entries: Joi.array()
    .items(entrySchema)
    .min(2)
    .required()
    .messages({
      'array.min': 'Transaction must have at least 2 entries (one debit, one credit)'
    })
});

const validateCreateTransaction = (data) => {
  return createTransactionSchema.validate(data, { abortEarly: false });
};

module.exports = {
  validateCreateTransaction
};
