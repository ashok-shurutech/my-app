import {
  SCREEN_PADDING,
  SLIDER_HEIGHT,
  SLIDER_WIDTH,
  SUCCESS_THRESHOLD,
} from '@/components/SwipeButton/constants';

describe('SwipeButton constants', () => {
  it('SLIDER_HEIGHT and SLIDER_WIDTH are positive', () => {
    expect(SLIDER_HEIGHT).toBeGreaterThan(0);
    expect(SLIDER_WIDTH).toBeGreaterThan(0);
  });

  it('SUCCESS_THRESHOLD is between 0 and 1', () => {
    expect(SUCCESS_THRESHOLD).toBeGreaterThan(0);
    expect(SUCCESS_THRESHOLD).toBeLessThan(1);
  });

  it('SCREEN_PADDING is positive', () => {
    expect(SCREEN_PADDING).toBeGreaterThan(0);
  });
});
