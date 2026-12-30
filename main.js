const { app, BrowserWindow, globalShortcut, ipcMain } = require("electron");
const path = require("path");
const os = require("os");

let mainWindow = null;
let prevCpuInfo = os.cpus();

function computeCpuPercent() {
  const cur = os.cpus();
  let idleDiff = 0;
  let totalDiff = 0;
  for (let i = 0; i < cur.length; i++) {
    const p = prevCpuInfo[i].times;
    const c = cur[i].times;
    const prevTotal = p.user + p.nice + p.sys + p.idle + p.irq;
    const curTotal = c.user + c.nice + c.sys + c.idle + c.irq;
    idleDiff += c.idle - p.idle;
    totalDiff += curTotal - prevTotal;
  }
  prevCpuInfo = cur;
  if (totalDiff <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round(100 - (idleDiff / totalDiff) * 100)));
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1480,
    height: 900,
    minWidth: 1024,
    minHeight: 680,
    backgroundColor: "#02060c",
    frame: false,
    titleBarStyle: "hidden",
    title: "ULTRON",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, "renderer", "index.html"));

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

ipcMain.handle("ultron:minimize", () => {
  mainWindow?.minimize();
});

ipcMain.handle("ultron:maximize", () => {
  if (!mainWindow) return false;
  if (mainWindow.isMaximized()) {
    mainWindow.unmaximize();
    return false;
  }
  mainWindow.maximize();
  return true;
});

ipcMain.handle("ultron:close", () => {
  mainWindow?.close();
});

ipcMain.handle("ultron:toggle-pin", () => {
  if (!mainWindow) return false;
  const next = !mainWindow.isAlwaysOnTop();
  mainWindow.setAlwaysOnTop(next);
  return next;
});

ipcMain.handle("ultron:toggle-fullscreen", () => {
  if (!mainWindow) return false;
  const next = !mainWindow.isFullScreen();
  mainWindow.setFullScreen(next);
  return next;
});

ipcMain.handle("ultron:system-stats", () => {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const ramPct = totalMem > 0 ? Math.round(((totalMem - freeMem) / totalMem) * 100) : 0;
  return {
    cpuPct: computeCpuPercent(),
    ramPct,
    hostname: os.hostname(),
    uptimeSec: Math.floor(os.uptime())
  };
});

app.whenReady().then(() => {
  createWindow();

  // Global summon hotkey: Ctrl+Shift+U
  globalShortcut.register("CommandOrControl+Shift+U", () => {
    if (!mainWindow) {
      createWindow();
      return;
    }
    if (mainWindow.isVisible() && mainWindow.isFocused()) {
      mainWindow.hide();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
  });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
