const { generateAIResponse } = require("../services/ai.service");

const VALID_MODES = ["explain", "mcq", "summarize", "improve"];

async function generate(req, res) {
  const { prompt, mode } = req.body;

  if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
    return res.status(400).json({ error: "Prompt is required and must be a non-empty string." });
  }

  if (!mode || !VALID_MODES.includes(mode)) {
    return res.status(400).json({ error: `Mode is required. Valid modes are: ${VALID_MODES.join(", ")}.` });
  }

  if (prompt.trim().length > 3000) {
    return res.status(400).json({ error: "Prompt must be under 3000 characters." });
  }

  try {
    const result = await generateAIResponse(prompt.trim(), mode);
    return res.status(200).json({ response: result, mode });
  } catch (err) {
    console.error("AI generation error:", err.message);

    if (err.status === 401) {
      return res.status(500).json({ error: "Invalid API key. Please check your environment configuration." });
    }

    if (err.status === 429) {
      return res.status(429).json({ error: "Rate limit reached. Please wait a moment and try again." });
    }

    return res.status(500).json({ error: "Something went wrong while generating the response. Please try again." });
  }
}

module.exports = { generate };
