import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { computeTotal, formatGreeting } from '@ba-test/sdk';
import sortBy from 'lodash/sortBy';
import chunk from 'lodash-legacy/chunk';

export default function App() {
  const greeting = formatGreeting('Merchant');
  const total = computeTotal([5, 15, 25, 35]);
  const sorted = sortBy([3, 1, 2]);
  const grouped = chunk([1, 2, 3, 4, 5, 6], 2);
  const tempVar = "for building baseline";

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Merchant App</Text>
        <Text style={styles.body}>{greeting}</Text>
        <Text style={styles.body}>Total: {total}</Text>
        <Text style={styles.body}>Sorted: {sorted.join(', ')}</Text>
        <Text style={styles.body}>Groups: {grouped.length}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#312e81',
  },
  body: {
    fontSize: 16,
    color: '#4338ca',
  },
});
