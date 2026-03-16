const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  // Placeholder for .clproject folder import/export and file system checks
  getPlatform: () => process.platform,
});
