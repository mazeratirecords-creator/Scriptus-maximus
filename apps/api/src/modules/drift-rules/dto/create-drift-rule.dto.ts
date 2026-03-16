export class CreateDriftRuleDto {
  projectId!: string;
  scope!: string;
  ruleText!: string;
  enabled?: boolean;
  priority?: number;
}
