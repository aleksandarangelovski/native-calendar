import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Alert, Pressable } from 'react-native';
import { AppHeader } from '../../components/AppHeader';
import { Input, PrimaryButton } from '../../components/Form';
import { signInWithEmail } from '../../services/auth';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { isBiometricsAvailable } from '../../services/biometrics';
import { setBiometricsEnabled } from '../../services/storage';

type SignInScreenProps = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  body: { flex: 1, padding: 16 },
  label: { color: '#bbb', marginBottom: 6, marginTop: 6 },
  link: { color: '#7dd3fc', fontWeight: '600' },
});

export const SignInScreen: React.FC<SignInScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const canSubmit = useMemo(() => {
    return email.trim().includes('@') && password.length >= 6;
  }, [email, password]);

  const onSubmit = async () => {
    try {
      setIsLoading(true);
      await signInWithEmail(email, password);

      const biometricsAvailable = await isBiometricsAvailable();
      if (biometricsAvailable) {
        await setBiometricsEnabled(true);
      }
    } catch (e: any) {
      Alert.alert('Sign in failed', e?.message ?? 'Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Sign In" />
      <View style={styles.body}>
        <Text style={styles.label}>Email</Text>
        <Input
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Text style={styles.label}>Password</Text>
        <Input
          value={password}
          onChangeText={setPassword}
          placeholder="Min 6 characters"
          secureTextEntry
        />

        <PrimaryButton
          title={isLoading ? 'Signing in...' : 'Sign In'}
          onPress={onSubmit}
          disabled={!canSubmit || isLoading}
        />

        <Pressable
          onPress={() => navigation.navigate('SignUp')}
          style={{ marginTop: 14 }}
        >
          <Text style={styles.link}>No account? Create one</Text>
        </Pressable>
      </View>
    </View>
  );
};
