"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { MENUE } from "@/config/menue";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/** Menü der Infoseiten: am Computer eine Zeile, am Handy ein Aufklapp-Menü (<details>, geht auch ohne JavaScript auf). */
export function MenueZeile() {
  const pfad = usePathname();
  return (
    <nav aria-label="Hauptmenü" className="hidden gap-[30px] text-sm min-[901px]:flex">
      <a href={`${siteConfig.websiteUrl}/`} className="inline-flex min-h-11 items-center text-nacht-leise transition-colors hover:text-nacht-text">
        Startseite
      </a>
      {MENUE.map((m) => (
        <Link
          key={m.ziel}
          href={m.ziel}
          aria-current={pfad === m.ziel ? "page" : undefined}
          className={cn("inline-flex min-h-11 items-center transition-colors hover:text-nacht-text", pfad === m.ziel ? "text-nacht-text" : "text-nacht-leise")}
        >
          {m.name}
        </Link>
      ))}
    </nav>
  );
}

export function MenueHandy() {
  const klappe = useRef<HTMLDetailsElement>(null);
  const zu = () => klappe.current?.removeAttribute("open");
  const punkt = "flex min-h-12 items-center border-t border-nacht-linie text-[17px] text-nacht-text first:border-t-0";
  return (
    <details ref={klappe} className="group min-[901px]:hidden" onKeyDown={(e) => e.key === "Escape" && zu()}>
      <summary aria-label="Menü" className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-nacht-linie-stark [&::-webkit-details-marker]:hidden">
        <svg viewBox="0 0 20 20" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M3 6.5h14M3 13.5h14" className="group-open:hidden" />
          <path d="M5 5l10 10M15 5L5 15" className="hidden group-open:block" />
        </svg>
      </summary>
      <nav aria-label="Hauptmenü" className="absolute inset-x-[4vw] top-full mt-1 rounded-[22px] border border-nacht-linie-stark bg-[#0b0907] px-6 py-3 shadow-[0_30px_60px_rgb(0_0_0/0.8)]">
        <a href={`${siteConfig.websiteUrl}/`} className={punkt}>
          Startseite
        </a>
        {MENUE.map((m) => (
          <Link key={m.ziel} href={m.ziel} onClick={zu} className={punkt}>
            {m.name}
          </Link>
        ))}
      </nav>
    </details>
  );
}
