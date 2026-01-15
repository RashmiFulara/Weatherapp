import { store, RootState, AppDispatch } from './store';

describe('Redux Store', () => {
  it('should create store with weather reducer', () => {
    expect(store).toBeDefined();
    expect(store.getState).toBeDefined();
    expect(store.dispatch).toBeDefined();
  });

  it('should have weather state in the store', () => {
    const state = store.getState();
    expect(state.weather).toBeDefined();
  });

  it('should have correct initial weather state structure', () => {
    const state = store.getState();
    expect(state.weather).toHaveProperty('data');
    expect(state.weather).toHaveProperty('loading');
    expect(state.weather).toHaveProperty('error');
  });

  it('should have null data in initial state', () => {
    const state = store.getState();
    expect(state.weather.data).toBeNull();
  });

  it('should have false loading in initial state', () => {
    const state = store.getState();
    expect(state.weather.loading).toBe(false);
  });

  it('should have null error in initial state', () => {
    const state = store.getState();
    expect(state.weather.error).toBeNull();
  });

  it('should be able to dispatch actions', () => {
    expect(() => {
      store.dispatch({ type: 'unknown' });
    }).not.toThrow();
  });

  it('should have RootState type available', () => {
    const state: RootState = store.getState();
    expect(state).toBeDefined();
  });

  it('should have AppDispatch type available', () => {
    const dispatch: AppDispatch = store.dispatch;
    expect(dispatch).toBeDefined();
  });

  it('should maintain state between dispatches', () => {
    const initialState = store.getState();
    store.dispatch({ type: 'unknown' });
    const stateAfterDispatch = store.getState();
    expect(stateAfterDispatch.weather.data).toEqual(initialState.weather.data);
  });
});
