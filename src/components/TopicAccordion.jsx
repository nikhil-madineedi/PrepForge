import { getDifficulty } from "../data/subjectsData";

export default function TopicAccordion({
  subjectName,
  topicName,
  totalSubtopics,
  doneCount,
  matches,
  isOpen,
  onToggleTopic,
  onToggleDone,
  onToggleRevision,
}) {
  return (
    <div className={`topic ${isOpen ? "open" : ""}`}>
      <button
        type="button"
        className="topic-head"
        aria-expanded={isOpen}
        onClick={onToggleTopic}
      >
        <span className="chev" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </span>
        <span className="topic-title">{topicName}</span>
        <span className={`topic-meta num ${doneCount === totalSubtopics ? "complete" : ""}`}>
          {doneCount}/{totalSubtopics}
        </span>
      </button>

      {isOpen && (
        <div className="items">
          {matches.map((item) => {
            const level = getDifficulty(subjectName, item.sub);
            return (
              <div className={`subtopic ${item.isDone ? "done" : ""}`} key={item.key}>
                <label className="subtopic-label">
                  <input
                    type="checkbox"
                    checked={item.isDone}
                    onChange={(e) => onToggleDone(item.key, e.target.checked)}
                  />
                  <span>{item.sub}</span>
                </label>
                {level && <span className={`level ${level.toLowerCase()}`}>{level}</span>}
                <button
                  type="button"
                  className={`rev ${item.isRev ? "active" : ""}`}
                  title="Flag for revision"
                  onClick={() => onToggleRevision(item.key)}
                >
                  {item.isRev ? "Needs revision" : "Revise"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
