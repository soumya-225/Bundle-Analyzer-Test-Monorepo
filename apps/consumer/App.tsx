import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { computeTotal, formatGreeting } from '@ba-test/sdk';
import uniq from 'lodash/uniq';
import axios from 'axios';
import a from 'src/a';

import './src/unused';

export default function App() {
  const greeting = formatGreeting('Consumer');
  const total = computeTotal([10, 20, 30]);
  const uniqueValues = uniq([1, 2, 2, 3]);

  void axios.get;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Consumer App</Text>
        <Text style={styles.body}>{greeting}</Text>
        <Text style={styles.body}>Total: {total}</Text>
        <Text style={styles.body}>Unique count: {uniqueValues.length}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
    color: '#111827',
  },
  body: {
    fontSize: 16,
    color: '#374151',
  },
});
