"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HangingBadge() {
  const reduce = useReducedMotion();
  const target = useMotionValue(0);
  const angle = useSpring(target, { stiffness: 95, damping: 10, mass: 1.1 });
  useEffect(() => {
    if (reduce) return;
    target.set(-3);
    const timer = window.setTimeout(() => target.set(0), 350);
    return () => window.clearTimeout(timer);
  }, [reduce, target]);
  return <div className="badge-stage">
    <div className="badge-anchor" aria-hidden="true" />
    <motion.div className="badge-hanger" style={{ rotate: reduce ? 0 : angle, transformOrigin: "50% 0%" }}>
      <span className="badge-strap" aria-hidden="true" />
      <span className="badge-clip" aria-hidden="true" />
      <motion.button type="button" className="id-badge" aria-label="Interactive ID card. Drag or use left and right arrow keys to swing."
        onPan={(_, info) => { if (!reduce) target.set(Math.max(-22, Math.min(22, info.offset.x / 5))); }}
        onPanEnd={() => target.set(0)}
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            if (!reduce) { target.set(e.key === "ArrowLeft" ? -12 : 12); window.setTimeout(() => target.set(0), 220); }
          }
        }}
        onClick={() => { if (!reduce) { target.set(7); window.setTimeout(() => target.set(0), 200); } }}>
        <span className="badge-top"><span className="badge-mark">P<span>.</span></span><span>CREATIVE STUDIO<br/>IDENTITY / 026</span></span>
        <span className="badge-photo"><Image src={PERSONAL_INFO.profileImage} alt="Prakash P." fill priority sizes="(max-width: 800px) 65vw, 300px" /></span>
        <span className="badge-details"><strong>Prakash P.</strong><span>Creative Developer</span></span>
        <span className="badge-bottom"><span>KPRIET · AIML</span><span className="badge-barcode" aria-hidden="true" /></span>
      </motion.button>
    </motion.div>
    <span className="badge-hint">Drag to swing</span>
  </div>;
}
