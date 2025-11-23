import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
        data-testid="modal-backdrop"
      />
      <div className="relative bg-card border border-card-border rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 hover-elevate rounded-lg p-2"
          data-testid="button-close-modal"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4DA8FF] to-[#0A75E8] flex items-center justify-center">
              <span className="text-2xl font-bold text-white">M</span>
            </div>
            <div>
              <h2 className="text-xl font-semibold" data-testid="text-modal-title">MediPro AI</h2>
              <p className="text-sm text-muted-foreground">Advanced Medical Assistant</p>
            </div>
          </div>

          <div className="space-y-3 font-body text-sm">
            <p className="leading-relaxed">
              MediPro AI is your intelligent health assistant, providing instant guidance on medical questions, symptoms, medications, and wellness.
            </p>
            <p className="leading-relaxed">
              Our AI-powered chatbot is available 24/7 to help you make informed decisions about your health. Simply ask a question or select a health category to get started.
            </p>
            <div className="p-3 bg-muted/50 rounded-lg border border-border">
              <p className="text-xs font-medium">
                <strong>Disclaimer:</strong> This is an informational tool only and not a substitute for professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Button 
              onClick={onClose} 
              className="w-full"
              data-testid="button-modal-close"
            >
              Got it
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
