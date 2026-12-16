import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import TopicAccordion from "../components/TopicAccordion";
import { getSubjectTopics } from "../data/subjectsData";
import { trackEvent } from "../utils/analytics";
import { loadProgress, makeItemKey, makeTopicKey, saveProgress } from "../utils/storage";

const FILTER_LABELS = {
  all: "All",
  pending: "Pending",
  completed: "Completed",
  revision: "Needs Revision",
};

export default function SubjectTrackerPage({ subjectName }) {
  const topics = useMemo(() => getSubjectTopics(subjectName), [subjectName]);
  const [progress, setProgress] = useState(() => loadProgress());
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [openTopics, setOpenTopics] = useState(() => new Set());
  const searchTimerRef = useRef(null);

  useEffect(() => {
    document.title = `PrepForge — ${subjectName}`;
    window.scrollTo({ top: 0, behavior: "instant" });
    trackEvent("tracker_open", {
      tracker_name: subjectName,
      page_location: window.location.href,
    });
  }, [subjectName]);

  useEffect(() => {
    return () => clearTimeout(searchTimerRef.current);
  }, []);

  const query = search.trim().toLowerCase();

  let secTotal = 0;
  let secDone = 0;

  const visibleTopics = [];
  topics.forEach(([topicName, subtopics]) => {
    secTotal += subtopics.length;
    let doneCount = 0;
    const matches = [];

    subtopics.forEach((sub, idx) => {
      const key = makeItemKey(subjectName, topicName, idx);
      const isDone = Boolean(progress.done[key]);
      const isRev = Boolean(progress.rev[key]);
      if (isDone) {
        secDone++;
        doneCount++;
      }

      const matchesQuery =
        !query || `${subjectName} ${topicName} ${sub}`.toLowerCase().includes(query);
      const matchesStatus =
        filter === "all" ||
        (filter === "pending" && !isDone) ||
        (filter === "completed" && isDone) ||
        (filter === "revision" && isRev);

      if (matchesQuery && matchesStatus) {
        matches.push({ sub, key, isDone, isRev });
      }
    });

    if (matches.length > 0) {
      const tKey = makeTopicKey(subjectName, topicName);
      const isOpen = query.length > 0 || openTopics.has(tKey);
      visibleTopics.push({
        topicName,
        tKey,
        totalSubtopics: subtopics.length,
        doneCount,
        matches,
        isOpen,
      });
    }
  });

  const allVisibleOpen =
    visibleTopics.length > 0 && visibleTopics.every((t) => t.isOpen);
  const progressPct = secTotal ? (secDone / secTotal) * 100 : 0;

  function handleToggleDone(itemKey, checked) {
    setProgress((prev) => {
      const nextDone = { ...prev.done };
      if (checked) nextDone[itemKey] = true;
      else delete nextDone[itemKey];
      const nextState = { ...prev, done: nextDone };
      saveProgress(nextState);
      return nextState;
    });

    const parts = itemKey.split("::");
    trackEvent("topic_progress", {
      subject_name: parts[0] || subjectName,
      topic_name: parts[1] || "",
      action: checked ? "completed" : "unchecked",
    });
  }

  function handleToggleRevision(itemKey) {
    setProgress((prev) => {
      const nextRev = { ...prev.rev };
      const isFlagged = !nextRev[itemKey];
      if (isFlagged) nextRev[itemKey] = true;
      else delete nextRev[itemKey];
      const nextState = { ...prev, rev: nextRev };
      saveProgress(nextState);

      const parts = itemKey.split("::");
      trackEvent("topic_revision", {
        subject_name: parts[0] || subjectName,
        topic_name: parts[1] || "",
        action: isFlagged ? "flagged" : "unflagged",
      });

      return nextState;
    });
  }

  function handleToggleTopic(tKey, topicName) {
    const isNowOpen = !openTopics.has(tKey);
    setOpenTopics((prev) => {
      const next = new Set(prev);
      if (isNowOpen) next.add(tKey);
      else next.delete(tKey);
      return next;
    });

    trackEvent("topic_toggle", {
      tracker_name: subjectName,
      topic_name: topicName,
      action: isNowOpen ? "expanded" : "collapsed",
    });
  }

  function handleExpandAll() {
    if (!visibleTopics.length) return;
    const shouldOpen = !allVisibleOpen;
    setOpenTopics((prev) => {
      const next = new Set(prev);
      visibleTopics.forEach((t) => {
        if (shouldOpen) next.add(t.tKey);
        else next.delete(t.tKey);
      });
      return next;
    });

    trackEvent("tracker_expand_all", {
      tracker_name: subjectName,
      action: shouldOpen ? "expand_all" : "collapse_all",
    });
  }

  function handleSearchChange(val) {
    setSearch(val);
    clearTimeout(searchTimerRef.current);
    if (val.trim().length > 0) {
      searchTimerRef.current = setTimeout(() => {
        trackEvent("tracker_search", { tracker_name: subjectName });
      }, 600);
    }
  }

  function handleFilterChange(val) {
    setFilter(val);
    trackEvent("tracker_filter", {
      tracker_name: subjectName,
      filter_type: FILTER_LABELS[val] || val,
    });
  }

  return (
    <div className="subpage-wrap">
      <Navbar />
      <main className="shell">
        <div className="page-head">
          <div className="eyebrow">Subject Tracker</div>
          <h1>{subjectName}</h1>
          <p>Check off topics as you understand and practice them, and flag anything you want to revise.</p>
        </div>

        <div className="toolbar">
          <div className="search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              placeholder="Search topics or subtopics..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>

          <select
            aria-label="Filter by status"
            value={filter}
            onChange={(e) => handleFilterChange(e.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="pending">Remaining</option>
            <option value="completed">Completed</option>
            <option value="revision">Needs revision</option>
          </select>

          <button type="button" className="btn" onClick={handleExpandAll}>
            {allVisibleOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>

        {visibleTopics.length > 0 ? (
          <section className="tracker-card">
            <div className="tracker-card-head">
              <div className="tracker-card-top">
                <h2>{subjectName}</h2>
                <span className="count num">
                  {secDone}/{secTotal} completed
                </span>
              </div>
              <div className="bar">
                <i style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            {visibleTopics.map((topic) => (
              <TopicAccordion
                key={topic.tKey}
                subjectName={subjectName}
                topicName={topic.topicName}
                totalSubtopics={topic.totalSubtopics}
                doneCount={topic.doneCount}
                matches={topic.matches}
                isOpen={topic.isOpen}
                onToggleTopic={() => handleToggleTopic(topic.tKey, topic.topicName)}
                onToggleDone={handleToggleDone}
                onToggleRevision={handleToggleRevision}
              />
            ))}
          </section>
        ) : (
          <div className="empty">
            No matching topics found. Try clearing your search or changing the filter.
          </div>
        )}

        <div className="footer-note">
          <span>Your progress is saved only in this browser. Back up or restore all subjects anytime.</span>
          <Link
            className="footer-back"
            to="/backup"
            onClick={() =>
              trackEvent("nav_click", {
                link_label: "Export / Import Backup →",
                link_location: "footer",
              })
            }
          >
            Export / Import Backup →
          </Link>
        </div>
      </main>
    </div>
  );
}
