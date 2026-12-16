import { SUBJECT_TOTALS, TOTAL_SUBTOPICS } from "../data/subjectsData";

export const STORAGE_KEY = "placement_prep_tracker_v1";

export function makeItemKey(subject, topic, index) {
  return `${subject}::${topic}::${index}`;
}

export function makeTopicKey(subject, topic) {
  return `${subject}::${topic}`;
}

export function loadProgress() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (parsed && typeof parsed === "object") {
      return {
        done: parsed.done || {},
        rev: parsed.rev || {},
      };
    }
  } catch (e) {
    // Ignore invalid storage data and fall back to empty progress
  }
  return { done: {}, rev: {} };
}

export function saveProgress(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetAllProgress() {
  const empty = { done: {}, rev: {} };
  saveProgress(empty);
  return empty;
}

export function getProgressStats(state) {
  const perSubject = Object.fromEntries(SUBJECT_TOTALS.map(([name]) => [name, 0]));
  let done = 0;
  let rev = 0;

  Object.entries(state.done || {}).forEach(([key, val]) => {
    if (!val) return;
    done++;
    const subject = key.split("::")[0];
    if (Object.prototype.hasOwnProperty.call(perSubject, subject)) {
      perSubject[subject]++;
    }
  });

  Object.values(state.rev || {}).forEach((val) => {
    if (val) rev++;
  });

  const pct = TOTAL_SUBTOPICS ? Math.round((done / TOTAL_SUBTOPICS) * 100) : 0;

  return {
    total: TOTAL_SUBTOPICS,
    done,
    pending: Math.max(0, TOTAL_SUBTOPICS - done),
    rev,
    pct,
    perSubject,
  };
}

export function exportBackupJson(state) {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    state,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "prepforge-backup.json";
  a.click();
  URL.revokeObjectURL(url);
}

export async function importBackupFile(file) {
  const obj = JSON.parse(await file.text());
  const s = obj.state || obj;
  if (!s || typeof s.done !== "object" || typeof s.rev !== "object") {
    throw new Error("Invalid backup format");
  }
  const clean = { done: s.done, rev: s.rev };
  saveProgress(clean);
  return clean;
}
