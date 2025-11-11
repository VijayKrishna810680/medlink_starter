import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function FeedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MedLink Feed</Text>
      <Button title="✚ Post" onPress={() => {}} color="#0EA5E9" />
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Dr. A (Cardiology) • Verified ✓ • Hyderabad • 2h</Text>
        <Text>Short update...</Text>
        <View style={styles.actions}>
          <Button title="💬 Comment" onPress={() => {}} color="#0EA5E9" />
          <Button title="↗ Share" onPress={() => {}} color="#0EA5E9" />
          <Button title="👍 Endorse" onPress={() => {}} color="#0EA5E9" />
        </View>
        <View style={styles.tags}>
          <Text style={styles.tag}>#Cardiology</Text>
          <Text style={styles.tag}>#Case</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  card: { borderWidth: 1, borderColor: '#eee', borderRadius: 8, padding: 16, marginBottom: 16 },
  cardTitle: { fontWeight: 'bold', marginBottom: 8 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  tags: { flexDirection: 'row', marginTop: 8 },
  tag: { backgroundColor: '#e0f2fe', color: '#0EA5E9', padding: 4, borderRadius: 4, marginRight: 8 },
});
