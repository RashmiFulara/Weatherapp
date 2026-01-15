import { fetchWeather } from './weatherService';

global.fetch = jest.fn();

describe('weatherService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch weather data successfully', async () => {
    const mockResponse = {
      ok: true,
      json: async () => ({
        weather: [{ description: 'Sunny' }],
        main: {
          temp_min: 15,
          temp_max: 25,
          humidity: 60,
        },
      }),
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await fetchWeather('London');

    expect(result).toEqual({
      description: 'Sunny',
      tempMin: 15,
      tempMax: 25,
      humidity: 60,
    });

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('London')
    );
  });

  it('should throw error when response is not ok', async () => {
    const mockResponse = {
      ok: false,
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce(mockResponse);

    await expect(fetchWeather('InvalidCity')).rejects.toThrow('Failed to fetch weather');
  });

  it('should throw error on network failure', async () => {
    const error = new Error('Network error');
    (global.fetch as jest.Mock).mockRejectedValueOnce(error);

    await expect(fetchWeather('London')).rejects.toThrow('Network error');
  });

  it('should include API key in the request', async () => {
    const mockResponse = {
      ok: true,
      json: async () => ({
        weather: [{ description: 'Cloudy' }],
        main: {
          temp_min: 12,
          temp_max: 18,
          humidity: 70,
        },
      }),
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce(mockResponse);

    await fetchWeather('Paris');

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('appid=')
    );
  });

  it('should handle different temperature and humidity values', async () => {
    const mockResponse = {
      ok: true,
      json: async () => ({
        weather: [{ description: 'Rainy' }],
        main: {
          temp_min: 5,
          temp_max: 10,
          humidity: 90,
        },
      }),
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await fetchWeather('Moscow');

    expect(result.tempMin).toBe(5);
    expect(result.tempMax).toBe(10);
    expect(result.humidity).toBe(90);
    expect(result.description).toBe('Rainy');
  });
});
