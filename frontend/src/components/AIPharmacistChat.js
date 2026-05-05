import React, { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { medicineCatalog, getAiPharmacistReply } from "../data/medicineCatalog"

const starterQuestions = [
  "Can I take paracetamol and cetirizine together?",
  "What medicine helps acidity?",
  "Show cheaper alternative for metformin",
  "What should I use for dry itchy skin?"
]

function AIPharmacistChat() {
const [isOpen, setIsOpen] = useState(false)
const [input, setInput] = useState("")
const [isLoading, setIsLoading] = useState(false)
const [serviceNote, setServiceNote] = useState("")
const [messages, setMessages] = useState([
  {
    role: "assistant",
    title: "AI Pharmacist",
    body: "Ask any medicine or health-product question. If the live AI service is available, I'll answer more freely than the built-in quick replies."
  }
])

const latestMedicineLink = useMemo(() => {
  const lastCtaMessage = [...messages].reverse().find((message) => message.ctaMedicineId)
  return lastCtaMessage?.ctaMedicineId || null
}, [messages])

const conversationHistory = useMemo(
  () => messages
    .filter((message) => message.role === "assistant" || message.role === "user")
    .map((message) => ({
      role: message.role,
      body: message.body
    })),
  [messages]
)

const sendMessage = async (question) => {
  const trimmed = question.trim()

  if (!trimmed || isLoading) {
    return
  }

  setMessages((current) => [
    ...current,
    { role: "user", body: trimmed }
  ])
  setInput("")
  setIsOpen(true)
  setIsLoading(true)
  setServiceNote("")

  try {
    const response = await fetch("http://localhost:5000/api/ai/pharmacist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        question: trimmed,
        history: conversationHistory
      })
    })

    const data = await response.json()

    if (response.ok && data.ok && data.answer) {
      setServiceNote(`Live AI response${data.model ? ` - ${data.model}` : ""}`)
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          title: "AI Pharmacist",
          body: data.answer,
          safety: "This is general information and not a replacement for a doctor or emergency care."
        }
      ])
      return
    }

    const explicitMessage = data.message || data.error || ""

    if ((data.code || "").toLowerCase().includes("openai_key_missing") || explicitMessage.toLowerCase().includes("openai_api_key")) {
      setServiceNote("Live AI unavailable: OPENAI_API_KEY is missing in backend/.env. Showing local fallback.")
    } else if ((data.code || "").toLowerCase().includes("insufficient_quota") || explicitMessage.toLowerCase().includes("insufficient_quota") || explicitMessage.toLowerCase().includes("exceeded your current quota")) {
      setServiceNote("Live AI is connected, but your OpenAI API project has no active quota or billing right now. Showing local fallback.")
    } else {
      setServiceNote(explicitMessage || "Live AI is unavailable, showing local fallback.")
    }
  } catch {
    setServiceNote("Backend AI service is unreachable, showing local fallback.")
  } finally {
    setIsLoading(false)
  }

  const reply = getAiPharmacistReply(trimmed, medicineCatalog)

  setMessages((current) => [
    ...current,
    {
      role: "assistant",
      ...reply,
      safety: reply.safety || "Live AI is not configured yet, so a local quick-reply fallback answered this."
    }
  ])
}

return (
<>
  <button
    className="fixed bottom-6 right-6 z-30 rounded-full bg-[linear-gradient(135deg,#163832_0%,#235347_100%)] px-5 py-3 text-white shadow-xl shadow-[#163832]/25"
    onClick={() => setIsOpen((current) => !current)}
  >
    Ask AI Pharmacist
  </button>

  {isOpen ? (
    <div className="fixed bottom-24 right-6 z-30 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-[#29443a] bg-[linear-gradient(180deg,rgba(11,43,38,0.94)_0%,rgba(22,56,50,0.92)_100%)] text-white shadow-2xl shadow-[#163832]/25 backdrop-blur-xl">
      <div className="flex items-center justify-between rounded-t-2xl bg-[linear-gradient(135deg,#163832_0%,#235347_100%)] px-4 py-3 text-white">
        <div>
          <p className="font-semibold">AI Pharmacist</p>
          <p className="text-xs text-[#dfe9c9]">Live answers when API is configured</p>
        </div>
        <button onClick={() => setIsOpen(false)}>Close</button>
      </div>

      <div className="max-h-[420px] space-y-3 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`rounded-2xl p-3 text-sm ${message.role === "assistant" ? "bg-white/10 text-white" : "bg-[#eef2dd] text-[#2f3824]"}`}
          >
            {message.title ? <p className="mb-1 font-semibold">{message.title}</p> : null}
            <p className="whitespace-pre-wrap">{message.body}</p>
            {message.safety ? <p className={`mt-2 text-xs ${message.role === "assistant" ? "text-[#e6d7b9]" : "text-[#6c5d3e]"}`}>{message.safety}</p> : null}
            {message.ctaMedicineId ? (
              <Link className="mt-2 inline-block font-semibold text-[#667342] underline" to={`/medicines/${message.ctaMedicineId}`}>
                Open medicine page
              </Link>
            ) : null}
          </div>
        ))}
        {isLoading ? <div className="rounded-2xl bg-white/10 p-3 text-sm text-white">Thinking...</div> : null}
      </div>

      <div className="border-t border-white/10 p-4">
        {serviceNote ? (
          <p className="mb-3 rounded-xl bg-white/10 px-3 py-2 text-xs text-[#dfe9c9]">{serviceNote}</p>
        ) : null}
        <div className="mb-3 flex flex-wrap gap-2">
          {starterQuestions.map((question) => (
            <button
              key={question}
              className="rounded-full bg-white/10 px-3 py-2 text-xs text-white"
              onClick={() => sendMessage(question)}
            >
              {question}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-white placeholder:text-[#dfe9c9]"
            placeholder="Ask any medicine or health question"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage(input)
              }
            }}
          />
          <button className="rounded-xl bg-[#8eb69b] px-4 py-2 font-semibold text-[#163832]" onClick={() => sendMessage(input)}>
            Send
          </button>
        </div>

        {latestMedicineLink ? (
          <p className="mt-2 text-xs text-[#dfe9c9]">Tip: the assistant can still link you to local medicine pages when relevant.</p>
        ) : null}
      </div>
    </div>
  ) : null}
</>
)
}

export default AIPharmacistChat
