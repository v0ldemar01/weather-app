import { useWeatherContext } from '../../hooks/hooks';
import { ForecastCard } from './forecast-card';

function ForecastList() {
  const { forecast, status } = useWeatherContext();

  if (status !== 'success' || forecast.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
        5-Day Forecast
      </h3>
      <div className="grid grid-cols-5 gap-3">
        {forecast.map((day) => (
          <ForecastCard day={day} key={day.dateISO} />
        ))}
      </div>
    </div>
  );
}

export { ForecastList };
