"use client";

import { useEffect, useState } from "react";
import { Button } from "@canon-lock/ui/lib/button";
import { Card } from "@canon-lock/ui/lib/card";
import { Input, Textarea } from "@canon-lock/ui/lib/input";

type CharacterRecord = {
  id: string;
  name?: string | null;
  fullName?: string | null;
  roleType?: string | null;
  promptSource?: string | null;
  speechTone?: string | null;
  primaryMotivation?: string | null;
  internalConflict?: string | null;
  externalConflict?: string | null;
  nonNegotiableCanonRules?: string | null;
  cinematicDescription?: string | null;
};

type CharacterForm = {
  name: string;
  fullName: string;
  roleType: string;
  promptSource: string;
  speechTone: string;
  primaryMotivation: string;
  internalConflict: string;
  externalConflict: string;
  nonNegotiableCanonRules: string;
  cinematicDescription: string;
};

function toForm(character?: CharacterRecord | null): CharacterForm {
  return {
    name: character?.name ?? "",
    fullName: character?.fullName ?? "",
    roleType: character?.roleType ?? "",
    promptSource: character?.promptSource ?? "",
    speechTone: character?.speechTone ?? "",
    primaryMotivation: character?.primaryMotivation ?? "",
    internalConflict: character?.internalConflict ?? "",
    externalConflict: character?.externalConflict ?? "",
    nonNegotiableCanonRules: character?.nonNegotiableCanonRules ?? "",
    cinematicDescription: character?.cinematicDescription ?? "",
  };
}

export function CharacterProfilePanel({
  character,
  onSave,
  isSaving = false,
}: {
  character?: CharacterRecord | null;
  onSave: (data: CharacterForm) => void;
  isSaving?: boolean;
}) {
  const [form, setForm] = useState<CharacterForm>(toForm(character));

  useEffect(() => {
    setForm(toForm(character));
  }, [character?.id]);

  if (!character) {
    return (
      <Card variant="workspace" className="p-4">
        <div className="sm-body">
          Select a character from the sidebar.
        </div>
      </Card>
    );
  }

  return (
    <Card variant="imperial" className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <div className="sm-h3">Master Character Profile</div>
          <div className="sm-meta">Appears in: scene references coming next</div>
        </div>
        <Button variant="primary" onClick={() => onSave(form)} disabled={isSaving}>
          {isSaving ? "Saving..." : "Save"}
        </Button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Character name (script name)" />
        <Input value={form.fullName} onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))} placeholder="Full name" />
        <Input value={form.roleType} onChange={(e) => setForm((f) => ({ ...f, roleType: e.target.value }))} placeholder="Role type" />
        <Input value={form.speechTone} onChange={(e) => setForm((f) => ({ ...f, speechTone: e.target.value }))} placeholder="Speech / tone" />
        <Textarea className="md:col-span-2 min-h-24" value={form.promptSource} onChange={(e) => setForm((f) => ({ ...f, promptSource: e.target.value }))} placeholder="Character prompt" />
        <Input value={form.primaryMotivation} onChange={(e) => setForm((f) => ({ ...f, primaryMotivation: e.target.value }))} placeholder="Primary motivation" />
        <Input value={form.internalConflict} onChange={(e) => setForm((f) => ({ ...f, internalConflict: e.target.value }))} placeholder="Internal conflict" />
        <Input value={form.externalConflict} onChange={(e) => setForm((f) => ({ ...f, externalConflict: e.target.value }))} placeholder="External conflict" />
        <Textarea className="md:col-span-2 min-h-24" value={form.nonNegotiableCanonRules} onChange={(e) => setForm((f) => ({ ...f, nonNegotiableCanonRules: e.target.value }))} placeholder="Non-negotiable canon rules" />
        <Textarea className="md:col-span-2 min-h-40" value={form.cinematicDescription} onChange={(e) => setForm((f) => ({ ...f, cinematicDescription: e.target.value }))} placeholder="Detailed character description" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="ghost">Fill from prompt</Button>
        <Button variant="canon">Lock Character</Button>
        <Button variant="system">Propose Revision</Button>
        <Button variant="drift">Run Character Drift Check</Button>
        <Button variant="ghost">View Dependencies</Button>
        <Button variant="ghost">View Version History</Button>
        <Button variant="primary">Generate Image</Button>
        <Button variant="ghost">Compare With Existing</Button>
        <Button variant="system">Save as Draft</Button>
        <Button variant="canon">Approve Draft</Button>
      </div>
    </Card>
  );
}
