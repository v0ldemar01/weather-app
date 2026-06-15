import { useWeatherContext } from '../../hooks/hooks';
import { FavoriteItem } from './favorite-item';

function FavoritesList() {
  const { currentCity, favorites, removeFavorite, searchCity } =
    useWeatherContext();

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
        Favorites
      </h3>
      {favorites.length === 0 ? (
        <p className="text-xs text-slate-400">No saved cities yet.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {favorites.map((city) => (
            <FavoriteItem
              city={city}
              isActive={city.toLowerCase() === currentCity?.toLowerCase()}
              key={city}
              onRemove={removeFavorite}
              onSelect={searchCity}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export { FavoritesList };
