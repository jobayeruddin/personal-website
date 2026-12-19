"use client";

import { useEffect, useRef, useState } from "react";
import { forwardRef } from "react";
import type { AnimationItem } from "lottie-web";
import clsx from "clsx";
import { LottieLight } from "lottie-react";
import { useReducedMotion } from "framer-motion";
import { useLottieFiles } from "@/components/visuals/LottieFilesProvider";
import captionsData from "@/content/placeholder-captions.json";
import "@/styles/placeholder-css.css";

const FALLBACK_CAPTIONS = [
  "still cooking…",
  "work in progress",
  "something funky this way comes",
  "soon™",
];

const PICSUM_RE = /picsum\.photos/;

interface LottiePlaceholderProps {
  label: string;
  src?: string;
  className?: string;
  _aspectRatio?: string;
  loop?: boolean;
}

function hashString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

const captions: string[] = Array.isArray(captionsData.captions) && captionsData.captions.length > 0
  ? captionsData.captions
  : FALLBACK_CAPTIONS;

const posterCache = new Map<string, string>();
const posterInflight = new Map<string, Promise<string>>();
let posterQueue: Array<() => Promise<void>> = [];
let posterProcessing = false;

function getIdleCallback() {
  if (typeof window === "undefined") return (cb: () => void) => cb();
  return window.requestIdleCallback ?? ((cb) => setTimeout(cb, 1));
}

async function processPosterQueue() {
  if (posterProcessing || posterQueue.length === 0) return;
  posterProcessing = true;
  const task = posterQueue.shift()!;
  try {
    await task();
  } catch {
    // task handles its own errors; keep queue alive
  } finally {
    posterProcessing = false;
    if (posterQueue.length > 0) {
      getIdleCallback()(processPosterQueue);
    }
  }
}

function generatePoster(lottieSrc: string): Promise<string> {
  const cached = posterCache.get(lottieSrc);
  if (cached) return Promise.resolve(cached);

  const inflight = posterInflight.get(lottieSrc);
  if (inflight) return inflight;

  const promise = new Promise<string>((resolve) => {
    const run = async () => {
      if (typeof window === "undefined") {
        resolve("");
        return;
      }
      let wrapper: HTMLDivElement | null = null;
      let anim: AnimationItem | null = null;
      let settled = false;
      let timeoutId: ReturnType<typeof setTimeout> | null = null;

      const finish = (value: string) => {
        if (settled) return;
        settled = true;
        if (timeoutId) clearTimeout(timeoutId);
        try {
          if (anim) anim.destroy();
        } catch {
          // ignore
        }
        if (wrapper && wrapper.parentNode) {
          wrapper.parentNode.removeChild(wrapper);
        }
        if (value) posterCache.set(lottieSrc, value);
        resolve(value);
      };

      try {
        const [{ default: Lottie }, res] = await Promise.all([
          import("lottie-web/build/player/lottie_light_canvas.js"),
          fetch(lottieSrc, { cache: "force-cache" }),
        ]);
        if (!res.ok) {
          finish("");
          return;
        }
        const animationData = await res.json();
        wrapper = document.createElement("div");
        wrapper.style.cssText = "position:absolute;left:-9999px;top:-9999px;width:400px;height:400px;";
        document.body.appendChild(wrapper);
        anim = Lottie.loadAnimation({
          container: wrapper,
          renderer: "canvas",
          loop: false,
          autoplay: false,
          animationData,
        });

        timeoutId = setTimeout(() => finish(""), 3000);

        const capture = () => {
          const canvas = wrapper?.querySelector("canvas");
          if (!canvas) {
            finish("");
            return;
          }
          try {
            finish(canvas.toDataURL("image/png"));
          } catch {
            finish("");
          }
        };

        if (anim.isLoaded) {
          anim.goToAndStop(0, true);
          requestAnimationFrame(capture);
        } else {
          anim.addEventListener("DOMLoaded", () => {
            anim?.goToAndStop(0, true);
            requestAnimationFrame(capture);
          });
        }
      } catch {
        finish("");
      }
    };
    posterQueue.push(run);
    if (!posterProcessing) {
      getIdleCallback()(processPosterQueue);
    }
  });

  posterInflight.set(lottieSrc, promise);
  promise.finally(() => posterInflight.delete(lottieSrc));
  return promise;
}

