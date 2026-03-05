import MCQDisplay from "./MCQDisplay";

function ResponseDisplay({ response, mode, error }) {
  if (error) {
    return (
      <div className="response-box error-box">
        <p className="error-text">{error}</p>
      </div>
    );
  }

  if (!response) return null;

  return (
    <div className="response-box">
      <div className="response-header">
        <span className="response-label">Response</span>
      </div>
      <div className="response-content">
        {mode === "mcq" ? (
          <MCQDisplay rawText={response} />
        ) : (
          <p className="response-text">{response}</p>
        )}
      </div>
    </div>
  );
}

export default ResponseDisplay;
