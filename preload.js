const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("gstDesktop", {
  isDesktop: true,
  loadDB: () => ipcRenderer.invoke("db:load"),
  saveDB: (data) => ipcRenderer.invoke("db:save", data),
  getAppInfo: () => ipcRenderer.invoke("app:info"),
  pickFolder: (startDir) => ipcRenderer.invoke("folder:pick", startDir),
  openFolder: (targetDir) => ipcRenderer.invoke("folder:open", targetDir),
  saveFile: (payload) => ipcRenderer.invoke("file:save", payload)
});
