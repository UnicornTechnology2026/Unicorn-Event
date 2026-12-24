import { useLayoutEffect } from "react";

const TARGETS = [
  ...[
    "h1",
    "h2",
    "h3",
    "h4",
    "p",
    "img",
    "li",
    "form",
    "button",
    'a[class*="px-"]',
  ].map((tag) => `.page-enter ${tag}`),
  "footer > div > *",
].join(",");

// Leave these alone: they already move, or animating them would break them
const SKIP = '.reveal, .brand-marquee, [class*="animate-"], .fixed';

function framesFor(el) {
  if (el.tagName === "IMG")
    return [
      { opacity: 0, scale: "1.08" },
      { opacity: 1, scale: "1" },
    ];
  if (/^H[1-4]$/.test(el.tagName))
    return [
      { opacity: 0, translate: "0 40px" },
      { opacity: 1, translate: "0 0" },
    ];
  return [
    { opacity: 0, translate: "0 22px" },
    { opacity: 1, translate: "0 0" },
  ];
}

export function useAnimations(dep) {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const running = new Map();
    const seen = new WeakSet();

    const io = new IntersectionObserver((entries) => {
      let order = 0;
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        io.unobserve(target);
        const anim = running.get(target);
        if (!anim) return;
        anim.effect.updateTiming({ delay: Math.min(order++ * 90, 540) });
        anim.play();
      });
    });

    const hasAnimatedParent = (el) => {
      for (let p = el.parentElement; p; p = p.parentElement)
        if (seen.has(p)) return true;
      return false;
    };

    const scan = () =>
      document.querySelectorAll(TARGETS).forEach((el) => {
        if (seen.has(el) || el.closest(SKIP) || hasAnimatedParent(el)) return;
        seen.add(el);

        const anim = el.animate(framesFor(el), {
          duration: el.tagName === "IMG" ? 1100 : 750,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        });
        anim.pause(); // stays hidden until scrolled into view
        anim.onfinish = () => {
          anim.cancel(); // gives the element its normal styles back
          running.delete(el);
        };
        running.set(el, anim);
        io.observe(el);
      });

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      running.forEach((a) => a.cancel());
    };
  }, [dep]);
}
