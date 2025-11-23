import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Send, Moon, Sun, Info, Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatBubble } from "@/components/ChatBubble";
import { TypingIndicator } from "@/components/TypingIndicator";
import { HealthCategories } from "@/components/HealthCategories";
import { AboutModal } from "@/components/AboutModal";
import { ToastContainer, type ToastData } from "@/components/Toast";
import { useTheme } from "@/components/ThemeProvider";
import type { ChatMessage, ChatResponse } from "@shared/schema";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const STORAGE_KEY = "medipro-chat-history";

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });
  const [input, setInput] = useState("");
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const { theme, toggleTheme } = useTheme();
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  const showToast = (message: string, type: ToastData["type"] = "info") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const chatMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", { message });
      const data: ChatResponse = await response.json();
      return data;
    },
    onSuccess: (data) => {
      const assistantMessage: ChatMessage = {
        id: Date.now().toString() + "-assistant",
        role: "assistant",
        content: data.reply,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    },
    onError: () => {
      showToast("Failed to get response. Please try again.", "error");
    },
  });

  const handleSend = async () => {
    if (!input.trim() || chatMutation.isPending) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    chatMutation.mutate(input.trim());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCategorySelect = (categoryMessage: string) => {
    setInput(categoryMessage);
  };

  const handleCopyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast("Message copied to clipboard", "success");
  };

  const handleClearChat = () => {
    setMessages([]);
    showToast("Chat history cleared", "info");
  };

  const handleDownloadPDF = async () => {
    if (messages.length === 0) {
      showToast("No messages to export", "error");
      return;
    }

    try {
      const element = chatContainerRef.current;
      if (!element) return;

      showToast("Generating PDF...", "info");
      
      const canvas = await html2canvas(element, {
        scale: 2,
        logging: false,
        backgroundColor: theme === "dark" ? "#0f0f0f" : "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      pdf.save(`medipro-chat-${new Date().toISOString().split("T")[0]}.pdf`);
      
      showToast("PDF downloaded successfully", "success");
    } catch (error) {
      showToast("Failed to generate PDF", "error");
    }
  };

  const showWelcome = messages.length === 0;

  return (
    <div className="min-h-screen bg-background flex flex-col transition-colors duration-300">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-[950px] mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4DA8FF] to-[#0A75E8] flex items-center justify-center shadow-lg">
              <span className="text-xl font-bold text-white">M</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold" data-testid="text-app-title">MediPro AI</h1>
              <p className="text-xs text-muted-foreground">Advanced Medical Assistant</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsAboutOpen(true)}
              data-testid="button-about"
            >
              <Info className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col">
        <div className="max-w-[950px] w-full mx-auto p-4 flex-1 flex flex-col animate-in fade-in slide-in-from-bottom duration-500">
          <div className="p-3 bg-muted/50 rounded-lg border border-border mb-4">
            <p className="text-xs font-body text-center">
              <strong>Medical Disclaimer:</strong> This AI assistant provides general health information only and is not a substitute for professional medical advice, diagnosis, or treatment.
            </p>
          </div>

          <div className="relative flex-1 rounded-2xl overflow-hidden border-2 border-transparent bg-gradient-to-br from-[#4DA8FF]/20 to-[#0A75E8]/20 p-[2px] shadow-xl animate-gradient">
            <div className="h-full rounded-2xl bg-card/95 backdrop-blur-xl overflow-hidden flex flex-col">
              <div
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto custom-scrollbar px-2"
                data-testid="chat-container"
              >
                {showWelcome && (
                  <div className="flex items-center justify-center h-full animate-in fade-in zoom-in-95 duration-500">
                    <div className="text-center space-y-4 max-w-md p-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4DA8FF] to-[#0A75E8] flex items-center justify-center mx-auto shadow-lg">
                        <span className="text-3xl font-bold text-white">M</span>
                      </div>
                      <h2 className="text-2xl font-semibold">Welcome to MediPro AI</h2>
                      <p className="text-muted-foreground font-body">
                        Your intelligent health assistant is ready to help. Ask questions about symptoms, medications, diet, or select a category below to get started.
                      </p>
                    </div>
                  </div>
                )}

                {messages.map((message) => (
                  <ChatBubble
                    key={message.id}
                    message={message}
                    onCopy={handleCopyMessage}
                  />
                ))}

                {chatMutation.isPending && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>

              {!showWelcome && (
                <div className="border-t border-border p-4">
                  <div className="flex gap-2 justify-end">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleClearChat}
                      data-testid="button-clear-chat"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Clear
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleDownloadPDF}
                      data-testid="button-download-pdf"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export PDF
                    </Button>
                  </div>
                </div>
              )}

              <div className="border-t border-border">
                <HealthCategories onSelect={handleCategorySelect} />
              </div>

              <div className="border-t border-border p-4">
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask a medical question..."
                    className="flex-1 font-body"
                    disabled={chatMutation.isPending}
                    data-testid="input-message"
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!input.trim() || chatMutation.isPending}
                    className="bg-gradient-to-br from-[#4DA8FF] to-[#0A75E8] hover:opacity-90 transition-all duration-200"
                    data-testid="button-send"
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border bg-card/50 backdrop-blur-sm py-4">
        <div className="max-w-[950px] mx-auto px-4">
          <p className="text-center text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()} MediPro AI. All rights reserved. For informational purposes only.
          </p>
        </div>
      </footer>

      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
      <ToastContainer toasts={toasts} onClose={removeToast} />

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: hsl(var(--muted));
          border-radius: 4px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: hsl(var(--muted-foreground));
        }
      `}</style>
    </div>
  );
}
