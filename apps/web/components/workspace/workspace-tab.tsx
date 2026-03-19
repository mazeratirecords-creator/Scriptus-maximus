"use client";

import { useEffect, useMemo, useState } from "react";
import { useProject } from "@/hooks/use-project";
import { useAppShellStore } from "@/stores/app-shell.store";
import {
  useCreateAiJob,
  useCreateCharacter,
  useCreateDriftRule,
  useCreateLocation,
  useCreateRelationship,
  useCreateRevisionProposal,
  useCreateScene,
  useCreateScriptFragment,
  useCreateTone,
  useDeleteCharacter,
  useGenerateAsset,
  useUpdateCharacter,
  useUpdateLocation,
  useUpdateProposalStatus,
  useUpdateRelationship,
  useUpdateScene,
  useUpdateScriptFragment,
  useUpdateTone,
} from "@/hooks/use-project-actions";
import { Button } from "@canon-lock/ui/lib/button";
import { Card } from "@canon-lock/ui/lib/card";
import { Input, Textarea } from "@canon-lock/ui/lib/input";
import { CharacterProfilePanel } from "./character-profile-panel";
import { DriftCenterDrawer } from "@/components/drawers/drift-center-drawer";
import { RevisionQueueDrawer } from "@/components/drawers/revision-queue-drawer";

function SectionTitle({
  title,
  actions,
}: {
  title: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <div>
        <div className="sm-h3">{title}</div>
      </div>
      <div className="flex flex-wrap gap-2">{actions}</div>
    </div>
  );
}

