# AI Student Assistant

A MERN stack web application that helps students by generating AI-powered academic responses. Users enter a question or text, choose a task mode, and receive a structured response from an AI model.

---

## Project Overview

The app has four task modes:

- **Explain a Concept** — breaks down a topic in plain language for a beginner
- **Generate MCQs** — creates three multiple-choice questions with interactive answer checking
- **Summarize Text** — condenses a passage into 3–6 academic sentences
- **Improve Writing Quality** — rewrites student text with better grammar and formal tone

The AI integration uses the Anthropic Claude API. All prompt construction happens server-side in a dedicated service file, and raw user input is never sent directly to the model.

---

## Tech Stack

- **Frontend:** React 18 (functional components, hooks)
- **Backend:** Node.js + Express
- **AI:** Anthropic Claude API (`claude-sonnet-4-20250514`)
- **Styling:** Plain CSS with Google Fonts

---

## Setup and Run Instructions

### Prerequisites

- Node.js v18 or later
- An Anthropic API key from [console.anthropic.com](https://console.anthropic.com)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ai-student-assistant.git
cd ai-student-assistant
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```
AI_API_KEY=your_anthropic_api_key_here
PORT=5000
```

Start the server:

```bash
npm run dev
```

The backend will run at `http://localhost:5000`.

### 3. Set up the frontend

Open a new terminal tab:

```bash
cd client
npm install
npm start
```

The React app will run at `http://localhost:3000`. It proxies API calls to port 5000 automatically.

---

## API Reference

### `POST /api/ai/generate`

**Request body:**

```json
{
  "prompt": "Explain JavaScript closures",
  "mode": "explain"
}
```

Valid modes: `explain`, `mcq`, `summarize`, `improve`

**Success response:**

```json
{
  "response": "A closure is...",
  "mode": "explain"
}
```

**Error response:**

```json
{
  "error": "Prompt is required and must be a non-empty string."
}
```

---

## AI Integration

The Anthropic Claude SDK is initialised in `server/services/ai.service.js` using the `AI_API_KEY` environment variable. The `generateAIResponse` function accepts the user's prompt and selected mode, constructs a structured prompt via `buildPrompt`, and calls `client.messages.create`. Only text-type content blocks from the response are extracted and returned.

The controller (`server/controllers/ai.controller.js`) validates request data before passing it to the service. Errors from the API — such as authentication failures or rate limits — are caught and returned to the client with appropriate HTTP status codes.

---

## Prompt Engineering

### How prompts are structured

Every prompt sent to the AI model has the same four-part structure regardless of mode:

1. **Role definition** — tells the model who it is acting as (e.g. "You are an experienced university instructor")
2. **Task description** — a one-sentence instruction describing what the model should do with the input
3. **Rules and constraints** — a bulleted list of explicit boundaries for length, format, tone, and honesty
4. **User input** — the actual text the user submitted, injected at the end

This structure ensures the model has context before it reads the user's text, rather than inferring intent from the input alone.

### How different modes affect prompt generation

Each mode produces a different prompt with a different persona, task, and rule set:

**Explain (`explain`)** — The model is an instructor explaining to a beginner. Hard limit of 150 words, one analogy encouraged, simple language required. This is intentionally tight so beginners are not overwhelmed.

**Generate MCQs (`mcq`)** — The model is an assessment designer. Output must be a JSON array with a strict schema: three questions, four options each, one correct answer key. Distractors must be plausible. The model is told to return a JSON error object if the topic is too vague rather than inventing questions.

**Summarize (`summarize`)** — The model is an academic editor. Output is capped at six sentences. The model is explicitly told not to add information that is not present in the original. If the input is too short to summarise, it is returned as-is with a note.

**Improve Writing (`improve`)** — The model is a writing coach. It fixes grammar and formalises tone but must not add new ideas. If the text is already good, it makes minor changes and says so. No preamble is added — only the corrected text is returned.

### Why these constraints were chosen

**Length limits** prevent the model from padding responses. Students need concise answers, not essays.

**Persona assignment** reduces the chance of overly casual or off-topic replies. A model told it is an instructor writes like an instructor.

**"Do not add information not in the text"** in Summarize mode is a direct guardrail against hallucination. Without this, models sometimes introduce related facts that were never in the original passage.

**"Return uncertainty if not confident"** appears in the Explain and MCQ prompts. This is a deliberate honesty guardrail. It is better for the model to say "I'm not certain about this" than to confidently state something incorrect to a student who may not know the difference.

**JSON-only output** for MCQs is enforced by telling the model to return nothing outside the array. This makes client-side parsing reliable and avoids responses that mix JSON with explanatory text.

**No preamble in Improve mode** is specified because the frontend displays the result directly. A sentence like "Here is your improved text:" would appear verbatim to the user, which is unnecessary.

---

## Project Structure

```
ai-student-assistant/
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── MCQDisplay.jsx
│       │   └── ResponseDisplay.jsx
│       ├── pages/
│       │   └── AssistantPage.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.js
│       ├── index.js
│       └── index.css
└── server/
    ├── controllers/
    │   └── ai.controller.js
    ├── routes/
    │   └── ai.routes.js
    ├── services/
    │   └── ai.service.js
    ├── app.js
    ├── server.js
    └── .env.example
```

---

## Environment Variables

| Variable    | Description                        |
|-------------|------------------------------------|
| `AI_API_KEY` | Your Google API key               |
| `PORT`      | Port for the Express server (default: 5000) |

Never commit your `.env` file. It is listed in `.gitignore`.
