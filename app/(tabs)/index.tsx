import { useCallback, useState } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { ExpenseRow } from '@/components/ExpenseRow';
import { listExpenses, totalExpenses, type Expense } from '@/lib/expenses/store';

export default function ExpensesScreen() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useFocusEffect(
    useCallback(() => {
      setExpenses(listExpenses());
    }, [])
  );

  const total = totalExpenses();

  return (
    <View style={styles.container}>
      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>Total tracked</Text>
        <Text style={styles.summaryAmount}>USD {total.toFixed(2)}</Text>
      </View>
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No expenses yet — scan a receipt on the Capture tab.</Text>
        }
        renderItem={({ item }) => <ExpenseRow expense={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  summary: { padding: 20, backgroundColor: '#ecfdf5', borderBottomWidth: 1, borderBottomColor: '#d1fae5' },
  summaryLabel: { fontSize: 14, color: '#6b7280' },
  summaryAmount: { fontSize: 28, fontWeight: '700', color: '#059669', marginTop: 4 },
  empty: { textAlign: 'center', color: '#9ca3af', marginTop: 48, paddingHorizontal: 24 },
});
