interface ErrorMessageProps {
  message: string;
}

function ErrorMessage({ message }: Readonly<ErrorMessageProps>) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
      <span className="text-xl">⚠️</span>
      <p className="text-sm font-medium capitalize">{message}</p>
    </div>
  );
}

export { ErrorMessage };
