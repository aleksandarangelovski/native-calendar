import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type AppHeaderProps = {
  title: string;
  rightText?: string;
  onRightPress?: () => void;
  rightDisabled?: boolean;
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#222',
    backgroundColor: '#0b0b0b',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  rightBtn: {
    minWidth: 44,
    alignItems: 'flex-end',
  },
  rightText: {
    color: '#7dd3fc',
    fontSize: 14,
    fontWeight: '600',
  },
});

export const AppHeader = ({
  title,
  rightText,
  onRightPress,
  rightDisabled,
}: AppHeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 10 }]}>
      <Text style={styles.title}>{title}</Text>

      {rightText && (
        <Pressable
          onPress={onRightPress}
          disabled={rightDisabled}
          style={{
            opacity: rightDisabled ? 0.3 : 1,
          }}
        >
          <Text style={styles.rightText}>{rightText}</Text>
        </Pressable>
      )}
    </View>
  );
};
