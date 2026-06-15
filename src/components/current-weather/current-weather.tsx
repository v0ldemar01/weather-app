import { useWeatherContext } from '../../hooks/hooks';
import { EmptyState } from '../ui/empty-state';
import { ErrorMessage } from '../ui/error-message';
import { Spinner } from '../ui/spinner';

interface StatCardProps {
  label: string;
  value: string;
}

function CurrentWeather() {
  const {
    addFavorite,
    currentWeather,
    errorMessage,
    isFavorite,
    removeFavorite,
    status
  } = useWeatherContext();

  if (status === 'idle') {
    return <EmptyState />;
  }

  if (status === 'loading') {
    return <Spinner />;
  }

  if (status === 'error') {
    return <ErrorMessage message={errorMessage ?? 'Unknown error'} />;
  }

  if (!currentWeather) {
    return null;
  }

  const favorite = isFavorite(currentWeather.cityName);

  return (
    <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            {currentWeather.cityName}, {currentWeather.country}
          </h2>
          <p className="mt-1 text-sm capitalize text-slate-500">
            {currentWeather.description}
          </p>
        </div>
        <button
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          className="flex-shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50"
          onClick={() => {
            if (favorite) {
              removeFavorite(currentWeather.cityName);
            } else {
              addFavorite(currentWeather.cityName);
            }
          }}
        >
          {favorite ? '★ Saved' : '☆ Save'}
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <img
          alt={currentWeather.condition}
          className="h-16 w-16"
          src={currentWeather.icon}
        />
        <span className="text-6xl font-bold text-slate-800">
          {currentWeather.temp}°C
        </span>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <StatCard label="Feels like" value={`${currentWeather.feelsLike}°C`} />
        <StatCard label="Humidity" value={`${currentWeather.humidity}%`} />
        <StatCard label="Wind" value={`${currentWeather.windSpeed} m/s`} />
      </div>
    </div>
  );
}

function StatCard({ label, value }: Readonly<StatCardProps>) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-sm">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 text-base font-semibold text-slate-700">{value}</p>
    </div>
  );
}

export { CurrentWeather };
