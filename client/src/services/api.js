async function generateResponse(prompt, mode) {
  const res = await fetch("/api/ai/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt, mode }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Request failed. Please try again.");
  }

  return data;
}

export { generateResponse };
