"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function AnimationsAuScroll() {
  const chemin = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("scroll-reveal-pending");
        entry.target.classList.add("scroll-reveal-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    for (const element of elements) {
      const bounds = element.getBoundingClientRect();
      const alreadyVisible = bounds.top < window.innerHeight && bounds.bottom > 0 && bounds.left < window.innerWidth && bounds.right > 0;
      if (alreadyVisible) element.classList.add("scroll-reveal-visible");
      else {
        element.classList.add("scroll-reveal-pending");
        observer.observe(element);
      }
    }

    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove("scroll-reveal-pending", "scroll-reveal-visible"));
    };
  }, [chemin]);

  return null;
}
