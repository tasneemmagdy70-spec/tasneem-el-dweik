"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { returnTo } from "@/lib/depth";

/**
 * The way back from a case study to the work it was opened from. While a case study is open it
 * keeps a note of which project it is, so going home — with this arrow or with the browser's own
 * back — opens straight on the orbit with that same project on stage: no loader, no intro, no long
 * slide down from the top. (The note is set on open, not on leaving: the router may already be
 * swapping pages by the time a "back" event reaches us.)
 */
export default function BackToWork({ slug, className, label, children }: { slug: string; className: string; label: string; children: ReactNode }) {
  useEffect(() => {
    returnTo.slug = slug;
  }, [slug]);
  return (
    <Link
      href="/#best-work"
      scroll={false}
      onClick={() => {
        returnTo.slug = slug;
      }}
      aria-label={label}
      title={label}
      className={className}
    >
      {children}
    </Link>
  );
}

/** The logo: home means the top of the page, so it drops the note about where you came from. */
export function HomeLink({ className, label, children }: { className: string; label: string; children: ReactNode }) {
  return (
    <Link
      href="/"
      onClick={() => {
        returnTo.slug = null;
        // once the home page is on screen, start it at the very top (the router may keep this
        // page's scroll position when it brings the home page back)
        let tries = 0;
        const toTop = () => {
          if (location.pathname === "/" && document.getElementById("top")?.offsetHeight) window.scrollTo({ top: 0, behavior: "instant" });
          else if (tries++ < 120) requestAnimationFrame(toTop);
        };
        requestAnimationFrame(toTop);
      }}
      aria-label={label}
      dir="ltr"
      className={className}
    >
      {children}
    </Link>
  );
}
