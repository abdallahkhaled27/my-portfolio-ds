"use client";

import { useState } from "react";
import Link from "next/link";
import { Download } from "./icons";

const navigation = ["About", "Projects", "Skills", "Experience", "Contact"];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.07] bg-[#090c12]/80 backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <Link href="/#home" className="group flex items-center gap-3 font-medium tracking-tight text-white" onClick={closeMenu}>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-300 font-mono text-[11px] font-semibold text-[#07110f]">AK</span>
          <span className="hidden text-sm sm:block">Abdallah Khaled</span>
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => <Link key={item} href={`/#${item.toLowerCase()}`} className="text-xs font-medium text-slate-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300">{item}</Link>)}
        </div>
        <div className="flex items-center gap-2">
          <a href="/DS.pdf" download className="hidden items-center gap-2 border-b border-white/25 py-1.5 text-xs font-medium text-white transition-colors hover:border-teal-300 hover:text-teal-200 sm:flex"><Download className="h-3.5 w-3.5" /> Résumé</a>
          <button type="button" aria-label="Toggle navigation menu" aria-controls="mobile-navigation" aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)} className="grid h-11 w-11 place-items-center text-slate-200 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300 md:hidden"><span className="flex w-4 flex-col gap-1.5"><i className={`block h-px w-4 bg-current transition ${isOpen ? "translate-y-[3.5px] rotate-45" : ""}`} /><i className={`block h-px w-4 bg-current transition ${isOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} /></span></button>
        </div>
      </nav>
      {isOpen && <div id="mobile-navigation" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/[.07] bg-[#090c12]/98 px-5 py-3 shadow-2xl md:hidden">{navigation.map((item) => <Link key={item} href={`/#${item.toLowerCase()}`} onClick={closeMenu} className="flex min-h-12 items-center border-b border-white/[.06] text-sm text-slate-300 transition hover:text-white">{item}</Link>)}<a href="/DS.pdf" download onClick={closeMenu} className="mt-3 flex min-h-12 items-center gap-2 text-sm font-medium text-teal-200"><Download className="h-4 w-4" /> Download résumé</a></div>}
    </header>
  );
}
