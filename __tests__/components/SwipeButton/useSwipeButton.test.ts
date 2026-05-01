import { renderHook, act } from '@testing-library/react-native';
import { PanResponder } from 'react-native';
import { useSwipeButton } from '@/components/SwipeButton/useSwipeButton';
import { SCREEN_PADDING, SLIDER_WIDTH, SUCCESS_THRESHOLD } from '@/components/SwipeButton/constants';

const MOCK_WIDTH = 390;
const TRACK_LENGTH = MOCK_WIDTH - SCREEN_PADDING * 2;
const MAX_SLIDE = TRACK_LENGTH - SLIDER_WIDTH;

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

const renderHookWithWidth = () => renderHook(() => useSwipeButton(jest.fn(), MOCK_WIDTH));

describe('useSwipeButton', () => {
  const onSuccess = jest.fn();

  beforeEach(() => jest.clearAllMocks());

  it('returns pan, panResponder, fillWidth, and trackLength', () => {
    const { result } = renderHook(() => useSwipeButton(onSuccess, MOCK_WIDTH));
    expect(result.current.pan).toBeDefined();
    expect(result.current.panResponder).toBeDefined();
    expect(result.current.fillWidth).toBeDefined();
    expect(result.current.trackLength).toBe(TRACK_LENGTH);
  });

  it('starts with completed as false', () => {
    const { result } = renderHook(() => useSwipeButton(onSuccess, MOCK_WIDTH));
    expect(result.current.completed).toBe(false);
  });

  it('allows interaction when not completed', () => {
    renderHookWithWidth();
    expect(panConfig.onStartShouldSetPanResponder()).toBe(true);
    expect(panConfig.onMoveShouldSetPanResponder()).toBe(true);
  });

  it('blocks interaction once completed', () => {
    renderHookWithWidth();
    act(() => {
      panConfig.onPanResponderRelease({}, { dx: MAX_SLIDE });
      jest.runAllTimers();
    });
    expect(panConfig.onStartShouldSetPanResponder()).toBe(false);
    expect(panConfig.onMoveShouldSetPanResponder()).toBe(false);
  });

  it('clamps pan to 0 on negative dx', () => {
    const { result } = renderHookWithWidth();
    act(() => { panConfig.onPanResponderMove({}, { dx: -50 }); });
    expect((result.current.pan as any)._value).toBe(0);
  });

  it('clamps pan to MAX_SLIDE on overflow dx', () => {
    const { result } = renderHookWithWidth();
    act(() => { panConfig.onPanResponderMove({}, { dx: MAX_SLIDE + 100 }); });
    expect((result.current.pan as any)._value).toBe(MAX_SLIDE);
  });

  it('calls onSuccess and sets completed when threshold is met', () => {
    const { result } = renderHook(() => useSwipeButton(onSuccess, MOCK_WIDTH));
    act(() => {
      panConfig.onPanResponderRelease({}, { dx: MAX_SLIDE * SUCCESS_THRESHOLD });
      jest.runAllTimers();
    });
    expect(onSuccess).toHaveBeenCalledTimes(1);
    expect(result.current.completed).toBe(true);
  });

  it('does not call onSuccess below threshold', () => {
    const { result } = renderHook(() => useSwipeButton(onSuccess, MOCK_WIDTH));
    act(() => {
      panConfig.onPanResponderRelease({}, { dx: MAX_SLIDE * SUCCESS_THRESHOLD - 1 });
      jest.runAllTimers();
    });
    expect(onSuccess).not.toHaveBeenCalled();
    expect(result.current.completed).toBe(false);
  });

  it('snaps pan back to 0 on release below threshold', () => {
    const { result } = renderHookWithWidth();
    act(() => {
      panConfig.onPanResponderMove({}, { dx: 50 });
      panConfig.onPanResponderRelease({}, { dx: 10 });
      jest.runAllTimers();
    });
    expect((result.current.pan as any)._value).toBe(0);
  });

  it('fillWidth starts at SLIDER_WIDTH when pan is 0', () => {
    const { result } = renderHookWithWidth();
    expect((result.current.fillWidth as any).__getValue()).toBe(SLIDER_WIDTH);
  });

  it('fillWidth reaches TRACK_LENGTH at MAX_SLIDE', () => {
    const { result } = renderHookWithWidth();
    act(() => { panConfig.onPanResponderMove({}, { dx: MAX_SLIDE }); });
    expect((result.current.fillWidth as any).__getValue()).toBe(TRACK_LENGTH);
  });
});
