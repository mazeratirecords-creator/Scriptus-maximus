"use client";

import { useState } from "react";

const STEPS = 8;

interface TutorialModalProps {
  onClose: () => void;
}

export function TutorialModal({ onClose }: TutorialModalProps) {
  const [step, setStep] = useState(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-neutral-900 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Tutorial</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-neutral-400 hover:bg-white/10 hover:text-white"
          >
            Close
          </button>
        </div>
        <div className="mb-2 text-xs text-neutral-500">
          Step {step} of {STEPS}
        </div>
        <div className="mb-4 min-h-[120px] rounded-xl bg-white/5 p-4 text-sm">
          Tutorial body for step {step}. Tips and guidance go here.
        </div>
        <div className="flex justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="rounded-xl bg-white/10 px-3 py-2 text-sm"
            >
              Back
            </button>
            <button className="rounded-xl bg-white/10 px-3 py-2 text-sm">
              Show me
            </button>
          </div>
          <button
            onClick={() => setStep((s) => (s >= STEPS ? (onClose(), s) : s + 1))}
            className="rounded-xl bg-white/15 px-4 py-2 text-sm font-medium"
          >
            {step >= STEPS ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
