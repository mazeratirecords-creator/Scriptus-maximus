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
      className="sm-modal-overlay"
      onMouseDown={onBackdropMouseDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-title"
    >
      <div className="sm-modal-panel max-w-2xl">
        {/* Hero */}
        <div className="relative p-6">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src="/ui/ornaments/laurel-divider.svg"
              alt=""
              className="absolute -right-8 top-8 h-20 w-auto opacity-20"
            />
            <img
              src="/ui/aurelius/aurelius-glyph.svg"
              alt=""
              className="absolute -left-6 bottom-4 h-16 w-16 opacity-15"
            />
            <img
              src="/ui/ornaments/roman-border-top.svg"
              alt=""
              className="absolute left-1/2 top-0 h-2 w-2/3 -translate-x-1/2 opacity-30"
            />
          </div>

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-[var(--sm-accent-gold-strong)] bg-black/20">
                <Image
                  src="/assets/roman/logo/roman-crest.png"
                  alt="Scriptus Maximus"
                  fill
                  className="object-contain p-1"
                />
              </div>

              <div>
                <div
                  id="about-title"
                  className="sm-h1 font-roman text-[var(--sm-accent-gold)]"
                >
                  Scriptus Maximus
                </div>
                <div className="mt-1 text-sm text-[var(--sm-text-soft)]">
                  {APP_VERSION}
                </div>
                <div className="mt-2 sm-body">
                  AI-powered script development, canon control,
                  storyboard planning, and screenplay workflow platform.
                </div>
              </div>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="sm-button sm-button-ghost sm-button-sm"
              aria-label="Close About"
            >
              Close
            </button>
          </div>

          <div className="relative mt-6 flex flex-wrap gap-3">
            <div className="sm-card-container px-4 py-2">
              <div className="sm-meta">Version</div>
              <div className="text-sm font-semibold text-[var(--sm-text-strong)]">{APP_VERSION}</div>
            </div>
            <div className="sm-card-container px-4 py-2">
              <div className="sm-meta">Build</div>
              <div className="text-sm font-semibold text-[var(--sm-text-strong)]">7.01631</div>
            </div>
            <div className="sm-card-container px-4 py-2">
              <div className="sm-meta">Platform</div>
              <div className="text-sm font-semibold text-[var(--sm-text-strong)]">web / desktop</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 pt-0">
          <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
            <Card variant="container" className="p-4">
              <div className="text-sm font-semibold text-[var(--sm-text-strong)]">
                Developed by Hughes Technologies Inc.
              </div>
              <div className="mt-2 sm-body">
                Copyright © 2026 Hughes Technologies Inc. All rights
                reserved.
              </div>
              <div className="mt-4 sm-meta">
                Product: Scriptus Maximus
              </div>
              <div className="mt-1 sm-meta">
                UI: Script development workspace
              </div>
            </Card>

            <Card variant="container" className="p-4">
              <div className="text-sm font-semibold text-[var(--sm-text-strong)]">
                Core modes
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[var(--sm-text-soft)]">
                {coreModes.map((m) => (
                  <li key={m.key} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--sm-accent-gold)]" />
                    <span>{m.label}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 sm-meta">
                Use Summary to anchor project canon, then edit entities in
                Workspace.
              </div>
            </Card>
          </div>

          <div className="mt-5 sm-card-container p-4">
            <div className="text-sm font-semibold text-[var(--sm-text-strong)]">
              Application descriptor
            </div>
            <div className="mt-2 sm-body">
              Scriptus Maximus is designed to help you build structured
              screenplay projects without losing continuity—using drift
              detection, canon-first editing, and AI-assisted proposals.
            </div>
          </div>
        </div>

        {/* Footer ornament */}
        <div className="flex justify-center px-6 pb-5">
          <img
            src="/ui/ornaments/section-separator.svg"
            alt=""
            className="h-3 w-full max-w-[160px] opacity-25"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}

