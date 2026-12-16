import { Link } from "react-router-dom";
import { trackEvent } from "../utils/analytics";

export default function WarningSection() {
  return (
    <section className="section" id="local-storage-warning">
      <div className="container">
        <div className="warning-box" role="alert" aria-labelledby="warningHeading">
          <div className="warning-badge">Important Notice</div>
          <h2 id="warningHeading">Important: Please Read Before Using PrepForge</h2>
          <p className="warning-lead">Your progress is saved ONLY in your browser.</p>
          <ul className="warning-list">
            <li>PrepForge currently has no backend or database.</li>
            <li>All progress is stored locally in your browser using Local Storage.</li>
            <li>No account or login system is available.</li>
            <li>Your progress does not automatically sync across devices or browsers.</li>
            <li>Clearing browser data or Local Storage may erase your saved progress.</li>
            <li>Opening the website on another device will not automatically restore your progress.</li>
            <li>Each person using the website has their own separate progress on their browser.</li>
          </ul>
          <div className="warning-backup">
            <strong>Please export your progress regularly and store your backup JSON file somewhere safe.</strong>
            You can back up or restore your progress across all subjects anytime on the{" "}
            <Link
              className="warning-link"
              to="/backup"
              onClick={() =>
                trackEvent("cta_click", {
                  cta_label: "Export & Import page →",
                  cta_location: "warning_box",
                })
              }
            >
              Export &amp; Import page →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
