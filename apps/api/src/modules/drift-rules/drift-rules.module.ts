import { Module } from "@nestjs/common";
import { DriftRulesController } from "./drift-rules.controller";
import { DriftRulesService } from "./drift-rules.service";

@Module({
  controllers: [DriftRulesController],
  providers: [DriftRulesService],
  exports: [DriftRulesService],
})
export class DriftRulesModule {}
