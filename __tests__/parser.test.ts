import { parseReceiptText, addExpense, listExpenses, clearExpenses } from '../lib/expenses/store';

describe('receipt parser', () => {
  beforeEach(() => clearExpenses());

  it('extracts merchant, total, and date from sample text', () => {
    const text = `COFFEE SHOP NYC
Date: 03/15/2025
Subtotal $4.50
Tax $0.40
TOTAL $4.90`;
    const parsed = parseReceiptText(text);
    expect(parsed.merchant).toBe('COFFEE SHOP NYC');
    expect(parsed.amount).toBe(4.9);
    expect(parsed.date).toBe('03/15/2025');
  });

  it('adds expenses to in-memory store', () => {
    addExpense({
      merchant: 'Test',
      amount: 10,
      currency: 'USD',
      date: '01/01/2025',
      rawText: 'test',
    });
    expect(listExpenses()).toHaveLength(1);
  });
});
