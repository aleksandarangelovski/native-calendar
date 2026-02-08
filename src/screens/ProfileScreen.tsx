import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { PrimaryButton } from '../components/Form';
import { useAuth } from '../hooks/useAuth';
import { signOut } from '../services/auth';
import { clearLocalFlags } from '../services/storage';

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  body: { padding: 16 },
  label: { color: '#888', marginBottom: 6 },
  email: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export const ProfileScreen = () => {
  const { user } = useAuth();

  const onLogout = async () => {
    try {
      await clearLocalFlags();
      await signOut();
    } catch (e: any) {
      Alert.alert('Logout error', e?.message ?? 'Something went wrong');
    }
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Profile" />

      <View style={styles.body}>
        <Text style={styles.label}>Logged in as:</Text>
        <Text style={styles.email}>{user?.email}</Text>

        <PrimaryButton
          title="Logout"
          onPress={onLogout}
          style={{ marginTop: 30, backgroundColor: '#ef4444' }}
        />
      </View>
    </View>
  );
};
