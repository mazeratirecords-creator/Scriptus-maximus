"use client";

import { useEffect, useState } from "react";
import { Button } from "@canon-lock/ui/lib/button";

const STEPS = [
  {
    title: "Welcome",
    body: "Welcome to Scriptus Maximus. This tutorial walks you through the core workspace, sidebar, and the key tabs you'll use every day.",
  },
  {
    title: "Sidebar & Projects",
    body: "The sidebar lets you switch between projects, browse entity sections (Characters, Scenes, Locations, Relationships, Tones, Script), and manage items with Add, Duplicate, and Search.",
  },
  {
    title: "Characters",
    body: "Create characters with rich profiles: name, role type, motivations, conflicts, speech tone, and non-negotiable canon rules. Lock characters to protect them from drift.",
  },
  {
    title: "Storyboard",
    body: "The Storyboard tab shows scene cards with visual previews, beats, and tone markers. Plan your project flow visually before diving into script.",
  },
  {
    title: "Screenplay",
    body: "Assemble script fragments into full screenplay format. Export as Fountain, compare versions, run drift scans, and validate continuity.",
  },
  {
    title: "Storyline",
    body: "The Storyline tab holds your core narrative summary. This is the canon anchor that AI uses for context. Keep it accurate and up to date.",
  },
  {
    title: "AI Assistant",
    body: "Get canon-safe suggestions, generate characters, rewrite scenes, and chat with the AI. All suggestions use your current project context.",
  },
  {
    title: "Resources",
    body: "Find documentation, guides, and tool references. Learn about drift detection, prompt formatting, and canon constitution setup.",
  },
];

interface TutorialModalProps {
  onClose: () => void;
}

export function TutorialModal({ onClose }: TutorialModalProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setStep((s) => Math.min(STEPS.length - 1, s + 1));
      if (e.key === "ArrowLeft") setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const isLast = step === STEPS.length - 1;
  const current = STEPS[step];

  const onBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="sm-modal-overlay" onMouseDown={onBackdrop} role="dialog" aria-modal="true">
      <div className="sm-modal-panel max-w-lg p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="sm-h2 font-roman">Tutorial</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="mb-1.5 flex items-center justify-between text-[10px] text-[var(--sm-text-muted)]">
            <span>
              Step {step + 1} of {STEPS.length}
            </span>
            <span className="font-roman">{current.title}</span>
          </div>
          <div className="sm-progress-track">
            <div
              className="sm-progress-fill"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="sm-card-container mb-5 min-h-[100px] p-4">
          <h3 className="sm-h3 mb-2 font-roman text-[var(--sm-text-strong)]">
            {current.title}
          </h3>
          <p className="sm-body">
            {current.body}
          </p>
        </div>

        <div className="flex justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            Back
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              if (isLast) {
                onClose();
              } else {
                setStep((s) => s + 1);
              }
            }}
          >
            {isLast ? "Finish" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
}
