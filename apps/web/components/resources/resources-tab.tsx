"use client";

export function ResourcesTab() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-6">
        <h3 className="mb-4 font-semibold">Resources & Documentation</h3>
        <ul className="space-y-2 text-sm">
          <li>
            <a href="#" className="text-cyan-400 hover:underline">Tutorial</a> — docs/TUTORIAL.md
          </li>
          <li>
            <a href="#" className="text-cyan-400 hover:underline">Function test</a> — docs/FUNCTION_TEST.md
          </li>
          <li>
            <a href="#" className="text-cyan-400 hover:underline">Project format</a> — docs/PROJECT_FORMAT.md
          </li>
          <li>
            <a href="https://fountain.io/syntax" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
              Fountain syntax
            </a>
          </li>
          <li>Story structure guidance</li>
          <li>Storyboard guidance</li>
          <li>Writing tools guidance</li>
          <li>Drift rules documentation</li>
          <li>Canon constitution guide</li>
          <li>Prompt formatting guide</li>
          <li>Asset / export guide</li>
          <li>AI usage notes</li>
          <li>Troubleshooting panel</li>
        </ul>
      </div>
    </div>
  );
}
