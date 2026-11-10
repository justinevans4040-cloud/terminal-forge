const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("forgefrontInbound", {
  onLaunch: (handler) => {
    const listener = (_event, claims) => handler(claims);
    ipcRenderer.on("forgefront:inbound-lab", listener);
    return () => ipcRenderer.removeListener("forgefront:inbound-lab", listener);
  },
  completeLab: (payload) => ipcRenderer.invoke("forgefront:complete-inbound", payload),
});

contextBridge.exposeInMainWorld("forgefront", {
  readSuiteNotepad: () => ipcRenderer.invoke("forgefront:read-suite-notepad"),
  writeSuiteNotepad: (snap) => ipcRenderer.invoke("forgefront:write-suite-notepad", snap),
});
