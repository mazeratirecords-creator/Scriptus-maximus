import { Module } from "@nestjs/common";
import { RevisionProposalsController } from "./revision-proposals.controller";
import { RevisionProposalsService } from "./revision-proposals.service";
import { DriftModule } from "../drift/drift.module";

@Module({
  imports: [DriftModule],
  controllers: [RevisionProposalsController],
  providers: [RevisionProposalsService],
  exports: [RevisionProposalsService],
})
export class RevisionProposalsModule {}
