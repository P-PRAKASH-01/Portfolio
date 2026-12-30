"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Code2, Cpu, Layers3 } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const disciplines = [
  { name: "Web engineering", line: "the web.", description: "Full-stack experiences built with thoughtful interfaces and reliable architecture.", icon: Code2 },
  { name: "AI & ML", line: "intelligence.", description: "Practical machine learning and AI integrations that solve real-world problems.", icon: Cpu },
  { name: "Interface design", line: "interfaces.", description: "Expressive, responsive interfaces shaped around the people who use them.", icon: Layers3 },
];

export function HeroSection() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const discipline = disciplines[active];
  return (
    <section id="home" className="studio-hero">
      <div className="studio-hero-inner">
        <div className="studio-copy">
          <div className="studio-kicker"><span className="studio-dot" /> Available for work <span className="studio-kicker-divider" /> Coimbatore, India</div>
          <p className="studio-name">Prakash P. <span> / Creative developer</span></p>
          <h1>Building for<br /><span className="studio-changing-line">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={discipline.line} initial={reduce ? false : { y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduce ? { opacity: 0 } : { y: -24, opacity: 0 }} transition={{ duration: 0.24 }}>{discipline.line}</motion.span>
            </AnimatePresence>
          </span></h1>
          <div className="discipline-options" aria-label="Explore disciplines">
            {disciplines.map((item, index) => {
              const Icon = item.icon;
              return <button key={item.name} type="button" aria-pressed={active === index} onClick={() => setActive(index)}><Icon size={15} strokeWidth={1.8} />{item.name}</button>;
            })}
          </div>
          <p className="studio-description">{discipline.description} I’m a CSE (AIML) student at KPRIET.</p>
          <div className="studio-actions">
            <a className="studio-primary" href="#projects">Explore work <ArrowUpRight size={18} /></a>
            <a className="studio-secondary" href={PERSONAL_INFO.resumePath} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="portrait-stage" aria-label="Portrait of Prakash P.">
          <div className="portrait-grid" aria-hidden="true" />
          <div className="portrait-orbit orbit-one" aria-hidden="true" />
          <div className="portrait-orbit orbit-two" aria-hidden="true" />
          <div className="portrait-frame">
            <Image src={PERSONAL_INFO.profileImage} alt="Prakash P." fill priority sizes="(max-width: 800px) 80vw, 390px" />
          </div>
          <div className="portrait-index" aria-hidden="true"><span>FIG. 01</span><span>PR / 26</span></div>
          <div className="portrait-caption"><span className="studio-dot" /> Design + Engineering</div>
        </div>
      </div>
      <div className="studio-hero-bottom"><a href="#projects"><ArrowDown size={15} /> Scroll to work</a><span>Portfolio / 2026</span></div>
    </section>
  );
}
