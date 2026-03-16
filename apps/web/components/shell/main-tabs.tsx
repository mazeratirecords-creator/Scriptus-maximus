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
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`rounded-xl px-4 py-2 text-sm font-medium ${
              activeTab === tab.key
                ? "bg-white/15 ring-1 ring-white/20"
                : "bg-white/5 hover:bg-white/10"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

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

