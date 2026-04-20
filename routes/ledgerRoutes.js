/**
 * Ledger Routes
 * API endpoints for ledger operations
 */

const express = require('express');
const router = express.Router();
const LedgerController = require('../controllers/ledgerController');

/**
 * POST /api/ledgers
 * Create a new ledger account
 * Body: { code, name, type, openingBalance, description }
 */
router.post('/', LedgerController.createLedger);

/**
 * GET /api/ledgers
 * Get all active ledgers
 */
router.get('/', LedgerController.getAllLedgers);

/**
 * GET /api/ledgers/:code
 * Get ledger by code
 */
router.get('/:code', LedgerController.getLedgerByCode);

/**
 * GET /api/ledgers/type/:type
 * Get ledgers by account type (ASSET, LIABILITY, etc.)
 */
router.get('/type/:type', LedgerController.getLedgersByType);

/**
 * GET /api/trial-balance
 * Get trial balance report
 */
router.get('/reports/trial-balance', LedgerController.getTrialBalance);

module.exports = router;
