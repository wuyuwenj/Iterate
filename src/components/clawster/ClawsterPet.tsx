"use client";

import "./clawster.css";

export type Mood = "idle" | "happy" | "sleep" | "snarky" | "startle" | "proud" | "huff" | "spin" | "snip";
export type IdleBehavior = "blink" | "look_around" | "snip_claws" | "yawn" | "stretch" | "wiggle" | null;

type Props = {
  mood?: Mood;
  idleBehavior?: IdleBehavior;
  isWalking?: boolean;
  facingLeft?: boolean;
  pupilOffset?: { x: number; y: number } | null;
  showTooltip?: boolean;
  size?: number;
};

export function ClawsterPet({
  mood = "idle",
  idleBehavior = null,
  isWalking = false,
  facingLeft = false,
  pupilOffset = null,
  showTooltip = false,
  size = 80,
}: Props) {
  const classes = [
    "lobster-container",
    isWalking ? "state-walking" : `state-${mood}`,
    idleBehavior && !isWalking ? `idle-${idleBehavior}` : "",
    pupilOffset ? "tracking-cursor" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      style={{
        width: size,
        height: size,
        transform: facingLeft ? "scaleX(-1)" : undefined,
      }}
    >
      {showTooltip && (
        <div className="clawster-tooltip" style={facingLeft ? { transform: "translateX(-50%) scaleX(-1)" } : undefined}>
          Left-click to poke · Right-click to chat
        </div>
      )}

      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
        {/* Tail */}
        <path
          d="M 50 100 Q 64 125 78 100 Z"
          fill="#FF8C69"
          stroke="#8B3A3A"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Left Claw */}
        <g className="left-claw">
          <path
            d="M 40 55 A 24 24 0 1 1 10 85 Q 20 80 25 75 Q 20 65 30 70 Z"
            fill="#FF8C69"
            stroke="#8B3A3A"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>

        {/* Right Claw */}
        <g className="right-claw">
          <path
            d="M 88 55 A 24 24 0 1 0 118 85 Q 108 80 103 75 Q 108 65 98 70 Z"
            fill="#FF8C69"
            stroke="#8B3A3A"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>

        {/* Body Group */}
        <g className="body-group">
          {/* Body */}
          <rect
            x="34" y="28" width="60" height="75" rx="30"
            fill="#FF8C69"
            stroke="#8B3A3A"
            strokeWidth="4"
          />

          {/* Belt */}
          <path
            d="M 34 82 Q 64 92 94 82 L 94 88 Q 64 98 34 88 Z"
            fill="#008080"
            stroke="#004D4D"
            strokeWidth="2"
          />
          <path
            d="M 75 85 L 88 108 L 68 102 Z"
            fill="#008080"
            stroke="#004D4D"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Face */}
          <g className="face">
            {/* Eyes: Open */}
            <g className="eye-open">
              <circle cx="48" cy="55" r="7" fill="#1A1A1A" />
              <circle cx="80" cy="55" r="7" fill="#1A1A1A" />
              <g
                className="pupils"
                style={pupilOffset ? { transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)` } : undefined}
              >
                <circle cx="46" cy="53" r="2.5" fill="#FFFFFF" />
                <circle cx="78" cy="53" r="2.5" fill="#FFFFFF" />
              </g>
            </g>

            {/* Eyes: Closed */}
            <g className="eye-closed">
              <path d="M 41 55 Q 48 60 55 55" fill="none" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
              <path d="M 73 55 Q 80 60 87 55" fill="none" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Eyes: Squint */}
            <g className="eye-squint">
              <path d="M 40 52 L 55 56 L 40 56 Z" fill="#1A1A1A" />
              <path d="M 88 52 L 73 56 L 88 56 Z" fill="#1A1A1A" />
            </g>

            {/* Mouth: Neutral */}
            <path className="mouth-neutral" d="M 60 68 Q 64 71 68 68" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />

            {/* Mouth: Happy */}
            <path className="mouth-happy" d="M 58 66 Q 64 74 70 66" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />

            {/* Mouth: Frown */}
            <path className="mouth-frown" d="M 60 70 Q 64 68 68 70" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />

            {/* Mouth: O */}
            <circle className="mouth-o" cx="64" cy="70" r="3" fill="#1A1A1A" />
          </g>
        </g>

        {/* FX: Sleep Zzz */}
        <g className="fx-zzz">
          <g transform="translate(85, 28)">
            <path d="M 0 0 L 8 0 L 0 10 L 8 10" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g transform="translate(97, 18)">
            <path d="M 0 0 L 6 0 L 0 7 L 6 7" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* FX: Steam */}
        <g className="fx-steam">
          <path d="M 45 25 Q 50 15 45 5" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <path d="M 55 20 Q 60 10 55 0" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </g>

        {/* FX: Alert */}
        <g className="fx-alert">
          <circle cx="100" cy="30" r="14" fill="#FFD700" stroke="#B8860B" strokeWidth="2" />
          <rect x="98" y="21" width="4" height="10" rx="2" fill="#1A1A1A" />
          <circle cx="100" cy="36" r="2" fill="#1A1A1A" />
        </g>
      </svg>
    </div>
  );
}
