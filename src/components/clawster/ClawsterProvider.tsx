"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { SCROLL_REACTIONS } from "@/data/clawster-prompts";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { ClawsterPet, type Mood, type IdleBehavior } from "./ClawsterPet";
import { ClawsterChat } from "./ClawsterChat";
import { AnimatePresence, motion } from "framer-motion";

const PET_SIZE = 120;
const DRAG_THRESHOLD = 3;
const TRACKING_RANGE = 300;
const MAX_PUPIL_OFFSET = 3;
const IDLE_BEHAVIOR_MIN = 5000;
const IDLE_BEHAVIOR_MAX = 15000;
const SLEEP_TIMEOUT = 30000;
const TOOLTIP_DELAY = 1000;

const SECTION_IDS = [
  "hero",
  "about",
  "projects",
  "hackathons",
  "esports",
  "contact",
];

type PokeReaction =
  | { mood: Mood; duration: number }
  | { behavior: IdleBehavior; duration: number };

const POKE_REACTIONS: PokeReaction[] = [
  { mood: "happy", duration: 1500 },
  { mood: "proud", duration: 1800 },
  { mood: "spin", duration: 1000 },
  { mood: "snip", duration: 1200 },
  { mood: "startle", duration: 1200 },
  { mood: "snarky", duration: 1500 },
  { mood: "huff", duration: 1500 },
  { behavior: "snip_claws", duration: 1500 },
  { behavior: "wiggle", duration: 1200 },
  { behavior: "yawn", duration: 2500 },
  { behavior: "stretch", duration: 2000 },
  { behavior: "look_around", duration: 2000 },
  { behavior: "blink", duration: 400 },
];

const IDLE_BEHAVIORS: { type: IdleBehavior; duration: number }[] = [
  { type: "blink", duration: 400 },
  { type: "look_around", duration: 2000 },
  { type: "snip_claws", duration: 1500 },
  { type: "yawn", duration: 2500 },
  { type: "stretch", duration: 2000 },
  { type: "wiggle", duration: 1200 },
];

function getSavedPosition(): { x: number; y: number } {
  if (typeof window === "undefined") return { x: 0, y: 0 };
  try {
    const saved = localStorage.getItem("clawster-position");
    if (saved) {
      const pos = JSON.parse(saved);
      // Validate still in viewport
      if (pos.x >= 0 && pos.y >= 0 && pos.x < window.innerWidth && pos.y < window.innerHeight) {
        return pos;
      }
    }
  } catch { /* ignore */ }
  // Default: bottom-right
  return { x: window.innerWidth - PET_SIZE - 16, y: window.innerHeight - PET_SIZE - 16 };
}

