interface CurrentWeather {
  cityName: string;
  condition: string;
  country: string;
  description: string;
  feelsLike: number;
  humidity: number;
  icon: string;
  temp: number;
  windSpeed: number;
}

interface DailyForecast {
  condition: string;
  date: string;
  dateISO: string;
  icon: string;
  tempMax: number;
  tempMin: number;
}

type FetchStatus = 'error' | 'idle' | 'loading' | 'success';

export { type CurrentWeather, type DailyForecast, type FetchStatus };
