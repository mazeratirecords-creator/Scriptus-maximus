export class CreateCharacterDto {
  projectId!: string;
  name!: string;
  fullName?: string;
  roleType?: string;
  cinematicDescription?: string;
  promptSource?: string;
  speechTone?: string;
  primaryMotivation?: string;
  internalConflict?: string;
  externalConflict?: string;
  nonNegotiableCanonRules?: string;
  aliases?: string[];
}
