import { format } from "date-fns";

interface ChatMessageProps {
message: {
id: string;
text: string;
sender: "user" | "other";
timestamp: Date;
};
}

export default function ChatMessage({ message }: ChatMessageProps) {
const isUser = message.sender === "user";

// Safe formatting
const time = message.timestamp instanceof Date && !isNaN(message.timestamp.getTime())
? format(message.timestamp, "HH:mm")
: "Now";

return (
<div className={`flex ${isUser ? "justify-end" : "justify-start"} items-end gap-2`}>
{!isUser && <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0" />}


  <div className={`flex flex-col ${isUser ? "items-end" : "items-start"} gap-1`}>
    <div
      className={`px-4 py-3 rounded-2xl max-w-xs lg:max-w-md break-words ${
        isUser
          ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-br-none"
          : "bg-gray-100 text-gray-900 rounded-bl-none"
      }`}
    >
      <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
    </div>
    <span className="text-xs text-gray-500 px-1">{time}</span>
  </div>

  {isUser && (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex-shrink-0" />
  )}
</div>


);
}
