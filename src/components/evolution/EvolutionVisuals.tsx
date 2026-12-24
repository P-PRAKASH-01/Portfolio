"use client";

import React, { useId } from "react";
import { motion } from "motion/react";

interface EvolutionVisualsProps {
  activeStage: number;
  shouldReduceMotion: boolean;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function EvolutionVisuals({
  activeStage,
  shouldReduceMotion,
}: EvolutionVisualsProps) {
  switch (activeStage) {
    case 0:
      return <FoundationsSchematic shouldReduceMotion={shouldReduceMotion} />;
    case 1:
      return <SoftwareSchematic shouldReduceMotion={shouldReduceMotion} />;
    case 2:
      return <FullStackSchematic shouldReduceMotion={shouldReduceMotion} />;
    case 3:
    default:
      return <IntelligentSystemsSchematic shouldReduceMotion={shouldReduceMotion} />;
  }
}

function FoundationsSchematic({ shouldReduceMotion }: { shouldReduceMotion: boolean }) {
  const rawId = useId();
  const patternId = `grid-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Electrical and core engineering signal schematic"
    >
      <defs>
        <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeWidth="0.75"
          />
        </pattern>
      </defs>
      <rect width="420" height="260" rx="10" fill={`url(#${patternId})`} />

      {/* Circuit Bus Lines */}
      <path
        d="M 36 130 L 105 130 L 130 90 L 210 90 L 235 130 L 384 130"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
      <path
        d="M 105 130 L 130 170 L 210 170 L 235 130"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2"
      />

      {/* Animated Signal Waveform */}
      <motion.path
        d="M 36 130 L 105 130 L 130 90 L 210 90 L 235 130 L 275 130 L 290 100 L 310 160 L 325 130 L 384 130"
        fill="none"
        stroke="#FF7018"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.3 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease }}
      />

