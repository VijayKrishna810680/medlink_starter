import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MedLink Onboarding</Text>
      <TextInput placeholder="Full Name" style={styles.input} />
      <TextInput placeholder="Email or Mobile" style={styles.input} />
      <Button title="Send OTP" onPress={() => {}} color="#0EA5E9" />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />
      <Button title="Continue" onPress={() => {}} color="#0EA5E9" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 12 },
});
