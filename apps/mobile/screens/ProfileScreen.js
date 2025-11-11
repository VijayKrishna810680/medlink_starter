import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dr. Name ✓ Verified</Text>
      <Text>Specialty: Cardiology</Text>
      <Text>Location: Hyderabad | YOE: 7 | Hospital: Apollo</Text>
      <Button title="Connect" onPress={() => {}} color="#0EA5E9" />
      <Button title="Message" onPress={() => {}} color="#0EA5E9" />
      <Button title="Refer" onPress={() => {}} color="#0EA5E9" />
      <View style={{ marginTop: 24 }}>
        <Text style={{ fontWeight: 'bold' }}>Skills/Procedures</Text>
        <Text>Echo (5 endorsements)</Text>
        <Text>Angioplasty (3 endorsements)</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
});
