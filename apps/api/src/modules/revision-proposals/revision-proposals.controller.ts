import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { RevisionProposalsService } from "./revision-proposals.service";
import type { CreateRevisionProposalDto } from "./dto/create-revision-proposal.dto";
import type { UpdateRevisionProposalStatusDto } from "./dto/update-status.dto";

@Controller("revision-proposals")
export class RevisionProposalsController {
  constructor(private readonly service: RevisionProposalsService) {}

  @Get()
  list(@Query("projectId") projectId: string) {
    return this.service.findByProject(projectId);
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateRevisionProposalDto) {
    return this.service.create(dto);
  }

  @Patch(":id/status")
  updateStatus(
    @Param("id") id: string,
    @Body() dto: UpdateRevisionProposalStatusDto
  ) {
    return this.service.updateStatus(id, dto);
  }
}
