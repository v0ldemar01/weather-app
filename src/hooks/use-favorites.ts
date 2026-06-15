import { useLocalStorage } from './use-local-storage';

const STORAGE_KEY = 'weather-app-favorites';

interface FavoritesHook {
  addFavorite: (city: string) => void;
  favorites: string[];
  isFavorite: (city: string) => boolean;
  removeFavorite: (city: string) => void;
}

function normalize(city: string): string {
  return city.trim().toLowerCase();
}

function useFavorites(): FavoritesHook {
  const [favorites, setFavorites] = useLocalStorage<string[]>(STORAGE_KEY, []);

  const isFavorite = (city: string): boolean =>
    favorites.some((f) => normalize(f) === normalize(city));

  const addFavorite = (city: string): void => {
    const trimmed = city.trim();

    if (!trimmed || isFavorite(trimmed)) {
      return;
    }

    setFavorites([...favorites, trimmed]);
  };

  const removeFavorite = (city: string): void => {
    setFavorites(favorites.filter((f) => normalize(f) !== normalize(city)));
  };

  return { addFavorite, favorites, isFavorite, removeFavorite };
}

export { useFavorites };
