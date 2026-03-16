export class CreateProjectDto {
  name!: string;
  description?: string;
  genre?: string;
  formatType?: string;
  tonePreset?: string;
  driftStrictness?: string;
  constitutionText?: string;
}
