"use client";

import { useState } from "react";
import { Card } from "@canon-lock/ui/lib/card";

type ResourceGroup = {
  title: string;
  items: { label: string; description: string; href?: string }[];
};

const RESOURCES: ResourceGroup[] = [
  {
    title: "Documentation",
    items: [
      {
        label: "Tutorial",
        description: "8-step guided tour of the workspace, sidebar, and key features.",
        href: "#",
      },
      {
        label: "Project format",
        description: "How projects are stored, exported, and imported as JSON.",
        href: "#",
      },
      {
        label: "Drift rules v1",
        description: "How drift rules work, rule syntax, and structured rule cards.",
        href: "#",
      },
      {
        label: "Fountain syntax",
        description: "Standard screenplay formatting syntax for script export.",
        href: "https://fountain.io/syntax",
      },
    ],
  },
  {
    title: "Guides",
    items: [
      { label: "Story structure", description: "Principles of structured storytelling and canon anchoring." },
      { label: "Storyboard workflow", description: "How to plan scenes, beats, and tone markers visually." },
      { label: "Drift detection", description: "Omission, compression, canon conflict, dependency and tone drift." },
      { label: "Canon constitution", description: "Setting up non-negotiable rules for your project." },
    ],
  },
  {
    title: "Tools & AI",
    items: [
      { label: "Prompt formatting", description: "How to write effective prompts for the AI assistant." },
      { label: "Asset generation", description: "Image generation for characters, locations, and marketing." },
      { label: "Export / import", description: "JSON and folder-based project portability." },
      { label: "AI usage notes", description: "Best practices for using AI without losing story control." },
    ],
  },
];

function ResourceSection({ group }: { group: ResourceGroup }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div>
      <button
        type="button"
        className="group mb-3 flex w-full items-center gap-2 text-left"
        onClick={() => setExpanded((v) => !v)}
      >
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`h-4 w-4 text-[var(--sm-text-muted)] transition-all group-hover:text-[var(--sm-accent-gold)] ${expanded ? "rotate-90" : ""}`}
        >
          <path
            fillRule="evenodd"
            d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
            clipRule="evenodd"
          />
        </svg>
        <span className="sm-h3 font-roman">{group.title}</span>
        <span className="text-[10px] text-[var(--sm-text-muted)]">
          {group.items.length}
        </span>
      </button>
      {expanded && (
        <div className="ml-6 space-y-2">
          {group.items.map((item) => (
            <div
              key={item.label}
              className="sm-card-container px-3 py-2.5 transition-colors hover:border-[var(--sm-accent-gold-soft)]"
            >
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-sm font-medium text-[var(--sm-accent-blue)] hover:underline"
                >
                  {item.label}
                </a>
              ) : (
                <div className="text-sm font-medium text-[var(--sm-text-strong)]">
                  {item.label}
                </div>
              )}
              <div className="mt-0.5 text-xs text-[var(--sm-text-muted)]">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ResourcesTab() {
  return (
    <div className="space-y-6">
      <Card variant="imperial" className="p-6">
        <div className="sm-h3 mb-3 font-roman">About Scriptus Maximus AI v7.0</div>
        <div className="space-y-3">
          <p className="sm-body">
            Scriptus Maximus AI is a canon-first screenplay environment for
            building projects out of characters, relationships, locations,
            scenes, tones, script fragments, and drift rules instead of a single
            unstable document. It is designed to help you use AI while
            protecting story continuity and non-negotiable canon.
          </p>
          <p className="sm-body">
            Use the project Summary tab as the narrative anchor for your
            current project, then develop characters, relationships, locations,
            scenes, and tones in the workspace. Drift rules and revision
            proposals help you compare changes, approve overrides, and keep the
            master project stable.
          </p>
        </div>
      </Card>

      <Card variant="workspace" className="space-y-6 p-6">
        <div className="sm-h3 font-roman">Resources & Documentation</div>
        {RESOURCES.map((group) => (
          <ResourceSection key={group.title} group={group} />
        ))}
      </Card>
    </div>
  );
}
