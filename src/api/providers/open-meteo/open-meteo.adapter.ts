import {
  type CurrentWeather,
  type DailyForecast
} from '../../../types/weather';
import { type WeatherAdapter } from '../../weather-adapter';
import {
  type OpenMeteoForecast,
  type OpenMeteoGeoResult
} from './open-meteo.types';

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

const WMO_ICON_MAP: Record<number, string> = {
  0: '01d',
  1: '02d',
  2: '03d',
  3: '04d',
  45: '50d',
  48: '50d',
  51: '09d',
  53: '09d',
  55: '09d',
  61: '10d',
  63: '10d',
  65: '10d',
  66: '13d',
  67: '13d',
  71: '13d',
  73: '13d',
  75: '13d',
  77: '13d',
  80: '09d',
  81: '09d',
  82: '09d',
  85: '13d',
  86: '13d',
  95: '11d',
  96: '11d',
  99: '11d'
};

const WMO_CONDITION_MAP: Record<number, string> = {
  0: 'Clear',
  1: 'Clear',
  2: 'Clouds',
  3: 'Clouds',
  45: 'Fog',
  48: 'Fog',
  51: 'Drizzle',
  53: 'Drizzle',
  55: 'Drizzle',
  61: 'Rain',
  63: 'Rain',
  65: 'Rain',
  66: 'Rain',
  67: 'Rain',
  71: 'Snow',
  73: 'Snow',
  75: 'Snow',
  77: 'Snow',
  80: 'Rain',
  81: 'Rain',
  82: 'Rain',
  85: 'Snow',
  86: 'Snow',
  95: 'Thunderstorm',
  96: 'Thunderstorm',
  99: 'Thunderstorm'
};

interface GeoLocation {
  country: string;
  lat: number;
  lon: number;
  name: string;
}

async function apiFetch<T>(url: string): Promise<T> {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error('Request failed');
  }

  return await (res.json() as Promise<T>);
}

async function geocode(city: string): Promise<GeoLocation> {
  const data = await apiFetch<OpenMeteoGeoResult>(
    `${GEO_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
  );
  const result = data.results?.[0];

  if (!result) {
    throw new Error(`City not found: ${city}`);
  }

  return {
    country: result.country_code,
    lat: result.latitude,
    lon: result.longitude,
    name: result.name
  };
}

function wmoCondition(code: number): string {
  return WMO_CONDITION_MAP[code] ?? 'Unknown';
}

function wmoIconUrl(code: number): string {
  const icon = WMO_ICON_MAP[code] ?? '03d';

  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

const openMeteoAdapter: WeatherAdapter = {
  async fetchCurrentWeather(city: string): Promise<CurrentWeather> {
    const { country, lat, lon, name } = await geocode(city);
    const data = await apiFetch<OpenMeteoForecast>(
      `${FORECAST_URL}?latitude=${lat}&longitude=${lon}` +
        '&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m' +
        '&wind_speed_unit=ms&timezone=auto'
    );
    const { current } = data;
    const code = current.weather_code;

    return {
      cityName: name,
      condition: wmoCondition(code),
      country,
      description: wmoCondition(code).toLowerCase(),
      feelsLike: Math.round(current.apparent_temperature),
      humidity: current.relative_humidity_2m,
      icon: wmoIconUrl(code),
      temp: Math.round(current.temperature_2m),
      windSpeed: Math.round(current.wind_speed_10m * 10) / 10
    };
  },

  async fetchForecast(city: string): Promise<DailyForecast[]> {
    const { lat, lon } = await geocode(city);
    const data = await apiFetch<OpenMeteoForecast>(
      `${FORECAST_URL}?latitude=${lat}&longitude=${lon}` +
        '&daily=weather_code,temperature_2m_max,temperature_2m_min' +
        '&forecast_days=5&timezone=auto'
    );

    return data.daily.time.map((dateISO, i) => ({
      condition: wmoCondition(data.daily.weather_code[i]),
      date: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(
        new Date(`${dateISO}T12:00:00`)
      ),
      dateISO,
      icon: wmoIconUrl(data.daily.weather_code[i]),
      tempMax: Math.round(data.daily.temperature_2m_max[i]),
      tempMin: Math.round(data.daily.temperature_2m_min[i])
    }));
  }
};

export { openMeteoAdapter };
