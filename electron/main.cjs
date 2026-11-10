const { app, BrowserWindow, shell, Menu, ipcMain } = require("electron");
const fs = require("fs");
const path = require("path");
const { parseLaunchUri, createLabEvidence, postEvidence } = require("./tfLaunch.cjs");

const isDev = !app.isPackaged;
let mainWindow = null;

function suiteNotepadPath() {
  return path.join(app.getPath("appData"), "ForgeFront Systems", "suite-notepad.json");
}

function readSuiteNotepadFile() {
  try {
    const raw = fs.readFileSync(suiteNotepadPath(), "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.text === "string") {
      return {
        text: String(parsed.text).slice(0, 24000),
        updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
      };
    }
  } catch {
    /* missing */
  }
  return null;
}

function writeSuiteNotepadFile(snap) {
  const dir = path.dirname(suiteNotepadPath());
  fs.mkdirSync(dir, { recursive: true });
  const payload = {
    text: typeof snap?.text === "string" ? snap.text.slice(0, 24000) : "",
    updatedAt: typeof snap?.updatedAt === "number" ? snap.updatedAt : Date.now(),
  };
  fs.writeFileSync(suiteNotepadPath(), `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  return { ok: true };
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 960,
    minHeight: 680,
    titleBarStyle: process.platform === "darwin" ? "hiddenInset" : "default",
    icon: path.join(__dirname, "../public/icon.ico"),
    backgroundColor: "#050806",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.setMenuBarVisibility(false);

  if (isDev) {
    mainWindow.loadURL("http://127.0.0.1:5174");
  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });
}

function buildMenu() {
  const template = [
    ...(process.platform === "darwin" ? [{ role: "appMenu" }] : []),
    { role: "fileMenu" },
    { role: "editMenu" },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { type: "separator" },
        { role: "togglefullscreen" },
        ...(isDev ? [{ type: "separator" }, { role: "toggleDevTools" }] : []),
      ],
    },
    { role: "windowMenu" },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function handleLaunchUri(uri) {
  try {
    const claims = parseLaunchUri(uri);
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
      mainWindow.webContents.send("forgefront:inbound-lab", claims);
    }
  } catch (err) {
    console.error("Terminal Forge inbound launch rejected:", err.message);
  }
}

function extractLaunchUri(argv) {
  return (argv || []).find((a) => typeof a === "string" && a.startsWith("terminalforge://"));
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", (_event, argv) => {
    const uri = extractLaunchUri(argv);
    if (uri) handleLaunchUri(uri);
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  if (process.defaultApp) {
    if (process.argv.length >= 2) {
      app.setAsDefaultProtocolClient("terminalforge", process.execPath, [
        path.resolve(process.argv[1]),
      ]);
    }
  } else {
    app.setAsDefaultProtocolClient("terminalforge");
  }

  ipcMain.handle("forgefront:complete-inbound", async (_event, payload) => {
    try {
      if (!payload?.launchId || !payload?.scenarioId || !payload?.checkId) {
        return { ok: false, message: "Incomplete lab payload." };
      }
      const { gradeInboundLab } = require("./inboundAnswerKeys.cjs");
      const grade = gradeInboundLab(payload);
      if (!grade.ok) {
        return { ok: false, message: grade.message };
      }
      const evidence = createLabEvidence({
        launchId: payload.launchId,
        scenarioId: payload.scenarioId,
        checkId: payload.checkId,
        detail: grade.detail,
        score: grade.score,
      });
      await postEvidence(evidence);
      return { ok: true, message: "Evidence returned to the subject app." };
    } catch (err) {
      return {
        ok: false,
        message: `Could not return evidence (${err.message}). Is the subject app running? This is not a fake pass.`,
      };
    }
  });

  ipcMain.handle("forgefront:read-suite-notepad", async () => readSuiteNotepadFile());
  ipcMain.handle("forgefront:write-suite-notepad", async (_event, snap) =>
    writeSuiteNotepadFile(snap),
  );

  app.whenReady().then(() => {
    buildMenu();
    createWindow();
    const uri = extractLaunchUri(process.argv);
    if (uri) {
      mainWindow.webContents.once("did-finish-load", () => handleLaunchUri(uri));
    }
    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on("open-url", (event, uri) => {
    event.preventDefault();
    if (app.isReady()) handleLaunchUri(uri);
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
}
