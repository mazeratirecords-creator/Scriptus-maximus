import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "./prisma/prisma.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { CharactersModule } from "./modules/characters/characters.module";
import { ScenesModule } from "./modules/scenes/scenes.module";
import { LocationsModule } from "./modules/locations/locations.module";
import { RelationshipsModule } from "./modules/relationships/relationships.module";
import { TonesModule } from "./modules/tones/tones.module";
import { ScriptFragmentsModule } from "./modules/script-fragments/script-fragments.module";
import { DriftModule } from "./modules/drift/drift.module";
import { DriftRulesModule } from "./modules/drift-rules/drift-rules.module";
import { RevisionProposalsModule } from "./modules/revision-proposals/revision-proposals.module";
import { AiModule } from "./modules/ai/ai.module";
import { AssetsModule } from "./modules/assets/assets.module";
import { SystemModule } from "./modules/system/system.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    ProjectsModule,
    CharactersModule,
    ScenesModule,
    LocationsModule,
    RelationshipsModule,
    TonesModule,
    ScriptFragmentsModule,
    DriftModule,
    DriftRulesModule,
    RevisionProposalsModule,
    AiModule,
    AssetsModule,
    SystemModule,
  ],
})
export class AppModule {}
