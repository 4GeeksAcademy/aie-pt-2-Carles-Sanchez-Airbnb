export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-zinc-300 border-t-rose-500 rounded-full animate-spin" />
        <p className="text-sm text-zinc-500">Cargando...</p>
      </div>
    </div>
  );
}