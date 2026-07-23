"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import {
  Send,
  Paperclip,
  Sparkles,
  MoreHorizontal,
} from "lucide-react"

interface Message {
  id: number
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const suggestions = [
  "Show me last month's revenue",
  "Which products are low in stock?",
  "Create a sales report",
  "How many new customers this week?",
]

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content: "Hi! I'm your AI assistant. I can help you with analytics, orders, products, and more. Try asking me something!",
    timestamp: new Date(),
  },
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMsg: Message = {
      id: messages.length + 1,
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput("")

    setTimeout(() => {
      const assistantMsg: Message = {
        id: messages.length + 2,
        role: "assistant",
        content: `Thanks for your question about "${input}". This is a demo AI chat interface — in production it would connect to your backend to provide real answers based on your data.`,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMsg])
    }, 1000)
  }

  return (
    <div className="flex flex-col gap-6 p-6 h-full">
      <Breadcrumb>
        <BreadcrumbItem><BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink>AI Chat</BreadcrumbLink></BreadcrumbItem>
      </Breadcrumb>

      <div className="flex flex-1 gap-6 min-h-0">
        <Card className="flex-1 flex flex-col min-h-0">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border px-4 py-3 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
              </div>
              <div>
                <CardTitle className="text-sm font-medium leading-tight">AI Assistant</CardTitle>
                <p className="text-[12px] text-muted-foreground">Online · Ask me anything</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
              <MoreHorizontal className="h-3.5 w-3.5" />
            </Button>
          </CardHeader>

          <ScrollArea className="flex-1 px-4 py-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <Avatar className="h-7 w-7 shrink-0 mt-0.5">
                    <AvatarFallback className={msg.role === "assistant" ? "bg-accent text-accent-foreground text-[11px]" : "bg-selection text-foreground text-[11px]"}>
                      {msg.role === "assistant" ? "AI" : "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`flex flex-col ${msg.role === "user" ? "items-end" : ""}`}>
                    <div
                      className={`rounded-lg px-3.5 py-2 text-[13px] leading-relaxed max-w-[480px] ${
                        msg.role === "user"
                          ? "bg-accent text-accent-foreground"
                          : "bg-secondary border border-border-control"
                      }`}
                    >
                      {msg.content}
                    </div>
                    <span className="mt-1 px-1 text-[11px] text-muted-foreground">
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>
          </ScrollArea>

          {messages.length === 1 && (
            <div className="px-4 pb-3">
              <p className="mb-2 text-xs text-muted-foreground">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setInput(s) }}
                    className="rounded-full border border-border-control bg-secondary px-3 py-1 text-[12px] text-muted-foreground transition-colors hover:border-strong hover:text-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-border p-3 shrink-0">
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend() }}
              className="flex items-center gap-2"
            >
              <Button type="button" variant="ghost" size="sm" className="h-7 w-7 p-0 shrink-0 text-muted-foreground">
                <Paperclip className="h-3.5 w-3.5" />
              </Button>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="h-8 flex-1"
              />
              <Button type="submit" size="sm" disabled={!input.trim()} className="h-8 px-3">
                <Send className="h-3.5 w-3.5" />
              </Button>
            </form>
          </div>
        </Card>

        <Card className="w-72 shrink-0 hidden lg:block">
          <CardHeader className="px-4 py-3 border-b border-border">
            <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
          </CardHeader>
          <div className="p-3 space-y-2">
            {[
              { label: "Sales Summary", desc: "Last 30 days overview" },
              { label: "Top Products", desc: "Best sellers this quarter" },
              { label: "Customer Growth", desc: "New sign-ups trend" },
              { label: "Order Status", desc: "Pending orders report" },
            ].map((action) => (
              <button
                key={action.label}
                onClick={() => setInput(action.label)}
                className="w-full rounded-md border border-border-control bg-secondary px-3 py-2 text-left transition-colors hover:border-strong"
              >
                <p className="text-[13px] font-medium leading-tight">{action.label}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">{action.desc}</p>
              </button>
            ))}
          </div>
          <Separator />
          <div className="p-3">
            <p className="text-[12px] text-muted-foreground leading-relaxed">
              This is a demo chat interface. Connect your backend to enable real AI responses powered by your data.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
