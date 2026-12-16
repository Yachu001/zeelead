"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollToTop() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Clear smooth scroll temporarily in case globals.css has `scroll-behavior: smooth`
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Restore previous scrollBehavior on the next frame for in-page anchor jumps
    const raf = requestAnimationFrame(() => {
      html.style.scrollBehavior = prevBehavior;
    });

    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
}