"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Github } from "lucide-react";
import { PROJECT_BOOKS } from "@/data/projectBooks";

const MagazineReader = dynamic(() => import("./bookshelf/MagazineReader").then(m => m.MagazineReader), { ssr: false });

export function ProjectsSection() {
  const [selected, setSelected] = useState(0);
  const [reading, setReading] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const reduce = useReducedMotion();
  const book = PROJECT_BOOKS[selected];
  const select = (index: number) => setSelected((index + PROJECT_BOOKS.length) % PROJECT_BOOKS.length);
  const closeReader = useCallback(() => {
    setReading(null);
    requestAnimationFrame(() => trigger.current?.focus());
  }, []);
  return (
    <section id="projects" className="work-studio">
      <div className="work-studio-inner">
        <div className="work-heading">
          <div><p className="work-eyebrow"><span /> 01 / Selected work</p><h2>Projects in focus<span>.</span></h2></div>
          <p>Explore six builds across web engineering, AI and interactive systems.</p>
        </div>
        <div className="work-browser">
          <div className="work-feature">
            <div className="work-image">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={book.id} className="work-image-motion" initial={reduce ? false : { opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
                  <Image src={book.specimen?.image || book.image} alt={book.name + " project artwork"} fill sizes="(max-width: 850px) 90vw, 60vw" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="work-feature-info">
              <div><p className="work-eyebrow">{book.category} / {String(selected + 1).padStart(2, "0")}</p><h3>{book.name}</h3></div>
              <div className="work-arrows">
                <button type="button" aria-label="Previous project" onClick={() => select(selected - 1)}><ArrowLeft size={18} /></button>
                <button type="button" aria-label="Next project" onClick={() => select(selected + 1)}><ArrowRight size={18} /></button>
              </div>
            </div>
            <p className="work-summary">{book.tagline}</p>
            <div className="work-links">
              <button type="button" onClick={e => { trigger.current = e.currentTarget; setReading(selected); }}><BookOpen size={16} /> Case study <ArrowUpRight size={15} /></button>
              {book.live && <a href={book.live} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={15} /></a>}
              {book.github && <a href={book.github} target="_blank" rel="noreferrer"><Github size={15} /> Source</a>}
            </div>
          </div>
          <div className="work-list" aria-label="Select a project">
            {PROJECT_BOOKS.map((item, index) => <button type="button" key={item.id} aria-pressed={selected === index} onClick={() => select(index)}>
              <span className="work-list-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="work-list-text"><strong>{item.name}</strong><small>{item.category}</small></span>
              <ArrowUpRight size={17} />
            </button>)}
          </div>
        </div>
      </div>
      {reading !== null && <MagazineReader key={reading} book={PROJECT_BOOKS[reading]} onClose={closeReader}
        onNextVolume={() => setReading((reading + 1) % PROJECT_BOOKS.length)}
        onPrevVolume={() => setReading((reading - 1 + PROJECT_BOOKS.length) % PROJECT_BOOKS.length)} />}
    </section>
  );
}
