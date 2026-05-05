const OPENAI_API_URL = "https://api.openai.com/v1/responses"

const SYSTEM_PROMPT = [
  "You are MediNow AI Pharmacist, a careful conversational pharmacy assistant inside an online pharmacy app.",
  "Answer medicine, OTC, skincare, hygiene, baby-care, first-aid, and general health-product questions naturally and helpfully.",
  "You can continue the conversation and answer broad follow-up questions like a chat assistant.",
  "Keep answers practical, clear, warm, and easy to understand.",
  "Include concise safety guidance where relevant.",
  "Do not diagnose illnesses or prescribe prescription-only medicines.",
  "For emergencies, severe symptoms, pregnancy, infants, overdose, allergic reactions, breathing trouble, chest pain, or risky medicine interactions, tell the user to contact a doctor, pharmacist, or emergency care urgently.",
  "If something is uncertain, say so honestly and suggest the safest next step."
].join(" ")

const buildConversationInput = ({ question, history = [] }) => {
  const normalizedHistory = history
    .filter((message) => message && typeof message.body === "string")
    .slice(-10)
    .map((message) => ({
      role: message.role === "assistant" ? "assistant" : "user",
      content: message.body.trim()
    }))

  return [
    {
      role: "system",
      content: SYSTEM_PROMPT
    },
    ...normalizedHistory,
    {
      role: "user",
      content: question
    }
  ]
}

const buildPharmacistPrompt = ({ question, history = [] }) => ({
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  input: buildConversationInput({ question, history }),
  max_output_tokens: 500
})

exports.askAiPharmacist = async ({ question, history = [] }) => {
  if (!process.env.OPENAI_API_KEY) {
    return {
      ok: false,
      error: "OPENAI_API_KEY is missing in backend/.env",
      code: "OPENAI_KEY_MISSING"
    }
  }

  const response = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify(buildPharmacistPrompt({ question, history }))
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`OpenAI request failed: ${response.status} ${errorText}`)
  }

  const data = await response.json()
  const outputText = data.output_text
    || data.output?.flatMap((item) => item.content || []).map((item) => item.text).filter(Boolean).join("\n")
    || ""

  return {
    ok: true,
    answer: outputText.trim(),
    provider: "openai",
    model: process.env.OPENAI_MODEL || "gpt-5-mini"
  }
}
