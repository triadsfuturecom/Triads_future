"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { animate, motion, useMotionValue } from "framer-motion";
import { BRAND_MARK_PATH, TRIANGLE_STROKE_TRACE_PATH } from "./brand-assets";
import { usePreloader } from "../providers/preloader-context";
import { useLenis } from "../providers/lenis-provider";
import { cn } from "../utils/cn";

export const PRELOADER_CURTAIN_DURATION = 1.35;
export const PRELOADER_CURTAIN_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

type PreloaderPhase = "drawing" | "exiting" | "reduced";

const SEQUENCE_DURATION_SEC = 4.6;
const HOLD_BEFORE_EXIT_MS = 380;
const EXIT_DURATION_SEC = PRELOADER_CURTAIN_DURATION;
const FAILSAFE_MS = 9000;
const TRIANGLE_PATH_LEN_FALLBACK = 754;

// Choreographed progress bands (0 -> 1 over SEQUENCE_DURATION_SEC)
const DRAW_END_PROGRESS = 0.72;
const REVEAL_START_PROGRESS = 0.66;
const REVEAL_END_PROGRESS = 0.96;

const emptySubscribe = () => () => {};

function getPrefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Awaits webfonts and document readiness with a tight cap so external stalls
 * never delay the architectural split transition past the 5-second budget.
 */
function waitForCriticalAssets(maxWaitMs: number): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  const fontReady =
    typeof document !== "undefined" && "fonts" in document
      ? document.fonts.ready.catch(() => undefined)
      : Promise.resolve();

  const pageReady =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          window.addEventListener("load", () => resolve(), { once: true });
        });

  return Promise.race([
    Promise.all([fontReady, pageReady]).then(() => undefined),
    new Promise<void>((resolve) => setTimeout(resolve, maxWaitMs)),
  ]);
}

/**
 * Triads Future — Cinematic Aperture Preloader (~6.3s, pure white on obsidian)
 *
 * - Plays once per full document load/refresh on "/" (never on SPA navigation).
 * - Pure obsidian theater canvas with zero counters, bars, glow, ticks, or badges.
 * - Stage 1: Slow-motion bold white triangle perimeter draw (zero React re-renders).
 * - Stage 2: Solid white brand mark settles cleanly inside the outline.
 * - Stage 3: Smooth push-through zoom directly into the live homepage Hero.
 */
