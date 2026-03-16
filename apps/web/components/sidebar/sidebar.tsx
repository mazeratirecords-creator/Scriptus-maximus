"use client";

import { useAppShellStore } from "@/stores/app-shell.store";
import { useProjects } from "@/hooks/use-projects";
import { useProject } from "@/hooks/use-project";
import type { ProjectSection } from "@canon-lock/core";

const SECTIONS: ProjectSection[] = [
  "characters",
  "relationships",
  "locations",
  "scenes",
  "script",
  "tones",
];

export function Sidebar() {
  const projectId = useAppShellStore((s) => s.projectId);
  const setProjectId = useAppShellStore((s) => s.setProjectId);
  const activeSection = useAppShellStore((s) => s.activeSection);
  const setActiveSection = useAppShellStore((s) => s.setActiveSection);
  const selectedObjectId = useAppShellStore((s) => s.selectedObjectId);
  const selectObject = useAppShellStore((s) => s.selectObject);

  const { data: projects } = useProjects();
  const { data: project } = useProject(projectId);

  type ListItem = { id: string; name?: string; title?: string; toneName?: string; fragmentType?: string; fragmentContent?: string };
  const listMap: Record<string, ListItem[]> = {
    characters: (project?.characters ?? []) as ListItem[],
    relationships: (project?.relationships ?? []) as ListItem[],
    locations: (project?.locations ?? []) as ListItem[],
    scenes: (project?.scenes ?? []) as ListItem[],
    script: ((project as Record<string, unknown>)?.scriptFragments ?? []) as ListItem[],
    tones: (project?.tones ?? []) as ListItem[],
  };
  const currentList = listMap[activeSection] ?? [];

  const getItemLabel = (item: { name?: string; title?: string; toneName?: string; fragmentType?: string; fragmentContent?: string }) =>
    item.name ?? item.title ?? item.toneName ?? (item.fragmentType ? `${item.fragmentType}: ${(item.fragmentContent ?? "").slice(0, 24)}...` : "Item");

  return (
    <aside className="border-r border-white/10 bg-neutral-900 p-4">
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold">Projects</h2>
          <button className="text-xs text-red-300 hover:underline">
            Delete project
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 p-3">
          <div className="mb-3 aspect-[4/5] rounded-xl bg-white/5" />
          <input
            className="mb-2 w-full rounded-lg bg-white/5 p-2 text-sm"
            placeholder="Upload project artwork"
          />
          <select
            className="w-full rounded-lg bg-white/5 p-2 text-sm"
            value={projectId ?? ""}
            onChange={(e) => setProjectId(e.target.value || undefined)}
          >
            <option value="">Active project</option>
            {projects?.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4 space-y-2">
        {SECTIONS.map((section) => (
          <button
            key={section}
            onClick={() => setActiveSection(section)}
            className={`w-full rounded-xl px-3 py-2 text-left text-sm capitalize ${
              activeSection === section ? "bg-white/15" : "bg-white/5 hover:bg-white/10"
            }`}
          >
            {section === "script" ? "Script" : section}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 p-3">
        <input
          className="mb-2 w-full rounded-lg bg-white/5 p-2 text-sm"
          placeholder="Filter or search"
        />
        <div className="mb-2 flex gap-2">
          <button className="rounded-lg bg-white/10 px-3 py-1 text-sm hover:bg-white/15">
            Add
          </button>
          <button className="rounded-lg bg-white/10 px-3 py-1 text-sm hover:bg-white/15">
            Duplicate
          </button>
        </div>
        <div className="space-y-2 text-sm text-neutral-300">
          {currentList.length > 0 ? (
            currentList.map((item) => (
              <button
                key={item.id}
                onClick={() => selectObject(activeSection, item.id)}
                className={`block w-full rounded-lg p-2 text-left ${
                  selectedObjectId === item.id ? "bg-white/15" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                {getItemLabel(item)}
              </button>
            ))
          ) : (
            <div className="rounded-lg bg-white/5 p-2">
              No items yet
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
