import { StyleSheet } from 'react-native';
import { SLIDER_HEIGHT, SLIDER_WIDTH } from './constants';

export const styles = StyleSheet.create({
  track: {
    height: SLIDER_HEIGHT,
    borderRadius: SLIDER_HEIGHT / 2,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    left: 0,
    height: '100%',
    backgroundColor: '#FF6B00',
    zIndex: 1,
    borderRadius: SLIDER_HEIGHT / 2,
  },
  label: {
    textAlign: 'center',
    color: '#555',
    fontWeight: '600',
  },
  slider: {
    position: 'absolute',
    left: 0,
    width: SLIDER_WIDTH,
    height: SLIDER_HEIGHT,
    borderRadius: SLIDER_HEIGHT / 2,
    backgroundColor: '#FF6B00',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingRight: 10,
    zIndex: 2,
  },
successOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 3,
  },
  successText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
