"use client";

export function ScreenplayTab() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Assemble</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Download .fountain</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Save Draft Snapshot</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Compare Versions</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Run Full Script Drift Scan</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Generate Rewrite Proposal</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Import Script Fragment</button>
        <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">Validate Continuity</button>
      </div>
      <p className="text-sm text-neutral-400">
        Assembled script text with scene breaks, drift markers, continuity flags.
      </p>
      <div className="min-h-[400px] rounded-2xl border border-white/10 bg-neutral-900/50 p-6 font-mono text-sm">
        <div className="text-neutral-500">FADE IN:</div>
        <div className="mt-4 text-neutral-400">[Assembled screenplay appears here]</div>
      </div>
    </div>
  );
}
