import { View, Text, StyleSheet } from 'react-native';
import type { Expense } from '@/lib/expenses/store';

interface Props {
  expense: Expense;
}

export function ExpenseRow({ expense }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <Text style={styles.merchant}>{expense.merchant}</Text>
        <Text style={styles.date}>{expense.date}</Text>
      </View>
      <Text style={styles.amount}>
        {expense.currency} {expense.amount.toFixed(2)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  left: { flex: 1 },
  merchant: { fontSize: 16, fontWeight: '600', color: '#111' },
  date: { fontSize: 13, color: '#9ca3af', marginTop: 2 },
  amount: { fontSize: 17, fontWeight: '700', color: '#059669' },
});
