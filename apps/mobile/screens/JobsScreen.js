import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function JobsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jobs / Locum Board</Text>
      <View style={styles.filters}>
        <TextInput placeholder="Specialty" style={styles.input} />
        <TextInput placeholder="City" style={styles.input} />
        <TextInput placeholder="Type (Full/Part/Locum)" style={styles.input} />
        <TextInput placeholder="Experience" style={styles.input} />
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Hospital Name • Hyderabad • Locum (₹/shift)</Text>
        <Text>Title: Cardiologist • Requirements: MD, 5+ YOE</Text>
        <Button title="Apply" onPress={() => {}} color="#0EA5E9" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  filters: { marginBottom: 24 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 8 },
  card: { borderWidth: 1, borderColor: '#eee', borderRadius: 8, padding: 16, marginBottom: 16 },
  cardTitle: { fontWeight: 'bold', marginBottom: 8 },
});
