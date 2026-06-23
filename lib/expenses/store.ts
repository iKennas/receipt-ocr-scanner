export interface Expense {
  id: string;
  merchant: string;
  amount: number;
  currency: string;
  date: string;
  rawText: string;
  createdAt: string;
}

const expenses: Expense[] = [];

/** Parse merchant, total, and date heuristically from OCR text. */
export function parseReceiptText(text: string): Omit<Expense, 'id' | 'createdAt'> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);

  const merchant = lines[0] ?? 'Unknown merchant';

  const totalMatch = text.match(/(?:total|amount|sum)[:\s]*\$?(\d+[.,]\d{2})/i)
    ?? text.match(/\$\s*(\d+[.,]\d{2})/);
  const amount = totalMatch ? parseFloat(totalMatch[1].replace(',', '.')) : 0;

  const dateMatch = text.match(/(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})/);
  const date = dateMatch ? dateMatch[1] : new Date().toLocaleDateString();

  return { merchant, amount, currency: 'USD', date, rawText: text };
}

export function addExpense(expense: Omit<Expense, 'id' | 'createdAt'>): Expense {
  const entry: Expense = {
    ...expense,
    id: `exp_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  expenses.unshift(entry);
  return entry;
}

export function listExpenses(): Expense[] {
  return [...expenses];
}

export function totalExpenses(): number {
  return expenses.reduce((sum, e) => sum + e.amount, 0);
}

export function clearExpenses(): void {
  expenses.length = 0;
}
