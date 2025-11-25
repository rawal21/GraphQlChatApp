"use client";

import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";

import ChatMessage from "@/components/ChatMassage";
import MessageInput from "@/components/message-input";

import { useMessages, useSendMessage, useLiveMessages } from "../../hooks/hook";

export default function ChatPage() {
  const params = useParams();
  const senderId = localStorage.getItem("senderId");
  const receiverId = params.reciverId.toString();
  console.log("reciver id in frotend " , receiverId);
  const { data: initialData } = useMessages(senderId, receiverId);
  const { data: liveData } = useLiveMessages(receiverId);
  console.log("calling live data" ,liveData)
  const [sendMessage] = useSendMessage();

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialData?.messages) {
      setMessages(initialData.messages);
    }
  }, [initialData]);

  useEffect(() => {
    if (liveData?.newMessage) {
      console.log("new message data" , liveData?.newMessage)
      setMessages((prev) => [...prev, liveData.newMessage]);
      console.log("new live message " , liveData)
    }
  }, [liveData]);

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    await sendMessage({
      variables: { senderId, receiverId, text: inputValue },
    });

    setInputValue("");
  };

  return (
    <main className="flex h-screen">
      <div className="max-w-2xl mx-auto w-full flex flex-col">
        
        <div className="px-6 py-4 border-b">
          <h2 className="font-semibold">Chat with {receiverId}</h2>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.map((msg: any) => (
            <ChatMessage
              key={msg.id}
              message={{
                id: msg.id,
                text: msg.text,
                sender: msg.senderId === senderId ? "user" : "other",
                timestamp: new Date(msg.createdAt),
              }}
            />
          ))}
          <div ref={ref} />
        </div>

        <MessageInput value={inputValue} onChange={setInputValue} onSend={handleSend} />
      </div>
    </main>
  );
}
