"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { PROJECT_BOOKS } from "@/data/projectBooks";
import { ProjectBook } from "@/types";
import { DesktopBookCarousel } from "./DesktopBookCarousel";
import { MobileBookCarousel } from "./MobileBookCarousel";
import { MagazineReader } from "./MagazineReader";

export function BookshelfView() {
  const reduce = useReducedMotion();
  const [activeBook, setActiveBook] = useState<ProjectBook | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [desktop, setDesktop] = useState<boolean | null>(null);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const step = (direction: number) => {
    setActiveBook(book => {
      const index = PROJECT_BOOKS.findIndex(item => item.id === book?.id);
      return PROJECT_BOOKS[(index + direction + PROJECT_BOOKS.length) % PROJECT_BOOKS.length];
    });
  };
  return <motion.section id="case-studies" className="dark case-landscape py-16 text-white relative overflow-x-clip"
    initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }} transition={{ duration: .5 }}>
    <div className="max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-[#ff9959]">Case study library</p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-2">Engineering Volumes</h2>
        <p className="mt-2 text-sm sm:text-base text-stone-300">Architecture notes, visual plates, and technical retrospectives.</p>
      </div>
      {desktop === false && <MobileBookCarousel books={PROJECT_BOOKS} activeIndex={mobileIndex} onActiveIndexChange={setMobileIndex} onOpen={setActiveBook} />}
      {desktop === true && <DesktopBookCarousel books={PROJECT_BOOKS} onOpen={setActiveBook} />}
    </div>
    {activeBook && <MagazineReader key={activeBook.id} book={activeBook} onClose={() => setActiveBook(null)}
      onNextVolume={() => step(1)} onPrevVolume={() => step(-1)} />}
  </motion.section>;
}
