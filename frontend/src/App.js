
import "./Dashboard.css";
import "./Dashboard.overview.css";
import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Auth from "./Auth";
import LandingPage from "./LandingPage";
import "./App.css";
import "./LandingPage.css";

const BACKEND_URL = "http://localhost:5000";

// ATS Score Ring
function AtsRing({ score = 0 }) {
  const color =
    score >= 75 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";
  const r = 40;
  const circ = 2 * Math.PI * r;

  return (
    <svg width="100" height="100" viewBox="0 0 100 100">
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="#eeeaf5"
        strokeWidth="8"
      />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeDasharray={`${(score / 100) * circ} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
      <text
        x="50"
        y="46"
        textAnchor="middle"
        fill={color}
        style={{ fontSize: 20, fontWeight: 800 }}
      >
        {score}%
      </text>
      <text
        x="50"
        y="60"
        textAnchor="middle"
        fill="#77718a"
        style={{ fontSize: 8 }}
      >
        ATS
      </text>
    </svg>
  );
}

// ATS Breakdown Bar
function AtsBar({ label, score }) {
  const color =
    score >= 75 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";

  return (
    <div className="ats-bar-row">
      <div className="ats-bar-label-row">
        <span className="ats-bar-name">{label}</span>
        <span className="ats-bar-score" style={{ color }}>
          {score}%
        </span>
      </div>
      <div className="ats-bar-track">
        <div
          className="ats-bar-fill"
          style={{ width: `${score}%`, background: color }}
        />
      </div>
    </div>
  );
}

// Match Score Ring
function ScoreRing({ score = 0 }) {
  const color =
    score >= 75 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";
  const r = 52;
  const circ = 2 * Math.PI * r;

  return (
    <svg width="130" height="130" viewBox="0 0 130 130">
      <circle
        cx="65"
        cy="65"
        r={r}
        fill="none"
        stroke="#eeeaf5"
        strokeWidth="10"
      />
      <circle
        cx="65"
        cy="65"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeDasharray={`${(score / 100) * circ} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 65 65)"
      />
      <text
        x="65"
        y="60"
        textAnchor="middle"
        fill={color}
        style={{ fontSize: 26, fontWeight: 800 }}
      >
        {score}%
      </text>
      <text
        x="65"
        y="78"
        textAnchor="middle"
        fill="#77718a"
        style={{ fontSize: 10 }}
      >
        MATCH
      </text>
    </svg>
  );
}

// Skill Pill
function Pill({ text, type }) {
  return (
    <span
      className={`pill ${
        type === "matched" ? "pill-matched" : "pill-missing"
      }`}
    >
      {type === "matched" ? "✓" : "✗"} {text}
    </span>
  );
}

// Step Indicator
function Steps({ current }) {
  const steps = ["Upload Resume", "Job Description", "AI Analysis"];

  return (
    <div className="steps" role="list" aria-label="Progress steps">
      {steps.map((label, i) => {
        const state = i < current ? "done" : i === current ? "active" : "";

        return (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            <div className={`step ${state}`} role="listitem">
              <div className="step-num">
                {i < current ? "✓" : i + 1}
              </div>
              <span>{label}</span>
            </div>
            {i < steps.length - 1 && <div className="step-line" />}
          </div>
        );
      })}
    </div>
  );
}

// Stat Card
function StatCard({ value, title, description, icon }) {
  return (
    <div className="overview-stat-card">
      <div className="overview-stat-label">
        {icon} {title}
      </div>
      <div className="overview-stat-value">{value}</div>
      <div className="overview-stat-note">{description}</div>
    </div>
  );
}

