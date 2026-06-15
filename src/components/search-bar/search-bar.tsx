import { useForm } from 'react-hook-form';

import { useWeatherContext } from '../../hooks/hooks';

interface SearchForm {
  city: string;
}

function SearchBar() {
  const { searchCity, status } = useWeatherContext();
  const isLoading = status === 'loading';

  const {
    formState: { isValid },
    handleSubmit,
    register,
    reset
  } = useForm<SearchForm>({ mode: 'onChange' });

  const onSubmit = ({ city }: SearchForm): void => {
    searchCity(city.trim());
    reset();
  };

  return (
    <form className="flex gap-2" onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register('city', {
          required: true,
          validate: (v) => Boolean(v.trim())
        })}
        aria-label="City search"
        className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-400 shadow-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:opacity-50"
        disabled={isLoading}
        placeholder="Enter city name…"
        type="text"
      />
      <button
        className="rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600 disabled:opacity-50"
        disabled={isLoading || !isValid}
        type="submit"
      >
        Search
      </button>
    </form>
  );
}

export { SearchBar };
