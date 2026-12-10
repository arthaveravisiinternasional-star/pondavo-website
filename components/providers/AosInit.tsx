"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

/**
 * Starts AOS (animate on scroll) once on the client. Elements opt in with
 * `data-aos="fade-up"` and optional `data-aos-delay`. Disabled for users who
 * prefer reduced motion: AOS then removes its attributes and content shows instantly.
 */
export function AosInit() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      offset: 60,
      once: true,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return null;
}
