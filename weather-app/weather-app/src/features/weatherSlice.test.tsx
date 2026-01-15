import weatherReducer, { getWeather } from './weatherSlice.tsx';

describe('weatherSlice', () => {
  const initialState = {
    data: null,
    loading: false,
    error: null,
  };

  it('should return the initial state', () => {
    expect(weatherReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle getWeather.pending', () => {
    const action = { type: getWeather.pending.type };
    const state = weatherReducer(initialState, action);

    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
    expect(state.data).toBeNull();
  });

  it('should handle getWeather.fulfilled', () => {
    const mockData = {
      description: 'Sunny',
      tempMin: 15,
      tempMax: 25,
      humidity: 60,
    };

    const action = {
      type: getWeather.fulfilled.type,
      payload: mockData,
    };

    const state = weatherReducer(initialState, action);

    expect(state.loading).toBe(false);
    expect(state.data).toEqual(mockData);
    expect(state.error).toBeNull();
  });

  it('should handle getWeather.rejected', () => {
    const errorMessage = 'Failed to fetch';
    const action = {
      type: getWeather.rejected.type,
      error: { message: errorMessage },
    };

    const state = weatherReducer(initialState, action);

    expect(state.loading).toBe(false);
    expect(state.error).toBe(errorMessage);
    expect(state.data).toBeNull();
  });

  it('should handle getWeather.rejected with undefined error message', () => {
    const action = {
      type: getWeather.rejected.type,
      error: { message: undefined },
    };

    const state = weatherReducer(initialState, action);

    expect(state.loading).toBe(false);
    expect(state.error).toBe('Unknown error');
    expect(state.data).toBeNull();
  });

  it('should keep previous data when pending', () => {
    const previousData = {
      description: 'Rainy',
      tempMin: 10,
      tempMax: 20,
      humidity: 80,
    };

    const previousState = {
      data: previousData,
      loading: false,
      error: null,
    };

    const action = { type: getWeather.pending.type };
    const state = weatherReducer(previousState, action);

    expect(state.data).toEqual(previousData);
    expect(state.loading).toBe(true);
  });

  it('should clear error when pending', () => {
    const previousState = {
      data: null,
      loading: false,
      error: 'Previous error',
    };

    const action = { type: getWeather.pending.type };
    const state = weatherReducer(previousState, action);

    expect(state.error).toBeNull();
    expect(state.loading).toBe(true);
  });
});
