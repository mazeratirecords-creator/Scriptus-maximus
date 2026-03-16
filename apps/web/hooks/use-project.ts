"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

export function useProject(projectId: string | undefined) {
  return useQuery({
    queryKey: ["project", projectId],
    queryFn: () =>
      apiFetch<{
        id: string;
        name: string;
        description?: string;
        characters?: Array<Record<string, unknown>>;
        scenes?: Array<Record<string, unknown>>;
        locations?: Array<Record<string, unknown>>;
        relationships?: Array<Record<string, unknown>>;
        tones?: Array<Record<string, unknown>>;
        storylineSummary?: { summary: string };
        driftRules?: Array<Record<string, unknown>>;
        revisionProposals?: Array<Record<string, unknown>>;
        driftAlerts?: Array<Record<string, unknown>>;
      }>(`/projects/${projectId}`),
    enabled: !!projectId,
  });
}
