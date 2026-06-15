interface FavoriteItemProps {
  city: string;
  isActive: boolean;
  onRemove: (city: string) => void;
  onSelect: (city: string) => void;
}

function FavoriteItem({
  city,
  isActive,
  onRemove,
  onSelect
}: Readonly<FavoriteItemProps>) {
  return (
    <div
      className={`flex items-center justify-between rounded-xl border px-3 py-2 transition ${
        isActive
          ? 'border-blue-200 bg-blue-50 text-blue-700'
          : 'border-slate-100 bg-white text-slate-700 hover:bg-slate-50'
      }`}
    >
      <button
        className="flex-1 text-left text-sm font-medium"
        onClick={() => {
          onSelect(city);
        }}
      >
        {city}
      </button>
      <button
        aria-label={`Remove ${city} from favorites`}
        className="ml-2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        onClick={() => {
          onRemove(city);
        }}
      >
        ✕
      </button>
    </div>
  );
}

export { FavoriteItem };
