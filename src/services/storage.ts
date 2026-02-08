import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  biometricsEnabled: 'biometricsEnabled',
};

export const setBiometricsEnabled = async (enabled: boolean) => {
  await AsyncStorage.setItem(KEYS.biometricsEnabled, enabled ? '1' : '0');
};

export const getBiometricsEnabled = async () => {
  const v = await AsyncStorage.getItem(KEYS.biometricsEnabled);
  return v === '1';
};

export const clearLocalFlags = async () => {
  await AsyncStorage.multiRemove([KEYS.biometricsEnabled]);
};
