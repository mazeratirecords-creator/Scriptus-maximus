"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import { Card } from "@canon-lock/ui/lib/card";
import type { MainTab } from "@/stores/app-shell.store";

const APP_VERSION = "v7.01631";

function useEscape(onEscape: () => void) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onEscape();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onEscape]);
}

export function AboutModal({ onClose }: { onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  useEscape(onClose);

  const coreModes: { key: MainTab; label: string }[] = useMemo(
    () => [
      { key: "summary", label: "Summary" },
      { key: "workspace", label: "Workspace" },
      { key: "storyboard", label: "Storyboard" },
      { key: "screenplay", label: "Screenplay" },
      { key: "storyline", label: "Storyline" },
      { key: "ai-assistant", label: "AI Assistant" },
      { key: "resources", label: "Resources" },
    ],
    [],
  );

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  const onBackdropMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onMouseDown={onBackdropMouseDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-title"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/95 shadow-xl">
        {/* Hero */}
        <div className="relative p-6">
          {/* decorative blobs */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="absolute top-0 right-0 h-56 w-56 rounded-full bg-amber-400/15 blur-3xl" />
            <div className="absolute bottom-[-90px] left-1/3 h-60 w-60 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
            <img
              src="/ui/ornaments/laurel-divider.svg"
              alt=""
              className="absolute right-[-40px] top-10 h-20 w-auto opacity-30"
            />
            <img
              src="/ui/aurelius/aurelius-glyph.svg"
              alt=""
              className="absolute left-[-30px] bottom-6 h-16 w-16 opacity-30"
            />
          </div>

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                {/* using existing app logo asset */}
                <Image
                  src="/logo.png"
                  alt="Scriptus Maximus icon"
                  fill
                  className="p-2"
                />
              </div>

              <div>
                <div
                  id="about-title"
                  className="text-2xl font-semibold tracking-tight"
                >
                  Scriptus Maximus
                </div>
                <div className="mt-1 text-sm text-neutral-300">
                  {APP_VERSION}
                </div>
                <div className="mt-2 text-sm text-neutral-200">
                  AI-powered script development, canon control,
                  storyboard planning, and screenplay workflow platform.
                </div>
              </div>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-neutral-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label="Close About"
            >
              Close
            </button>
          </div>

          <div className="relative mt-6 flex flex-wrap gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2">
              <div className="text-xs text-neutral-400">Version</div>
              <div className="text-sm font-semibold">{APP_VERSION}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2">
              <div className="text-xs text-neutral-400">Build</div>
              <div className="text-sm font-semibold">7.01631</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2">
              <div className="text-xs text-neutral-400">Platform</div>
              <div className="text-sm font-semibold">web / desktop</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 pt-0">
          <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
            <Card variant="imperial" className="p-4 bg-white/0">
              <div className="text-sm font-semibold text-neutral-100">
                Developed by Hughes Technologies Inc.
              </div>
              <div className="mt-2 text-sm text-neutral-300">
                Copyright © 2026 Hughes Technologies Inc. All rights
                reserved.
              </div>
              <div className="mt-4 text-xs text-neutral-400">
                Product: Scriptus Maximus
              </div>
              <div className="mt-1 text-xs text-neutral-400">
                UI: Script development workspace
              </div>
            </Card>

            <Card variant="imperial" className="p-4 bg-white/0">
              <div className="text-sm font-semibold text-neutral-100">
                Core modes
              </div>
              <ul className="mt-3 space-y-2 text-sm text-neutral-300">
                {coreModes.map((m) => (
                  <li key={m.key} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
                    <span>{m.label}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 text-xs text-neutral-400">
                Use Summary to anchor project canon, then edit entities in
                Workspace.
              </div>
            </Card>
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-black/10 p-4">
            <div className="text-sm font-semibold text-neutral-100">
              Application descriptor
            </div>
            <div className="mt-2 text-sm text-neutral-300">
              Scriptus Maximus is designed to help you build structured
              screenplay projects without losing continuity—using drift
              detection, canon-first editing, and AI-assisted proposals.
            </div>
          </div>
        </div>

        {/* Footer spacing */}
        <div className="p-6 pt-0">
          <div className="h-px w-full bg-white/5" />
        </div>
      </div>
    </div>
  );
}

