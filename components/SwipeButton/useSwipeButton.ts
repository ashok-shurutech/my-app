import { useRef, useState } from 'react';
import { Animated, PanResponder } from 'react-native';
import { SCREEN_PADDING, SLIDER_WIDTH, SUCCESS_THRESHOLD } from './constants';

export function useSwipeButton(onSuccess: () => void, width: number) {
  const trackLength = width - SCREEN_PADDING * 2;
  const maxSlide = trackLength - SLIDER_WIDTH;

  const pan = useRef(new Animated.Value(0)).current;
  const [completed, setCompleted] = useState(false);
  const completedRef = useRef(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !completedRef.current,
      onMoveShouldSetPanResponder: () => !completedRef.current,

      onPanResponderMove: (_, gestureState) => {
        const clampedX = Math.max(0, Math.min(gestureState.dx, maxSlide));
        pan.setValue(clampedX);
      },

      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx >= maxSlide * SUCCESS_THRESHOLD) {
          completedRef.current = true;
          setCompleted(true);
          onSuccess();
          Animated.spring(pan, { toValue: maxSlide, useNativeDriver: false }).start();
        } else {
          Animated.spring(pan, { toValue: 0, useNativeDriver: false }).start();
        }
      },
    })
  ).current;

  const fillWidth = pan.interpolate({
    inputRange: [0, maxSlide],
    outputRange: [SLIDER_WIDTH, trackLength],
    extrapolate: 'clamp',
  });

  return { pan, completed, panResponder, fillWidth, trackLength };
}
