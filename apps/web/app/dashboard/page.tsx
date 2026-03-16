"use client";

export default function DashboardPage() {
  return (
    <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-6">
      <h2 className="mb-2 text-lg font-semibold">Workspace</h2>
      <p className="text-sm text-neutral-400">
        No project selected. Create a new project or load a sample from the header.
      </p>
    </div>
  );
}
