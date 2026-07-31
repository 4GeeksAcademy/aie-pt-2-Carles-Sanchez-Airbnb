export default function MapPlaceholder() {
  return (
    <div className="w-full h-64 md:h-full md:min-h-[400px] rounded-2xl bg-zinc-200 border border-zinc-300 flex items-center justify-center">
      <div className="text-center">
        <svg className="w-10 h-10 text-zinc-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
        <p className="text-sm font-medium text-zinc-500">Mapa</p>
      </div>
    </div>
  );
}