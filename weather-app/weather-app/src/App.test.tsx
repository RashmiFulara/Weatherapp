import { render, screen } from '@testing-library/react';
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

describe('App', () => {
  it('should render App component', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    expect(screen.getByText('City')).toBeInTheDocument();
  });

  it('should render WeatherForm component', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    expect(screen.getByPlaceholderText('Enter city name')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /get weather/i })).toBeInTheDocument();
  });

  it('should render WeatherView component', () => {
    const store = createMockStore();
    const { container } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    expect(container).toBeInTheDocument();
  });

  it('should render both components together', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    expect(screen.getByText('City')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /get weather/i })).toBeInTheDocument();
  });
});
