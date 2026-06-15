import { type DailyForecast } from '../../types/weather';

interface ForecastCardProps {
  day: DailyForecast;
}

function ForecastCard({ day }: Readonly<ForecastCardProps>) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-xl border border-slate-100 bg-white px-3 py-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {day.date}
      </p>
      <img alt={day.condition} className="h-10 w-10" src={day.icon} />
      <p className="text-xs text-slate-500">{day.condition}</p>
      <div className="mt-1 flex gap-2 text-sm font-semibold">
        <span className="text-slate-800">{day.tempMax}°</span>
        <span className="text-slate-400">{day.tempMin}°</span>
      </div>
    </div>
  );
}

export { ForecastCard };
