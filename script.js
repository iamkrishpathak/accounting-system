/**
 * Mini Accounting System - Frontend
 * JavaScript for page navigation, API integration, and DOM manipulation
 */

// ============================================
// API CONFIGURATION
// ============================================

const API_BASE_URL = 'http://localhost:5500/api';

// Helper function to make API calls
async function apiCall(endpoint, method = 'GET', body = null) {
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        const data = await response.json();

        if (!response.ok) {
            const apiMessage = data.message || 'API Error';
            const apiErrors = Array.isArray(data.errors) ? data.errors.join('; ') : '';
            const errorMessage = apiErrors ? `${apiMessage}: ${apiErrors}` : apiMessage;
            throw new Error(errorMessage);
        }

        return { success: true, data };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// ============================================
// ALERT/MESSAGE MANAGEMENT
// ============================================

function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alert-container');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;

    alertContainer.appendChild(alert);

    // Auto-remove alert after 5 seconds
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// ============================================
// PAGE NAVIGATION
// ============================================

const pages = {
    dashboard: 'dashboard-page',
    ledger: 'ledger-page',
    transaction: 'transaction-page',
    reports: 'reports-page'
};

function loadPage(pageName) {
    const pageContent = document.getElementById('page-content');
    const template = document.getElementById(pages[pageName]);

    if (!template) {
        console.error(`Page template not found: ${pageName}`);
        return;
    }

    // Clone template
    const content = template.content.cloneNode(true);
    pageContent.innerHTML = '';
    pageContent.appendChild(content);

    // Update page header
    updatePageHeader(pageName);

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

    // Load page-specific content
    loadPageData(pageName);
}

function updatePageHeader(pageName) {
    const titles = {
        dashboard: 'Dashboard',
        ledger: 'Create Ledger',
        transaction: 'Record Transaction',
        reports: 'Reports'
    };

    const subtitles = {
        dashboard: 'Overview of your accounting system',
        ledger: 'Add new ledger accounts',
        transaction: 'Record financial transactions',
        reports: 'View financial reports and statements'
    };

    document.getElementById('page-title').textContent = titles[pageName];
    document.getElementById('page-subtitle').textContent = subtitles[pageName];
}

// ============================================
// DASHBOARD PAGE
// ============================================

async function loadDashboardData() {
    // Get total ledgers
    const ledgersResult = await apiCall('/ledgers');
    if (ledgersResult.success) {
        const ledgers = ledgersResult.data.data || [];
        document.getElementById('total-ledgers').textContent = ledgers.length;

        // Show recent ledgers
        const table = document.getElementById('recent-ledgers-table');
        table.innerHTML = '';

        if (ledgers.length === 0) {
            table.innerHTML = '<tr><td colspan="4" class="text-center">No ledgers yet</td></tr>';
        } else {
            ledgers.slice(0, 5).forEach(ledger => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${ledger.code}</td>
                    <td>${ledger.name}</td>
                    <td>${ledger.type}</td>
                    <td>${ledger.currentBalance?.toFixed(2) || '0.00'}</td>
                `;
                table.appendChild(row);
            });
        }
    }

    // Get total transactions
    const txResult = await apiCall('/transactions');
    if (txResult.success) {
        const transactions = txResult.data.data || [];
        document.getElementById('total-transactions').textContent = transactions.length;
    }
}

// ============================================
// LEDGER PAGE
// ============================================

async function loadLedgerData() {
    await loadLedgersTable();
    setupLedgerForm();
    setupLedgerFilter();
}

async function loadLedgersTable(filterType = '') {
    const table = document.getElementById('ledgers-table');
    table.innerHTML = '<tr><td colspan="5" class="text-center">Loading...</td></tr>';

    let endpoint = '/ledgers';
    if (filterType) {
        endpoint = `/ledgers/type/${filterType}`;
    }

    const result = await apiCall(endpoint);

    if (result.success) {
        const ledgers = result.data.data || [];
        table.innerHTML = '';

        if (ledgers.length === 0) {
            table.innerHTML = '<tr><td colspan="5" class="text-center">No ledgers found</td></tr>';
            return;
        }

        ledgers.forEach(ledger => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${ledger.code}</td>
                <td>${ledger.name}</td>
                <td>${ledger.type}</td>
                <td>${ledger.openingBalance?.toFixed(2) || '0.00'}</td>
                <td>${ledger.currentBalance?.toFixed(2) || '0.00'}</td>
            `;
            table.appendChild(row);
        });
    } else {
        table.innerHTML = `<tr><td colspan="5" class="text-center error">Error: ${result.error}</td></tr>`;
    }
}

function setupLedgerForm() {
    const form = document.getElementById('ledger-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            code: document.getElementById('ledger-code').value,
            name: document.getElementById('ledger-name').value,
            type: document.getElementById('ledger-type').value,
            openingBalance: parseFloat(document.getElementById('opening-balance').value) || 0,
            description: document.getElementById('ledger-description').value
        };

        // Validate required fields
        if (!formData.code || !formData.name || !formData.type) {
            showAlert('Please fill in all required fields', 'error');
            return;
        }

        // Submit to API
        const result = await apiCall('/ledgers', 'POST', formData);

        if (result.success) {
            showAlert('Ledger created successfully!', 'success');
            form.reset();
            // Reload ledgers table
            await loadLedgersTable();
        } else {
            showAlert(`Error: ${result.error}`, 'error');
        }
    });
}

