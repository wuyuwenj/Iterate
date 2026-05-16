"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { parseCommand, getCommandNames } from "./CommandParser";
import { setStoredTheme, type ThemeName } from "@/lib/theme";

type HistoryEntry = {
  command: string;
  output: string[];
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export function TerminalMode({ isOpen, onClose }: Props) {
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      command: "",
      output: [
        'Welcome to Lobster Terminal. Type "help" for commands.',
        "",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const result = parseCommand(trimmed);

    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (result.action === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    if (result.action === "exit") {
      onClose();
      setInput("");
      return;
    }

    if (result.action === "theme" && result.payload) {
      setStoredTheme(result.payload as ThemeName);
    }

    setHistory((prev) => [
      ...prev,
      { command: trimmed, output: result.output },
    ]);
    setInput("");
  }, [input, onClose]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      handleSubmit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < cmdHistory.length - 1) {
        const next = historyIndex + 1;
        setHistoryIndex(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(cmdHistory[next]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const commands = getCommandNames();
      const match = commands.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    } else if (e.key === "Escape") {
      onClose();
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-bg-primary flex flex-col font-mono text-sm"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-border">
            <span className="text-text-primary text-xs">
              lobster-os — terminal
            </span>
            <button
              onClick={onClose}
              className="text-text-muted hover:text-text-primary text-xs"
            >
              [exit] or press Esc
            </button>
          </div>

          {/* Output */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4">
            {history.map((entry, i) => (
              <div key={i} className="mb-2">
                {entry.command && (
                  <p>
                    <span className="text-text-primary">lobster-os:~$ </span>
                    <span className="text-text-body">{entry.command}</span>
                  </p>
                )}
                {entry.output.map((line, j) => (
                  <p key={j} className="text-text-body whitespace-pre-wrap">
                    {line || "\u00A0"}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-border px-4 py-3 flex items-center gap-2">
            <span className="text-text-primary">lobster-os:~$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-text-body outline-none caret-text-primary"
              autoFocus
              spellCheck={false}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
