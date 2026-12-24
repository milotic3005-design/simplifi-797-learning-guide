// Depth and tilt for the home page. All of it stays off when the device asks for less motion.
import { useEffect, useRef } from "react";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Writes the scroll position (--scroll) and the mouse's place in the window (--mx, --my) onto the scene. */
export function useParallax() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || calm()) return;
    let frame = 0;
    const now = { x: 0, y: 0 }, goal = { x: 0, y: 0 };
    const ease = (a, b) => (Math.abs(b - a) < 0.002 ? b : a + (b - a) * 0.12);
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    function draw() {
      frame = 0;
      now.x = ease(now.x, goal.x);
      now.y = ease(now.y, goal.y);
      el.style.setProperty("--scroll", Math.min(Math.max(0, window.scrollY), 1600));
      el.style.setProperty("--mx", now.x.toFixed(3));
      el.style.setProperty("--my", now.y.toFixed(3));
      if (now.x !== goal.x || now.y !== goal.y) ask();
    }
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      goal.x = (e.clientX / window.innerWidth) * 2 - 1;
      goal.y = (e.clientY / window.innerHeight) * 2 - 1;
      ask();
    };
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return ref;
}

/** A card below the screen waits a little lower and rises when it comes into view. It is never see-through. */
export function useRise() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || calm() || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.rise = "waiting";
    const watch = new IntersectionObserver((seen) => {
      if (!seen.some((s) => s.isIntersecting)) return;
      el.dataset.rise = "up";
      watch.disconnect();
    });
    watch.observe(el);
    return () => { watch.disconnect(); delete el.dataset.rise; };
  }, []);
  return ref;
}

/** A card leans slightly under the mouse. */
export const tilt = {
  onPointerMove(e) {
    if (e.pointerType !== "mouse" || calm()) return;
    const el = e.currentTarget, b = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${(-((e.clientY - b.top) / b.height) * 2 + 1) * 2.4}deg`);
    el.style.setProperty("--ry", `${(((e.clientX - b.left) / b.width) * 2 - 1) * 2.4}deg`);
    el.dataset.tilt = "on";
  },
  onPointerLeave(e) { delete e.currentTarget.dataset.tilt; },
};
