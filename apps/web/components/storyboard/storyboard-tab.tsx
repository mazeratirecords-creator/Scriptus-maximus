"use client";

export function StoryboardTab() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Refresh</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Export beats</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">
          Generate scene card from prompt
        </button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Duplicate scene card</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Lock scene card</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">View dependencies</button>
      </div>
      <p className="text-sm text-neutral-400">
        Storyboard grid: scene cards with number, heading, location image, beats, tone markers.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="rounded-2xl border border-white/10 bg-neutral-900/50 p-4 transition hover:border-white/20"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs text-neutral-500">Scene {n}</span>
            </div>
            <div className="mb-3 aspect-video rounded-xl bg-white/5" />
            <div className="text-sm font-medium">Scene heading / title</div>
            <div className="mt-1 text-xs text-neutral-400">Core beats, tone markers</div>
          </div>
        ))}
      </div>
    </div>
  );
}
