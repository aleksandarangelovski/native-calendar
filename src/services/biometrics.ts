import ReactNativeBiometrics from 'react-native-biometrics';

const rnBio = new ReactNativeBiometrics();

export const isBiometricsAvailable = async () => {
  const { available } = await rnBio.isSensorAvailable();
  return available;
};

export const promptBiometrics = async () => {
  const res = await rnBio.simplePrompt({
    promptMessage: 'Unlock with biometrics',
    cancelButtonText: 'Cancel',
  });

  return res.success === true;
};
