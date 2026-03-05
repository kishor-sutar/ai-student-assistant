import { useState } from "react";

function MCQDisplay({ rawText }) {
  const [selected, setSelected] = useState({});
  const [revealed, setRevealed] = useState({});

  let questions = [];
  let parseError = false;

  try {
    const cleaned = rawText.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    if (parsed.error) {
      return <p className="error-text">{parsed.error}</p>;
    }

    questions = parsed;
  } catch {
    parseError = true;
  }

  if (parseError) {
    return <pre className="raw-response">{rawText}</pre>;
  }

  function handleSelect(qIndex, optionKey) {
    setSelected((prev) => ({ ...prev, [qIndex]: optionKey }));
  }

  function handleReveal(qIndex) {
    setRevealed((prev) => ({ ...prev, [qIndex]: true }));
  }

  return (
    <div className="mcq-wrapper">
      {questions.map((q, i) => (
        <div key={i} className="mcq-card">
          <p className="mcq-question">
            <span className="q-number">Q{i + 1}.</span> {q.question}
          </p>
          <div className="mcq-options">
            {Object.entries(q.options).map(([key, value]) => {
              const isSelected = selected[i] === key;
              const isCorrect = q.answer === key;
              const showResult = revealed[i];

              let optClass = "option-btn";
              if (showResult && isCorrect) optClass += " correct";
              else if (showResult && isSelected && !isCorrect) optClass += " wrong";
              else if (isSelected) optClass += " selected";

              return (
                <button
                  key={key}
                  className={optClass}
                  onClick={() => handleSelect(i, key)}
                  disabled={revealed[i]}
                >
                  <span className="option-key">{key}</span> {value}
                </button>
              );
            })}
          </div>
          {!revealed[i] && selected[i] && (
            <button className="reveal-btn" onClick={() => handleReveal(i)}>
              Check Answer
            </button>
          )}
          {revealed[i] && (
            <p className="answer-reveal">
              Correct answer: <strong>{q.answer}</strong>
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default MCQDisplay;
