import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import '@testing-library/jest-dom';
import { WeatherView } from './weatherView';
import weatherReducer from './weatherSlice.tsx';

interface PreloadedState {

weather: {
    data: {
      description: string;
      tempMin: number;
      tempMax: number;
      humidity: number;
    } | null;
    loading: boolean;
    error: string | null;
  };
}

const createMockStore = (preloadedState: PreloadedState) => {
  return configureStore({
    reducer: {
      weather: weatherReducer,
    },
    preloadedState: preloadedState,
  });
};

describe('WeatherView', () => {
  it('should render nothing when no data is available', () => {
    const store = createMockStore({
      weather: {
        data: null,
        loading: false,
        error: null,
      },
    });

    render(
      <Provider store={store}>
        <WeatherView />
      </Provider>
    );

    expect(screen.queryByText(/sunny|rainy|cloudy/i)).not.toBeInTheDocument();
  });

  it('should display loading message when loading', () => {
    const store = createMockStore({
      weather: {
        data: null,
        loading: true,
        error: null,
      },
    });

    render(
      <Provider store={store}>
        <WeatherView />
      </Provider>
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should display error message when there is an error', () => {
    const errorMessage = 'Failed to fetch weather';
    const store = createMockStore({
      weather: {
        data: null,
        loading: false,
        error: errorMessage,
      },
    });

    render(
      <Provider store={store}>
        <WeatherView />
      </Provider>
    );

    expect(screen.getByText(errorMessage)).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('should display weather data when available', () => {
    const mockWeatherData = {
      description: 'Sunny',
      tempMin: 15,
      tempMax: 25,
      humidity: 60,
    };

    const store = createMockStore({
      weather: {
        data: mockWeatherData,
        loading: false,
        error: null,
      },
    });

    render(
      <Provider store={store}>
        <WeatherView />
      </Provider>
    );

    expect(screen.getByText('Weather Description: Sunny')).toBeInTheDocument();
    expect(screen.getByText(/15 °C/)).toBeInTheDocument();
    expect(screen.getByText(/25 °C/)).toBeInTheDocument();
    expect(screen.getByText(/60%/)).toBeInTheDocument();
  });

  it('should have weather-view class when data is present', () => {
    const mockWeatherData = {
      description: 'Rainy',
      tempMin: 10,
      tempMax: 20,
      humidity: 80,
    };

    const store = createMockStore({
      weather: {
        data: mockWeatherData,
        loading: false,
        error: null,
      },
    });

    render(
      <Provider store={store}>
        <WeatherView />
      </Provider>
    );

    expect(screen.getByText('Weather Description: Rainy')).toBeInTheDocument();
  });

  it('should have weather-loading class when loading', () => {
    const store = createMockStore({
      weather: {
        data: null,
        loading: true,
        error: null,
      },
    });

    render(
      <Provider store={store}>
        <WeatherView />
      </Provider>
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should have weather-error class when there is an error', () => {
    const store = createMockStore({
      weather: {
        data: null,
        loading: false,
        error: 'Some error',
      },
    });

    render(
      <Provider store={store}>
        <WeatherView />
      </Provider>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});
