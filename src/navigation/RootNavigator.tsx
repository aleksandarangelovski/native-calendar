import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthStack } from './AuthStack';
import { AppTabs } from './AppTabs';
import { useAuth } from '../hooks/useAuth';
import { View, ActivityIndicator } from 'react-native';
import { getBiometricsEnabled } from '../services/storage';
import { LockScreen } from '../screens/LockScreen';

export function RootNavigator() {
  const { user, initializing } = useAuth();

  const [requiresUnlock, setRequiresUnlock] = useState<boolean>(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isCheckingLock, setIsCheckingLock] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    const checkBiometricLock = async () => {
      if (user) {
        const isBiometricsEnabled = await getBiometricsEnabled();

        if (isMounted) {
          setRequiresUnlock(isBiometricsEnabled);
          setIsUnlocked(!isBiometricsEnabled);
          setIsCheckingLock(false);
        }
      } else {
        if (isMounted) {
          setRequiresUnlock(false);
          setIsUnlocked(false);
          setIsCheckingLock(false);
        }
      }
    };

    setIsCheckingLock(true);
    checkBiometricLock();

    return () => {
      isMounted = false;
    };
  }, [user]);

  if (initializing || isCheckingLock) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#000',
        }}
      >
        <ActivityIndicator />
      </View>
    );
  }

  if (!user) {
    return (
      <NavigationContainer>
        <AuthStack />
      </NavigationContainer>
    );
  }

  if (requiresUnlock && !isUnlocked) {
    return <LockScreen onUnlocked={() => setIsUnlocked(true)} />;
  }

  return (
    <NavigationContainer>
      <AppTabs />
    </NavigationContainer>
  );
}
