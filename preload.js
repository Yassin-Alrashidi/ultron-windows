const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("ultronDesktop", {
  isDesktop: true,
  minimize: () => ipcRenderer.invoke("ultron:minimize"),
  maximize: () => ipcRenderer.invoke("ultron:maximize"),
  close: () => ipcRenderer.invoke("ultron:close"),
  togglePin: () => ipcRenderer.invoke("ultron:toggle-pin"),
  toggleFullscreen: () => ipcRenderer.invoke("ultron:toggle-fullscreen"),
  getSystemStats: () => ipcRenderer.invoke("ultron:system-stats")
});
