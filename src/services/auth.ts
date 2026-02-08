import auth from '@react-native-firebase/auth';

export const signUpWithEmail = async (email: string, password: string) => {
  const res = await auth().createUserWithEmailAndPassword(
    email.trim(),
    password,
  );
  return res.user;
};

export const signInWithEmail = async (email: string, password: string) => {
  const res = await auth().signInWithEmailAndPassword(email.trim(), password);
  return res.user;
};

export const signOut = async () => {
  await auth().signOut();
};
