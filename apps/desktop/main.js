const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    title: "Scriptus Maximus",
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 720,
    backgroundColor: "#020617",
    autoHideMenuBar: true,
    titleBarStyle: "hiddenInset",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // In development: use dev server. In packaged app: load built static files from renderer/.
  const isDev = !app.isPackaged;
  const startUrl =
    process.env.ELECTRON_START_URL ||
    (isDev
      ? "http://localhost:3000"
      : `file://${path.join(__dirname, "renderer", "dashboard.html")}`);
  win.loadURL(startUrl).catch(() => {
    if (isDev) win.loadURL("http://localhost:3000");
    else win.loadFile(path.join(__dirname, "renderer", "index.html"));
  });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
