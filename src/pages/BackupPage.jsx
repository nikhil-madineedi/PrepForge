import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import { SUBJECT_TOTALS } from "../data/subjectsData";
import { trackEvent } from "../utils/analytics";
import {
  exportBackupJson,
  getProgressStats,
  importBackupFile,
  loadProgress,
  resetAllProgress,
} from "../utils/storage";

export default function BackupPage() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [dragOver, setDragOver] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const fileInputRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.title = "PrepForge — Export & Import Progress";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  function showToast(msg) {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(""), 2400);
  }

  const stats = getProgressStats(progress);

  function handleExport() {
    exportBackupJson(progress);
    trackEvent("backup_export", {
      backup_type: "export",
      page_location: window.location.href,
    });
    showToast("Backup downloaded");
  }

  async function handleFile(file) {
    if (!file) return;
    try {
      const restored = await importBackupFile(file);
      setProgress(restored);
      trackEvent("backup_import", {
        backup_type: "import",
        page_location: window.location.href,
      });
      showToast("Backup restored across all subjects");
    } catch (err) {
      alert("That file doesn't look like a valid PrepForge backup JSON.");
    }
  }

  function handleReset() {
    if (window.confirm("Reset all completed and revision marks across all subjects?")) {
      const empty = resetAllProgress();
      setProgress(empty);
      trackEvent("progress_reset", { tracker_name: "All Subjects" });
      showToast("All progress reset");
    }
  }

  return (
    <div className="subpage-wrap">
      <Navbar />
      <main className="shell">
        <div className="page-head">
          <div className="eyebrow">Backup &amp; Restore</div>
          <h1>Export &amp; Import Progress</h1>
          <p>
            Back up your entire PrepForge progress across all 9 subjects into a single JSON file, or restore a saved backup anytime.
          </p>
        </div>

        <section className="card" aria-label="Saved progress overview">
          <div className="summary-top">
            <div className="summary-title num">
              {stats.done} of {stats.total} subtopics completed
            </div>
            <div className="summary-pct num">{stats.pct}%</div>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${stats.pct}%` }} />
          </div>
          <div className="pills">
            <div className="pill done num">
              <strong>{stats.done}</strong> <span>Completed</span>
            </div>
            <div className="pill num">
              <strong>{stats.pending}</strong> <span>Remaining</span>
            </div>
            <div className="pill rev num">
              <strong>{stats.rev}</strong> <span>Needs revision</span>
            </div>
          </div>
          <div className="subject-breakdown">
            {SUBJECT_TOTALS.map(([name, total]) => (
              <div className="sub-chip" key={name}>
                <span className="sub-chip-name">{name}</span>
                <span className="sub-chip-val num">
                  {stats.perSubject[name] || 0}/{total}
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className="backup-grid">
          <section className="card">
            <div>
              <h2>Export All Progress</h2>
              <p className="card-sub">
                Download one <code>prepforge-backup.json</code> file containing every completed topic and revision mark saved in this browser. Store it safely on Google Drive, email, or your computer.
              </p>
            </div>
            <div>
              <button type="button" className="btn-primary" onClick={handleExport}>
                Download Backup (.json)
              </button>
            </div>
          </section>

          <section className="card">
            <div>
              <h2>Import Backup</h2>
              <p className="card-sub">
                Moving to a new browser or device? Select or drop a saved PrepForge JSON backup file below to restore your progress across all subjects.
              </p>
            </div>
            <div
              className={`dropzone ${dragOver ? "dragover" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={async (e) => {
                e.preventDefault();
                setDragOver(false);
                await handleFile(e.dataTransfer.files[0]);
              }}
            >
              <p>
                Drag &amp; drop your <code>.json</code> backup file here, or browse to select it.
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => fileInputRef.current?.click()}
              >
                Choose Backup File
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                hidden
                onChange={async (e) => {
                  await handleFile(e.target.files[0]);
                  e.target.value = "";
                }}
              />
            </div>
          </section>
        </div>

        <section className="card reset-card">
          <div>
            <h3>Reset All Progress</h3>
            <p>Clear all completed checkboxes and revision flags stored in this browser. Export a backup first if you may want them back.</p>
          </div>
          <button type="button" className="btn-danger" onClick={handleReset}>
            Reset Progress
          </button>
        </section>

        <div className="footer-note">
          <span>
            <strong>Reminder:</strong> PrepForge stores your progress locally in your browser using Local Storage. Export your JSON backup regularly so you never lose your progress.
          </span>
        </div>
      </main>

      <div className={`toast ${toastMsg ? "show" : ""}`}>{toastMsg}</div>
    </div>
  );
}
