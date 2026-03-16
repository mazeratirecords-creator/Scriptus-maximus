export type DriftStatus = "pass" | "warning" | "blocked" | "overridden";
export type LockState = "unlocked" | "locked";
export type DraftState = "draft" | "approved";
export type ProjectSection = "characters" | "relationships" | "locations" | "scenes" | "script" | "tones";
export interface Project {
    id: string;
    name: string;
    description: string;
    genre?: string;
    formatType?: "film" | "series" | "short" | "other";
    tonePreset?: string;
    driftStrictness: "low" | "medium" | "high" | "strict";
    storylineSummaryId?: string;
    artworkAssetId?: string;
    constitutionText?: string;
    createdAt: string;
    updatedAt: string;
}
export interface BaseEntity {
    id: string;
    projectId: string;
    createdAt?: string;
    updatedAt?: string;
    lockState?: LockState;
    driftStatus?: DriftStatus;
}
export interface Character extends BaseEntity {
    name: string;
    fullName?: string;
    aliases?: string[];
    roleType?: string;
    playedBy?: string;
    age?: string;
    dateOfBirth?: string;
    birthplace?: string;
    currentHomeBase?: string;
    height?: string;
    weight?: string;
    build?: string;
    ethnicCulturalBackground?: string;
    occupation?: string;
    secondaryRoles?: string;
    statusInStoryWorld?: string;
    personalityTraits?: string;
    temperament?: string;
    speechTone?: string;
    moralCode?: string;
    primaryMotivation?: string;
    secondaryMotivations?: string;
    internalConflict?: string;
    externalConflict?: string;
    strengths?: string;
    flaws?: string;
    fearsVulnerabilities?: string;
    publicImage?: string;
    privateReality?: string;
    signatureLook?: string;
    faceLikeness?: string;
    wardrobeRules?: string;
    colorLanguage?: string;
    signatureAccessories?: string;
    movementPhysicality?: string;
    energyInRoom?: string;
    loyalties?: string;
    rivalsThreats?: string;
    featuredScenes?: string;
    keyStoryFunctions?: string;
    characterArc?: string;
    nonNegotiableCanonRules?: string;
    otherNotes?: string;
    cinematicDescription?: string;
    promptSource?: string;
    imageAssetId?: string;
    draftState?: DraftState;
}
export interface Location extends BaseEntity {
    name: string;
    addressRegion?: string;
    visualDescription?: string;
    storyFunction?: string;
    associatedScenes?: string;
    atmosphere?: string;
    timeRelevance?: string;
    iconography?: string;
    nonNegotiableDetails?: string;
    notes?: string;
    imageAssetId?: string;
}
export interface Relationship extends BaseEntity {
    fromCharacterId: string;
    toCharacterId: string;
    nature?: string;
    hiddenPressure?: string;
    trust?: number;
    conflict?: number;
    loyalty?: number;
    humorDynamic?: number;
    notes?: string;
}
export interface Scene extends BaseEntity {
    sceneNumber: number;
    title: string;
    locationId?: string;
    purpose?: string;
    notes?: string;
    coreBeats?: string;
    toneMarkerIds?: string[];
    characterIds?: string[];
}
export interface ScriptFragment extends BaseEntity {
    sceneId?: string;
    fragmentType: "action" | "dialogue" | "transition" | "note" | "other";
    fragmentContent: string;
    source: "manual" | "ai" | "imported";
    approvalState: "draft" | "approved" | "rejected";
}
export interface Tone extends BaseEntity {
    toneName: string;
    toneDescription?: string;
    appliesToSceneIds?: string[];
    humorWeight?: number;
    threatWeight?: number;
    emotionalWeight?: number;
    realismWeight?: number;
    languageNotes?: string;
    nonNegotiableToneRule?: string;
}
export interface StorylineSummary extends BaseEntity {
    summary: string;
}
export interface DriftRule {
    id: string;
    projectId: string;
    scope: "project" | "character" | "scene" | "screenplay" | "storyline" | "tone";
    ruleText: string;
    enabled: boolean;
    priority: number;
}
export interface DriftAlert {
    id: string;
    projectId: string;
    targetType: string;
    targetId: string;
    severity: "info" | "warning" | "critical";
    category: "omission" | "compression" | "canon_conflict" | "dependency_conflict" | "tone_drift";
    message: string;
    blocked: boolean;
    resolved: boolean;
}
export interface RevisionProposal {
    id: string;
    projectId: string;
    targetType: string;
    targetId: string;
    instruction: string;
    proposedValue: unknown;
    diffSummary?: string;
    status: "pending" | "approved" | "rejected" | "applied" | "overridden";
    createdBy: string;
}
export interface Asset {
    id: string;
    projectId: string;
    linkedType?: "project" | "character" | "location" | "scene" | "marketing";
    linkedId?: string;
    kind: "artwork" | "character" | "location" | "poster" | "other";
    prompt: string;
    style?: string;
    realismLevel?: string;
    transparentBackground?: boolean;
    aspectRatio?: string;
    provider?: string;
    storageUrl: string;
    approved: boolean;
    createdAt: string;
}
//# sourceMappingURL=domain.d.ts.map