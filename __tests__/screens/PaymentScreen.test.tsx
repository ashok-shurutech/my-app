import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { PanResponder } from 'react-native';
import { PaymentScreen } from '@/screens/PaymentScreen';

beforeEach(() => {
  jest.spyOn(PanResponder, 'create').mockReturnValue({ panHandlers: {} } as any);
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('PaymentScreen', () => {
  it('renders without crashing', () => {
    expect(() => render(<PaymentScreen />)).not.toThrow();
  });

  it('renders the swipe slider', () => {
    render(<PaymentScreen />);
    expect(screen.getByTestId('swipe-slider')).toBeTruthy();
  });

  it('renders the correct payment label', () => {
    render(<PaymentScreen />);
    expect(screen.getByText('Swipe to Pay')).toBeTruthy();
  });

  it('does not show success state initially', () => {
    render(<PaymentScreen />);
    expect(screen.queryByText('Successful')).toBeNull();
  });
});
