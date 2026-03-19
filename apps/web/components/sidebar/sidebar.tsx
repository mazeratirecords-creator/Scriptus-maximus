"use client";

import { useMemo, useState } from "react";
import { useAppShellStore } from "@/stores/app-shell.store";
import { useProjects } from "@/hooks/use-projects";
import { useProject } from "@/hooks/use-project";
import {
  useCreateCharacter,
  useCreateLocation,
  useCreateRelationship,
  useCreateScene,
  useCreateScriptFragment,
  useCreateTone,
  useDeleteCharacter,
  useUploadProjectArtwork,
} from "@/hooks/use-project-actions";
import type { ProjectSection } from "@canon-lock/core";
import { Button } from "@canon-lock/ui/lib/button";
import { Input } from "@canon-lock/ui/lib/input";

const SECTIONS: { key: ProjectSection; label: string; icon: string; svgIcon?: string }[] = [
  { key: "characters", label: "Characters", icon: "C", svgIcon: "/ui/icons/senate.svg" },
  { key: "relationships", label: "Relationships", icon: "R", svgIcon: "/ui/icons/laurel.svg" },
  { key: "locations", label: "Locations", icon: "L", svgIcon: "/ui/icons/column.svg" },
  { key: "scenes", label: "Scenes", icon: "S", svgIcon: "/ui/icons/scroll.svg" },
  { key: "script", label: "Script", icon: "F", svgIcon: "/ui/icons/quill.svg" },
  { key: "tones", label: "Tones", icon: "T", svgIcon: "/ui/icons/shield.svg" },
];

type ListItem = {
  id: string;
  name?: string;
  title?: string;
  toneName?: string;
  nature?: string;
  fragmentType?: string;
  fragmentContent?: string;
  fullName?: string;
  roleType?: string;
  cinematicDescription?: string;
  purpose?: string;
  notes?: string;
  coreBeats?: string;
  addressRegion?: unknown;
  visualDescription?: unknown;
  storyFunction?: unknown;
  associatedScenes?: unknown;
  atmosphere?: unknown;
  nonNegotiableDetails?: unknown;
  fromCharacterId?: unknown;
  toCharacterId?: unknown;
  hiddenPressure?: unknown;
  trust?: unknown;
  conflict?: unknown;
  loyalty?: unknown;
  humorDynamic?: unknown;
  toneDescription?: unknown;
  humorWeight?: unknown;
  threatWeight?: unknown;
  emotionalWeight?: unknown;
  realismWeight?: unknown;
  languageNotes?: unknown;
  nonNegotiableToneRule?: unknown;
  sceneId?: unknown;
  source?: unknown;
};

function getItemLabel(item: ListItem): string {
  return (
    item.name ??
    item.title ??
    item.toneName ??
    item.nature ??
    (item.fragmentType
      ? `${item.fragmentType}: ${(item.fragmentContent ?? "").slice(0, 24)}...`
      : "Item")
  );
}

