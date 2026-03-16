import { Module } from "@nestjs/common";
import { ScriptFragmentsController } from "./script-fragments.controller";
import { ScriptFragmentsService } from "./script-fragments.service";

@Module({
  controllers: [ScriptFragmentsController],
  providers: [ScriptFragmentsService],
  exports: [ScriptFragmentsService],
})
export class ScriptFragmentsModule {}
