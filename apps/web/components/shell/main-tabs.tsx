"use client";

import { useAppShellStore } from "@/stores/app-shell.store";
import { SummaryTab } from "@/components/summary/summary-tab";
import { WorkspaceTab } from "@/components/workspace/workspace-tab";
import { StoryboardTab } from "@/components/storyboard/storyboard-tab";
import { ScreenplayTab } from "@/components/screenplay/screenplay-tab";
import { StorylineTab } from "@/components/storyline/storyline-tab";
import { AIAssistantTab } from "@/components/ai/ai-assistant-tab";
import { ResourcesTab } from "@/components/resources/resources-tab";

const TABS = [
  { key: "summary" as const, label: "Summary" },
  { key: "workspace" as const, label: "Workspace" },
  { key: "storyboard" as const, label: "Storyboard" },
  { key: "screenplay" as const, label: "Screenplay" },
  { key: "storyline" as const, label: "Storyline" },
  { key: "ai-assistant" as const, label: "AI Assistant" },
  { key: "resources" as const, label: "Resources" },
];

export function MainTabs() {
  const activeTab = useAppShellStore((s) => s.activeTab);
  const setActiveTab = useAppShellStore((s) => s.setActiveTab);

  return (
    <div className="relative space-y-4">
      <nav className="sm-tab-underline-bar" aria-label="Main tabs">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            type="button"
            className={`sm-tab-underline ${
              activeTab === tab.key ? "sm-tab-underline-active" : ""
            }`}
            aria-current={activeTab === tab.key ? "page" : undefined}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {activeTab === "summary" && <SummaryTab />}
      {activeTab === "workspace" && <WorkspaceTab />}
      {activeTab === "storyboard" && <StoryboardTab />}
      {activeTab === "screenplay" && <ScreenplayTab />}
      {activeTab === "storyline" && <StorylineTab />}
      {activeTab === "ai-assistant" && <AIAssistantTab />}
      {activeTab === "resources" && <ResourcesTab />}
    </div>
  );
}

