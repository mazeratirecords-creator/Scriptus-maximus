import { Module } from "@nestjs/common";
import { DriftController } from "./drift.controller";
import { DriftService } from "./drift.service";

@Module({
  controllers: [DriftController],
  providers: [DriftService],
  exports: [DriftService],
})
export class DriftModule {}
