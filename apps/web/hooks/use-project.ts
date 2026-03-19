"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import type {
  Asset,
  Character,
  DriftAlert,
  DriftRule,
  Location,
  Project,
  Relationship,
  RevisionProposal,
  Scene,
  ScriptFragment,
  StorylineSummary,
  Tone,
} from "@canon-lock/core";

export type AiJob = {
  id: string;
  projectId: string;
  kind: string;
  status: "queued" | "completed" | "failed" | string;
  payload?: unknown;
  result?: unknown;
  error?: string | null;
  createdAt: string;
};

export type ProjectDetail = Project & {
  characters?: Character[];
  scenes?: Scene[];
  locations?: Location[];
  relationships?: Relationship[];
  tones?: Tone[];
  scriptFragments?: ScriptFragment[];
  assets?: Asset[];
  artworkAsset?: Asset | null;
  aiJobs?: AiJob[];
  storylineSummary?: StorylineSummary | null;
  driftRules?: DriftRule[];
  revisionProposals?: RevisionProposal[];
  driftAlerts?: DriftAlert[];
};

export function useProject(projectId: string | undefined) {
  return useQuery({
    queryKey: ["project", projectId],
    queryFn: () =>
      apiFetch<ProjectDetail>(`/projects/${projectId}`),
    enabled: !!projectId,
  });
}
