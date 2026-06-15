import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { CurrentWeather } from './components/current-weather/current-weather';
import { FavoritesList } from './components/favorites-list/favorites-list';
import { ForecastList } from './components/forecast-list/forecast-list';
import { SearchBar } from './components/search-bar/search-bar';
import { WeatherProvider } from './context/weather-context';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000
    }
  }
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WeatherProvider>
        <div className="min-h-screen bg-slate-50 p-4 md:p-8">
          <div className="mx-auto max-w-5xl">
            <header className="mb-8">
              <h1 className="text-3xl font-bold text-slate-800">Weather App</h1>
              <p className="mt-1 text-sm text-slate-500">
                Search any city to get the current weather
              </p>
            </header>

            <div className="flex flex-col gap-6 md:flex-row">
              <aside className="w-full md:w-64 flex-shrink-0">
                <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                  <FavoritesList />
                </div>
              </aside>

              <main className="flex flex-1 flex-col gap-5">
                <SearchBar />
                <CurrentWeather />
                <ForecastList />
              </main>
            </div>
          </div>
        </div>
      </WeatherProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export { App };
