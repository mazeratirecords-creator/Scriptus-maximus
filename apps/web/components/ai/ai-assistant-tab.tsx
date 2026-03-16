"use client";

export function AIAssistantTab() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-6">
        <div className="mb-4 flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 ring-1 ring-white/10" />
          <div>
            <h3 className="font-semibold">AI Assistant</h3>
            <p className="text-sm text-neutral-400">Project prompt, character, scene, rewrite tools</p>
          </div>
        </div>

        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 p-4">
            <h4 className="mb-2 text-sm font-semibold">Project Prompt Generator</h4>
            <textarea
              className="mb-2 w-full rounded-lg bg-white/5 p-2 text-sm"
              rows={3}
              placeholder="Paste or type project prompt…"
            />
            <div className="flex flex-wrap gap-2">
              <button className="rounded-lg bg-white/10 px-2 py-1 text-xs">Generate project structure</button>
              <button className="rounded-lg bg-white/10 px-2 py-1 text-xs">Save to draft</button>
            </div>
          </div>
          <div className="rounded-xl border border-white/10 p-4">
            <h4 className="mb-2 text-sm font-semibold">Character Prompt Generator</h4>
            <textarea
              className="mb-2 w-full rounded-lg bg-white/5 p-2 text-sm"
              rows={3}
              placeholder="Character prompt…"
            />
            <div className="flex flex-wrap gap-2">
              <button className="rounded-lg bg-white/10 px-2 py-1 text-xs">Generate character</button>
              <button className="rounded-lg bg-white/10 px-2 py-1 text-xs">Save draft</button>
            </div>
          </div>
        </div>

        <div className="mb-4 rounded-xl border border-white/10 p-4">
          <h4 className="mb-2 text-sm font-semibold">What do you need help with?</h4>
          <textarea
            className="mb-2 w-full rounded-lg bg-white/5 p-2 text-sm"
            rows={2}
            placeholder="Ask for suggestions…"
          />
          <div className="flex flex-wrap gap-2">
            <button className="rounded-lg bg-white/10 px-3 py-1.5 text-sm">Get suggestion</button>
            <button className="rounded-lg bg-white/10 px-3 py-1.5 text-sm">Copy prompt for ChatGPT</button>
          </div>
        </div>

        {/* Server-side OpenAI key is configured in apps/api/.env; no client field needed. */}
      </div>

      <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-4">
        <h4 className="mb-2 text-sm font-semibold">AI Dialogue</h4>
        <div className="mb-2 min-h-[120px] rounded-lg bg-white/5 p-3 text-sm text-neutral-400">
          Messages appear here
        </div>
        <div className="flex gap-2">
          <input
            className="flex-1 rounded-lg bg-white/5 p-2 text-sm focus:border-white/20 focus:outline-none"
            placeholder="Type a message…"
          />
          <button className="rounded-lg bg-white/10 px-4 py-2 text-sm">Send</button>
        </div>
      </div>
    </div>
  );
}