function setupLedgerFilter() {
    const filter = document.getElementById('ledger-type-filter');
    if (!filter) return;

    filter.addEventListener('change', (e) => {
        loadLedgersTable(e.target.value);
    });
}

// ============================================
// TRANSACTION PAGE
// ============================================

async function loadTransactionData() {
    await loadTransactionsTable();
    setupTransactionForm();
    setupTransactionEntries();
}

async function loadTransactionsTable() {
    const table = document.getElementById('transactions-table');
    table.innerHTML = '<tr><td colspan="5" class="text-center">Loading...</td></tr>';

    const result = await apiCall('/transactions');

    if (result.success) {
        const transactions = result.data.data || [];
        table.innerHTML = '';

        if (transactions.length === 0) {
            table.innerHTML = '<tr><td colspan="5" class="text-center">No transactions yet</td></tr>';
            return;
        }

        transactions.slice(0, 10).forEach(tx => {
            const row = document.createElement('tr');
            const date = new Date(tx.transactionDate).toLocaleDateString();
            const amount = tx.entries.reduce((sum, e) => sum + (e.debitAmount || 0), 0).toFixed(2);
            row.innerHTML = `
                <td>${tx.voucherNumber}</td>
                <td>${tx.voucherType}</td>
                <td>${date}</td>
                <td>${amount}</td>
                <td>${tx.isVoided ? 'Voided' : 'Active'}</td>
            `;
            table.appendChild(row);
        });
    } else {
        table.innerHTML = `<tr><td colspan="5" class="text-center error">Error: ${result.error}</td></tr>`;
    }
}

function setupTransactionEntries() {
    const container = document.getElementById('entries-container');
    const addBtn = document.getElementById('add-entry-btn');

    if (!container || !addBtn) return;

    // Add initial entries
    addTransactionEntry('DEBIT', container);
    addTransactionEntry('CREDIT', container);

    addBtn.addEventListener('click', () => {
        addTransactionEntry('DEBIT', container);
    });
}

function addTransactionEntry(type, container) {
    const entryDiv = document.createElement('div');
    entryDiv.className = `entry-group entry-${type.toLowerCase()}`;

    const accountType = type === 'DEBIT' ? 'debitAccountLedgerId' : 'creditAccountLedgerId';
    const amountType = type === 'DEBIT' ? 'debitAmount' : 'creditAmount';

    entryDiv.innerHTML = `
        <div class="entry-row">
            <div class="form-group">
                <label>${type} Account</label>
                <select name="${accountType}" class="ledger-select" required>
                    <option value="">-- Select Account --</option>
                </select>
            </div>
            <div class="form-group">
                <label>Amount</label>
                <input type="number" name="${amountType}" step="0.01" min="0" required>
            </div>
            <div class="form-group" style="visibility: hidden;">
                <label>&nbsp;</label>
                <div></div>
            </div>
            ${type === 'DEBIT' ? '' : '<button type="button" class="btn btn-danger btn-sm remove-entry-btn">Remove</button>'}
        </div>
    `;

    container.appendChild(entryDiv);

    // Load ledgers for this entry's select
    loadLedgersForSelect(entryDiv.querySelector('.ledger-select'));

    // Remove button functionality
    const removeBtn = entryDiv.querySelector('.remove-entry-btn');
    if (removeBtn) {
        removeBtn.addEventListener('click', () => entryDiv.remove());
    }
}

