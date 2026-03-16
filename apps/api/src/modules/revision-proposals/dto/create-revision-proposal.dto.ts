export class CreateRevisionProposalDto {
  projectId!: string;
  targetType!: string;
  targetId!: string;
  instruction!: string;
  currentValue?: unknown;
  proposedValue!: Record<string, unknown>;
  createdBy?: string;
}
