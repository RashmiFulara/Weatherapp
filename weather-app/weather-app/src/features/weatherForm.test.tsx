import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { WeatherForm } from './weatherForm';
import weatherReducer from './weatherSlice.tsx';

const createMockStore = () => {
  return configureStore({
    reducer: {
      weather: weatherReducer,
    },
  });
};

describe('WeatherForm', () => {
  it('should render the weather form', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <WeatherForm />
      </Provider>
    );

    expect(screen.getByText('City')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter city name')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /get weather/i })).toBeInTheDocument();
  });

  it('should have button disabled when input is empty', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <WeatherForm />
      </Provider>
    );

    const input = screen.getByPlaceholderText('Enter city name') as HTMLInputElement;
    const button = screen.getByRole('button', { name: /get weather/i });

    fireEvent.change(input, { target: { value: '' } });
    expect(button).toBeDisabled();
  });

  it('should enable button when input has text', async () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <WeatherForm />
      </Provider>
    );

    const input = screen.getByPlaceholderText('Enter city name') as HTMLInputElement;
    const button = screen.getByRole('button', { name: /get weather/i });

    fireEvent.change(input, { target: { value: '' } });
    expect(button).toBeDisabled();

    fireEvent.change(input, { target: { value: 'London' } });
    expect(button).not.toBeDisabled();
  });

  it('should have initial value of Milan', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <WeatherForm />
      </Provider>
    );

    const input = screen.getByPlaceholderText('Enter city name') as HTMLInputElement;
    expect(input.value).toBe('Milan');
  });

  it('should update input value when user types', async () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <WeatherForm />
      </Provider>
    );

    const input = screen.getByPlaceholderText('Enter city name') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.change(input, { target: { value: 'Paris' } });

    expect(input.value).toBe('Paris');
  });

  it('should disable button when input has only spaces', async () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <WeatherForm />
      </Provider>
    );

    const input = screen.getByPlaceholderText('Enter city name') as HTMLInputElement;
    const button = screen.getByRole('button', { name: /get weather/i });

    fireEvent.change(input, { target: { value: '   ' } });

    expect(button).toBeDisabled();
  });
});
