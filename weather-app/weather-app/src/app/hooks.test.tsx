import { useAppDispatch, useAppSelector } from './hooks';
import { renderHook } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from '../features/weatherSlice.tsx';

describe('hooks', () => {
  it('should use app dispatch', () => {
    const store = configureStore({
      reducer: {
        weather: weatherReducer,
      },
    });

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useAppDispatch(), { wrapper });

    expect(result.current).toBeDefined();
    expect(typeof result.current).toBe('function');
  });

  it('should use app selector', () => {
    const store = configureStore({
      reducer: {
        weather: weatherReducer,
      },
    });

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useAppSelector(s => s.weather), { wrapper });

    expect(result.current).toEqual({
      data: null,
      loading: false,
      error: null,
    });
  });

  it('should select weather data from state', () => {
    const mockData = {
      description: 'Sunny',
      tempMin: 15,
      tempMax: 25,
      humidity: 60,
    };

    const store = configureStore({
      reducer: {
        weather: weatherReducer,
      },
      preloadedState: {
        weather: {
          data: mockData,
          loading: false,
          error: null,
        },
      },
    });

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useAppSelector(s => s.weather.data), { wrapper });

    expect(result.current).toEqual(mockData);
  });

  it('should select loading state', () => {
    const store = configureStore({
      reducer: {
        weather: weatherReducer,
      },
      preloadedState: {
        weather: {
          data: null,
          loading: true,
          error: null,
        },
      },
    });

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useAppSelector(s => s.weather.loading), { wrapper });

    expect(result.current).toBe(true);
  });

  it('should select error state', () => {
    const errorMessage = 'Failed to fetch';
    const store = configureStore({
      reducer: {
        weather: weatherReducer,
      },
      preloadedState: {
        weather: {
          data: null,
          loading: false,
          error: errorMessage,
        },
      },
    });

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useAppSelector(s => s.weather.error), { wrapper });

    expect(result.current).toBe(errorMessage);
  });
});