async function loadLedgersForSelect(selectElement) {
    const result = await apiCall('/ledgers');

    if (result.success) {
        const ledgers = result.data.data || [];
        selectElement.innerHTML = '<option value="">-- Select Account --</option>';

        ledgers.forEach(ledger => {
            const option = document.createElement('option');
            option.value = ledger._id || ledger.code;
            option.textContent = `${ledger.code} - ${ledger.name}`;
            selectElement.appendChild(option);
        });
    }
}

function setupTransactionForm() {
    const form = document.getElementById('transaction-form');
    if (!form) return;

    // Set today's date as default
    const dateInput = document.getElementById('transaction-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const entries = [];
        const entryGroups = form.querySelectorAll('.entry-group');

        for (const group of entryGroups) {
            const row = group.querySelector('.entry-row');
            const debitSelect = row.querySelector('select[name*="debit"]');
            const creditSelect = row.querySelector('select[name*="credit"]');
            const debitAmount = row.querySelector('input[name*="debit"]');
            const creditAmount = row.querySelector('input[name*="credit"]');

            if (debitSelect && debitSelect.value && debitAmount && debitAmount.value) {
                entries.push({
                    ledgerId: debitSelect.value,
                    type: 'DEBIT',
                    amount: parseFloat(debitAmount.value)
                });
            }

            if (creditSelect && creditSelect.value && creditAmount && creditAmount.value) {
                entries.push({
                    ledgerId: creditSelect.value,
                    type: 'CREDIT',
                    amount: parseFloat(creditAmount.value)
                });
            }
        }

        const txData = {
            voucherNumber: document.getElementById('voucher-number').value,
            voucherType: document.getElementById('voucher-type').value,
            transactionDate: document.getElementById('transaction-date').value,
            entries: entries
        };

        // Validate
        if (!txData.voucherNumber || !txData.voucherType || entries.length === 0) {
            showAlert('Please fill in all required fields', 'error');
            return;
        }

        // Validate double-entry
        const totalDebit = entries.reduce((sum, e) => sum + (e.type === 'DEBIT' ? e.amount : 0), 0);
        const totalCredit = entries.reduce((sum, e) => sum + (e.type === 'CREDIT' ? e.amount : 0), 0);

        if (Math.abs(totalDebit - totalCredit) > 0.01) {
            showAlert('Debit and Credit totals do not match!', 'error');
            return;
        }

        const result = await apiCall('/transactions', 'POST', txData);

        if (result.success) {
            showAlert('Transaction recorded successfully!', 'success');
            form.reset();
            // Reset entries
            const container = document.getElementById('entries-container');
            container.innerHTML = '';
            setupTransactionEntries();
            await loadTransactionsTable();
        } else {
            showAlert(`Error: ${result.error}`, 'error');
        }
    });
}

// ============================================
// REPORTS PAGE
// ============================================

async function loadReportsData() {
    setupReportTabs();
    await loadTrialBalance();
}

function setupReportTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', async () => {
            const reportName = tab.dataset.report;

            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update active content
            document.querySelectorAll('.report-content').forEach(content => {
                content.classList.remove('active');
            });

            const contentId = reportName === 'trial-balance' ? 'trial-balance-report' : 'profit-loss-report';
            document.getElementById(contentId).classList.add('active');

            if (reportName === 'profit-loss') {
                await loadProfitLoss();
            }
        });
    });
}

