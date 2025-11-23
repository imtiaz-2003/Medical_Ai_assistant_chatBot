import { Copy, User } from "lucide-react";
import type { ChatMessage } from "@shared/schema";

interface ChatBubbleProps {
  message: ChatMessage;
  onCopy: (text: string) => void;
}

export function ChatBubble({ message, onCopy }: ChatBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 p-4 group animate-in fade-in duration-300 ${
        isUser ? "slide-in-from-right" : "slide-in-from-left"
      } ${isUser ? "flex-row-reverse" : "flex-row"}`}
      data-testid={`message-${message.role}`}
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser 
          ? "bg-primary text-primary-foreground" 
          : "bg-gradient-to-br from-[#4DA8FF] to-[#0A75E8] text-white"
      }`}>
        {isUser ? (
          <User className="w-4 h-4" />
        ) : (
          <span className="text-xs font-semibold">AI</span>
        )}
      </div>

      <div className={`flex flex-col gap-1 max-w-[80%] ${isUser ? "items-end" : "items-start"}`}>
        <div className={`rounded-2xl px-4 py-3 shadow-sm ${
          isUser 
            ? "bg-primary text-primary-foreground" 
            : "bg-card border border-card-border"
        }`}>
          <p className="text-sm font-body leading-relaxed whitespace-pre-wrap" data-testid="text-message-content">
            {message.content}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {new Date(message.timestamp).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </span>
          <button
            onClick={() => onCopy(message.content)}
            className="opacity-0 group-hover:opacity-100 transition-opacity hover-elevate p-1 rounded"
            data-testid="button-copy-message"
          >
            <Copy className="w-3 h-3 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}