export const LottiePlaceholder = forwardRef<HTMLDivElement, LottiePlaceholderProps>(
  ({ className, label, src, _aspectRatio, loop = true, ...props }, ref) => {
    const { files: lottieFiles } = useLottieFiles();
    const isPicsum = src ? PICSUM_RE.test(src) : false;
    const isLottieJson = src ? /\.json(?:$|[?#])/i.test(src) : false;
    const shouldUseLottie = !src || isPicsum || isLottieJson;
    const [lottieSrc, setLottieSrc] = useState<string | null>(null);
    const [caption, setCaption] = useState<string>("loading…");
    const [isActive, setIsActive] = useState(false);
    const [isPrefetched, setIsPrefetched] = useState(false);
    const [posterUrl, setPosterUrl] = useState<string | null>(null);
    const prefersReduced = useReducedMotion();
    const mountedRef = useRef(false);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const elementRef = useRef<HTMLDivElement>(null);
    const posterRequestedRef = useRef(false);

    useEffect(() => {
      if (!shouldUseLottie) return;
      mountedRef.current = true;

      if (isLottieJson && src) {
        setLottieSrc(src);
        setCaption("animation");

        return () => {
          mountedRef.current = false;
        };
      }

      const h = hashString(label);
      const lottieIndex = h % (lottieFiles.length || 1);
      const captionIndex = (h >>> 16) % captions.length;
      setLottieSrc(lottieFiles[lottieIndex] || null);
      setCaption(captions[captionIndex]);

      return () => {
        mountedRef.current = false;
      };
    }, [label, shouldUseLottie, lottieFiles, isLottieJson, src]);

    useEffect(() => {
      if (!shouldUseLottie) return;

      observerRef.current = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (lottieSrc && !isPrefetched) {
              fetch(lottieSrc, { cache: "force-cache" }).then(() => setIsPrefetched(true));
            }
            if (lottieSrc && !posterRequestedRef.current && !posterUrl && !prefersReduced) {
              posterRequestedRef.current = true;
              generatePoster(lottieSrc).then((url) => {
                if (url) setPosterUrl(url);
              });
            }
          }
        },
        { rootMargin: "100px" }
      );

      if (elementRef.current) {
        observerRef.current.observe(elementRef.current);
      }

      return () => {
        observerRef.current?.disconnect();
      };
    }, [shouldUseLottie, lottieSrc, isPrefetched, posterUrl, prefersReduced]);

    const handlePointerEnter = (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setIsActive(true);
    };
    const handlePointerLeave = () => setIsActive(false);
    const handleFocus = () => setIsActive(true);
    const handleBlur = () => setIsActive(false);

    if (isLottieJson && src) {
      return (
        <div
          ref={ref}
          role="img"
          aria-label={label}
          className={clsx("relative w-full h-full", className)}
          {...props}
        >
          <LottieLight
            src={src}
            style={{ width: "100%", height: "100%" }}
            loop={loop}
            autoplay
            aria-hidden="true"
          />
        </div>
      );
    }

    if (!shouldUseLottie && src) {
      return (
        <img
          ref={ref as React.Ref<HTMLImageElement>}
          alt={`Placeholder: ${label}`}
          className={clsx("w-full h-full object-cover", className)}
          height={800}
          loading="lazy"
          src={src}
          width={800}
          {...props}
        />
      );
    }

    return (
      <div
        ref={(el) => {
          elementRef.current = el;
          if (ref) {
            if (typeof ref === "function") ref(el);
            else (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
          }
        }}
        role="img"
        aria-label={`${label}: ${caption}`}
        className={clsx(
          "relative w-full h-full flex items-center justify-center bg-muted-bg border border-muted-border",
          className
        )}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        tabIndex={0}
        {...props}
      >
        {!isActive && posterUrl && !prefersReduced && (
          <img
            src={posterUrl}
            alt=""
            aria-hidden="true"
            className="w-[60%] h-[60%] max-w-[280px] max-h-[280px] object-contain opacity-90 transition-opacity duration-300"
          />
        )}
        {isActive && lottieSrc && !prefersReduced && (
          <LottieLight
            src={lottieSrc}
            style={{ width: "60%", height: "60%", maxWidth: 280, maxHeight: 280 }}
            loop
            autoplay
            aria-hidden="true"
          />
        )}
        <p
          className="placeholder-caption absolute bottom-3 left-1/2 -translate-x-1/2 text-center w-[90%] font-mono text-[11px] sm:text-xs font-medium uppercase tracking-wider text-ink-muted bg-bg/80 backdrop-blur-sm border border-muted-border rounded-full px-2.5 py-1 transition-opacity duration-300"
          style={{
            animationPlayState: isActive || prefersReduced ? "paused" : "running",
          }}
        >
          {caption}
        </p>
      </div>
    );
  }
);

LottiePlaceholder.displayName = "LottiePlaceholder";