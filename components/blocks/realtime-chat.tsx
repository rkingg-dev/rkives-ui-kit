"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface ChatUser {
  name: string
}

interface ChatMessageData {
  id: string
  content: string
  user: ChatUser
  createdAt: string
}

interface ChatMessageProps {
  message: ChatMessageData
  isOwnMessage: boolean
}

function ChatMessage({ message, isOwnMessage }: ChatMessageProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1",
        isOwnMessage ? "items-end" : "items-start"
      )}
    >
      <span className="text-xs text-foreground-muted">{message.user.name}</span>
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2 text-sm",
          isOwnMessage
            ? "bg-accent text-accent-foreground rounded-br-md"
            : "bg-selection text-foreground rounded-bl-md"
        )}
      >
        {message.content}
      </div>
      <span className="text-[10px] text-foreground-muted">
        {new Date(message.createdAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </div>
  )
}

interface RealtimeChatProps {
  messages: ChatMessageData[]
  currentUser: string
}

function RealtimeChat({ messages, currentUser }: RealtimeChatProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            isOwnMessage={message.user.name === currentUser}
          />
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}

export { ChatMessage, RealtimeChat }
