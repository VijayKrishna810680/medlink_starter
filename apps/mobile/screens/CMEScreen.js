import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function CMEScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CME / Events</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Title: Cardiology Update</Text>
        <Text>Organizer: MedLink CME</Text>
        <Text>Date: 2025-12-01 • Credits: 2</Text>
        <Button title="Register" onPress={() => {}} color="#0EA5E9" />
        <Button title="Save" onPress={() => {}} color="#0EA5E9" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  card: { borderWidth: 1, borderColor: '#eee', borderRadius: 8, padding: 16, marginBottom: 16 },
  cardTitle: { fontWeight: 'bold', marginBottom: 8 },
});
