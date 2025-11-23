export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 p-4 animate-in slide-in-from-left duration-300" data-testid="typing-indicator">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4DA8FF] to-[#0A75E8] flex items-center justify-center flex-shrink-0">
        <span className="text-xs font-semibold text-white">AI</span>
      </div>
      <div className="bg-card border border-card-border rounded-2xl px-4 py-3 shadow-sm">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  );
}
