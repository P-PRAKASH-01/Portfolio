"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Send,
  X,
  RotateCcw,
  ArrowUpRight,
  Navigation,
  Sun,
  Moon,
  Terminal,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import {
  BIRD_COMMANDS,
  BotAction,
  getBirdReply,
  STARTER_CHIPS,
} from "@/lib/birdKnowledge";

interface ChatMessage {
  id: string;
  sender: "bird" | "user";
  text: string;
  actions?: BotAction[];
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome",
    sender: "bird",
    text: "Chirp! I'm Kiki, Prakash's portfolio guide. Ask me anything about his projects, skills, or experience — or use commands like /projects or /help!",
    actions: [
      { label: "Projects", type: "scroll", target: "#projects" },
      { label: "Skills", type: "scroll", target: "#skills" },
      { label: "Resume PDF", type: "link", target: "/assets/CV/Prakash_P.pdf" },
    ],
  };
}

export function MinecraftBirdBot() {
  const reduceMotion = useReducedMotion();
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(),
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesPaneRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);

    const tooltipTimer = window.setTimeout(() => {
      setShowTooltip(false);
    }, 5000);

    return () => {
      window.clearTimeout(tooltipTimer);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      const pane = messagesPaneRef.current;
      if (pane) pane.scrollTo({ top: pane.scrollHeight, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }, [messages, isOpen, reduceMotion]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const matchingCommands = useMemo(() => {
    const trimmed = input.trim().toLowerCase();
    if (!trimmed.startsWith("/")) return [];
    return BIRD_COMMANDS.filter((c) => c.command.startsWith(trimmed));
  }, [input]);

  const sendQuery = (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === "/clear") {
      setMessages([createWelcomeMessage()]);
      setInput("");
      return;
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    const reply = getBirdReply(trimmed, theme);
    const birdMsg: ChatMessage = {
      id: `bird-${Date.now() + 1}`,
      sender: "bird",
      text: reply.text,
      actions: reply.actions,
    };

    setMessages((prev) => [...prev, userMsg, birdMsg]);
    setInput("");
  };

  const handleAction = (action: BotAction) => {
    if (action.type === "scroll") {
      const targetEl = document.querySelector(action.target);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
      if (window.innerWidth < 640) {
        setIsOpen(false);
      }
      return;
    }

    if (action.type === "link") {
      window.open(action.target, "_blank", "noopener,noreferrer");
      return;
    }

    if (action.type === "theme") {
      toggleTheme();
      return;
    }

    if (action.type === "command") {
      sendQuery(action.target);
    }
  };

  const handleToggleOpen = () => {
    setShowTooltip(false);
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => inputRef.current?.focus(), 120);
      }
      return next;
    });
  };

  if (!mounted) return null;

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
          {/* Chat Panel */}
          <AnimatePresence>
            {isOpen && (
              <motion.section
                key="bird-chat-panel"
                aria-label="Kiki Portfolio Assistant"
                initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.95 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-[calc(100vw-2rem)] sm:w-[370px] max-h-[min(72dvh,calc(100dvh-110px))] flex flex-col rounded-2xl border border-black/10 dark:border-white/15 bg-white/95 dark:bg-[#0E1018]/95 backdrop-blur-xl shadow-2xl overflow-hidden"
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-black/10 dark:border-white/10 bg-[#F6F2EA]/80 dark:bg-white/[0.03]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FF7018]/15 border border-[#FF7018]/30 flex items-center justify-center overflow-hidden">
                      <Image
                        src="/assets/minecraft-parrot.png"
                        alt="Kiki Parrot"
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-semibold text-[#14161F] dark:text-white leading-none">
                          Kiki
                        </h3>
                        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                      </div>
                      <p className="text-[11px] font-mono text-black/55 dark:text-white/55 mt-0.5">
                        Portfolio Guide · /help
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setMessages([createWelcomeMessage()])}
                      title="Reset chat"
                      aria-label="Reset chat"
                      className="p-1.5 rounded-lg text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      title="Close assistant"
                      aria-label="Close assistant"
                      className="p-1.5 rounded-lg text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div ref={messagesPaneRef} role="log" aria-live="polite" className="flex-1 overflow-y-auto px-4 py-3 space-y-3 text-sm">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.sender === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line leading-relaxed text-[13px] ${
                          msg.sender === "user"
                            ? "bg-[#FF7018] text-white rounded-br-sm"
                            : "bg-black/[0.045] dark:bg-white/[0.06] text-[#14161F] dark:text-white/90 border border-black/5 dark:border-white/10 rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>

                      {msg.actions && msg.actions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2 max-w-[92%]">
                          {msg.actions.map((action) => (
                            <button
                              key={`${msg.id}-${action.label}`}
                              type="button"
                              onClick={() => handleAction(action)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border border-[#FF7018]/35 bg-[#FF7018]/10 text-[#C94A00] dark:text-[#FF9554] hover:bg-[#FF7018]/20 transition-colors"
                            >
                              {action.type === "scroll" && (
                                <Navigation className="w-3 h-3" />
                              )}
                              {action.type === "link" && (
                                <ArrowUpRight className="w-3 h-3" />
                              )}
                              {action.type === "theme" &&
                                (theme === "dark" ? (
                                  <Sun className="w-3 h-3" />
                                ) : (
                                  <Moon className="w-3 h-3" />
                                ))}
                              {action.type === "command" && (
                                <Terminal className="w-3 h-3" />
                              )}
                              <span>{action.label}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Starter Chips */}
                <div className="px-3 pt-2 pb-1 flex flex-wrap gap-1.5 border-t border-black/5 dark:border-white/5">
                  {STARTER_CHIPS.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => sendQuery(chip.query)}
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-black/[0.04] dark:bg-white/[0.06] text-black/70 dark:text-white/75 hover:bg-[#FF7018]/15 hover:text-[#C94A00] dark:hover:text-[#FF9554] transition-colors"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>

                {/* Slash Command Autocomplete */}
                {matchingCommands.length > 0 && (
                  <div className="mx-3 mb-1 rounded-xl border border-black/10 dark:border-white/10 bg-[#F6F2EA] dark:bg-[#151824] p-1 max-h-36 overflow-y-auto">
                    {matchingCommands.map((cmd) => (
                      <button
                        key={cmd.command}
                        type="button"
                        onClick={() => sendQuery(cmd.command)}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-xs hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                      >
                        <span className="font-mono font-semibold text-[#FF7018]">
                          {cmd.command}
                        </span>
                        <span className="text-[11px] text-black/55 dark:text-white/55 truncate ml-2">
                          {cmd.description}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Input Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendQuery(input);
                  }}
                  className="p-3 pt-2 flex items-center gap-2"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Prakash or type /help..."
                    aria-label="Ask Kiki a question or type a command"
                    className="flex-1 px-3 py-2 rounded-xl text-xs sm:text-sm bg-black/[0.045] dark:bg-white/[0.06] text-[#14161F] dark:text-white placeholder:text-black/45 dark:placeholder:text-white/40 border border-black/10 dark:border-white/10 focus:outline-none focus:border-[#FF7018]"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="p-2.5 rounded-xl bg-[#FF7018] hover:bg-[#C94A00] text-white transition-colors shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Perched Bird Trigger + Speech Tooltip */}
          <div className="relative flex items-center">
            <AnimatePresence>
              {showTooltip && !isOpen && (
                <motion.button
                  key="bird-tooltip"
                  type="button"
                  onClick={handleToggleOpen}
                  initial={{ opacity: 0, x: 10, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 8, scale: 0.92 }}
                  className="mr-2.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white/95 dark:bg-[#131622]/95 text-[#14161F] dark:text-white border border-black/10 dark:border-white/15 shadow-lg whitespace-nowrap"
                >
                  Chirp! Ask me or type{" "}
                  <span className="font-mono text-[#FF7018]">/help</span>
                </motion.button>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={handleToggleOpen}
              aria-label={isOpen ? "Close Kiki assistant" : "Open Kiki assistant"}
              aria-expanded={isOpen}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              className="group relative flex items-center justify-center rounded-2xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018]"
            >
              <Image
                src="/assets/minecraft-parrot.png"
                alt="Kiki the Minecraft Parrot"
                width={76}
                height={76}
                priority
                className="w-16 h-16 sm:w-[76px] sm:h-[76px] object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] transition-transform"
              />
              {!isOpen && (
                <span className="absolute -top-0.5 -right-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-mono font-semibold bg-[#FF7018] text-white shadow">
                  /help
                </span>
              )}
            </motion.button>
          </div>
        </div>
  );
}

