import { type CurrentWeather, type DailyForecast } from '../types/weather';

interface WeatherAdapter {
  fetchCurrentWeather(city: string): Promise<CurrentWeather>;
  fetchForecast(city: string): Promise<DailyForecast[]>;
}

export { type WeatherAdapter };
