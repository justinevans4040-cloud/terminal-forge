/** Same suite notepad contract as ForgeFront subject apps (AppData + localStorage). */

export const SUITE_NOTEPAD_LS_KEY = "forgefront:suite:notepad";
export const SUITE_NOTEPAD_MAX = 24000;

function parseSnap(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.text === "string") {
      return {
        text: parsed.text.slice(0, SUITE_NOTEPAD_MAX),
        updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
      };
    }
  } catch {
    /* ignore */
  }
  return null;
}

export async function loadSuiteNotepad() {
  const bridge = window.forgefront?.readSuiteNotepad;
  if (bridge) {
    try {
      const fromDisk = await bridge();
      if (fromDisk && typeof fromDisk.text === "string") {
        return {
          text: fromDisk.text.slice(0, SUITE_NOTEPAD_MAX),
          updatedAt: typeof fromDisk.updatedAt === "number" ? fromDisk.updatedAt : Date.now(),
        };
      }
    } catch {
      /* fall through */
    }
  }
  if (typeof localStorage !== "undefined") {
    const local = parseSnap(localStorage.getItem(SUITE_NOTEPAD_LS_KEY));
    if (local) return local;
  }
  return { text: "", updatedAt: 0 };
}

export async function saveSuiteNotepad(text) {
  const snap = {
    text: String(text ?? "").slice(0, SUITE_NOTEPAD_MAX),
    updatedAt: Date.now(),
  };
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(SUITE_NOTEPAD_LS_KEY, JSON.stringify(snap));
  }
  const bridge = window.forgefront?.writeSuiteNotepad;
  if (bridge) {
    try {
      await bridge(snap);
    } catch {
      /* local copy still saved */
    }
  }
  return snap;
}
