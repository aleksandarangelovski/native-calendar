import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { PrimaryButton } from '../components/Form';
import { AppHeader } from '../components/AppHeader';
import { promptBiometrics } from '../services/biometrics';
import { signOut } from '../services/auth';
import { clearLocalFlags } from '../services/storage';

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  body: { flex: 1, padding: 16, justifyContent: 'center' },
  text: { color: '#fff', fontSize: 16, fontWeight: '600', textAlign: 'center' },
});

export const LockScreen = ({ onUnlocked }: { onUnlocked: () => void }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const unlockScreen = async () => {
    try {
      setIsLoading(true);
      const isBiometricsVerified = await promptBiometrics();
      if (isBiometricsVerified) {
        onUnlocked();
      }
    } catch (e: any) {
      Alert.alert('Biometrics', e?.message ?? 'Could not authenticate');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    unlockScreen();
  }, []);

  const logOut = async () => {
    await clearLocalFlags();
    await signOut();
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Locked" />
      <View style={styles.body}>
        <Text style={styles.text}>Unlock to continue</Text>

        <PrimaryButton
          title={isLoading ? 'Checking...' : 'Unlock with Biometrics'}
          onPress={unlockScreen}
          disabled={isLoading}
          style={{ marginTop: 16 }}
        />

        <PrimaryButton
          title="Logout"
          onPress={logOut}
          style={{ marginTop: 12, backgroundColor: '#ef4444' }}
        />
      </View>
    </View>
  );
};
