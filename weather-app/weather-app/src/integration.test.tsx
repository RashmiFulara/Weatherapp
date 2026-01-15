import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import App from './App';
import weatherReducer from './features/weatherSlice';

const createMockStore = () => {
  return configureStore({
    reducer: {
      weather: weatherReducer,
    },
  });
};

describe('Integration Tests', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should have disabled button with empty input after clearing', () => {
    const store = createMockStore();
    
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    const input = screen.getByPlaceholderText('Enter city name') as HTMLInputElement;
    const button = screen.getByRole('button', { name: /get weather/i });

    fireEvent.change(input, { target: { value: '' } });
    expect(button).toBeDisabled();
  });

  it('should have enabled button when input has text', () => {
    const store = createMockStore();
    
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    const input = screen.getByPlaceholderText('Enter city name') as HTMLInputElement;
    const button = screen.getByRole('button', { name: /get weather/i });

    fireEvent.change(input, { target: { value: '' } });
    expect(button).toBeDisabled();

    fireEvent.change(input, { target: { value: 'London' } });
    expect(button).not.toBeDisabled();
  });
});
