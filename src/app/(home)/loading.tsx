export default function HomeLoading() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full gap-3 animate-pulse">
      <div className="w-full lg:w-1/2 h-[70vh] lg:h-[calc(100vh-1.5rem)] rounded-xl bg-muted" />
      <div className="w-full lg:w-1/2 space-y-3">
        <div className="h-64 rounded-xl bg-muted" />
        <div className="h-56 rounded-xl bg-muted" />
        <div className="h-32 rounded-xl bg-muted" />
      </div>
    </div>
  );
}
