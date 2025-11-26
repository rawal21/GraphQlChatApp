"use client";

import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";

import ChatMessage from "@/components/ChatMassage";
import MessageInput from "@/components/message-input";

import { useMessages, useSendMessage, useLiveMessages } from "../../hooks/hook";

export default function ChatPage() {
  const params = useParams();
  const receiverId = params.reciverId?.toString() ?? null;

  const [senderId, setSenderId] = useState<string | null>(null);
  const { data: initialData } = useMessages(senderId, receiverId);
  const { data: liveData } = useLiveMessages(senderId);
  const [sendMessage] = useSendMessage();

  console.log("debuging the initial Data from backend" ,initialData);
  console.log("debugging the liveData from backend" , liveData);

  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState("");

  const ref = useRef<HTMLDivElement | null>(null);

  // Read senderId AFTER mount (fix hydration issues)
  useEffect(() => {
    const id = localStorage.getItem("senderId");
    if (id) setSenderId(id);
  }, []);

  // Load initial messages
  useEffect(() => {
    if (initialData?.messages) {
      const normalized = initialData.messages.map((m: any) => ({
        ...m,
        senderId: m.senderId ? String(m.senderId) : null,
        createdAt: m.createdAt ? String(m.createdAt) : new Date().toISOString(),
      }));
      setMessages(normalized);
    }
  }, [initialData]);

  // Subscription messages (duplicate-safe)
  useEffect(() => {
    if (liveData?.newMessage) {
      console.log("inside the live.newMessage", liveData);
      setMessages((prev) => {
        const exists = prev.some((m) => m.id === liveData.newMessage.id);
        if (exists) return prev;
        return [...prev, liveData.newMessage];
      });
    }
    console.log("we did not hit to the sub hooks if condition fails ");
  }, [liveData]);

  // Auto-scroll
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Send message FIX (don't push locally → avoid duplicates)
  const handleSend = async () => {
    if (!inputValue.trim()) return;
    if (!senderId) return;

    try {
      await sendMessage({
        variables: { senderId, receiverId, text: inputValue },
      });

      // ❌ DO NOT append message here
      // Subscription will add message automatically
    } catch (err) {
      console.error("sendMessage error:", err);
    } finally {
      setInputValue("");
    }
  };

  // Safe timestamp parsing
  function parseTimestamp(createdAt: any) {
    if (!createdAt) return new Date();
    const d = new Date(createdAt);
    return isNaN(d.getTime()) ? new Date() : d;
  }

  return (
    <main className="flex h-screen">
      {" "}
      <div className="max-w-2xl mx-auto w-full flex flex-col">
        {" "}
        <div className="px-6 py-4 border-b flex items-center justify-between">
          {" "}
          <h2 className="font-semibold">Chat with {receiverId ?? "—"}</h2>{" "}
          <h2 className="font-semibold">user: {senderId ?? "loading..."}</h2>{" "}
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.map((msg) => (
            <ChatMessage
              key={
                msg.id ?? `${msg.senderId}-${msg.createdAt}-${Math.random()}`
              }
              message={{
                id: msg.id,
                text: msg.text,
                sender:
                  String(msg.senderId) === String(senderId) ? "user" : "other",
                timestamp: parseTimestamp(msg.createdAt),
              }}
            />
          ))}

          <div ref={ref} />
        </div>
        <MessageInput
          value={inputValue}
          onChange={setInputValue}
          onSend={handleSend}
        />
      </div>
    </main>
  );
}
