"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Page-wide motion, driven by data attributes in the markup:
 *
 *  data-hero-item   fades in from a blur when the page loads
 *  data-split       heading whose letters appear one by one on scroll
 *  data-fade        block that fades in from a blur on scroll
 *  data-count       number that counts up from zero on scroll
 *  data-wheel       pinned section whose [data-wheel-track] turns on scroll
 *  data-highlight   paragraph whose words darken as you scroll through it
 *  data-flyby       pinned section whose [data-flyby-track] crosses the screen
 *  data-deck        list whose cards start stacked and spread out on scroll
 *
 * Everything is skipped for people who prefer reduced motion.
 */
export function PageMotion() {
  useSmoothScroll();

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 768px)",
      },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as Record<string, boolean>;
        if (!motion) return;

        heroIntro();
        splitHeadings();
        fadeBlocks();
        counters();
        highlights();
        wheel();
        if (desktop) {
          flyby();
          deck();
        }
      },
    );

    // Fonts change line breaks, so measure again once they have loaded.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });

  return null;
}

/* ------------------------------------------------------------------ */

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.8,
      anchors: { offset: -96 },
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.documentElement.style.scrollBehavior = "auto";

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}

const blurIn = { opacity: 0, filter: "blur(16px)" };

function heroIntro() {
  gsap.from("[data-hero-item]", {
    ...blurIn,
    y: 24,
    duration: 1.2,
    ease: "power3.out",
    stagger: 0.09,
    delay: 0.1,
    clearProps: "filter",
  });
}

function splitHeadings() {
  gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
    // Headings marked data-on-load run at once, the rest when scrolled into view.
    const onLoad = el.hasAttribute("data-on-load");
    SplitText.create(el, {
      type: "words,chars",
      wordsClass: "inline-block whitespace-nowrap",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.chars, {
          opacity: 0,
          filter: "blur(10px)",
          x: 18,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.025,
          delay: onLoad ? 0.25 : 0,
          scrollTrigger: onLoad
            ? undefined
            : { trigger: el, start: "top 88%", once: true },
        });
      },
    });
  });
}

function fadeBlocks() {
  gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
    gsap.from(el, {
      ...blurIn,
      y: 30,
      duration: 1,
      ease: "power3.out",
      delay: Number(el.dataset.fade) || 0,
      clearProps: "filter",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });
}

function counters() {
  gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
    const text = el.textContent?.trim() ?? "";
    const end = parseFloat(text.replace(/[^0-9.]/g, ""));
    if (Number.isNaN(end)) return;
    const suffix = text.replace(/[0-9.]/g, "");
    const n = { value: 0 };
    el.textContent = `0${suffix}`;
    gsap.to(n, {
      value: end,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
      onUpdate: () => {
        el.textContent = `${Math.round(n.value)}${suffix}`;
      },
    });
  });
}

function highlights() {
  gsap.utils.toArray<HTMLElement>("[data-highlight]").forEach((el) => {
    SplitText.create(el, {
      type: "words",
      autoSplit: true,
      onSplit(self) {
        return gsap.fromTo(
          self.words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );
      },
    });
  });
}

function wheel() {
  gsap.utils.toArray<HTMLElement>("[data-wheel]").forEach((section) => {
    const track = section.querySelector<HTMLElement>("[data-wheel-track]");
    if (!track) return;
    gsap.fromTo(
      track,
      { rotate: 20 },
      {
        rotate: -40,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  });
}

function flyby() {
  gsap.utils.toArray<HTMLElement>("[data-flyby]").forEach((section) => {
    const track = section.querySelector<HTMLElement>("[data-flyby-track]");
    if (!track) return;
    const distance = () => track.scrollWidth + window.innerWidth;
    gsap.fromTo(
      track,
      { x: () => window.innerWidth, yPercent: 40, rotate: -8 },
      {
        x: () => -track.scrollWidth,
        yPercent: -40,
        rotate: -8,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      },
    );
  });
}

function deck() {
  gsap.utils.toArray<HTMLElement>("[data-deck]").forEach((list) => {
    const cards = gsap.utils.toArray<HTMLElement>(list.children);
    const mid = (cards.length - 1) / 2;
    gsap.from(cards, {
      // Pull each card to the middle of the list, fanned like a hand of cards.
      x: (i, card: HTMLElement) =>
        list.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2),
      rotate: (i) => (i - mid) * 7,
      y: (i) => Math.abs(i - mid) * 18,
      ease: "none",
      scrollTrigger: {
        trigger: list,
        start: "top 85%",
        end: "top 35%",
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
  });
}
