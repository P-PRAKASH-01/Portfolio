"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "motion/react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const items = [
  { label: "Overview", id: "home" },
  { label: "Work", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Credentials", id: "certificates" },
  { label: "Capabilities", id: "skills" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      let current = "home";
      for (const id of [...items.map(item => item.id), "contact"]) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 150) current = id;
      }
      setActive(current);
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1100px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const themeButton = <button type="button" className="studio-nav-icon" onClick={toggleTheme}
    aria-label={theme === "dark" ? "Switch to daylight scene" : "Switch to dusk scene"}>
    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
  </button>;
  return (
    <header ref={header} className="studio-nav">
      <div className="studio-nav-bar">
        <a href="#home" className="studio-brand" onClick={() => setOpen(false)} aria-label="Prakash P., home">
          <span className="studio-brand-mark">P<span>.</span></span>
          <span className="studio-brand-name">Prakash P.<small>Creative developer</small></span>
        </a>
        <nav className="studio-desktop-links" aria-label="Main navigation">
          {items.map(item => <a key={item.id} href={"#" + item.id} aria-current={active === item.id ? "location" : undefined}>{item.label}</a>)}
        </nav>
        <div className="studio-nav-actions">
          {themeButton}
          <a className="studio-nav-contact" href="#contact" aria-current={active === "contact" ? "location" : undefined}>Let’s talk <ArrowUpRight size={16} /></a>
          <button ref={menuButton} type="button" className="studio-nav-icon studio-menu-toggle" onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <motion.div className="studio-nav-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <AnimatePresence>
        {open && <motion.nav id="mobile-navigation" className="studio-mobile-links" aria-label="Mobile navigation"
          initial={reduce ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: .18 }}>
          {[...items, { label: "Contact", id: "contact" }].map((item, index) =>
            <a key={item.id} href={"#" + item.id} onClick={() => setOpen(false)} aria-current={active === item.id ? "location" : undefined}>
              <span>{item.label}</span><small>{String(index + 1).padStart(2, "0")}</small>
            </a>)}
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}
