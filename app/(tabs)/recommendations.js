import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function Recommendations() {
  const recommendations = [
    { id: '1', university: 'University of Oxford', reason: 'Strong STEM programs' },
    { id: '2', university: 'Cambridge University', reason: 'Research opportunities' },
    { id: '3', university: 'UC Berkeley', reason: 'Flexible application options' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>University Recommendations</Text>
      <FlatList
        data={recommendations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.university}>{item.university}</Text>
            <Text style={styles.reason}>{item.reason}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f2f5' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 12 },
  university: { fontSize: 16, fontWeight: 'bold' },
  reason: { fontSize: 14, color: '#555', marginTop: 5 },
});
