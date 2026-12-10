export default function ProjectsLoading() {
  return (
    <div className="container mx-auto px-6 py-24 animate-pulse">
      <div className="max-w-6xl mx-auto">
        <div className="h-12 w-56 rounded-lg bg-muted mb-4" />
        <div className="h-6 w-96 max-w-full rounded-lg bg-muted mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-border/50 bg-card overflow-hidden"
            >
              <div className="aspect-video bg-muted" />
              <div className="p-6 space-y-3">
                <div className="h-6 w-2/3 rounded bg-muted" />
                <div className="h-4 w-full rounded bg-muted" />
                <div className="h-4 w-5/6 rounded bg-muted" />
                <div className="flex gap-2 pt-2">
                  <div className="h-6 w-16 rounded-md bg-muted" />
                  <div className="h-6 w-16 rounded-md bg-muted" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
