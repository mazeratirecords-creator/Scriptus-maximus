"use client";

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
  const uploadArtwork = useUploadProjectArtwork(projectId);

  const createCharacter = useCreateCharacter(projectId);
  const deleteCharacter = useDeleteCharacter(projectId);
  const createScene = useCreateScene(projectId);
  const createLocation = useCreateLocation(projectId);
  const createRelationship = useCreateRelationship(projectId);
  const createTone = useCreateTone(projectId);
  const createFragment = useCreateScriptFragment(projectId);

  type ListItem = {
    id: string;
    name?: string;
    title?: string;
    toneName?: string;
    nature?: string;
    fragmentType?: string;
    fragmentContent?: string;
    // optional fields used by duplicate flows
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
  const listMap: Record<string, ListItem[]> = {
    characters: (project?.characters ?? []) as ListItem[],
    relationships: (project?.relationships ?? []) as ListItem[],
    locations: (project?.locations ?? []) as ListItem[],
    scenes: (project?.scenes ?? []) as ListItem[],
    script: (project?.scriptFragments ?? []) as ListItem[],
    tones: (project?.tones ?? []) as ListItem[],
  };
  const currentList = listMap[activeSection] ?? [];
  const selectedItem =
    currentList.find((item) => item.id === selectedObjectId) ?? null;

  const getItemLabel = (item: {
    name?: string;
    title?: string;
    toneName?: string;
    nature?: string;
    fragmentType?: string;
    fragmentContent?: string;
  }) =>
    item.name ??
    item.title ??
    item.toneName ??
    item.nature ??
    (item.fragmentType
      ? `${item.fragmentType}: ${(item.fragmentContent ?? "").slice(0, 24)}...`
      : "Item");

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
        cinematicDescription: selectedItem.cinematicDescription as
          | string
          | undefined,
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

  return (
    <aside className="sm-sidebar">
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="sm-sidebar-section-title">Projects</h2>
          <button
            type="button"
            className="text-[11px] uppercase tracking-[0.2em] text-red-300 hover:text-red-200 disabled:opacity-40"
            onClick={handleDeleteSelected}
            disabled={!canMutate || !selectedItem}
          >
            Delete
          </button>
        </div>

        <div className="sm-sidebar-frame">
          <button
            type="button"
            className="sm-sidebar-artwork relative overflow-hidden"
            onClick={() =>
              document.getElementById("sm-artwork-input")?.click()
            }
          >
            {project?.artworkAsset ? (
              <span className="block h-full w-full bg-black/60">
                {/* project artwork preview */}
                {/* using native img tag to support data URLs */}
                <img
                  src={project.artworkAsset.storageUrl}
                  alt="Project artwork"
                  className="h-full w-full object-cover"
                />
              </span>
            ) : (
              <span className="sm-meta text-xs text-neutral-400">
                Click to upload artwork
              </span>
            )}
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
                // simple client-side validation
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
              // allow re-selecting the same file
              e.target.value = "";
            }}
          />
          <select
            className="sm-input text-xs"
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
            type="button"
            className={`sm-nav-pill ${
              activeSection === section
                ? "sm-nav-pill-active"
                : "sm-nav-pill-idle"
            }`}
          >
            {section === "script" ? "Script" : section}
          </button>
        ))}
      </div>

      <div className="sm-sidebar-frame">
        <Input className="mb-2" placeholder="Filter or search" />
        <div className="mb-2 flex gap-2">
          <Button
            className="flex-1 justify-center"
            variant="primary"
            type="button"
            onClick={handleAdd}
            disabled={!canMutate}
          >
            Add
          </Button>
          <Button
            className="flex-1 justify-center"
            variant="ghost"
            type="button"
            onClick={handleDuplicate}
            disabled={!canMutate || !selectedItem}
          >
            Duplicate
          </Button>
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
