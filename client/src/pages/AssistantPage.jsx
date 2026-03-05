import { useState } from "react";
import { generateResponse } from "../services/api";
import ResponseDisplay from "../components/ResponseDisplay";

const MODES = [
  { value: "explain", label: "Explain a Concept" },
  { value: "mcq", label: "Generate MCQs" },
  { value: "summarize", label: "Summarize Text" },
  { value: "improve", label: "Improve Writing Quality" },
];

const PLACEHOLDERS = {
  explain: "e.g. What is a JavaScript closure?",
  mcq: "e.g. The water cycle and its stages",
  summarize: "Paste the text you want summarized here...",
  improve: "Paste the text you want improved here...",
};

function AssistantPage() {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("explain");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit() {
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse(null);
    setError(null);

    try {
      const data = await generateResponse(prompt, mode);
      setResponse(data.response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleModeChange(e) {
    setMode(e.target.value);
    setResponse(null);
    setError(null);
  }

  return (
    <div className="page-wrapper">
      <header className="site-header">
        <div className="header-inner">
          <div className="logo-mark">SA</div>
          <div>
            <h1 className="site-title">Student Assistant</h1>
            <p className="site-subtitle">AI-powered academic help</p>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="form-card">
          <div className="field-group">
            <label className="field-label" htmlFor="mode-select">
              Task Mode
            </label>
            <select
              id="mode-select"
              className="mode-select"
              value={mode}
              onChange={handleModeChange}
            >
              {MODES.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="prompt-input">
              Your Input
            </label>
            <textarea
              id="prompt-input"
              className="prompt-textarea"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={PLACEHOLDERS[mode]}
              rows={6}
            />
            <p className="char-count">{prompt.length} / 3000</p>
          </div>

          <button
            className="submit-btn"
            onClick={handleSubmit}
            disabled={loading || !prompt.trim()}
          >
            {loading ? (
              <span className="btn-loading">
                <span className="spinner" />
                Generating...
              </span>
            ) : (
              "Generate Response"
            )}
          </button>
        </div>

        {loading && (
          <div className="loading-indicator">
            <div className="loading-dots">
              <span />
              <span />
              <span />
            </div>
            <p>Thinking...</p>
          </div>
        )}

        <ResponseDisplay response={response} mode={mode} error={error} />
      </main>
    </div>
  );
}

export default AssistantPage;
