import React from 'react';
import { render, screen, act } from '@testing-library/react-native';
import { PanResponder } from 'react-native';
import { SwipeButton } from '@/components/SwipeButton';

let panConfig: any = null;

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(PanResponder, 'create').mockImplementation((config: any) => {
    panConfig = config;
    return { panHandlers: {} } as any;
  });
});

afterEach(() => {
  jest.runAllTimers();
  jest.useRealTimers();
  jest.restoreAllMocks();
  panConfig = null;
});

const renderSwipeButton = (onSuccess = jest.fn()) =>
  render(<SwipeButton label="Swipe to pay" onSuccess={onSuccess} />);

const triggerSuccess = () =>
  act(() => {
    panConfig.onPanResponderRelease({}, { dx: 99999 });
    jest.runAllTimers();
  });

const triggerPartialRelease = () =>
  act(() => {
    panConfig.onPanResponderRelease({}, { dx: 0 });
    jest.runAllTimers();
  });

describe('SwipeButton', () => {
  describe('initial render', () => {
    it('displays the label', () => {
      renderSwipeButton();
      expect(screen.getByText('Swipe to pay')).toBeTruthy();
    });

    it('displays the arrow icon', () => {
      renderSwipeButton();
      expect(screen.getByTestId('swipe-arrow-icon')).toBeTruthy();
    });

    it('does not show success overlay', () => {
      renderSwipeButton();
      expect(screen.queryByText('Successful')).toBeNull();
    });

    it('renders the draggable slider', () => {
      renderSwipeButton();
      expect(screen.getByTestId('swipe-slider')).toBeTruthy();
    });
  });

  describe('on successful swipe', () => {
    it('calls onSuccess', () => {
      const onSuccess = jest.fn();
      renderSwipeButton(onSuccess);
      triggerSuccess();
      expect(onSuccess).toHaveBeenCalledTimes(1);
    });

    it('shows success overlay', () => {
      renderSwipeButton();
      triggerSuccess();
      expect(screen.getByText('Successful')).toBeTruthy();
    });

    it('hides the label', () => {
      renderSwipeButton();
      triggerSuccess();
      expect(screen.queryByText('Swipe to pay')).toBeNull();
    });

    it('hides the slider', () => {
      renderSwipeButton();
      triggerSuccess();
      expect(screen.queryByTestId('swipe-slider')).toBeNull();
    });

    it('hides the arrow icon', () => {
      renderSwipeButton();
      triggerSuccess();
      expect(screen.queryByTestId('swipe-arrow-icon')).toBeNull();
    });
  });

  describe('on partial swipe', () => {
    it('does not call onSuccess', () => {
      const onSuccess = jest.fn();
      renderSwipeButton(onSuccess);
      triggerPartialRelease();
      expect(onSuccess).not.toHaveBeenCalled();
    });

    it('keeps the label visible', () => {
      renderSwipeButton();
      triggerPartialRelease();
      expect(screen.getByText('Swipe to pay')).toBeTruthy();
    });

    it('keeps the slider visible', () => {
      renderSwipeButton();
      triggerPartialRelease();
      expect(screen.getByTestId('swipe-slider')).toBeTruthy();
    });
  });

  describe('after completion', () => {
    it('responder gate blocks further gestures', () => {
      renderSwipeButton();
      triggerSuccess();
      expect(panConfig.onStartShouldSetPanResponder()).toBe(false);
      expect(panConfig.onMoveShouldSetPanResponder()).toBe(false);
    });
  });
});