async function loadTrialBalance() {
    const table = document.getElementById('trial-balance-table');
    table.innerHTML = '<tr><td colspan="4" class="text-center">Loading...</td></tr>';

    const result = await apiCall('/ledgers/reports/trial-balance');

    if (result.success) {
        const report = result.data.data || {};
        const ledgers = report.balanceDetails || [];

        table.innerHTML = '';

        if (ledgers.length === 0) {
            table.innerHTML = '<tr><td colspan="4" class="text-center">No trial balance data available</td></tr>';
            document.getElementById('total-debit').textContent = '0.00';
            document.getElementById('total-credit').textContent = '0.00';
            return;
        }

        ledgers.forEach(ledger => {
            const row = document.createElement('tr');
            const debit = (ledger.type === 'ASSET' || ledger.type === 'EXPENSE')
                ? Math.max(ledger.balance, 0)
                : Math.max(-ledger.balance, 0);
            const credit = (ledger.type === 'LIABILITY' || ledger.type === 'INCOME' || ledger.type === 'EQUITY')
                ? Math.max(ledger.balance, 0)
                : Math.max(-ledger.balance, 0);

            row.innerHTML = `
                <td>${ledger.name}</td>
                <td>${ledger.type}</td>
                <td class="text-right">${debit.toFixed(2)}</td>
                <td class="text-right">${credit.toFixed(2)}</td>
            `;
            table.appendChild(row);
        });

        document.getElementById('total-debit').textContent = (report.totalDebit || 0).toFixed(2);
        document.getElementById('total-credit').textContent = (report.totalCredit || 0).toFixed(2);
    } else {
        table.innerHTML = `<tr><td colspan="4" class="text-center error">Error: ${result.error}</td></tr>`;
    }
}

async function loadProfitLoss() {
    const content = document.getElementById('profit-loss-content');
    content.innerHTML = '<p class="text-center">Calculating...</p>';

    // Get all ledgers
    const result = await apiCall('/ledgers');

    if (result.success) {
        const ledgers = result.data.data || [];

        const income = ledgers.filter(l => l.type === 'INCOME');
        const expense = ledgers.filter(l => l.type === 'EXPENSE');

        let incomeTotal = 0;
        let expenseTotal = 0;

        income.forEach(i => incomeTotal += (i.currentBalance || 0));
        expense.forEach(e => expenseTotal += (e.currentBalance || 0));

        const profit = incomeTotal - expenseTotal;

        let html = `
            <table class="data-table" style="background-color: white;">
                <tr>
                    <th>Income Accounts</th>
                    <th class="text-right">Amount</th>
                </tr>
        `;

        income.forEach(i => {
            html += `
                <tr>
                    <td>${i.name}</td>
                    <td class="text-right">${(i.balance || 0).toFixed(2)}</td>
                </tr>
            `;
        });

        html += `
                <tr class="total-row">
                    <td><strong>Total Income</strong></td>
                    <td class="text-right"><strong>${incomeTotal.toFixed(2)}</strong></td>
                </tr>
                <tr>
                    <th>Expense Accounts</th>
                    <th class="text-right">Amount</th>
                </tr>
        `;

        expense.forEach(e => {
            html += `
                <tr>
                    <td>${e.name}</td>
                    <td class="text-right">${(e.balance || 0).toFixed(2)}</td>
                </tr>
            `;
        });

        html += `
                <tr class="total-row">
                    <td><strong>Total Expense</strong></td>
                    <td class="text-right"><strong>${expenseTotal.toFixed(2)}</strong></td>
                </tr>
                <tr class="total-row" style="background-color: #ecf0f1;">
                    <td><strong>Net Profit/Loss</strong></td>
                    <td class="text-right" style="color: ${profit >= 0 ? '#27ae60' : '#e74c3c'};"><strong>${profit.toFixed(2)}</strong></td>
                </tr>
            </table>
        `;

        content.innerHTML = html;
    } else {
        content.innerHTML = `<p class="text-center error">Error: ${result.error}</p>`;
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

async function checkServerStatus() {
    const result = await apiCall('/health');
    const statusElement = document.getElementById('server-status');

    if (result.success) {
        statusElement.textContent = 'Connected';
        statusElement.style.color = '#27ae60';
    } else {
        statusElement.textContent = 'Offline';
        statusElement.style.color = '#e74c3c';
    }
}

function loadPageData(pageName) {
    const dataLoaders = {
        dashboard: loadDashboardData,
        ledger: loadLedgerData,
        transaction: loadTransactionData,
        reports: loadReportsData
    };

    const loader = dataLoaders[pageName];
    if (loader) {
        loader();
    }
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Mini Accounting System - Frontend loaded');

    // Check server status
    checkServerStatus();
    setInterval(checkServerStatus, 30000); // Check every 30 seconds

    // Setup navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageName = link.dataset.page;
            loadPage(pageName);
        });
    });

    // Load dashboard by default
    loadPage('dashboard');
});
