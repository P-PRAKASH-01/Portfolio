"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Github, Pause, Play } from "lucide-react";
import { PROJECT_BOOKS } from "@/data/projectBooks";
import { ProjectBook } from "@/types";

export function NatureShowcase({ onOpen }: { onOpen: (book: ProjectBook) => void }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref);
  const reduce = useReducedMotion();
  const project = PROJECT_BOOKS[index];
  const move = (step: number) => setIndex(i => (i + step + PROJECT_BOOKS.length) % PROJECT_BOOKS.length);
  useEffect(() => {
    if (!playing || reduce || !visible) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % PROJECT_BOOKS.length), 4000);
    return () => window.clearInterval(timer);
  }, [playing, reduce, visible]);
  return <section ref={ref} id="projects" className="nature-showcase" aria-label="Project showcase slideshow">
    <div className="nature-scene" />
    <div className="nature-content">
      <p className="nature-eyebrow"><span /> Project showcase</p>
      <div className="nature-layout">
        <div className="nature-copy">
          <p className="nature-number">PROJECT {String(index + 1).padStart(2, "0")} / {String(PROJECT_BOOKS.length).padStart(2, "0")}</p>
          <h2>{project.name}</h2>
          <p className="nature-tag">{project.category}</p>
          <p className="nature-description">{project.tagline}</p>
          <div className="nature-links">
            <button type="button" onClick={() => { setPlaying(false); onOpen(project); }}><BookOpen size={17}/> Case study <ArrowUpRight size={15}/></button>
            {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={15}/></a>}
          </div>
        </div>
        <div className="nature-art">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={project.id} className="nature-art-image"
              initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }} transition={{ duration: .25 }}>
              <Image src={project.specimen?.image || project.image} alt={project.name + " project artwork"} fill sizes="(max-width: 800px) 90vw, 50vw" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="nature-controls">
        <div className="nature-tabs" aria-label="Select project">
          {PROJECT_BOOKS.map((p, i) => <button type="button" key={p.id} aria-label={p.name} aria-pressed={i === index} onClick={() => setIndex(i)}>{String(i+1).padStart(2,"0")}</button>)}
        </div>
        <div className="nature-arrows">
          {!reduce && <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>}
          <button type="button" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft size={18}/></button>
          <button type="button" aria-label="Next project" onClick={() => move(1)}><ArrowRight size={18}/></button>
        </div>
      </div>
      <a className="nature-library-link" href="#case-studies">Explore the book collection <ArrowUpRight size={15}/></a>
      <a className="nature-credit" href="https://commons.wikimedia.org/wiki/File:Sunset_at_a_Mountain_Meadow_(51421329695).jpg" target="_blank" rel="noreferrer">Landscape · GlacierNPS / Public domain</a>
    </div>
  </section>;
}
