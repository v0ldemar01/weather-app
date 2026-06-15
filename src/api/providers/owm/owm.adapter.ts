import {
  type CurrentWeather,
  type DailyForecast
} from '../../../types/weather';
import { type WeatherAdapter } from '../../weather-adapter';
import {
  type OWMCurrentWeather,
  type OWMForecastItem,
  type OWMForecastResponse
} from './owm.types';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const API_KEY = import.meta.env.VITE_OWM_API_KEY as string;

async function apiFetch<T>(url: string): Promise<T> {
  const res = await fetch(url);
  const data = (await res.json()) as { message?: string };

  if (!res.ok) {
    throw new Error(data.message ?? 'Request failed');
  }

  return data as T;
}

function groupForecastByDay(items: OWMForecastItem[]): DailyForecast[] {
  const byDay = new Map<string, OWMForecastItem[]>();

  for (const item of items) {
    const [dateKey] = item.dt_txt.split(' ');
    const group = byDay.get(dateKey) ?? [];

    group.push(item);
    byDay.set(dateKey, group);
  }

  const result: DailyForecast[] = [];

  for (const [dateISO, slots] of byDay) {
    if (result.length >= 5) {
      break;
    }

    const noonSlot =
      slots.find((s) => s.dt_txt.includes('12:00:00')) ??
      slots[Math.floor(slots.length / 2)];
    const tempMin = Math.round(Math.min(...slots.map((s) => s.main.temp_min)));
    const tempMax = Math.round(Math.max(...slots.map((s) => s.main.temp_max)));
    const date = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(
      new Date(`${dateISO}T12:00:00`)
    );

    result.push({
      condition: noonSlot.weather[0].main,
      date,
      dateISO,
      icon: owmIconUrl(noonSlot.weather[0].icon),
      tempMax,
      tempMin
    });
  }

  return result;
}

function owmIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

const owmAdapter: WeatherAdapter = {
  async fetchCurrentWeather(city: string): Promise<CurrentWeather> {
    const data = await apiFetch<OWMCurrentWeather>(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    return {
      cityName: data.name,
      condition: data.weather[0].main,
      country: data.sys.country,
      description: data.weather[0].description,
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      icon: owmIconUrl(data.weather[0].icon),
      temp: Math.round(data.main.temp),
      windSpeed: Math.round(data.wind.speed * 10) / 10
    };
  },

  async fetchForecast(city: string): Promise<DailyForecast[]> {
    const data = await apiFetch<OWMForecastResponse>(
      `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    return groupForecastByDay(data.list);
  }
};

export { owmAdapter };