export function WorkspaceTab() {
  const projectId = useAppShellStore((s) => s.projectId);
  const activeSection = useAppShellStore((s) => s.activeSection);
  const selectedObjectId = useAppShellStore((s) => s.selectedObjectId);
  const { data: project } = useProject(projectId);

  const selectedCharacter = useMemo(
    () =>
      project?.characters?.find((item) => item.id === selectedObjectId) ??
      project?.characters?.[0],
    [project?.characters, selectedObjectId],
  );
  const selectedScene = useMemo(
    () =>
      project?.scenes?.find((item) => item.id === selectedObjectId) ??
      project?.scenes?.[0],
    [project?.scenes, selectedObjectId],
  );
  const selectedLocation = useMemo(
    () =>
      project?.locations?.find((item) => item.id === selectedObjectId) ??
      project?.locations?.[0],
    [project?.locations, selectedObjectId],
  );
  const selectedRelationship = useMemo(
    () =>
      project?.relationships?.find((item) => item.id === selectedObjectId) ??
      project?.relationships?.[0],
    [project?.relationships, selectedObjectId],
  );
  const selectedTone = useMemo(
    () =>
      project?.tones?.find((item) => item.id === selectedObjectId) ??
      project?.tones?.[0],
    [project?.tones, selectedObjectId],
  );
  const scriptFragments = project?.scriptFragments;
  const selectedFragment = useMemo(
    () =>
      scriptFragments?.find((item) => item.id === selectedObjectId) ??
      scriptFragments?.[0],
    [scriptFragments, selectedObjectId],
  );

  const [sceneForm, setSceneForm] = useState({
    sceneNumber: 1,
    title: "",
    purpose: "",
    notes: "",
    coreBeats: "",
  });
  const [locationForm, setLocationForm] = useState({
    name: "",
    addressRegion: "",
    visualDescription: "",
    storyFunction: "",
    associatedScenes: "",
    atmosphere: "",
    nonNegotiableDetails: "",
    notes: "",
  });
  const [relationshipForm, setRelationshipForm] = useState({
    fromCharacterId: "",
    toCharacterId: "",
    nature: "",
    hiddenPressure: "",
    trust: 50,
    conflict: 50,
    loyalty: 50,
    humorDynamic: 20,
    notes: "",
  });
  const [toneForm, setToneForm] = useState({
    toneName: "",
    toneDescription: "",
    humorWeight: 20,
    threatWeight: 50,
    emotionalWeight: 70,
    realismWeight: 60,
    languageNotes: "",
    nonNegotiableToneRule: "",
  });
  const [fragmentForm, setFragmentForm] = useState({
    sceneId: "",
    fragmentType: "action",
    fragmentContent: "",
    source: "manual",
  });

  const [instruction, setInstruction] = useState("");
  const [proposalJson, setProposalJson] = useState("{}");
  const [driftRuleText, setDriftRuleText] = useState("");
  const [driftRuleScope, setDriftRuleScope] = useState<string>(activeSection);
  const [assetPrompt, setAssetPrompt] = useState("");

  useEffect(() => {
    if (selectedScene) {
      setSceneForm({
        sceneNumber: Number(selectedScene.sceneNumber) || 1,
        title: String(selectedScene.title ?? ""),
        purpose: String(selectedScene.purpose ?? ""),
        notes: String(selectedScene.notes ?? ""),
        coreBeats: String(selectedScene.coreBeats ?? ""),
      });
    }
  }, [selectedScene]);

  useEffect(() => {
    if (selectedLocation) {
      setLocationForm({
        name: String(selectedLocation.name ?? ""),
        addressRegion: String(selectedLocation.addressRegion ?? ""),
        visualDescription: String(selectedLocation.visualDescription ?? ""),
        storyFunction: String(selectedLocation.storyFunction ?? ""),
        associatedScenes: String(selectedLocation.associatedScenes ?? ""),
        atmosphere: String(selectedLocation.atmosphere ?? ""),
        nonNegotiableDetails: String(selectedLocation.nonNegotiableDetails ?? ""),
        notes: String(selectedLocation.notes ?? ""),
      });
    }
  }, [selectedLocation]);

  useEffect(() => {
    if (selectedRelationship) {
      setRelationshipForm({
        fromCharacterId: String(selectedRelationship.fromCharacterId ?? ""),
        toCharacterId: String(selectedRelationship.toCharacterId ?? ""),
        nature: String(selectedRelationship.nature ?? ""),
        hiddenPressure: String(selectedRelationship.hiddenPressure ?? ""),
        trust: Number(selectedRelationship.trust) || 50,
        conflict: Number(selectedRelationship.conflict) || 50,
        loyalty: Number(selectedRelationship.loyalty) || 50,
        humorDynamic: Number(selectedRelationship.humorDynamic) || 20,
        notes: String(selectedRelationship.notes ?? ""),
      });
    }
  }, [selectedRelationship]);

  useEffect(() => {
    if (selectedTone) {
      setToneForm({
        toneName: String(selectedTone.toneName ?? ""),
        toneDescription: String(selectedTone.toneDescription ?? ""),
        humorWeight: Number(selectedTone.humorWeight) || 20,
        threatWeight: Number(selectedTone.threatWeight) || 50,
        emotionalWeight: Number(selectedTone.emotionalWeight) || 70,
        realismWeight: Number(selectedTone.realismWeight) || 60,
        languageNotes: String(selectedTone.languageNotes ?? ""),
        nonNegotiableToneRule: String(selectedTone.nonNegotiableToneRule ?? ""),
      });
    }
  }, [selectedTone]);

  useEffect(() => {
    if (selectedFragment) {
      setFragmentForm({
        sceneId: String(selectedFragment.sceneId ?? ""),
        fragmentType: String(selectedFragment.fragmentType ?? "action"),
        fragmentContent: String(selectedFragment.fragmentContent ?? ""),
        source: String(selectedFragment.source ?? "manual"),
      });
    }
  }, [selectedFragment]);

  const createCharacter = useCreateCharacter(projectId);
  const updateCharacter = useUpdateCharacter(projectId);
  useDeleteCharacter(projectId);
  const createScene = useCreateScene(projectId);
  const updateScene = useUpdateScene(projectId);
  const createLocation = useCreateLocation(projectId);
  const updateLocation = useUpdateLocation(projectId);
  const createRelationship = useCreateRelationship(projectId);
  const updateRelationship = useUpdateRelationship(projectId);
  const createTone = useCreateTone(projectId);
  const updateTone = useUpdateTone(projectId);
  const createFragment = useCreateScriptFragment(projectId);
  const updateFragment = useUpdateScriptFragment(projectId);
  const createProposal = useCreateRevisionProposal(projectId);
  const updateProposalStatus = useUpdateProposalStatus(projectId);
  const createRule = useCreateDriftRule(projectId);
  const createAiJob = useCreateAiJob(projectId);
  const generateAsset = useGenerateAsset(projectId);

  const selectedTarget =
    activeSection === "characters"
      ? selectedCharacter
      : activeSection === "scenes"
        ? selectedScene
        : activeSection === "locations"
          ? selectedLocation
          : activeSection === "relationships"
            ? selectedRelationship
            : activeSection === "tones"
              ? selectedTone
              : activeSection === "script"
                ? selectedFragment
                : project;

  const submitProposal = () => {
    if (!projectId || !selectedTarget?.id) return;
    let proposedValue: Record<string, unknown> = {};
    try {
      proposedValue = JSON.parse(proposalJson);
    } catch {
      proposedValue = { raw: proposalJson };
    }

    createProposal.mutate({
      projectId,
      targetType:
        activeSection === "characters"
          ? "character"
          : activeSection === "scenes"
            ? "scene"
            : activeSection === "locations"
              ? "location"
              : activeSection === "relationships"
                ? "relationship"
                : activeSection === "tones"
                  ? "tone"
                  : activeSection === "script"
                    ? "script-fragment"
                    : "project",
      targetId: String(selectedTarget?.id ?? ""),
      instruction,
      currentValue: selectedTarget,
      proposedValue,
    });
  };

  const submitRule = () => {
    if (!projectId || !driftRuleText.trim()) return;
    createRule.mutate({
      scope: driftRuleScope,
      ruleText: driftRuleText,
      priority: 100,
    });
    setDriftRuleText("");
  };

  const renderEditor = () => {
    if (activeSection === "characters") {
      return (
        <CharacterProfilePanel
          character={selectedCharacter as never}
          isSaving={updateCharacter.isPending}
          onSave={(data) => {
            if (selectedCharacter?.id) {
              updateCharacter.mutate({ id: String(selectedCharacter?.id ?? ""), data });
            } else {
              createCharacter.mutate(data);
            }
          }}
        />
      );
    }

    if (activeSection === "locations") {
      return (
        <Card className="p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <Input
              value={locationForm.name}
              onChange={(e) =>
                setLocationForm((f) => ({ ...f, name: e.target.value }))
              }
              placeholder="Location name"
            />
            <Input
              value={locationForm.addressRegion}
              onChange={(e) =>
                setLocationForm((f) => ({ ...f, addressRegion: e.target.value }))
              }
              placeholder="Address/region"
            />
            <Textarea
              className="min-h-24 md:col-span-2"
              value={locationForm.visualDescription}
              onChange={(e) =>
                setLocationForm((f) => ({
                  ...f,
                  visualDescription: e.target.value,
                }))
              }
              placeholder="Visual description"
            />
            <Input
              value={locationForm.storyFunction}
              onChange={(e) =>
                setLocationForm((f) => ({ ...f, storyFunction: e.target.value }))
              }
              placeholder="Story function"
            />
            <Input
              value={locationForm.atmosphere}
              onChange={(e) =>
                setLocationForm((f) => ({ ...f, atmosphere: e.target.value }))
              }
              placeholder="Atmosphere"
            />
            <Textarea
              className="min-h-24 md:col-span-2"
              value={locationForm.nonNegotiableDetails}
              onChange={(e) =>
                setLocationForm((f) => ({
                  ...f,
                  nonNegotiableDetails: e.target.value,
                }))
              }
              placeholder="Non-negotiable details"
            />
            <Textarea
              className="min-h-24 md:col-span-2"
              value={locationForm.notes}
              onChange={(e) =>
                setLocationForm((f) => ({ ...f, notes: e.target.value }))
              }
              placeholder="Notes"
            />
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <Button
                onClick={() =>
                  selectedLocation?.id
                    ? updateLocation.mutate({
                        id: String(selectedLocation?.id ?? ""),
                        data: locationForm,
                      })
                    : createLocation.mutate(locationForm)
                }
              >
                Save
              </Button>
              <Button
                onClick={() =>
                  createLocation.mutate({ name: "New Location" })
                }
              >
                New Location
              </Button>
              <Button
                onClick={() =>
                  setAssetPrompt(
                    `Environment concept art of ${locationForm.name}`,
                  )
                }
              >
                Generate image
              </Button>
            </div>
          </div>
        </Card>
      );
    }

    if (activeSection === "relationships") {
      return (
        <Card className="p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <select
              className="sm-input"
              value={relationshipForm.fromCharacterId}
              onChange={(e) =>
                setRelationshipForm((f) => ({
                  ...f,
                  fromCharacterId: e.target.value,
                }))
              }
            >
              <option value="">From</option>
              {(project?.characters ?? []).map((character) => (
                <option key={String(character.id)} value={String(character.id)}>
                  {String(character.name ?? "")}
                </option>
              ))}
            </select>
            <select
              className="sm-input"
              value={relationshipForm.toCharacterId}
              onChange={(e) =>
                setRelationshipForm((f) => ({
                  ...f,
                  toCharacterId: e.target.value,
                }))
              }
            >
              <option value="">To</option>
              {(project?.characters ?? []).map((character) => (
                <option key={String(character.id)} value={String(character.id)}>
                  {String(character.name ?? "")}
                </option>
              ))}
            </select>
            <Input
              value={relationshipForm.nature}
              onChange={(e) =>
                setRelationshipForm((f) => ({ ...f, nature: e.target.value }))
              }
              placeholder="Nature"
            />
            <Input
              value={relationshipForm.hiddenPressure}
              onChange={(e) =>
                setRelationshipForm((f) => ({
                  ...f,
                  hiddenPressure: e.target.value,
                }))
              }
              placeholder="Hidden pressure"
            />
            <Input
              value={relationshipForm.trust}
              onChange={(e) =>
                setRelationshipForm((f) => ({
                  ...f,
                  trust: Number(e.target.value || 0),
                }))
              }
              placeholder="Trust"
            />
            <Input
              value={relationshipForm.conflict}
              onChange={(e) =>
                setRelationshipForm((f) => ({
                  ...f,
                  conflict: Number(e.target.value || 0),
                }))
              }
              placeholder="Conflict"
            />
            <Input
              value={relationshipForm.loyalty}
              onChange={(e) =>
                setRelationshipForm((f) => ({
                  ...f,
                  loyalty: Number(e.target.value || 0),
                }))
              }
              placeholder="Loyalty"
            />
            <Input
              value={relationshipForm.humorDynamic}
              onChange={(e) =>
                setRelationshipForm((f) => ({
                  ...f,
                  humorDynamic: Number(e.target.value || 0),
                }))
              }
              placeholder="Humor dynamic"
            />
            <Textarea
              className="min-h-24 md:col-span-2"
              value={relationshipForm.notes}
              onChange={(e) =>
                setRelationshipForm((f) => ({ ...f, notes: e.target.value }))
              }
              placeholder="Notes"
            />
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <Button
                onClick={() =>
                  selectedRelationship?.id
                    ? updateRelationship.mutate({
                        id: String(selectedRelationship?.id ?? ""),
                        data: relationshipForm,
                      })
                    : createRelationship.mutate(relationshipForm)
                }
              >
                Save
              </Button>
              <Button
                onClick={() =>
                  createRelationship.mutate({
                    fromCharacterId: project?.characters?.[0]?.id ?? "",
                    toCharacterId: project?.characters?.[1]?.id ?? "",
                    nature: "New dynamic",
                  })
                }
              >
                New Relationship
              </Button>
            </div>
          </div>
        </Card>
      );
    }

    if (activeSection === "scenes") {
      return (
        <Card className="p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <Input
              value={sceneForm.sceneNumber}
              onChange={(e) =>
                setSceneForm((f) => ({
                  ...f,
                  sceneNumber: Number(e.target.value || 1),
                }))
              }
              placeholder="Scene number"
            />
            <Input
              value={sceneForm.title}
              onChange={(e) =>
                setSceneForm((f) => ({ ...f, title: e.target.value }))
              }
              placeholder="Title"
            />
            <Input
              value={sceneForm.purpose}
              onChange={(e) =>
                setSceneForm((f) => ({ ...f, purpose: e.target.value }))
              }
              placeholder="Purpose"
            />
            <Input
              placeholder="Location"
              value={selectedScene?.locationId ?? ""}
              readOnly
            />
            <Textarea
              className="min-h-28 md:col-span-2"
              value={sceneForm.notes}
              onChange={(e) =>
                setSceneForm((f) => ({ ...f, notes: e.target.value }))
              }
              placeholder="Notes"
            />
            <Textarea
              className="min-h-24 md:col-span-2"
              value={sceneForm.coreBeats}
              onChange={(e) =>
                setSceneForm((f) => ({ ...f, coreBeats: e.target.value }))
              }
              placeholder="Core beats"
            />
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <Button
                onClick={() =>
                  selectedScene?.id
                    ? updateScene.mutate({
                        id: String(selectedScene?.id ?? ""),
                        data: sceneForm,
                      })
                    : createScene.mutate(sceneForm)
                }
              >
                Save
              </Button>
              <Button
                onClick={() =>
                  createScene.mutate({
                    sceneNumber: (project?.scenes?.length ?? 0) + 1,
                    title: "New Scene",
                  })
                }
              >
                New Scene
              </Button>
            </div>
          </div>
        </Card>
      );
    }

    if (activeSection === "script") {
      return (
        <Card className="p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <select
              className="sm-input"
              value={fragmentForm.sceneId}
              onChange={(e) =>
                setFragmentForm((f) => ({ ...f, sceneId: e.target.value }))
              }
            >
              <option value="">Linked scene</option>
              {(project?.scenes ?? []).map((scene: { id: string; sceneNumber: number; title: string }) => (
                <option key={scene.id} value={scene.id}>
                  {scene.sceneNumber} - {scene.title}
                </option>
              ))}
            </select>
            <Input
              value={fragmentForm.fragmentType}
              onChange={(e) =>
                setFragmentForm((f) => ({
                  ...f,
                  fragmentType: e.target.value,
                }))
              }
              placeholder="Fragment type"
            />
            <Textarea
              className="min-h-40 md:col-span-2"
              value={fragmentForm.fragmentContent}
              onChange={(e) =>
                setFragmentForm((f) => ({
                  ...f,
                  fragmentContent: e.target.value,
                }))
              }
              placeholder="Fragment content"
            />
            <Input
              value={fragmentForm.source}
              onChange={(e) =>
                setFragmentForm((f) => ({ ...f, source: e.target.value }))
              }
              placeholder="Source"
            />
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <Button
                onClick={() =>
                  selectedFragment?.id
                    ? updateFragment.mutate({
                        id: String(selectedFragment?.id ?? ""),
                        data: fragmentForm,
                      })
                    : createFragment.mutate(fragmentForm)
                }
              >
                Save
              </Button>
              <Button
                onClick={() =>
                  createFragment.mutate({
                    sceneId: project?.scenes?.[0]?.id ?? "",
                    fragmentType: "action",
                    fragmentContent: "New fragment",
                    source: "manual",
                  })
                }
              >
                New Fragment
              </Button>
            </div>
          </div>
        </Card>
      );
    }

    if (activeSection === "tones") {
      return (
        <Card className="p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <Input
              value={toneForm.toneName}
              onChange={(e) =>
                setToneForm((f) => ({ ...f, toneName: e.target.value }))
              }
              placeholder="Tone name"
            />
            <Input
              value={toneForm.humorWeight}
              onChange={(e) =>
                setToneForm((f) => ({
                  ...f,
                  humorWeight: Number(e.target.value || 0),
                }))
              }
              placeholder="Humor weight"
            />
            <Input
              value={toneForm.threatWeight}
              onChange={(e) =>
                setToneForm((f) => ({
                  ...f,
                  threatWeight: Number(e.target.value || 0),
                }))
              }
              placeholder="Threat weight"
            />
            <Input
              value={toneForm.emotionalWeight}
              onChange={(e) =>
                setToneForm((f) => ({
                  ...f,
                  emotionalWeight: Number(e.target.value || 0),
                }))
              }
              placeholder="Emotional weight"
            />
            <Input
              value={toneForm.realismWeight}
              onChange={(e) =>
                setToneForm((f) => ({
                  ...f,
                  realismWeight: Number(e.target.value || 0),
                }))
              }
              placeholder="Realism weight"
            />
            <Input
              value={toneForm.languageNotes}
              onChange={(e) =>
                setToneForm((f) => ({
                  ...f,
                  languageNotes: e.target.value,
                }))
              }
              placeholder="Language notes"
            />
            <Textarea
              className="min-h-24 md:col-span-2"
              value={toneForm.toneDescription}
              onChange={(e) =>
                setToneForm((f) => ({
                  ...f,
                  toneDescription: e.target.value,
                }))
              }
              placeholder="Tone description"
            />
            <Textarea
              className="min-h-24 md:col-span-2"
              value={toneForm.nonNegotiableToneRule}
              onChange={(e) =>
                setToneForm((f) => ({
                  ...f,
                  nonNegotiableToneRule: e.target.value,
                }))
              }
              placeholder="Non-negotiable tone rule"
            />
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <Button
                onClick={() =>
                  selectedTone?.id
                    ? updateTone.mutate({
                        id: String(selectedTone?.id ?? ""),
                        data: toneForm,
                      })
                    : createTone.mutate(toneForm)
                }
              >
                Save
              </Button>
              <Button
                onClick={() => createTone.mutate({ toneName: "New Tone" })}
              >
                New Tone
              </Button>
            </div>
          </div>
        </Card>
      );
    }

    return (
      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-2">
          <Input
            defaultValue={project?.name ?? ""}
            placeholder="Project name"
          />
          <Textarea
            className="min-h-40 md:col-span-2"
            defaultValue={project?.description ?? ""}
            placeholder="Project details"
          />
        </div>
      </Card>
    );
  };

  return (
    <div className="grid gap-4 2xl:grid-cols-[1.2fr_0.8fr_0.8fr]">
      <div>
        <SectionTitle
          title="Editor"
          actions={
            <>
              <Button variant="canon" className="gap-1.5">
                <img src="/ui/aurelius/canon-lock.svg" alt="" className="h-3.5 w-3.5" />
                Lock
              </Button>
              <Button variant="primary">Save</Button>
            </>
          }
        />
        <div className="mb-4 sm-meta">
          Editor label · {activeSection}
        </div>
        {renderEditor()}
      </div>

      <div className="space-y-4">
        <Card variant="workspace" className="p-4">
          <SectionTitle
            title="Revisions & Drift"
            actions={
              <>
                <Button variant="primary" onClick={submitProposal}>
                  Suggest change
                </Button>
                <Button variant="system">Apply</Button>
              </>
            }
          />
          <Textarea
            className="mb-3 min-h-24"
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            placeholder="Instruction field"
          />
          <Textarea
            className="mb-3 min-h-24"
            value={proposalJson}
            onChange={(e) => setProposalJson(e.target.value)}
            placeholder="New value field (JSON)"
          />
          <Textarea className="mb-3 min-h-20" placeholder="Override block" />
          <div className="mb-3 flex flex-wrap gap-2">
            <Button variant="ghost">Compare diff</Button>
            <Button variant="ghost">Request alternate proposal</Button>
            <Button variant="canon" className="gap-1.5">
                <img src="/ui/aurelius/canon-shield.svg" alt="" className="h-3.5 w-3.5" />
                Approve override
              </Button>
            <Button variant="destructive">Reject proposal</Button>
          </div>
          <div className="space-y-2">
            {(project?.revisionProposals ?? []).slice(0, 5).map((proposal: { id: string; targetType: string; status: string; instruction: string; diffSummary?: string }) => (
              <div
                key={proposal.id}
                className="sm-card-container p-3 text-sm"
              >
                <div className="sm-meta">
                  {proposal.targetType} · {proposal.status}
                </div>
                <div className="sm-body">{proposal.instruction}</div>
                {proposal.diffSummary && (
                  <div className="mt-1 text-xs text-yellow-300">
                    {proposal.diffSummary}
                  </div>
                )}
                <div className="mt-2 flex gap-2">
                  <Button
                    onClick={() =>
                      updateProposalStatus.mutate({
                        id: proposal.id,
                        status: "approved",
                      })
                    }
                  >
                    Approve
                  </Button>
                  <Button
                    onClick={() =>
                      updateProposalStatus.mutate({
                        id: proposal.id,
                        status: "applied",
                      })
                    }
                  >
                    Apply
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() =>
                      updateProposalStatus.mutate({
                        id: proposal.id,
                        status: "rejected",
                      })
                    }
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="workspace" className="p-4">
          <SectionTitle
            title="AI / Assets"
            actions={
              <Button
                onClick={() =>
                  createAiJob.mutate({
                    kind: "rewrite",
                    payload: {
                      prompt:
                        instruction || "Generate a canon-safe suggestion",
                      projectContext: {
                        name: project?.name,
                        summary: project?.storylineSummary?.summary,
                      },
                    },
                  })
                }
              >
                Queue AI Job
              </Button>
            }
          />
          <Textarea
            className="mb-3 min-h-24"
            value={assetPrompt}
            onChange={(e) => setAssetPrompt(e.target.value)}
            placeholder="Asset or image prompt"
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="primary"
              onClick={() =>
                generateAsset.mutate({
                  prompt: assetPrompt || "Concept art",
                  linkedType: activeSection,
                  linkedId: selectedTarget?.id,
                  artStyle: "cinematic",
                  realismLevel: "high",
                  transparentBackground: false,
                  aspectRatio: "16:9",
                })
              }
            >
              Generate image
            </Button>
            <Button>Generate variation</Button>
          </div>
        </Card>

        <Card variant="archive" className="p-4">
          <SectionTitle
            title="Drift Rules"
            actions={
              <>
                <Button variant="primary" onClick={submitRule}>
                  Save
                </Button>
                <Button variant="ghost">Restore defaults</Button>
                <Button variant="canon" className="gap-1.5">
                  <img src="/ui/aurelius/canon-shield.svg" alt="" className="h-3.5 w-3.5" />
                  Test rule set
                </Button>
              </>
            }
          />
          <div className="mb-3 flex items-center gap-2 text-xs text-neutral-400">
            <img src="/ui/driftus/warning-emblem.svg" alt="" className="h-4 w-4 opacity-60" />
            <span>Rules enforced by the Aurelius Canon Protocol</span>
          </div>
          <Input
            className="mb-3"
            value={driftRuleScope}
            onChange={(e) => setDriftRuleScope(e.target.value)}
            placeholder="Scope"
          />
          <Textarea
            className="min-h-24"
            value={driftRuleText}
            onChange={(e) => setDriftRuleText(e.target.value)}
            placeholder="One rule per line or structured rule text"
          />
          <div className="mt-3 space-y-2">
            {(project?.driftRules ?? []).map((rule: { id: string; scope: string; priority: number; ruleText: string }) => (
              <div
                key={rule.id}
                className="sm-card-container p-3 text-sm"
              >
                <div className="sm-meta">
                  {rule.scope} · priority {rule.priority}
                </div>
                <div className="sm-body">{rule.ruleText}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <RevisionQueueDrawer projectId={projectId} />
        <DriftCenterDrawer projectId={projectId} />
        <div className="flex justify-center opacity-25">
          <img src="/ui/ornaments/section-separator.svg" alt="" className="h-3 w-full max-w-[200px]" aria-hidden />
        </div>
        <Card variant="container" className="p-4">
          <SectionTitle
            title="Project Overview"
            actions={
              <Button className="gap-1.5">
                <img src="/ui/aurelius/advisory-badge.svg" alt="" className="h-3.5 w-3.5" />
                Refresh overview
              </Button>
            }
          />
          <div className="grid gap-2 text-sm text-neutral-300">
            <div>
              <span className="sm-meta">Project</span>
              <div className="sm-body">{project?.name ?? "None"}</div>
            </div>
            <div>
              <span className="sm-meta">Description</span>
              <div className="sm-body">
                {project?.description ?? "No project selected"}
              </div>
            </div>
            <div>
              <span className="sm-meta">Storyline</span>
              <div className="sm-body">
                {project?.storylineSummary?.summary ?? "No storyline yet"}
              </div>
            </div>
            <div>
              <span className="sm-meta">Characters</span>
              <div className="sm-body">{project?.characters?.length ?? 0}</div>
            </div>
            <div>
              <span className="sm-meta">Scenes</span>
              <div className="sm-body">{project?.scenes?.length ?? 0}</div>
            </div>
            <div>
              <span className="sm-meta">Locations</span>
              <div className="sm-body">{project?.locations?.length ?? 0}</div>
            </div>
            <div>
              <span className="sm-meta">Relationships</span>
              <div className="sm-body">
                {project?.relationships?.length ?? 0}
              </div>
            </div>
            <div>
              <span className="sm-meta">Tones</span>
              <div className="sm-body">{project?.tones?.length ?? 0}</div>
            </div>
            <div>
              <span className="sm-meta">Script fragments</span>
              <div className="sm-body">
                {project?.scriptFragments?.length ?? 0}
              </div>
            </div>
            <div>
              <span className="sm-meta">Assets</span>
              <div className="sm-body">{project?.assets?.length ?? 0}</div>
            </div>
            <div>
              <span className="sm-meta">AI jobs</span>
              <div className="sm-body">{project?.aiJobs?.length ?? 0}</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
