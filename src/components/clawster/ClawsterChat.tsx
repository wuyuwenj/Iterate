"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  role: "user" | "clawster";
  content: string;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  currentSection?: string;
  petPosition: { x: number; y: number };
  petSize: number;
};

export function ClawsterChat({ isOpen, onClose, currentSection, petPosition, petSize }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "clawster", content: "Hey. I'm Clawster. Ask me about James or just admire me." },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const panelStyle = useMemo(() => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 1000;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;

    const panelWidth = 320;
    const panelHeight = 384;

    // Determine if chat should go left or right of pet
    const petRight = petPosition.x + petSize;
    const showLeft = petRight + panelWidth + 8 > vw;

    // Determine if chat should go above or below pet
    const petTop = petPosition.y;
    const showBelow = petTop - panelHeight - 8 < 0;

    const style: React.CSSProperties = {
      position: "fixed",
      width: panelWidth,
      zIndex: 45,
    };

    if (showLeft) {
      style.right = vw - petPosition.x + 8;
    } else {
      style.left = petRight + 8;
    }

    if (showBelow) {
      style.top = petPosition.y;
    } else {
      style.bottom = vh - petPosition.y - petSize;
    }

    return style;
  }, [petPosition, petSize]);

  async function handleSend() {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, context: currentSection }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "clawster", content: data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "clawster", content: "My connection got tangled. Try again." },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          style={panelStyle}
          className="max-h-96 bg-bg-card border border-border rounded-md flex flex-col shadow-lg"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-border">
            <span className="text-text-primary text-xs">
              clawster@portfolio:~$
            </span>
            <button
              onClick={onClose}
              className="text-text-muted hover:text-text-primary text-xs"
            >
              [x]
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-2 max-h-64">
            {messages.map((msg, i) => (
              <div key={i} className="text-xs">
                <span className={msg.role === "clawster" ? "text-accent" : "text-text-primary"}>
                  {msg.role === "clawster" ? "> " : "$ "}
                </span>
                <span className="text-text-body">{msg.content}</span>
              </div>
            ))}
            {isLoading && (
              <div className="text-xs text-text-muted">
                {">"} thinking
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  ...
                </motion.span>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-border p-2 flex gap-2">
            <span className="text-text-primary text-xs mt-1">$</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="ask me anything..."
              className="flex-1 bg-transparent text-xs text-text-body outline-none placeholder:text-text-muted"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="text-xs text-accent hover:text-accent-hover disabled:text-text-muted"
            >
              send
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
