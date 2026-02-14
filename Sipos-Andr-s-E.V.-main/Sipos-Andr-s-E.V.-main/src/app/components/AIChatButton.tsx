import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export function AIChatButton() {
  return (
    <Button
      size="icon"
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-[var(--vie-gold)] hover:bg-[var(--vie-gold)]/90 text-[var(--vie-charcoal)] animate-pulse-glow z-40"
      onClick={() => alert("AI Chat feature would open here")}
      aria-label="Open AI chat"
    >
      <MessageCircle className="h-6 w-6" />
    </Button>
  );
}
