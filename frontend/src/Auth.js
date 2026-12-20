
import { useState } from "react";
import axios from "axios";

const BACKEND_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://ai-resume-analyser-tg33.onrender.com";

export default function Auth({
  onAuth,
  initialMode = "login",
  onBack
}) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (mode === "signup" && password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setLoading(true);

    try {
      const endpoint = mode === "login" ? "login" : "signup";

      const payload =
        mode === "login"
          ? {
              email: email.trim().toLowerCase(),
              password
            }
          : {
              name: name.trim(),
              email: email.trim().toLowerCase(),
              password
            };

      const response = await axios.post(
        `${BACKEND_URL}/api/auth/${endpoint}`,
        payload,
        {
          headers: {
            "Content-Type": "application/json"
          },
          timeout: 30000
        }
      );

      const data = response.data?.data || response.data;

      if (!data?.token || !data?.user) {
        console.error("Invalid authentication response:", response.data);
        setError(
          "Authentication response is incomplete. Please try again."
        );
        return;
      }

      onAuth(data);

    } catch (err) {
      console.error("Authentication error:", err);

      if (err.response) {
        setError(
          err.response.data?.error ||
          err.response.data?.message ||
          "Login failed. Please check your details."
        );
      } else if (err.code === "ECONNABORTED") {
        setError("Request timed out. Please try again.");
      } else {
        setError(
          "Unable to connect to the server. Please check your connection and try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setPassword("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f7ff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "430px",
          background: "#ffffff",
          padding: "38px",
          borderRadius: "20px",
          boxShadow: "0 15px 45px rgba(91, 65, 190, 0.10)",
          border: "1px solid #eeeaff"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              margin: "0 auto 16px",
              borderRadius: "15px",
              background: "linear-gradient(135deg, #7655e8, #a78bfa)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "25px"
            }}
          >
            🎯
          </div>

          <h1
            style={{
              margin: "0 0 9px",
              color: "#211b3a",
              fontSize: "27px"
            }}
          >
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h1>

          <p style={{ color: "#77718b", fontSize: "14px", margin: 0 }}>
            {mode === "login"
              ? "Sign in to continue to ResumeAI"
              : "Create your account to get started"}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <div style={{ marginBottom: "18px" }}>
              <label style={labelStyle}>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={inputStyle}
              />
            </div>
          )}

          <div style={{ marginBottom: "18px" }}>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Password</label>

            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={mode === "signup" ? 8 : undefined}
                style={{
                  ...inputStyle,
                  paddingRight: "75px"
                }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  border: "none",
                  background: "transparent",
                  color: "#7655e8",
                  cursor: "pointer",
                  fontWeight: 600
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {mode === "signup" && (
              <p
                style={{
                  color: "#9992aa",
                  fontSize: "12px",
                  marginTop: "7px"
                }}
              >
                Password must contain at least 8 characters.
              </p>
            )}
          </div>

          {error && (
            <div
              role="alert"
              style={{
                background: "#fff1f2",
                color: "#be123c",
                padding: "11px 13px",
                borderRadius: "9px",
                fontSize: "13px",
                marginBottom: "17px"
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background: loading
                ? "#a99ae8"
                : "linear-gradient(135deg, #7655e8, #9675f5)",
              color: "#fff",
              fontSize: "15px",
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer"
            }}
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign In"
                : "Create Account"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            color: "#77718b",
            fontSize: "14px",
            marginTop: "24px"
          }}
        >
          {mode === "login"
            ? "Don't have an account? "
            : "Already have an account? "}

          <button
            type="button"
            onClick={() =>
              switchMode(mode === "login" ? "signup" : "login")
            }
            style={{
              border: "none",
              background: "transparent",
              color: "#7655e8",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            {mode === "login" ? "Create Account" : "Sign In"}
          </button>
        </p>

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            style={{
              display: "block",
              margin: "18px auto 0",
              border: "none",
              background: "transparent",
              color: "#77718b",
              cursor: "pointer",
              fontSize: "13px"
            }}
          >
            ← Back to Home
          </button>
        )}
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block",
  color: "#39334e",
  fontSize: "13px",
  fontWeight: 600,
  marginBottom: "8px"
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  border: "1px solid #e5e0f2",
  borderRadius: "9px",
  outline: "none",
  fontSize: "14px",
  color: "#29233e",
  background: "#fff"
};
