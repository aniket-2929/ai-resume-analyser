
import React from "react";
import "./LandingPage.css";

export default function LandingPage({ onLogin, onSignup }) {
  const features = [
    {
      icon: "🎯",
      title: "Resume Match Score",
      description: "Get a match score from 0–100 based on your resume and job description."
    },
    {
      icon: "📊",
      title: "ATS Resume Quality",
      description: "Evaluate your resume across 8 ATS quality criteria with a detailed breakdown."
    },
    {
      icon: "🔍",
      title: "Matched & Missing Skills",
      description: "Identify the skills that match the job and the skills you still need."
    },
    {
      icon: "💼",
      title: "Hiring Chance",
      description: "Get an indicator of how well your resume aligns with the job requirements."
    },
    {
      icon: "💪",
      title: "Resume Strengths",
      description: "Understand the strongest parts of your resume."
    },
    {
      icon: "✨",
      title: "Improvement Suggestions",
      description: "Get practical suggestions to improve your resume."
    },
    {
      icon: "📋",
      title: "Detailed ATS Feedback",
      description: "Review ATS strengths, weaknesses, missing sections and suggestions."
    },
    {
      icon: "📥",
      title: "Downloadable Report",
      description: "Download your resume analysis report for future reference."
    }
  ];

  return (
    <div className="landing-page">
      <nav className="landing-navbar">
        <a href="#home" className="landing-logo">
          <span className="logo-icon">✦</span>
          ResumeAI
        </a>

        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
        </div>

        <div className="landing-nav-actions">
          <button className="nav-login" onClick={onLogin}>Login</button>
          <button className="nav-signup" onClick={onSignup}>Get Started</button>
        </div>
      </nav>

      <main>
        <section className="landing-hero" id="home">
          <div className="hero-content">
            <div className="hero-badge">
              ✨ AI-Powered Resume Analysis
            </div>

            <h1>
              Make Your Resume
              <span> Stand Out.</span>
            </h1>

            <p className="hero-description">
              Get valuable insights into your resume with AI.
              Check your job match score, improve ATS quality,
              and discover how to make your resume better.
            </p>

            <div className="hero-buttons">
              <button className="primary-cta" onClick={onSignup}>
                Analyze My Resume <span>→</span>
              </button>
              <button className="secondary-cta" onClick={onLogin}>
                Sign In
              </button>
            </div>

            <p className="hero-note">
              Upload your resume. Add a job description. Get your analysis.
            </p>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="resume-preview">
              <div className="preview-top">
                <div className="preview-icon">✦</div>
                <div>
                  <strong>Resume Analysis</strong>
                  <small>AI-powered insights</small>
                </div>
                <span className="preview-status">Completed</span>
              </div>

              <div className="preview-score">
                <div>
                  <small>Resume Match Score</small>
                  <h2>85<span>/100</span></h2>
                </div>
                <div className="score-circle">85%</div>
              </div>

              <div className="preview-divider"></div>
              <strong className="preview-heading">Skills Overview</strong>
              <div className="skill-row">
                <span>Java</span><span className="skill-match">Matched</span>
              </div>
              <div className="skill-row">
                <span>SQL</span><span className="skill-match">Matched</span>
              </div>
              <div className="skill-row">
                <span>React.js</span><span className="skill-missing">Missing</span>
              </div>
              <div className="preview-tip">
                ✨ AI suggestions can help improve your resume.
              </div>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-label">FEATURES</span>
            <h2>Everything You Need</h2>
            <p>
              Understand your resume better and improve its alignment
              with your target job.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-heading">
            <span className="section-label">SIMPLE PROCESS</span>
            <h2>How It Works</h2>
            <p>Get useful resume insights in three simple steps.</p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <h3>Upload Your Resume</h3>
              <p>Upload your PDF resume or paste your resume text.</p>
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <h3>Add Job Description</h3>
              <p>Provide the job description you want to target.</p>
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <h3>Get AI Analysis</h3>
              <p>Review your match score, ATS feedback and suggestions.</p>
            </div>
          </div>
        </section>

        <section className="landing-cta">
          <h2>Ready to Improve Your Resume?</h2>
          <p>Start analyzing your resume and discover areas for improvement.</p>
          <button className="primary-cta" onClick={onSignup}>
            Get Started Now <span>→</span>
          </button>
        </section>
      </main>

      <footer className="landing-footer">
        <a href="#home" className="landing-logo">
          <span className="logo-icon">✦</span>
          ResumeAI
        </a>
        <p>AI-powered insights to help you improve your resume.</p>
        <span>© 2026 ResumeAI. All rights reserved.</span>
      </footer>
    </div>
  );
}