export function ClawsterProvider() {
  const [chatOpen, setChatOpen] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [idleBehavior, setIdleBehavior] = useState<IdleBehavior>(null);
  const [isWalking, setIsWalking] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const [pupilOffset, setPupilOffset] = useState<{ x: number; y: number } | null>(null);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [positionLoaded, setPositionLoaded] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [showTooltip, setShowTooltip] = useState(false);
  const [lastSection, setLastSection] = useState("");

  const activeSection = useScrollSpy(SECTION_IDS);

  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const dragPosRef = useRef({ x: 0, y: 0 });
  const pokeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const sleepTimerRef = useRef<NodeJS.Timeout | null>(null);
  const tooltipTimerRef = useRef<NodeJS.Timeout | null>(null);
  const petRef = useRef<HTMLDivElement>(null);

  // Load position from localStorage on mount
  useEffect(() => {
    setPosition(getSavedPosition());
    setPositionLoaded(true);
  }, []);

  // Save position to localStorage
  useEffect(() => {
    if (positionLoaded) {
      localStorage.setItem("clawster-position", JSON.stringify(position));
    }
  }, [position, positionLoaded]);

  // Scroll reactions
  useEffect(() => {
    if (activeSection && activeSection !== lastSection) {
      setLastSection(activeSection);
      const reactions = SCROLL_REACTIONS[activeSection];
      if (reactions) {
        const msg = reactions[Math.floor(Math.random() * reactions.length)];
        setBubble(msg);
        setMood("snarky");
        const timer = setTimeout(() => {
          setBubble(null);
          setMood("idle");
        }, 4000);
        return () => clearTimeout(timer);
      }
    }
  }, [activeSection, lastSection]);

  // Sleep after idle
  useEffect(() => {
    if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);

    if (!chatOpen && mood === "idle" && !isWalking) {
      sleepTimerRef.current = setTimeout(() => {
        setMood("sleep");
      }, SLEEP_TIMEOUT);
    }

    return () => {
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    };
  }, [chatOpen, mood, isWalking]);

  // Random idle behaviors
  useEffect(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);

    if (mood !== "idle" || isWalking || chatOpen) return;

    function scheduleIdle() {
      const delay = IDLE_BEHAVIOR_MIN + Math.random() * (IDLE_BEHAVIOR_MAX - IDLE_BEHAVIOR_MIN);
      idleTimerRef.current = setTimeout(() => {
        if (mood !== "idle" || isWalking) return;

        const behavior = IDLE_BEHAVIORS[Math.floor(Math.random() * IDLE_BEHAVIORS.length)];
        setIdleBehavior(behavior.type);

        setTimeout(() => {
          setIdleBehavior(null);
        }, behavior.duration);

        scheduleIdle();
      }, delay);
    }

    scheduleIdle();

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [mood, isWalking, chatOpen]);

  // Cursor tracking for pupils
  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      if (mood !== "idle" || isWalking || !petRef.current) {
        setPupilOffset(null);
        return;
      }

      const petCenterX = position.x + PET_SIZE / 2;
      const petCenterY = position.y + PET_SIZE / 2;

      const dx = e.clientX - petCenterX;
      const dy = e.clientY - petCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < TRACKING_RANGE && distance > 0) {
        const nx = dx / distance;
        const ny = dy / distance;
        setPupilOffset({
          x: Math.round(nx * MAX_PUPIL_OFFSET * 10) / 10,
          y: Math.round(ny * MAX_PUPIL_OFFSET * 10) / 10,
        });
      } else {
        setPupilOffset(null);
      }
    }

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [mood, isWalking, position]);

  // Constrain position to viewport
  const constrainPosition = useCallback((x: number, y: number) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    return {
      x: Math.max(0, Math.min(x, vw - PET_SIZE)),
      y: Math.max(0, Math.min(y, vh - PET_SIZE)),
    };
  }, []);

  // Drag handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return; // Only left-click drags
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    dragPosRef.current = { ...position };

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!isDraggingRef.current) return;

      const deltaX = moveEvent.clientX - dragStartRef.current.x;
      const deltaY = moveEvent.clientY - dragStartRef.current.y;

      if (Math.abs(deltaX) > DRAG_THRESHOLD || Math.abs(deltaY) > DRAG_THRESHOLD) {
        didDragRef.current = true;
      }

      if (didDragRef.current) {
        setIsWalking(true);
        setFacingLeft(deltaX < -DRAG_THRESHOLD);
        const newPos = constrainPosition(
          dragPosRef.current.x + deltaX,
          dragPosRef.current.y + deltaY
        );
        setPosition(newPos);
      }
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      setIsWalking(false);
      setFacingLeft(false);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      // Reset didDrag after a tick so onClick can still check it
      requestAnimationFrame(() => {
        didDragRef.current = false;
      });
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  }, [position, constrainPosition]);

  // Touch drag handlers
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartRef.current = { x: touch.clientX, y: touch.clientY };
    dragPosRef.current = { ...position };
  }, [position]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - dragStartRef.current.x;
    const deltaY = touch.clientY - dragStartRef.current.y;

    if (Math.abs(deltaX) > DRAG_THRESHOLD || Math.abs(deltaY) > DRAG_THRESHOLD) {
      didDragRef.current = true;
    }

    if (didDragRef.current) {
      e.preventDefault();
      setIsWalking(true);
      setFacingLeft(deltaX < -DRAG_THRESHOLD);
      const newPos = constrainPosition(
        dragPosRef.current.x + deltaX,
        dragPosRef.current.y + deltaY
      );
      setPosition(newPos);
    }
  }, [constrainPosition]);

  const handleTouchEnd = useCallback(() => {
    isDraggingRef.current = false;
    setIsWalking(false);
    setFacingLeft(false);
  }, []);

  // Left-click = poke reaction
  const handleClick = useCallback(() => {
    if (didDragRef.current) return;

    // Clear any existing poke timeout
    if (pokeTimeoutRef.current) clearTimeout(pokeTimeoutRef.current);

    const reaction = POKE_REACTIONS[Math.floor(Math.random() * POKE_REACTIONS.length)];

    if ("mood" in reaction) {
      setMood(reaction.mood);
      setIdleBehavior(null);
      pokeTimeoutRef.current = setTimeout(() => {
        setMood("idle");
      }, reaction.duration);
    } else {
      setIdleBehavior(reaction.behavior);
      pokeTimeoutRef.current = setTimeout(() => {
        setIdleBehavior(null);
      }, reaction.duration);
    }

    setBubble(null);
  }, []);

  // Right-click = toggle chat
  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setChatOpen((prev) => !prev);
    setMood("happy");
    setBubble(null);
    if (pokeTimeoutRef.current) clearTimeout(pokeTimeoutRef.current);
    pokeTimeoutRef.current = setTimeout(() => {
      setMood("idle");
    }, 1500);
  }, []);

  // Tooltip on hover
  const handleMouseEnter = useCallback(() => {
    tooltipTimerRef.current = setTimeout(() => {
      setShowTooltip(true);
    }, TOOLTIP_DELAY);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (tooltipTimerRef.current) clearTimeout(tooltipTimerRef.current);
    setShowTooltip(false);
  }, []);

  if (!positionLoaded) return null;

  return (
    <>
      {/* Speech bubble */}
      <AnimatePresence>
        {bubble && !chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            style={{
              position: "fixed",
              left: position.x + PET_SIZE / 2,
              top: position.y - 8,
              transform: "translate(-50%, -100%)",
              zIndex: 45,
            }}
            className="bg-bg-card border border-border rounded-md px-3 py-2 max-w-64 text-xs text-text-body shadow-lg"
          >
            <span className="text-accent">{">"} </span>
            {bubble}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <ClawsterChat
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        currentSection={activeSection}
        petPosition={position}
        petSize={PET_SIZE}
      />

      {/* Pet */}
      <div
        ref={petRef}
        className="fixed z-40"
        style={{
          left: position.x,
          top: position.y,
          width: PET_SIZE,
          height: PET_SIZE,
        }}
        onMouseDown={handleMouseDown}
        onClick={handleClick}
        onContextMenu={handleContextMenu}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <ClawsterPet
          mood={mood}
          idleBehavior={idleBehavior}
          isWalking={isWalking}
          facingLeft={facingLeft}
          pupilOffset={pupilOffset}
          showTooltip={showTooltip}
          size={PET_SIZE}
        />
      </div>
    </>
  );
}
