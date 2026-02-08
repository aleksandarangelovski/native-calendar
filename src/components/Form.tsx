import React from 'react';
import {
  TextInput,
  StyleSheet,
  Pressable,
  Text,
  ViewStyle,
} from 'react-native';

const styles = StyleSheet.create({
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#222',
    paddingHorizontal: 12,
    color: '#fff',
    backgroundColor: '#0b0b0b',
    marginBottom: 12,
  },
  btn: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563eb',
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
  },
});

export const Input = (props: React.ComponentProps<typeof TextInput>) => {
  return (
    <TextInput
      placeholderTextColor="#7c7c7c"
      {...props}
      style={[styles.input, props.style]}
    />
  );
};

export const PrimaryButton = ({
  title,
  onPress,
  disabled,
  style,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        disabled && { opacity: 0.5 },
        pressed && !disabled && { opacity: 0.85 },
        style,
      ]}
    >
      <Text style={styles.btnText}>{title}</Text>
    </Pressable>
  );
};
