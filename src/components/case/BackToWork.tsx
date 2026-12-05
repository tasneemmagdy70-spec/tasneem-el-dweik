"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { returnTo } from "@/lib/depth";

/**
 * The way back from a case study to the work it was opened from. It notes which project you are
 * leaving, so the home page opens straight on the orbit with that same project on stage: no
 * loader, no intro, no long slide down from the top. The browser's own back button does the same.
 */
export default function BackToWork({ slug, className, label, children }: { slug: string; className: string; label: string; children: ReactNode }) {
  useEffect(() => {
    const onPop = () => {
      returnTo.slug = slug;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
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