export function Sidebar() {
  const projectId = useAppShellStore((s) => s.projectId);
  const setProjectId = useAppShellStore((s) => s.setProjectId);
  const activeSection = useAppShellStore((s) => s.activeSection);
  const setActiveSection = useAppShellStore((s) => s.setActiveSection);
  const selectedObjectId = useAppShellStore((s) => s.selectedObjectId);
  const selectObject = useAppShellStore((s) => s.selectObject);

  const { data: projects } = useProjects();
  const { data: project } = useProject(projectId);
  const uploadArtwork = useUploadProjectArtwork(projectId);

  const createCharacter = useCreateCharacter(projectId);
  const deleteCharacter = useDeleteCharacter(projectId);
  const createScene = useCreateScene(projectId);
  const createLocation = useCreateLocation(projectId);
  const createRelationship = useCreateRelationship(projectId);
  const createTone = useCreateTone(projectId);
  const createFragment = useCreateScriptFragment(projectId);

  const [filterText, setFilterText] = useState("");

  const listMap: Record<string, ListItem[]> = {
    characters: (project?.characters ?? []) as ListItem[],
    relationships: (project?.relationships ?? []) as ListItem[],
    locations: (project?.locations ?? []) as ListItem[],
    scenes: (project?.scenes ?? []) as ListItem[],
    script: (project?.scriptFragments ?? []) as ListItem[],
    tones: (project?.tones ?? []) as ListItem[],
  };

  const currentList = listMap[activeSection] ?? [];
  const filteredList = useMemo(() => {
    if (!filterText.trim()) return currentList;
    const q = filterText.toLowerCase();
    return currentList.filter((item) =>
      getItemLabel(item).toLowerCase().includes(q),
    );
  }, [currentList, filterText]);

  const selectedItem =
    currentList.find((item) => item.id === selectedObjectId) ?? null;
  const canMutate = Boolean(projectId);

  const handleAdd = () => {
    if (!projectId) return;

    if (activeSection === "characters") {
      createCharacter.mutate(
        { name: "New Character" },
        {
          onSuccess: (created) => {
            const id = (created as { id?: string }).id;
            if (id) selectObject("characters", id);
          },
        },
      );
      return;
    }

    if (activeSection === "scenes") {
      createScene.mutate(
        {
          sceneNumber: (project?.scenes?.length ?? 0) + 1,
          title: "New Scene",
        },
        {
          onSuccess: (created) => {
            const id = (created as { id?: string }).id;
            if (id) selectObject("scenes", id);
          },
        },
      );
      return;
    }

    if (activeSection === "locations") {
      createLocation.mutate(
        { name: "New Location" },
        {
          onSuccess: (created) => {
            const id = (created as { id?: string }).id;
            if (id) selectObject("locations", id);
          },
        },
      );
      return;
    }

    if (activeSection === "relationships") {
      const a = project?.characters?.[0]?.id;
      const b = project?.characters?.[1]?.id;
      if (!a || !b) {
        alert("Create at least two characters before adding a relationship.");
        return;
      }
      createRelationship.mutate(
        {
          fromCharacterId: a,
          toCharacterId: b,
          nature: "New Relationship",
        },
        {
          onSuccess: (created) => {
            const id = (created as { id?: string }).id;
            if (id) selectObject("relationships", id);
          },
        },
      );
      return;
    }

    if (activeSection === "tones") {
      createTone.mutate(
        { toneName: "New Tone" },
        {
          onSuccess: (created) => {
            const id = (created as { id?: string }).id;
            if (id) selectObject("tones", id);
          },
        },
      );
      return;
    }

    if (activeSection === "script") {
      createFragment.mutate(
        {
          sceneId: project?.scenes?.[0]?.id ?? "",
          fragmentType: "action",
          fragmentContent: "New fragment",
          source: "manual",
        },
        {
          onSuccess: (created) => {
            const id = (created as { id?: string }).id;
            if (id) selectObject("script", id);
          },
        },
      );
    }
  };

  const handleDuplicate = () => {
    if (!projectId || !selectedItem) return;

    if (activeSection === "characters") {
      createCharacter.mutate({
        name: `${selectedItem.name ?? "Character"} (Copy)`,
        fullName: selectedItem.fullName as string | undefined,
        roleType: selectedItem.roleType as string | undefined,
        cinematicDescription: selectedItem.cinematicDescription as string | undefined,
      });
      return;
    }

    if (activeSection === "scenes") {
      createScene.mutate({
        sceneNumber: (project?.scenes?.length ?? 0) + 1,
        title: `${(selectedItem.title as string | undefined) ?? "Scene"} (Copy)`,
        purpose: selectedItem.purpose as string | undefined,
        notes: selectedItem.notes as string | undefined,
        coreBeats: selectedItem.coreBeats as string | undefined,
      });
      return;
    }

    if (activeSection === "locations") {
      createLocation.mutate({
        name: `${(selectedItem.name as string | undefined) ?? "Location"} (Copy)`,
        addressRegion: selectedItem.addressRegion,
        visualDescription: selectedItem.visualDescription,
        storyFunction: selectedItem.storyFunction,
        associatedScenes: selectedItem.associatedScenes,
        atmosphere: selectedItem.atmosphere,
        nonNegotiableDetails: selectedItem.nonNegotiableDetails,
        notes: selectedItem.notes,
      });
      return;
    }

    if (activeSection === "relationships") {
      createRelationship.mutate({
        fromCharacterId: selectedItem.fromCharacterId,
        toCharacterId: selectedItem.toCharacterId,
        nature: `${selectedItem.nature ?? "Relationship"} (Copy)`,
        hiddenPressure: selectedItem.hiddenPressure,
        trust: selectedItem.trust,
        conflict: selectedItem.conflict,
        loyalty: selectedItem.loyalty,
        humorDynamic: selectedItem.humorDynamic,
        notes: selectedItem.notes,
      });
      return;
    }

    if (activeSection === "tones") {
      createTone.mutate({
        toneName: `${selectedItem.toneName ?? "Tone"} (Copy)`,
        toneDescription: selectedItem.toneDescription,
        humorWeight: selectedItem.humorWeight,
        threatWeight: selectedItem.threatWeight,
        emotionalWeight: selectedItem.emotionalWeight,
        realismWeight: selectedItem.realismWeight,
        languageNotes: selectedItem.languageNotes,
        nonNegotiableToneRule: selectedItem.nonNegotiableToneRule,
      });
      return;
    }

    if (activeSection === "script") {
      createFragment.mutate({
        sceneId: selectedItem.sceneId,
        fragmentType: selectedItem.fragmentType,
        fragmentContent: `${selectedItem.fragmentContent ?? ""}`,
        source: selectedItem.source ?? "manual",
      });
    }
  };

  const handleDeleteSelected = () => {
    if (!projectId || !selectedItem) return;
    if (activeSection === "characters") {
      deleteCharacter.mutate(selectedItem.id);
    }
  };

  const sectionMeta = SECTIONS.find((s) => s.key === activeSection);

  return (
    <aside className="sm-sidebar flex h-full flex-col">
      {/* Project dropdown */}
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="sm-sidebar-section-title">Projects</h2>
          <button
            type="button"
            className="sm-button sm-button-destructive sm-button-sm"
            onClick={handleDeleteSelected}
            disabled={!canMutate || !selectedItem}
          >
            Delete
          </button>
        </div>

        <div className="sm-sidebar-frame">
          {/* Artwork Upload with KEY IMAGE overlay */}
          <div className="sm-meta mb-1 text-center text-[10px] text-[var(--sm-text-muted)]">
            Artwork Upload
          </div>
          <button
            type="button"
            className="sm-sidebar-artwork relative overflow-hidden"
            onClick={() =>
              document.getElementById("sm-artwork-input")?.click()
            }
          >
            {project?.artworkAsset ? (
              <span className="block h-full w-full bg-black/60">
                <img
                  src={project.artworkAsset.storageUrl}
                  alt="Project artwork"
                  className="h-full w-full object-cover"
                />
              </span>
            ) : (
              <span className="flex h-full w-full items-center justify-center">
                <span className="sm-meta text-xs text-neutral-500">
                  Click to upload artwork
                </span>
              </span>
            )}
            <span className="sm-artwork-label">Key Image</span>
          </button>
          <input
            id="sm-artwork-input"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file || !projectId) return;
              if (!file.type.startsWith("image/")) {
                alert("Please select an image file.");
                return;
              }
              const reader = new FileReader();
              reader.onloadend = () => {
                const result = reader.result;
                if (typeof result === "string") {
                  uploadArtwork.mutate({
                    dataUrl: result,
                    filename: file.name,
                  });
                }
              };
              reader.readAsDataURL(file);
              e.target.value = "";
            }}
          />

          {/* Styled project dropdown */}
          <div className="relative mt-2">
            <select
              className="sm-project-dropdown appearance-none pr-8"
              value={projectId ?? ""}
              onChange={(e) => setProjectId(e.target.value || undefined)}
            >
              <option value="">Select project...</option>
              {projects?.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--sm-text-muted)]"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Section pills — compact colored rounded pills */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {SECTIONS.map((section) => (
          <button
            key={section.key}
            onClick={() => {
              setActiveSection(section.key);
              setFilterText("");
            }}
            type="button"
            className={`sm-section-pill ${
              activeSection === section.key ? "sm-section-pill-active" : ""
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>

      {/* Item list */}
      <div className="sm-sidebar-frame flex-1 overflow-hidden">
        {/* Search with icon */}
        <div className="sm-search-wrap mb-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm-search-icon" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <Input
            placeholder="Filter search..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
          />
        </div>

        {/* Action buttons as pills */}
        <div className="mb-2 flex gap-2">
          <Button
            className="flex-1 justify-center"
            variant="primary"
            size="sm"
            type="button"
            onClick={handleAdd}
            disabled={!canMutate}
          >
            Add
          </Button>
          <Button
            className="flex-1 justify-center"
            variant="ghost"
            size="sm"
            type="button"
            onClick={handleDuplicate}
            disabled={!canMutate || !selectedItem}
          >
            Duplicate
          </Button>
        </div>

        {/* Item list with letter circle badges */}
        <div className="max-h-[calc(100vh-580px)] space-y-1 overflow-y-auto text-sm">
          {filteredList.length > 0 ? (
            filteredList.map((item) => (
              <button
                key={item.id}
                onClick={() => selectObject(activeSection, item.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                  selectedObjectId === item.id
                    ? "sm-nav-pill-active"
                    : "sm-nav-pill-idle"
                }`}
              >
                <span className="sm-letter-badge">
                  {sectionMeta?.icon ?? "?"}
                </span>
                <span className="truncate font-medium">{getItemLabel(item)}</span>
              </button>
            ))
          ) : (
            <div className="sm-empty-state py-6">
              <span className="text-xs text-[var(--sm-text-muted)]">
                {filterText ? "No matching items" : "No items yet"}
              </span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
