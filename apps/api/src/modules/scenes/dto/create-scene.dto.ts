export class CreateSceneDto {
  projectId!: string;
  sceneNumber!: number;
  title!: string;
  purpose?: string;
  notes?: string;
  coreBeats?: string;
  locationId?: string;
}
