/**
 * Ledger Validator
 * Validates ledger creation and update requests
 */

const Joi = require('joi');

const createLedgerSchema = Joi.object({
  code: Joi.string()
    .alphanum()
    .required()
    .messages({
      'string.alphanum': 'Ledger code must be alphanumeric',
      'any.required': 'Ledger code is required'
    }),
  name: Joi.string()
    .min(3)
    .max(100)
    .required()
    .messages({
      'string.min': 'Ledger name must be at least 3 characters',
      'string.max': 'Ledger name cannot exceed 100 characters'
    }),
  type: Joi.string()
    .valid('ASSET', 'LIABILITY', 'INCOME', 'EXPENSE', 'EQUITY')
    .required()
    .messages({
      'any.only': 'Account type must be one of: ASSET, LIABILITY, INCOME, EXPENSE, EQUITY'
    }),
  subType: Joi.string()
    .optional()
    .messages({
      'string.base': 'Sub-type must be a string'
    }),
  openingBalance: Joi.number()
    .optional()
    .min(0)
    .messages({
      'number.min': 'Opening balance cannot be negative'
    }),
  description: Joi.string()
    .optional()
    .max(500),
  isActive: Joi.boolean()
    .optional()
});

const validateCreateLedger = (data) => {
  return createLedgerSchema.validate(data, { abortEarly: false });
};

module.exports = {
  validateCreateLedger
};
