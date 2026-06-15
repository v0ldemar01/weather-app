import { useContext } from 'react';

import { WeatherContext, type WeatherContextValue } from '../context/context';

function useWeatherContext(): WeatherContextValue {
  const ctx = useContext(WeatherContext);

  if (!ctx) {
    throw new Error('useWeatherContext must be used inside WeatherProvider');
  }

  return ctx;
}

export { useWeatherContext };
