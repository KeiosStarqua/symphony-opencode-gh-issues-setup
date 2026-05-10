export default function Presentation() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <header className="p-4 border-b border-zinc-800">
        <h1 className="text-zinc-50 text-lg font-mono">Symphony Presentation</h1>
      </header>
      <main className="flex-1 flex flex-col">
        <iframe
          src="/api/presentation-html"
          className="flex-1 w-full border-0"
          title="Symphony Presentation Slides"
          allow="fullscreen"
        />
      </main>
    </div>
  );
}