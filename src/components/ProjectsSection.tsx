"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { ProjectBook } from "@/types";
import { BookshelfView } from "./bookshelf/BookshelfView";
import { NatureShowcase } from "./NatureShowcase";

const MagazineReader = dynamic(() => import("./bookshelf/MagazineReader").then(m => m.MagazineReader), { ssr: false });

export function ProjectsSection() {
  const [book, setBook] = useState<ProjectBook | null>(null);
  const close = useCallback(() => setBook(null), []);
  return <><NatureShowcase onOpen={setBook} /><BookshelfView />
    {book && <MagazineReader key={book.id} book={book} onClose={close} />}
  </>;
}
