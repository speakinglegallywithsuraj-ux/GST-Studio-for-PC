const { app, BrowserWindow, ipcMain, dialog, shell, Menu } = require("electron");
const path = require("path");
const fs = require("fs");

let mainWindow = null;

function getDbPath() {
  const userDataDir = app.getPath("userData");
  fs.mkdirSync(userDataDir, { recursive: true });
  return path.join(userDataDir, "gst_studio_db.json");
}

function getDefaultExportDir() {
  return path.join(app.getPath("documents"), "GST Studio");
}

function createWindow() {
  Menu.setApplicationMenu(null);
  mainWindow = new BrowserWindow({
    width: 1240,
    height: 840,
    minWidth: 920,
    minHeight: 640,
    title: "GST Studio by Suraj",
    icon: path.join(__dirname, "assets", "icon.ico"),
    backgroundColor: "#0b1f3f",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, "app", "index.html"));
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// ---- IPC: Persistent Database ----
ipcMain.handle("db:load", async () => {
  const dbPath = getDbPath();
  if (fs.existsSync(dbPath)) {
    try {
      return JSON.parse(fs.readFileSync(dbPath, "utf-8"));
    } catch (e) {
      console.error("Failed to read DB:", e);
    }
  }
  return null;
});

ipcMain.handle("db:save", async (_event, data) => {
  const dbPath = getDbPath();
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 1), "utf-8");
  return { ok: true, path: dbPath };
});

ipcMain.handle("app:info", async () => {
  return {
    defaultExportDir: getDefaultExportDir(),
    dbPath: getDbPath(),
    version: app.getVersion()
  };
});

// ---- IPC: Native Folder Picker & Explorer ----
ipcMain.handle("folder:pick", async (_event, startDir) => {
  const res = await dialog.showOpenDialog(mainWindow, {
    title: "Select Designated Save Folder for GST Studio",
    defaultPath: startDir || getDefaultExportDir(),
    properties: ["openDirectory", "createDirectory"]
  });
  if (res.canceled || !res.filePaths.length) return "";
  return res.filePaths[0];
});

ipcMain.handle("folder:open", async (_event, targetDir) => {
  const dir = targetDir || getDefaultExportDir();
  fs.mkdirSync(dir, { recursive: true });
  await shell.openPath(dir);
  return { ok: true };
});

// ---- IPC: Direct File Save to Designated Folder ----
ipcMain.handle("file:save", async (_event, { folderPath, filename, base64Data }) => {
  const dir = folderPath || getDefaultExportDir();
  fs.mkdirSync(dir, { recursive: true });
  const fullPath = path.join(dir, filename);
  const buf = Buffer.from(base64Data, "base64");
  fs.writeFileSync(fullPath, buf);
  return { ok: true, fullPath };
});
