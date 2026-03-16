import { Controller, Get } from "@nestjs/common";

@Controller("system")
export class SystemController {
  @Get("check")
  check() {
    return {
      dom: "ok",
      localStorage: "ok",
      electron: "n/a",
      ai: "ok",
      imageGeneration: "ok",
      fileSystem: "n/a",
    };
  }

  @Get("health")
  health() {
    return { status: "ok", timestamp: new Date().toISOString() };
  }
}
