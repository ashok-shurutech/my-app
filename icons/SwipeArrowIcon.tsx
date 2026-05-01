import React from 'react';
import Svg, { Path, G } from 'react-native-svg';

export function SwipeArrowIcon() {
  return (
    <Svg testID="swipe-arrow-icon" width={36} height={24} viewBox="0 0 36 24">
      <G strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="white">
        <Path d="M 0 2 L 9 12 L 0 22" strokeWidth={1.5} opacity={0.3} />
        <Path d="M 12 2 L 21 12 L 12 22" strokeWidth={2} opacity={0.65} />
        <Path d="M 24 2 L 33 12 L 24 22" strokeWidth={2.5} opacity={1} />
      </G>
    </Svg>
  );
}
