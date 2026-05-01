import React from 'react';
import { View, Animated, Text, useWindowDimensions } from 'react-native';
import { useSwipeButton } from './useSwipeButton';
import { styles } from './styles';
import { SwipeArrowIcon } from '@/icons/SwipeArrowIcon';

export interface SwipeButtonProps {
  onSuccess: () => void;
  label?: string;
}

export function SwipeButton({ onSuccess, label = 'Swipe to confirm' }: SwipeButtonProps) {
  const { width } = useWindowDimensions();
  const { pan, completed, panResponder, fillWidth, trackLength } = useSwipeButton(onSuccess, width);

  return (
    <View style={[styles.track, { width: trackLength }]}>
      <Animated.View style={[styles.fill, { width: fillWidth }]} />

      {!completed && <Text style={styles.label}>{label}</Text>}

      {completed && (
        <View style={styles.successOverlay}>
          <Text style={styles.successText}>{'Successful'}</Text>
        </View>
      )}

      {!completed && (
        <Animated.View
          testID="swipe-slider"
          style={[styles.slider, { transform: [{ translateX: pan }] }]}
          {...panResponder.panHandlers}
        >
          <SwipeArrowIcon />
        </Animated.View>
      )}
    </View>
  );
}
