import { Controller, Post, Body } from "@nestjs/common";
import { DriftService } from "./drift.service";
import type { DriftScanInput } from "@canon-lock/core";

@Controller("drift")
export class DriftController {
  constructor(private readonly drift: DriftService) {}

  @Post("scan")
  scan(@Body() body: DriftScanInput) {
    return this.drift.scanProposal(body);
  }
}
