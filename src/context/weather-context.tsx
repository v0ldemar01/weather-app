import { useQuery } from '@tanstack/react-query';
import { createContext, type ReactNode, useState } from 'react';

import { weatherProvider } from '../api/weather-provider';
import { useFavorites } from '../hooks/use-favorites';
import {
  type CurrentWeather,
  type DailyForecast,
  type FetchStatus
} from '../types/weather';

interface WeatherContextValue {
  addFavorite: (city: string) => void;
  currentCity: null | string;
  currentWeather: CurrentWeather | null;
  errorMessage: null | string;
  favorites: string[];
  forecast: DailyForecast[];
  isFavorite: (city: string) => boolean;
  removeFavorite: (city: string) => void;
  searchCity: (city: string) => void;
  status: FetchStatus;
}

const WeatherContext = createContext<null | WeatherContextValue>(null);

function deriveStatus(
  city: null | string,
  loading: boolean,
  error: boolean
): FetchStatus {
  if (!city) {
    return 'idle';
  }

  if (loading) {
    return 'loading';
  }

  if (error) {
    return 'error';
  }

  return 'success';
}

function WeatherProvider({
  children
}: Readonly<{ children: ReactNode }>): ReactNode {
  const [currentCity, setCurrentCity] = useState<null | string>(null);
  const { addFavorite, favorites, isFavorite, removeFavorite } = useFavorites();

  const weatherQuery = useQuery({
    enabled: !!currentCity,
    queryFn: () => weatherProvider.fetchCurrentWeather(currentCity as string),
    queryKey: ['currentWeather', currentCity]
  });

  const forecastQuery = useQuery({
    enabled: !!currentCity,
    queryFn: () => weatherProvider.fetchForecast(currentCity as string),
    queryKey: ['forecast', currentCity]
  });

  const isLoading = weatherQuery.isFetching || forecastQuery.isFetching;
  const isError = weatherQuery.isError || forecastQuery.isError;
  const errorMessage =
    (weatherQuery.error instanceof Error ? weatherQuery.error.message : null) ??
    (forecastQuery.error instanceof Error ? forecastQuery.error.message : null);

  const status = deriveStatus(currentCity, isLoading, isError);

  return (
    <WeatherContext.Provider
      value={{
        addFavorite,
        currentCity,
        currentWeather: weatherQuery.data ?? null,
        errorMessage,
        favorites,
        forecast: forecastQuery.data ?? [],
        isFavorite,
        removeFavorite,
        searchCity: setCurrentCity,
        status
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}

export { WeatherContext, type WeatherContextValue, WeatherProvider };
