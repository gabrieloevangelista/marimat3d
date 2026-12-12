"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { getLenis as getLenisSafe, setLenis } from "@/lib/lenis";

export default function SmoothScroll() {
  const pathname = usePathname();

  /* Troca de página: volta ao topo, ou à seção do link (/#segmentos). */
  useEffect(() => {
    const l = getLenisSafe();
    const hash = window.location.hash;
    const el = hash.length > 1 ? document.querySelector(hash) : null;
    if (el) setTimeout(() => (l ? l.scrollTo(el as HTMLElement, { offset: -128, immediate: true }) : el.scrollIntoView()), 60);
    else l?.scrollTo(0, { immediate: true });
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    setLenis(lenis);

    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const el = id.length > 1 ? document.querySelector(id) : null;
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -128 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
