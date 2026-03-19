import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { AssetsService } from "./assets.service";

@Controller("assets")
export class AssetsController {
  constructor(private readonly assets: AssetsService) {}

  @Get()
  list(@Query("projectId") projectId: string) {
    return this.assets.list(projectId);
  }

  @Post("generate")
  async generate(
    @Body()
    body: {
      projectId: string;
      prompt: string;
      linkedType?: string;
      linkedId?: string;
      artStyle?: string;
      realismLevel?: string;
      transparentBackground?: boolean;
      aspectRatio?: string;
    }
  ) {
    return this.assets.generate(body);
  }

  @Post("upload")
  async upload(
    @Body()
    body: {
      projectId: string;
      dataUrl: string;
      filename?: string;
    }
  ) {
    return this.assets.upload(body);
  }

  @Patch(":id/approve")
  approve(@Param("id") id: string) {
    return this.assets.approve(id);
  }

  @Patch(":id/reject")
  reject(@Param("id") id: string) {
    return this.assets.reject(id);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.assets.remove(id);
  }
}
