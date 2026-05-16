"use client";

import { useTypeWriter } from "@/hooks/useTypeWriter";

type Props = {
  text: string;
  speed?: number;
  startDelay?: number;
  enabled?: boolean;
  className?: string;
  showCursor?: boolean;
  onDone?: () => void;
};

export function TypeWriter({
  text,
  speed = 30,
  startDelay = 0,
  enabled = true,
  className = "",
  showCursor = true,
  onDone,
}: Props) {
  const { displayed, isDone } = useTypeWriter(text, speed, startDelay, enabled);

  if (isDone && onDone) {
    onDone();
  }

  return (
    <span className={className}>
      {displayed}
      {showCursor && !isDone && (
        <span className="cursor-blink" />
      )}
    </span>
  );
}
