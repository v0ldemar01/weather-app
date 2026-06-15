function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-400">
      <span className="text-5xl">🌤️</span>
      <p className="text-base font-medium">
        Search for a city to see the weather
      </p>
    </div>
  );
}

export { EmptyState };
