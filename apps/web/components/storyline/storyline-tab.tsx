"use client";

export function StorylineTab() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Save</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">
          Generate from project prompt
        </button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">
          Compare with project constitution
        </button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Lock storyline</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Run storyline drift check</button>
      </div>
      <p className="text-sm text-neutral-400">
        Storyline summary — core project reference and canon anchor for AI.
      </p>
      <textarea
        className="w-full min-h-[300px] rounded-2xl border border-white/10 bg-neutral-900/50 p-4 text-sm focus:border-white/20 focus:outline-none"
        placeholder="Storyline summary…"
      />
    </div>
  );
}
