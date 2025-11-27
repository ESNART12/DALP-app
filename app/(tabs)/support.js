import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking } from 'react-native';

export default function Support() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Support & Help</Text>

      <Text style={styles.info}>If you have any issues, contact our support team:</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => Linking.openURL('mailto:support@dalpapp.com')}
      >
        <Text style={styles.buttonText}>Email Support</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => Linking.openURL('tel:+123456789')}
      >
        <Text style={styles.buttonText}>Call Support</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => Linking.openURL('https://dalpapp.com/help')}
      >
        <Text style={styles.buttonText}>Visit Help Center</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f2f5' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  info: { fontSize: 16, marginBottom: 20 },
  button: { backgroundColor: '#4e73df', padding: 15, borderRadius: 10, marginBottom: 15 },
  buttonText: { color: '#fff', fontSize: 16, textAlign: 'center' },
});
