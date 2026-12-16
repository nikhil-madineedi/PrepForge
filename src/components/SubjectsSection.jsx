import { Link } from "react-router-dom";
import { SUBJECT_ROUTES } from "../data/subjectsData";
import { trackEvent } from "../utils/analytics";

function openTrackerClick(subjectName) {
  trackEvent("cta_click", {
    cta_label: subjectName,
    cta_location: "subjects_section",
  });
}

export default function SubjectsSection() {
  return (
    <section className="section" id="subjects">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Subjects</p>
          <h2 className="section-title">Everything you need to prepare.</h2>
          <p className="section-desc">Explore the different areas of placement preparation and follow a structured learning path.</p>
        </div>

        {/* Group 1: Aptitude */}
        <div className="group-block">
          <div className="group-head">
            <h3>Aptitude</h3>
            <p>Build numerical problem-solving skills required for placement assessments.</p>
          </div>
          <div className="cards-grid">
            <article className="card">
              <div>
                <h4>Quantitative Aptitude</h4>
                <p className="card-sub">21 topics covering number systems, percentages, time and work, speed and distance, P&amp;C, probability, algebra, geometry and more.</p>
              </div>
              <Link
                className="tracker-btn"
                to={SUBJECT_ROUTES["Quantitative Aptitude"]}
                onClick={() => openTrackerClick("Quantitative Aptitude")}
              >
                Open Tracker →
              </Link>
            </article>

            <article className="card">
              <div>
                <h4>Data Interpretation</h4>
                <p className="card-sub">9 topics covering tables, bar graphs, line graphs, pie charts, caselets, mixed graphs, data analysis and logical DI.</p>
              </div>
              <Link
                className="tracker-btn"
                to={SUBJECT_ROUTES["Data Interpretation"]}
                onClick={() => openTrackerClick("Data Interpretation")}
              >
                Open Tracker →
              </Link>
            </article>
          </div>
        </div>

        {/* Group 2: Reasoning */}
        <div className="group-block">
          <div className="group-head">
            <h3>Reasoning</h3>
            <p>Improve analytical thinking, logical reasoning and problem-solving ability.</p>
          </div>
          <div className="cards-grid single">
            <article className="card card-row">
              <div>
                <h4>Logical Reasoning</h4>
                <p className="card-sub">17 topics including series, coding-decoding, blood relations, seating arrangements, puzzles, syllogisms, critical reasoning and non-verbal reasoning.</p>
              </div>
              <Link
                className="tracker-btn"
                to={SUBJECT_ROUTES["Logical Reasoning"]}
                onClick={() => openTrackerClick("Logical Reasoning")}
              >
                Open Tracker →
              </Link>
            </article>
          </div>
        </div>

        {/* Group 3: Verbal Ability */}
        <div className="group-block">
          <div className="group-head">
            <h3>Verbal Ability</h3>
            <p>Strengthen English language skills, comprehension, grammar and communication.</p>
          </div>
          <div className="cards-grid single">
            <article className="card card-row">
              <div>
                <h4>Verbal Ability</h4>
                <p className="card-sub">8 topics covering grammar fundamentals, sentence structure, error spotting, vocabulary, reading comprehension, para jumbles and critical reasoning.</p>
              </div>
              <Link
                className="tracker-btn"
                to={SUBJECT_ROUTES["Verbal Ability"]}
                onClick={() => openTrackerClick("Verbal Ability")}
              >
                Open Tracker →
              </Link>
            </article>
          </div>
        </div>

        {/* Group 4: Core Computer Science Subjects */}
        <div className="group-block">
          <div className="group-head">
            <h3>Core Computer Science Subjects</h3>
            <p>Understand the fundamental computer science concepts frequently asked in technical interviews and placement examinations.</p>
          </div>
          <div className="cards-grid">
            <article className="card">
              <div>
                <h4>Operating Systems (OS)</h4>
                <ul className="topic-list">
                  <li>Processes and Threads</li>
                  <li>CPU Scheduling</li>
                  <li>Process Synchronization</li>
                  <li>Deadlocks</li>
                  <li>Memory Management</li>
                  <li>Virtual Memory</li>
                  <li>File Systems</li>
                  <li>Disk Scheduling</li>
                  <li>IPC</li>
                  <li>System Calls</li>
                  <li>Swapping and Memory Allocation</li>
                </ul>
              </div>
              <Link
                className="tracker-btn"
                to={SUBJECT_ROUTES["Operating Systems"]}
                onClick={() => openTrackerClick("Operating Systems")}
              >
                Open OS Tracker →
              </Link>
            </article>

            <article className="card">
              <div>
                <h4>Computer Networks (CN)</h4>
                <ul className="topic-list">
                  <li>OSI and TCP/IP Models</li>
                  <li>IP Addressing and Subnetting</li>
                  <li>TCP and UDP</li>
                  <li>Routing</li>
                  <li>Network Protocols</li>
                  <li>Error Detection</li>
                  <li>Flow Control</li>
                  <li>Congestion Control</li>
                  <li>Sliding Window Protocols</li>
                  <li>NAT</li>
                  <li>MAC Address Resolution</li>
                  <li>Network Security</li>
                </ul>
              </div>
              <Link
                className="tracker-btn"
                to={SUBJECT_ROUTES["Computer Networks"]}
                onClick={() => openTrackerClick("Computer Networks")}
              >
                Open CN Tracker →
              </Link>
            </article>

            <article className="card">
              <div>
                <h4>Database Management Systems (DBMS)</h4>
                <ul className="topic-list">
                  <li>DBMS Fundamentals</li>
                  <li>ER and Relational Models</li>
                  <li>Relational Algebra and Calculus</li>
                  <li>Functional Dependencies</li>
                  <li>Normalization</li>
                  <li>Transactions and ACID</li>
                  <li>Concurrency Control</li>
                  <li>Serializability</li>
                  <li>Deadlocks and Recovery</li>
                  <li>Indexing and B+ Trees</li>
                  <li>Query Processing and Optimization</li>
                  <li>Distributed DBMS</li>
                  <li>NoSQL</li>
                </ul>
              </div>
              <Link
                className="tracker-btn"
                to={SUBJECT_ROUTES["DBMS"]}
                onClick={() => openTrackerClick("DBMS")}
              >
                Open DBMS Tracker →
              </Link>
            </article>

            <article className="card">
              <div>
                <h4>SQL</h4>
                <ul className="topic-list">
                  <li>SQL Fundamentals</li>
                  <li>DDL and DML</li>
                  <li>Filtering and Sorting</li>
                  <li>Aggregate Functions</li>
                  <li>Joins</li>
                  <li>Subqueries</li>
                  <li>Set Operations</li>
                  <li>CTEs</li>
                  <li>Window Functions</li>
                  <li>Views and Indexes</li>
                  <li>Transactions</li>
                  <li>String and Date Functions</li>
                  <li>Query Optimization</li>
                </ul>
              </div>
              <Link
                className="tracker-btn"
                to={SUBJECT_ROUTES["SQL"]}
                onClick={() => openTrackerClick("SQL")}
              >
                Open SQL Tracker →
              </Link>
            </article>
          </div>
        </div>

        {/* Group 5: Additional Placement Skills */}
        <div className="group-block">
          <div className="group-head">
            <h3>Additional Placement Skills</h3>
            <p>Develop additional skills that support your overall placement preparation.</p>
          </div>
          <div className="cards-grid single">
            <article className="card card-row">
              <div>
                <h4>Additional Placement Skills</h4>
                <p className="card-sub">9 topics including computer fundamentals, communication skills, situational judgement, timed assessments, mock tests and HR interview basics.</p>
              </div>
              <Link
                className="tracker-btn"
                to={SUBJECT_ROUTES["Additional Placement Skills"]}
                onClick={() => openTrackerClick("Additional Placement Skills")}
              >
                Open Tracker →
              </Link>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
