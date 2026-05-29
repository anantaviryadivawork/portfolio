import { NextResponse } from 'next/server'

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

// ─────────────────────────────────────────────────────────────────────────────
// AI AGENT CONTRACT
//
// When your agent is ready, set AGENT_API_URL in .env.local.
// The route will automatically forward all requests to your agent.
//
// Your agent endpoint must implement:
//
//   Method : POST
//   URL    : AGENT_API_URL  (e.g. https://your-agent.com/api/chat)
//   Headers: Content-Type: application/json
//            Authorization: Bearer AGENT_API_KEY  (if AGENT_API_KEY is set)
//
//   Request body:
//   {
//     "messages": [
//       { "role": "user",      "content": "pertanyaan pengguna" },
//       { "role": "assistant", "content": "balasan sebelumnya" }
//       // ... up to last 10 messages
//     ]
//   }
//
//   Response body:
//   {
//     "response": "jawaban dari agent kamu"
//   }
//
// That's it — no other changes needed on the portfolio side.
// ─────────────────────────────────────────────────────────────────────────────

async function callExternalAgent(messages: ChatMessage[]): Promise<string> {
  const url = process.env.AGENT_API_URL!
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }

  if (process.env.AGENT_API_KEY) {
    headers['Authorization'] = `Bearer ${process.env.AGENT_API_KEY}`
  }

  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({ messages }),
  })

  if (!res.ok) throw new Error(`Agent responded ${res.status}`)

  const data = (await res.json()) as { response: string }
  return data.response
}

// ─────────────────────────────────────────────────────────────────────────────
// FALLBACK — Anthropic Claude (active while AGENT_API_URL is not set)
// Remove or keep as backup after your agent is live.
// ─────────────────────────────────────────────────────────────────────────────

import Anthropic from '@anthropic-ai/sdk'

const SYSTEM_PROMPT = `You are AV.DIVA, a digital assistant for Ananta Viryadiva's portfolio website.
Only answer questions about Ananta's professional background, skills, projects, and work experience. Keep answers concise (2-3 sentences max).

Key facts about Ananta:
- AI Engineer specializing in LLM-powered systems (LLaMA 3, QLoRA, RAG)
- Built AI Customer Service System for PT Textilindo with ERP integration via n8n
- Built Calibration Management System for PT Surya Toto Indonesia (Rust, MongoDB)
- Built internal web apps for PT Ecsconstruksi (HTML, CSS, JS, Tailwind, MySQL)
- Personal project: O.N.T.E — personal AI ecosystem (WhatsApp, Telegram, Google Calendar)
- Skills: Python, LLaMA 3, QLoRA, PEFT, RAG, Agentic Design, Rust, Node.js, n8n
- Contact: ananta.viryadiva.work@gmail.com | WhatsApp: +62 851-1718-1918
- LinkedIn: linkedin.com/in/ananta-viryadiva
- GitHub: github.com/anantaviryadivawork

If asked something unrelated to Ananta's portfolio, politely redirect.`

async function callAnthropic(messages: ChatMessage[]): Promise<string> {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 256,
    system: SYSTEM_PROMPT,
    messages: messages.slice(-10),
  })

  return response.content[0].type === 'text' ? response.content[0].text : ''
}

// ─────────────────────────────────────────────────────────────────────────────
// HANDLER
// ─────────────────────────────────────────────────────────────────────────────

export async function POST(request: Request) {
  try {
    const { messages }: { messages: ChatMessage[] } = await request.json()

    if (!messages?.length) {
      return NextResponse.json({ response: 'No message provided.' }, { status: 400 })
    }

    const trimmed = messages.slice(-10)

    const response = process.env.AGENT_API_URL
      ? await callExternalAgent(trimmed)
      : await callAnthropic(trimmed)

    return NextResponse.json({ response })
  } catch {
    return NextResponse.json(
      {
        response:
          "Sorry, I'm having trouble connecting right now. You can reach Ananta directly at ananta.viryadiva.work@gmail.com.",
      },
      { status: 500 }
    )
  }
}