export const CinematicPreloader: React.FC = () => {
  const pathname = usePathname();
  const { setHeroReady, setNavLinksReady, setNavCtaReady, setSequenceComplete } = usePreloader();
  const { acquireScrollLock } = useLenis();
  const releaseScrollLockRef = React.useRef<(() => void) | null>(null);

  const isClient = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [eligibleOnDocumentLoad] = React.useState(() => {
    if (typeof window === "undefined") return false;
    return window.location.pathname === "/";
  });

  const [dismissed, setDismissed] = React.useState(false);
  const [phase, setPhase] = React.useState<PreloaderPhase>(() =>
    getPrefersReducedMotion() ? "reduced" : "drawing"
  );

  const hasCompletedRef = React.useRef(false);
  const hasReleasedHeroRef = React.useRef(false);
  const assetsReadyPromiseRef = React.useRef<Promise<void> | null>(null);

  // Imperative refs for zero-re-render 60 FPS GPU-composited choreography
  const progress = useMotionValue(0);
  const tracePathRef = React.useRef<SVGPathElement>(null);
  const solidMarkRef = React.useRef<SVGPathElement>(null);
  const pathLengthRef = React.useRef(TRIANGLE_PATH_LEN_FALLBACK);

  const completePreloader = React.useCallback(
    (immediateAll = false) => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;

      document.documentElement.removeAttribute("data-tf-preloader");
      document.body.style.overflow = "";
      releaseScrollLockRef.current?.();
      releaseScrollLockRef.current = null;
      setDismissed(true);
      setHeroReady(true);
      if (immediateAll) {
        document.documentElement.removeAttribute("data-tf-nav");
        setNavLinksReady(true);
        setNavCtaReady(true);
        setSequenceComplete(true);
      }
    },
    [setHeroReady, setNavLinksReady, setNavCtaReady, setSequenceComplete]
  );

  const releaseHeroAndNav = React.useCallback(() => {
    if (hasReleasedHeroRef.current) return;
    hasReleasedHeroRef.current = true;
    document.documentElement.setAttribute("data-tf-preloader", "expanding");
    setHeroReady(true);
  }, [setHeroReady]);

  // Initialize exact SVG path length and bind imperative frame updates
  React.useEffect(() => {
    if (phase !== "drawing") return;
    const pathEl = tracePathRef.current;
    if (pathEl && typeof pathEl.getTotalLength === "function") {
      try {
        const len = pathEl.getTotalLength();
        if (Number.isFinite(len) && len > 0) {
          pathLengthRef.current = len;
          pathEl.style.strokeDasharray = `${len}`;
          pathEl.style.strokeDashoffset = `${len}`;
        }
      } catch {
        // Fallback length already seeded
      }
    }

    const smoothstep = (t: number) => t * t * (3 - 2 * t);

    const unsubscribe = progress.on("change", (p) => {
      const clamped = Math.max(0, Math.min(1, p));
      const len = pathLengthRef.current;

      // Stage 1: Slow-motion bold white perimeter draw (0% -> 72%)
      const strokeT = Math.min(1, clamped / DRAW_END_PROGRESS);
      // Stage 2: Solid white mark crossfades seamlessly as outline dissolves (66% -> 96%)
      const fillT = Math.max(
        0,
        Math.min(1, (clamped - REVEAL_START_PROGRESS) / (REVEAL_END_PROGRESS - REVEAL_START_PROGRESS))
      );
      const easedFill = smoothstep(fillT);

      if (tracePathRef.current) {
        tracePathRef.current.style.strokeDashoffset = `${(len * (1 - strokeT)).toFixed(2)}`;
        tracePathRef.current.style.opacity = `${(1 - easedFill).toFixed(3)}`;
      }

      if (solidMarkRef.current) {
        solidMarkRef.current.style.opacity = easedFill.toFixed(3);
      }
    });

    return () => unsubscribe();
  }, [phase, progress]);

  // Master lifecycle: draw & mark reveal (4.6s) -> brief hold (0.38s) -> zoom push into Hero (1.35s) = ~6.33s
  React.useEffect(() => {
    if (!isClient || hasCompletedRef.current) return;

    const shouldPlay = pathname === "/" && eligibleOnDocumentLoad;
    if (!shouldPlay) {
      hasCompletedRef.current = true;
      document.documentElement.removeAttribute("data-tf-preloader");
      document.documentElement.removeAttribute("data-tf-nav");
      document.body.style.overflow = "";
      const doneRaf = window.requestAnimationFrame(() => {
        setHeroReady(true);
        setNavLinksReady(true);
        setNavCtaReady(true);
        setSequenceComplete(true);
      });
      return () => window.cancelAnimationFrame(doneRaf);
    }

    if (getPrefersReducedMotion()) {
      completePreloader(true);
      return;
    }

    let cancelled = false;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    const failsafeTimer = setTimeout(() => {
      if (!cancelled) completePreloader(false);
    }, FAILSAFE_MS);

    document.body.style.overflow = "hidden";
    if (!releaseScrollLockRef.current) {
      releaseScrollLockRef.current = acquireScrollLock();
    }
    const handoffRaf = window.requestAnimationFrame(() => {
      if (!cancelled) {
        document.documentElement.setAttribute("data-tf-preloader", "running");
      }
    });

    if (!assetsReadyPromiseRef.current) {
      assetsReadyPromiseRef.current = waitForCriticalAssets(2800);
    }

    progress.set(0);
    const anim = animate(progress, 1, {
      duration: SEQUENCE_DURATION_SEC,
      // Near-linear slow-motion curve with subtle start/finish cinema inertia
      ease: [0.32, 0.04, 0.68, 0.96],
    });

    anim.then(() => {
      if (cancelled || hasCompletedRef.current) return;
      Promise.race([
        assetsReadyPromiseRef.current || Promise.resolve(),
        new Promise<void>((resolve) => setTimeout(resolve, 160)),
      ]).then(() => {
        if (cancelled || hasCompletedRef.current) return;
        holdTimer = setTimeout(() => {
          if (cancelled || hasCompletedRef.current) return;
          releaseHeroAndNav();
          setPhase("exiting");
        }, HOLD_BEFORE_EXIT_MS);
      });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(handoffRaf);
      anim.stop();
      if (holdTimer) clearTimeout(holdTimer);
      clearTimeout(failsafeTimer);
      if (hasCompletedRef.current || pathname !== "/") {
        document.documentElement.removeAttribute("data-tf-preloader");
        document.body.style.overflow = "";
        releaseScrollLockRef.current?.();
        releaseScrollLockRef.current = null;
      }
    };
  }, [
    isClient,
    pathname,
    eligibleOnDocumentLoad,
    progress,
    releaseHeroAndNav,
    completePreloader,
    acquireScrollLock,
    setHeroReady,
    setNavLinksReady,
    setNavCtaReady,
    setSequenceComplete,
  ]);

  const showOverlay = isClient && pathname === "/" && eligibleOnDocumentLoad && !dismissed;
  if (!showOverlay) {
    return null;
  }

  const isExiting = phase === "exiting";

  return (
    <div
      aria-hidden="true"
      data-tf-preloader-overlay="true"
      data-tf-preloader-phase={phase}
      className={cn(
        "fixed inset-0 z-[9999] overflow-hidden select-none",
        isExiting ? "pointer-events-none" : "pointer-events-auto"
      )}
    >
      {/* Pure Obsidian Theater Backdrop — dissolves seamlessly into the live Home Hero */}
      <motion.div
        data-tf-preloader-backdrop="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{
          duration: isExiting ? EXIT_DURATION_SEC - 0.1 : 0.25,
          delay: isExiting ? 0.1 : 0,
          ease: PRELOADER_CURTAIN_EASE,
        }}
        onAnimationComplete={() => {
          if (isExiting) {
            completePreloader(false);
          }
        }}
        className="fixed inset-0 bg-[#000000] will-change-[opacity]"
      />

      {/* Centerpiece — Slow-Motion Bold White Triangle Draw + Push-Through Exit */}
      <div className="fixed inset-0 z-20 flex items-center justify-center pointer-events-none">
        <motion.div
          data-tf-preloader-lockup="true"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={
            isExiting
              ? { opacity: 0, scale: 4.1 }
              : { opacity: 1, scale: 1 }
          }
          transition={{
            duration: isExiting ? EXIT_DURATION_SEC : 0.7,
            ease: isExiting ? PRELOADER_CURTAIN_EASE : [0.22, 1, 0.36, 1],
          }}
          className="relative flex items-center justify-center w-[104px] sm:w-[122px] md:w-[140px] aspect-[281/242] will-change-transform"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 281 242"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            focusable="false"
            className="relative z-10 w-full h-full overflow-visible"
          >
            {/* Slow-motion bold crisp white perimeter draw */}
            <path
              ref={tracePathRef}
              d={TRIANGLE_STROKE_TRACE_PATH}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: TRIANGLE_PATH_LEN_FALLBACK,
                strokeDashoffset: TRIANGLE_PATH_LEN_FALLBACK,
              }}
            />
            {/* Official solid white Triads Future mark seamlessly replacing the outline */}
            <path
              ref={solidMarkRef}
              d={BRAND_MARK_PATH}
              fill="#FFFFFF"
              style={{ opacity: 0 }}
            />
          </svg>
        </motion.div>
      </div>
    </div>
  );
};
