import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useDebounce } from './useDebounce';

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

describe('useDebounce', () => {
  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 300));
    expect(result.current).toBe('initial');
  });

  it('does not update the value before the delay has elapsed', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      { initialProps: { value: 'first' } },
    );
    rerender({ value: 'second' });
    act(() => { vi.advanceTimersByTime(299); });
    expect(result.current).toBe('first');
  });

  it('updates the value after the delay has elapsed', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      { initialProps: { value: 'first' } },
    );
    rerender({ value: 'second' });
    act(() => { vi.advanceTimersByTime(300); });
    expect(result.current).toBe('second');
  });

  it('resets the timer when the value changes before delay elapses', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      { initialProps: { value: 'first' } },
    );
    rerender({ value: 'second' });
    act(() => { vi.advanceTimersByTime(200); });
    rerender({ value: 'third' });
    act(() => { vi.advanceTimersByTime(299); });
    // 200 + 299 = 499ms total, but timer reset at 200ms so only 299ms into new timer
    expect(result.current).toBe('first');
    act(() => { vi.advanceTimersByTime(1); });
    expect(result.current).toBe('third');
  });

  it('works with non-string generic types', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 100),
      { initialProps: { value: 42 } },
    );
    rerender({ value: 99 });
    act(() => { vi.advanceTimersByTime(100); });
    expect(result.current).toBe(99);
  });

  it('respects a changed delay value', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'a', delay: 300 } },
    );
    rerender({ value: 'b', delay: 100 });
    act(() => { vi.advanceTimersByTime(100); });
    expect(result.current).toBe('b');
  });
});
