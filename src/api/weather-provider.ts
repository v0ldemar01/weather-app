import { openMeteoAdapter } from './providers/open-meteo/open-meteo.adapter';
import { owmAdapter } from './providers/owm/owm.adapter';
import { type WeatherAdapter } from './weather-adapter';

type ProviderKey = 'open-meteo' | 'owm';

const PROVIDER_MAP: Record<ProviderKey, WeatherAdapter> = {
  'open-meteo': openMeteoAdapter,
  owm: owmAdapter
};

function isProviderKey(value: unknown): value is ProviderKey {
  return value === 'open-meteo' || value === 'owm';
}

const rawKey: unknown = import.meta.env['VITE_WEATHER_PROVIDER'];
const weatherProvider: WeatherAdapter = isProviderKey(rawKey)
  ? PROVIDER_MAP[rawKey]
  : owmAdapter;

export { weatherProvider };
