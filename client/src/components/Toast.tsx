import { useEffect, useState } from "react";
import { X } from "lucide-react";

export interface ToastData {
  id: string;
  message: string;
  type?: "success" | "error" | "info";
}

interface ToastProps {
  toast: ToastData;
  onClose: (id: string) => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 10);
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onClose(toast.id), 300);
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  const bgColor = toast.type === "error" 
    ? "bg-destructive/90" 
    : toast.type === "success" 
    ? "bg-primary/90" 
    : "bg-card/90";

  return (
    <div
      className={`
        flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg backdrop-blur-md
        border border-white/10 min-w-[300px] max-w-md
        transition-all duration-300 ${bgColor}
        ${isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
      `}
      data-testid={`toast-${toast.type || 'info'}`}
    >
      <p className="flex-1 text-sm font-body text-white">{toast.message}</p>
      <button
        onClick={() => {
          setIsVisible(false);
          setTimeout(() => onClose(toast.id), 300);
        }}
        className="hover-elevate p-1 rounded"
        data-testid="button-close-toast"
      >
        <X className="w-4 h-4 text-white" />
      </button>
    </div>
  );
}

export function ToastContainer({ toasts, onClose }: { toasts: ToastData[]; onClose: (id: string) => void }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onClose={onClose} />
      ))}
    </div>
  );
}
