import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { AppHeader } from '../src/components/AppHeader';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

describe('AppHeader', () => {
  it('renders title and right action', () => {
    const onRightPress = jest.fn();

    const { getByText } = render(
      <AppHeader
        title="Calendar"
        rightText="+ Add"
        onRightPress={onRightPress}
      />,
    );

    expect(getByText('Calendar')).toBeTruthy();
    fireEvent.press(getByText('+ Add'));
    expect(onRightPress).toHaveBeenCalledTimes(1);
  });

  it('does not call handler when disabled', () => {
    const onRightPress = jest.fn();

    const { getByText } = render(
      <AppHeader
        title="Calendar"
        rightText="+ Add"
        onRightPress={onRightPress}
        rightDisabled
      />,
    );

    fireEvent.press(getByText('+ Add'));
    expect(onRightPress).toHaveBeenCalledTimes(0);
  });
});
