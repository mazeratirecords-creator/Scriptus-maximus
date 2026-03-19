"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { name: string; description?: string }) =>
      apiFetch<{ id: string }>("/projects", { method: "POST", body: JSON.stringify(payload) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

export function useCreateCharacter(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      name: string;
      fullName?: string;
      roleType?: string;
      cinematicDescription?: string;
      [k: string]: unknown;
    }) =>
      apiFetch("/characters", {
        method: "POST",
        body: JSON.stringify({ ...payload, projectId: projectId! }),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["project", projectId] });
      qc.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}

export function useUpdateCharacter(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Record<string, unknown>;
    }) =>
      apiFetch(`/characters/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useDeleteCharacter(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch(`/characters/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useCreateScene(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      sceneNumber: number;
      title: string;
      purpose?: string;
      notes?: string;
      coreBeats?: string;
      [k: string]: unknown;
    }) =>
      apiFetch("/scenes", {
        method: "POST",
        body: JSON.stringify({ ...payload, projectId: projectId! }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useUpdateScene(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Record<string, unknown>;
    }) =>
      apiFetch(`/scenes/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useCreateRevisionProposal(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      projectId: string;
      targetType: string;
      targetId: string;
      instruction: string;
      currentValue?: unknown;
      proposedValue: Record<string, unknown>;
      createdBy?: string;
    }) =>
      apiFetch("/revision-proposals", { method: "POST", body: JSON.stringify(payload) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useUpdateProposalStatus(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
    }: { id: string; status: string }) =>
      apiFetch(`/revision-proposals/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useCreateDriftRule(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { scope: string; ruleText: string; priority?: number }) =>
      apiFetch("/drift-rules", {
        method: "POST",
        body: JSON.stringify({
          projectId: projectId!,
          ...payload,
          enabled: true,
        }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useCreateLocation(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      apiFetch("/locations", {
        method: "POST",
        body: JSON.stringify({ ...payload, projectId: projectId! }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useUpdateLocation(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Record<string, unknown> }) =>
      apiFetch(`/locations/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useCreateRelationship(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      apiFetch("/relationships", {
        method: "POST",
        body: JSON.stringify({ ...payload, projectId: projectId! }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useUpdateRelationship(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Record<string, unknown> }) =>
      apiFetch(`/relationships/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useCreateTone(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      apiFetch("/tones", {
        method: "POST",
        body: JSON.stringify({ ...payload, projectId: projectId! }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useUpdateTone(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Record<string, unknown> }) =>
      apiFetch(`/tones/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useCreateScriptFragment(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      apiFetch("/script-fragments", {
        method: "POST",
        body: JSON.stringify({ ...payload, projectId: projectId! }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useUpdateScriptFragment(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Record<string, unknown> }) =>
      apiFetch(`/script-fragments/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useCreateAiJob(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { kind: string; payload: Record<string, unknown> }) =>
      apiFetch("/ai/jobs", {
        method: "POST",
        body: JSON.stringify({ projectId: projectId!, ...payload }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useAiSuggest() {
  return useMutation({
    mutationFn: (payload: { prompt: string; projectContext?: string }) =>
      apiFetch<{
        status: string;
        outputText: string;
        responseId: string;
        model: string;
      }>("/ai/suggest", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
  });
}

export function useGenerateAsset(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      apiFetch("/assets/generate", {
        method: "POST",
        body: JSON.stringify({ ...payload, projectId: projectId! }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}

export function useUploadProjectArtwork(projectId?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { dataUrl: string; filename?: string }) =>
      apiFetch("/assets/upload", {
        method: "POST",
        body: JSON.stringify({ projectId: projectId!, ...payload }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project", projectId] }),
  });
}