      {/* Nodes */}
      {[
        { cx: 65, cy: 130, label: "VCC / LOGIC" },
        { cx: 170, cy: 90, label: "GATE ARRAY" },
        { cx: 170, cy: 170, label: "CS CORE" },
        { cx: 345, cy: 130, label: "SIGNAL OUT" },
      ].map((n, i) => (
        <g key={n.label}>
          <motion.circle
            cx={n.cx}
            cy={n.cy}
            r="6"
            className="fill-[#FFFDF9] dark:fill-[#15161D]"
            stroke="#FF7018"
            strokeWidth="2"
            initial={shouldReduceMotion ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.15 * i, ease }}
          />
          <text
            x={n.cx}
            y={n.cy - 14}
            textAnchor="middle"
            className="fill-[#6B7080] dark:fill-[#9CA3AF] font-mono text-[9px] tracking-widest"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SoftwareSchematic({ shouldReduceMotion }: { shouldReduceMotion: boolean }) {
  const modules = [
    { x: 38, y: 46, w: 104, h: 52, title: "UI / UX", sub: "Compose & Views" },
    { x: 158, y: 46, w: 104, h: 52, title: "STATE", sub: "ViewModel / Flow" },
    { x: 278, y: 46, w: 104, h: 52, title: "DOMAIN", sub: "Java / Kotlin" },
    { x: 98, y: 154, w: 224, h: 56, title: "COLLABSPACE CORE", sub: "P2P Networking & Modular Architecture" },
  ];

  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Modular software engineering architecture diagram"
    >
      {/* Connectors */}
      <motion.path
        d="M 90 98 L 90 126 L 210 126 L 210 154 M 210 98 L 210 154 M 330 98 L 330 126 L 210 126"
        fill="none"
        stroke="#FF7018"
        strokeOpacity="0.65"
        strokeWidth="2"
        initial={shouldReduceMotion ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease }}
      />

      {modules.map((m, i) => (
        <motion.g
          key={m.title}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 * i, ease }}
        >
          <rect
            x={m.x}
            y={m.y}
            width={m.w}
            height={m.h}
            rx="8"
            className="fill-[#FFFDF9] dark:fill-[#101116]"
            stroke={i === 3 ? "#FF7018" : "currentColor"}
            strokeOpacity={i === 3 ? 0.85 : 0.2}
            strokeWidth="1.5"
          />
          <text
            x={m.x + m.w / 2}
            y={m.y + 22}
            textAnchor="middle"
            className="fill-[#14161F] dark:fill-white font-mono text-[10px] font-bold tracking-wider"
          >
            {m.title}
          </text>
          <text
            x={m.x + m.w / 2}
            y={m.y + 39}
            textAnchor="middle"
            className="fill-[#6B7080] dark:fill-[#9CA3AF] font-mono text-[9px]"
          >
            {m.sub}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

function FullStackSchematic({ shouldReduceMotion }: { shouldReduceMotion: boolean }) {
  const tiers = [
    { x: 30, title: "CLIENT", sub: "Next.js / React", tag: "EDGE UI" },
    { x: 158, title: "API / AUTH", sub: "REST / RLS", tag: "LOGIC" },
    { x: 286, title: "DATA", sub: "Postgres / Storage", tag: "PERSIST" },
  ];

  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Full-stack client, API, and database pipeline"
    >
      {/* Request & Response Pipes */}
      <motion.path
        d="M 134 114 L 158 114 M 262 114 L 286 114"
        stroke="#FF7018"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={shouldReduceMotion ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease }}
      />
      <motion.path
        d="M 286 144 L 262 144 M 158 144 L 134 144"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.75"
        strokeDasharray="4 4"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />

      {tiers.map((t, i) => (
        <motion.g
          key={t.title}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 * i, ease }}
        >
          <rect
            x={t.x}
            y="72"
            width="104"
            height="116"
            rx="10"
            className="fill-[#FFFDF9] dark:fill-[#101116]"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <text
            x={t.x + 52}
            y="98"
            textAnchor="middle"
            className="fill-[#EA580C] dark:fill-[#FF7018] font-mono text-[9px] font-bold tracking-widest"
          >
            {t.tag}
          </text>
          <text
            x={t.x + 52}
            y="128"
            textAnchor="middle"
            className="fill-[#14161F] dark:fill-white font-mono text-[11px] font-bold"
          >
            {t.title}
          </text>
          <text
            x={t.x + 52}
            y="150"
            textAnchor="middle"
            className="fill-[#6B7080] dark:fill-[#9CA3AF] font-mono text-[9px]"
          >
            {t.sub}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

function IntelligentSystemsSchematic({
  shouldReduceMotion,
}: {
  shouldReduceMotion: boolean;
}) {
  const inputs = [65, 130, 195];
  const hidden = [85, 175];

  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-auto select-none"
      role="img"
      aria-label="AI and intelligent systems inference graph"
    >
      {/* Synapses */}
      {inputs.map((iy) =>
        hidden.map((hy) => (
          <motion.line
            key={`${iy}-${hy}`}
            x1="86"
            y1={iy}
            x2="206"
            y2={hy}
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            initial={shouldReduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease }}
          />
        ))
      )}
      {hidden.map((hy) => (
        <motion.line
          key={`out-${hy}`}
          x1="206"
          y1={hy}
          x2="334"
          y2="130"
          stroke="#FF7018"
          strokeOpacity="0.7"
          strokeWidth="2"
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
        />
      ))}

      {/* Input Nodes */}
      {inputs.map((y, idx) => (
        <g key={`in-${y}`}>
          <circle
            cx="86"
            cy={y}
            r="10"
            className="fill-[#FFFDF9] dark:fill-[#101116]"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <text
            x="56"
            y={y + 3}
            textAnchor="end"
            className="fill-[#6B7080] dark:fill-[#9CA3AF] font-mono text-[9px]"
          >
            {idx === 0 ? "TELEM" : idx === 1 ? "IMAGE" : "QUERY"}
          </text>
        </g>
      ))}

      {/* Hidden Inference Nodes */}
      {hidden.map((y) => (
        <motion.circle
          key={`hid-${y}`}
          cx="206"
          cy={y}
          r="14"
          className="fill-[#FFFDF9] dark:fill-[#15161D]"
          stroke="#FF7018"
          strokeWidth="2"
          initial={shouldReduceMotion ? false : { scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.45, ease }}
        />
      ))}

      {/* Output Decision Node */}
      <motion.g
        initial={shouldReduceMotion ? false : { scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.25, ease }}
      >
        <circle
          cx="334"
          cy="130"
          r="18"
          className="fill-[#FF7018]/15"
          stroke="#FF7018"
          strokeWidth="2.5"
        />
        <text
          x="334"
          y="168"
          textAnchor="middle"
          className="fill-[#14161F] dark:fill-white font-mono text-[9px] font-bold tracking-wider"
        >
          INFERENCE
        </text>
      </motion.g>
    </svg>
  );
}