// Main App
export default function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState("landing");
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");

  const [resumeFile, setResumeFile] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState(null);

  const [history, setHistory] = useState([]);
  const [historyView, setHistoryView] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef(null);

  // Authentication
  const handleAuth = (data) => {
    const authenticatedUser = data.user;

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(authenticatedUser));

    setToken(data.token);
    setUser(authenticatedUser);
    setAuthMode("dashboard");
    setActiveSection("overview");
  };

  // Logged-in user's name and avatar initial
  const userName =
    user?.name ||
    user?.fullName ||
    user?.full_name ||
    user?.username ||
    "";

  const userInitial = userName.trim().charAt(0).toUpperCase() || "U";

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken("");
    setUser(null);
    setResult(null);
    setResumeFile(null);
    setResumeText("");
    setJobDesc("");
    setHistory([]);
    setHistoryView(false);
    setActiveSection("overview");
    setAuthMode("landing");
  };

  const authHeaders = {
    Authorization: `Bearer ${token}`,
  };

  // Fetch logged-in user's analysis history
  const fetchHistory = async () => {
    setHistoryLoading(true);
    setHistoryError("");

    try {
      const { data } = await axios.get(
        `${BACKEND_URL}/api/history`,
        {
          headers: authHeaders,
        }
      );

      setHistory(Array.isArray(data) ? data : []);
    } catch (e) {
      setHistoryError(
        e.response?.data?.error ||
          e.message ||
          "Could not load history."
      );

      if (
        e.response?.status === 401 ||
        e.response?.status === 403
      ) {
        handleLogout();
      }
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchHistory();
    }
  }, [token]);

  // Open a previously saved report
  const openHistoryReport = (item) => {
    try {
      const savedResult =
        typeof item.result === "string"
          ? JSON.parse(item.result)
          : item.result;

      setResult(savedResult);
      setHistoryView(false);
      setActiveSection("history");
      setError("");
    } catch {
      setHistoryError("Could not open this saved report.");
    }
  };

  // Handle PDF upload
  const handleFileChange = (file) => {
    if (file && file.type === "application/pdf") {
      setResumeFile(file);
      setResumeText("");
      setError("");
    } else {
      setError("Please upload a PDF file only.");
    }
  };

  // Drag and drop
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (
      e.type === "dragenter" ||
      e.type === "dragover"
    ) {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (
      e.dataTransfer.files &&
      e.dataTransfer.files[0]
    ) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  // Analyse Resume
  const handleAnalyse = async () => {
    if (!resumeText && !resumeFile) {
      return setError(
        "Upload a PDF resume or paste resume text."
      );
    }

    if (!jobDesc.trim()) {
      return setError("Please paste a job description.");
    }

    setError("");
    setLoading(true);

    try {
      const formData = new FormData();

      if (resumeFile) {
        formData.append("resume", resumeFile);
      }

      formData.append("resumeText", resumeText);
      formData.append("jobDescription", jobDesc);

      const { data } = await axios.post(
        `${BACKEND_URL}/api/analyse`,
        formData,
        {
          headers: authHeaders,
        }
      );

      setResult(data);
      setHistoryView(false);
      setActiveSection("analysis");

      await fetchHistory();
    } catch (e) {
      setError(
        "Analysis failed: " +
          (e.response?.data?.error || e.message)
      );

      if (
        e.response?.status === 401 ||
        e.response?.status === 403
      ) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  // Download complete analysis report
  const downloadReport = () => {
    if (!result) return;

    const ats = result.ats || {};
    const breakdown = ats.breakdown || {};

    const reportText = `AI RESUME ANALYSIS REPORT

Match Score: ${result.matchScore}%
Hiring Chance: ${result.hiringChance}

Summary:
${result.summary}

Matched Skills:
${(result.matchedSkills || []).join(", ")}

Missing Skills:
${(result.missingSkills || []).join(", ")}

Strengths:
${(result.strengths || []).map((s) => "• " + s).join("\n")}

Improvements:
${(result.improvements || []).map((s) => "• " + s).join("\n")}

--- ATS RESUME QUALITY SCORE ---

ATS Score: ${ats.atsScore || "N/A"}%
Verdict: ${ats.atsVerdict || "N/A"}

Breakdown:
${Object.entries(breakdown)
  .map(([k, v]) => `  ${k}: ${v}%`)
  .join("\n")}

ATS Strengths:
${(ats.atsStrengths || []).map((s) => "• " + s).join("\n")}

ATS Weaknesses:
${(ats.atsWeaknesses || []).map((s) => "• " + s).join("\n")}

Missing Sections:
${(ats.missingSections || []).map((s) => "• " + s).join("\n")}

ATS Suggestions:
${(ats.atsSuggestions || []).map((s) => "• " + s).join("\n")}
`;

    const blob = new Blob([reportText], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "resume_analysis.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  // Safely extract match score from saved history
  const getMatchScore = (item) => {
    try {
      const data =
        typeof item.result === "string"
          ? JSON.parse(item.result)
          : item.result;

      return Number(
        data?.matchScore ??
          data?.match_score ??
          data?.score ??
          0
      );
    } catch {
      return 0;
    }
  };

  // Latest analysis score
  const latestMatchScore =
    history.length > 0
      ? getMatchScore(history[0])
      : 0;

  // Recent analysis records
  const recentAnalyses = history.slice(0, 5);

  // Progress indicator
  const currentStep = result
    ? 3
    : resumeFile || resumeText
      ? 2
      : 1;

  // Start a new analysis
  const handleNewAnalysis = () => {
    setActiveSection("analysis");
    setHistoryView(false);
    setResult(null);
    setResumeFile(null);
    setResumeText("");
    setJobDesc("");
    setError("");
  };

  // Open overview
  const handleOverview = () => {
    setActiveSection("overview");
    setHistoryView(false);
    setResult(null);
    setError("");
  };

  // Open history
  const handleHistory = () => {
    setActiveSection("history");
    setHistoryView(true);
    setResult(null);
    setError("");
    fetchHistory();
  };

  // Open report from history
  const handleOpenReport = (item) => {
    setActiveSection("history");
    setHistoryView(false);
    openHistoryReport(item);
  };

  // Topbar title
  const pageTitle = result
    ? "Analysis Report"
    : historyView
      ? "Analysis History"
      : activeSection === "overview"
        ? "Overview"
        : activeSection === "history"
          ? "Analysis History"
          : "New Analysis";

  // Landing and authentication
  if (!token || !user) {
    if (authMode === "landing") {
      return (
        <LandingPage
          onLogin={() => setAuthMode("login")}
          onSignup={() => setAuthMode("signup")}
        />
      );
    }

    return (
      <Auth
        onAuth={handleAuth}
        initialMode={authMode}
        onBack={() => setAuthMode("landing")}
      />
    );
  }

  // Dashboard
  return (
    <div
      className={`dashboard-app app ${
        darkMode ? "dashboard-dark" : ""
      }`}
    >
      <aside className="dashboard-sidebar">

        {/* Sidebar Branding */}
        <div className="sidebar-brand">
          <div className="sidebar-brand-text">
            <h2>ResumeAI</h2>
            <span>Resume Intelligence</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <button
          className={`sidebar-link ${
            activeSection === "overview" && !result
              ? "active"
              : ""
          }`}
          onClick={handleOverview}
        >
          <span>▦</span>
          Overview
        </button>

        <button
          className={`sidebar-link ${
            activeSection === "analysis" && !result
              ? "active"
              : ""
          }`}
          onClick={handleNewAnalysis}
        >
          <span>✧</span>
          New Analysis
        </button>

        <button
          className={`sidebar-link ${
            activeSection === "history" || historyView
              ? "active"
              : ""
          }`}
          onClick={handleHistory}
        >
          <span>◷</span>
          Analysis History
        </button>

        <div className="sidebar-bottom">

          <div className="sidebar-user">
            <div className="user-avatar">
              {userInitial}
            </div>

            <div className="sidebar-user-info">
              <strong>{userName || "User"}</strong>
              <span>Personal Account</span>
            </div>
          </div>

          <button
            className="sidebar-link"
            onClick={() => setDarkMode(!darkMode)}
          >
            <span>{darkMode ? "☀" : "☾"}</span>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          <button
            className="sidebar-link logout-link"
            onClick={handleLogout}
          >
            <span>↪</span>
            Logout
          </button>
        </div>
      </aside>

      <div className="dashboard-main">

        {/* Topbar */}
        <header className="dashboard-topbar">
          <div>
            <span className="topbar-breadcrumb">
              Workspace /
            </span>
            <strong>{pageTitle}</strong>
          </div>

          <div className="topbar-right">
            <span className="topbar-status">
              <span className="status-dot" />
              AI Analyzer
            </span>

            <div className="topbar-avatar">
              {userInitial}
            </div>
          </div>
        </header>

        <main className="container">

          {/* Overview Page */}
          {activeSection === "overview" &&
          !result &&
          !historyView ? (
            <section className="overview-page fade-in">

              <div className="overview-welcome">
                <div>
                  <div className="overview-eyebrow">
                    YOUR WORKSPACE
                  </div>

                  <h1>
                    Welcome back, {userName || "there"}!
                  </h1>

                  <p>
                    Here is a quick overview of your resume
                    analysis activity.
                  </p>
                </div>

                <button
                  className="btn-primary overview-cta"
                  onClick={handleNewAnalysis}
                >
                  + Start New Analysis
                </button>
              </div>

              {/* Two overview cards */}
              <div className="overview-stats">

                <StatCard
                  title="Total Analyses"
                  value={history.length}
                  description="Total number of completed resume analyses saved in your account."
                  icon="▦"
                />

                <StatCard
                  title="Latest Match Score"
                  value={
                    history.length > 0
                      ? `${latestMatchScore}%`
                      : "—"
                  }
                  description="How closely your latest resume matches its selected job description."
                  icon="◷"
                />

              </div>

              {/* Recent Analyses */}
              <div className="overview-recent">
                <div className="overview-section-header">
                  <div>
                    <h2>Recent Analyses</h2>
                    <p>Your latest saved resume reports</p>
                  </div>

                  <button
                    className="overview-view-all"
                    onClick={handleHistory}
                  >
                    View all history →
                  </button>
                </div>

                {historyLoading ? (
                  <div className="overview-empty">
                    Loading your recent analyses...
                  </div>
                ) : historyError ? (
                  <div className="error-box" role="alert">
                    {historyError}
                  </div>
                ) : recentAnalyses.length === 0 ? (
                  <div className="overview-empty">
                    <div className="overview-empty-icon">
                      📄
                    </div>

                    <h3>No analyses yet</h3>

                    <p>
                      Upload your resume and add a job description
                      to get your first AI-powered report.
                    </p>

                    <button
                      className="btn-primary"
                      onClick={handleNewAnalysis}
                    >
                      Analyse My Resume
                    </button>
                  </div>
                ) : (
                  <div className="overview-recent-list">
                    {recentAnalyses.map((item, index) => (
                      <div
                        className="overview-recent-item"
                        key={item.id || index}
                      >
                        <div className="recent-file-icon">
                          PDF
                        </div>

                        <div className="recent-file-info">
                          <h4>
                            {item.file_name ||
                              item.filename ||
                              `Resume Analysis #${item.id || index + 1}`}
                          </h4>

                          <p>
                            {item.created_at
                              ? new Date(
                                  item.created_at
                                ).toLocaleString()
                              : "Date unavailable"}
                          </p>
                        </div>

                        <div className="recent-score">
                          <strong>
                            {getMatchScore(item)}%
                          </strong>
                          <span>Resume Match Score</span>
                        </div>

                        <button
                          className="recent-view-btn"
                          onClick={() =>
                            handleOpenReport(item)
                          }
                        >
                          View Report
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

          ) : historyView ? (
            <section className="history-page fade-in">
              <div className="overview-section-header">
                <div>
                  <h1>Analysis History</h1>
                  <p>All your previously analysed resumes.</p>
                </div>

                <button
                  className="btn-primary"
                  onClick={handleNewAnalysis}
                >
                  + New Analysis
                </button>
              </div>

              {historyError && (
                <div className="error-box" role="alert">
                  ⚠️ {historyError}
                </div>
              )}

              {historyLoading ? (
                <div className="overview-empty">
                  <p>Loading your analysis history...</p>
                </div>
              ) : history.length === 0 ? (
                <div className="overview-empty">
                  <div className="overview-empty-icon">📄</div>
                  <h3>No analysis history found</h3>
                  <p>Your completed resume analyses will appear here.</p>
                  <button
                    className="btn-primary"
                    onClick={handleNewAnalysis}
                  >
                    Analyse Resume
                  </button>
                </div>
              ) : (
                <div className="overview-recent-list">
                  {history.map((item, index) => (
                    <div
                      className="overview-recent-item"
                      key={item.id || index}
                    >
                      <div className="recent-file-icon">PDF</div>

                      <div className="recent-file-info">
                        <h4>
                          {item.file_name ||
                            item.filename ||
                            `Resume Analysis ${index + 1}`}
                        </h4>

                        <p>
                          {item.created_at
                            ? new Date(item.created_at).toLocaleString()
                            : "Previously analysed"}
                        </p>
                      </div>

                      <div className="recent-score">
                        <strong>{getMatchScore(item)}%</strong>
                        <span>Match Score</span>
                      </div>

                      <button
                        className="recent-view-btn"
                        onClick={() => handleOpenReport(item)}
                      >
                        View Report
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ) : result ? (
            <section className="fade-in">
              <div className="card">
                <div className="result-hero">
                  <div className="score-wrap">
                    <ScoreRing score={result.matchScore || 0} />
                  </div>

                  <div className="result-meta">
                    <div className="hiring-badge">
                      {result.hiringChance || "Analysis"} Hiring Chance
                    </div>

                    <p className="result-summary">{result.summary}</p>

                    <div className="score-bar-wrap">
                      <div className="score-bar-label">
                        <span>Resume Match Score</span>
                        <strong>{result.matchScore || 0}%</strong>
                      </div>

                      <div className="score-bar-track">
                        <div
                          className="score-bar-fill"
                          style={{
                            width: `${result.matchScore || 0}%`
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="stats-row">
                <StatCard
                  title="Matched Skills"
                  value={(result.matchedSkills || []).length}
                  description="Skills matching the job"
                  icon="✓"
                />

                <StatCard
                  title="Missing Skills"
                  value={(result.missingSkills || []).length}
                  description="Skills to improve"
                  icon="!"
                />

                <StatCard
                  title="Strengths"
                  value={(result.strengths || []).length}
                  description="Identified resume strengths"
                  icon="✦"
                />
              </div>

              <div className="grid-2">
                <div className="card">
                  <div className="sec-label">
                    ✅ Matched Skills
                  </div>

                  {(result.matchedSkills || []).length ? (
                    result.matchedSkills.map((skill, index) => (
                      <Pill
                        key={index}
                        text={skill}
                        type="matched"
                      />
                    ))
                  ) : (
                    <p>No matched skills found.</p>
                  )}
                </div>

                <div className="card">
                  <div className="sec-label">
                    ❌ Missing Skills
                  </div>

                  {(result.missingSkills || []).length ? (
                    result.missingSkills.map((skill, index) => (
                      <Pill
                        key={index}
                        text={skill}
                        type="missing"
                      />
                    ))
                  ) : (
                    <p>No missing skills found.</p>
                  )}
                </div>

                <div className="card">
                  <div className="sec-label">
                    💪 Your Strengths
                  </div>

                  {(result.strengths || []).map((item, index) => (
                    <div className="list-item" key={index}>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="card">
                  <div className="sec-label">
                    🚀 Improvements
                  </div>

                  {(result.improvements || []).map((item, index) => (
                    <div className="list-item" key={index}>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {result.ats && (
                <>
                  <div className="ats-section-divider">
                    <span className="ats-section-label">
                      🤖 ATS Resume Quality Score
                    </span>
                    <span className="ats-section-sub">
                      Detailed resume quality evaluation
                    </span>
                  </div>

                  <div className="card ats-hero-card">
                    <div className="ats-hero">
                      <div className="ats-ring-wrap">
                        <AtsRing
                          score={result.ats.atsScore || 0}
                        />

                        <div className="ats-verdict-badge">
                          {result.ats.atsVerdict}
                        </div>
                      </div>

                      <div className="ats-breakdown">
                        <div className="ats-breakdown-title">
                          Score Breakdown
                        </div>

                        {Object.entries(
                          result.ats.breakdown || {}
                        ).map(([key, value]) => (
                          <AtsBar
                            key={key}
                            label={key}
                            score={value}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="card">
                      <div className="sec-label">
                        ✨ ATS Strengths
                      </div>

                      {(result.ats.atsStrengths || []).map(
                        (item, index) => (
                          <div className="list-item" key={index}>
                            <span>{item}</span>
                          </div>
                        )
                      )}
                    </div>

                    <div className="card">
                      <div className="sec-label">
                        ⚠️ ATS Weaknesses
                      </div>

                      {(result.ats.atsWeaknesses || []).map(
                        (item, index) => (
                          <div className="list-item" key={index}>
                            <span>{item}</span>
                          </div>
                        )
                      )}
                    </div>

                    <div className="card">
                      <div className="sec-label">
                        📌 Missing Sections
                      </div>

                      {(result.ats.missingSections || []).map(
                        (item, index) => (
                          <Pill
                            key={index}
                            text={item}
                            type="missing"
                          />
                        )
                      )}
                    </div>

                    <div className="card">
                      <div className="sec-label">
                        💡 ATS Improvement Tips
                      </div>

                      {(result.ats.atsSuggestions || []).map(
                        (item, index) => (
                          <div className="list-item" key={index}>
                            <span>{item}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </>
              )}

              <div className="action-row">
                <button
                  className="btn-primary"
                  onClick={downloadReport}
                >
                  📥 Download Report
                </button>

                <button
                  className="btn-secondary"
                  onClick={handleNewAnalysis}
                >
                  + New Analysis
                </button>
              </div>
            </section>
          ) : (
            <section className="fade-in">
              <div className="overview-welcome">
                <div>
                  <span className="overview-eyebrow">
                    RESUME ANALYSER
                  </span>
                  <h1>Analyse Your Resume</h1>
                  <p>
                    Upload your resume and add the job description to
                    receive your AI-powered analysis.
                  </p>
                </div>
              </div>

              <Steps current={currentStep} />

              <div className="card">
                <div className="card-header">
                  <div className="card-icon purple">📄</div>
                  <div>
                    <div className="card-title">Your Resume</div>
                    <div className="card-subtitle">
                      Upload a PDF or paste your resume text
                    </div>
                  </div>
                </div>

                <div
                  className={`dropzone${dragActive ? " active" : ""}${resumeFile ? " has-file" : ""}`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={(e) =>
                      handleFileChange(e.target.files[0])
                    }
                    style={{ display: "none" }}
                  />

                  {resumeFile ? (
                    <div className="file-info">
                      <span>📄</span>

                      <div className="file-details">
                        <div className="file-name">
                          {resumeFile.name}
                        </div>

                        <div className="file-size">
                          {(resumeFile.size / 1024).toFixed(1)} KB
                        </div>
                      </div>

                      <button
                        className="remove-file"
                        onClick={(e) => {
                          e.stopPropagation();
                          setResumeFile(null);
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="upload-icon-wrap">📤</div>

                      <div className="upload-text">
                        Drop your PDF here or click to browse
                      </div>

                      <div className="upload-hint">
                        PDF only • Max 5MB
                      </div>
                    </>
                  )}
                </div>

                <div className="divider">
                  OR PASTE RESUME TEXT
                </div>

                <textarea
                  placeholder="Paste your resume text here..."
                  value={resumeText}
                  onChange={(e) => {
                    setResumeText(e.target.value);

                    if (e.target.value.trim()) {
                      setResumeFile(null);
                    }
                  }}
                  disabled={!!resumeFile}
                />
              </div>

              <div className="card">
                <div className="card-header">
                  <div className="card-icon cyan">💼</div>
                  <div>
                    <div className="card-title">
                      Job Description
                    </div>

                    <div className="card-subtitle">
                      Paste the job description you are applying for
                    </div>
                  </div>
                </div>

                <textarea
                  placeholder="Paste the full job description here..."
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  style={{ minHeight: 180 }}
                />
              </div>

              {error && (
                <div className="error-box" role="alert">
                  ⚠️ {error}
                </div>
              )}

              <button
                className="btn-primary"
                onClick={handleAnalyse}
                disabled={loading}
              >
                {loading
                  ? "Analysing..."
                  : "🔍 Analyse My Resume"}
              </button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
