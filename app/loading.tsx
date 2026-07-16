export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-3 border-accent border-t-transparent animate-spin"></div>
        <p className="font-mono text-muted text-sm">Chargement...</p>
      </div>
    </div>
  );
}
