import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CRITICAL_IMAGES = [
  "/img/goofy_hero.png",
  "/img/goofy_hero_2.png",
  "/img/about_01.png",
  "/img/about_02.png",
  "/img/about_03.png",
  "/img/about_04.png",
  "/img/about_05.png",
  "/img/bg.png",
  "/img/archive_img.png",
  "/img/fame01.png",
  "/img/footer.png",
];

const STATUS_MESSAGES = [
  "SETTING UP THE BOARD...",
  "POLISHING THE KNIGHTS...",
  "CALCULATING BLUNDERS...",
  "READY TO PLAY",
];

export function Load({ onComplete, images = CRITICAL_IMAGES }) {
  const [progress, setProgress] = useState(0);
  const loaderRef = useRef(null);
  const progressBarRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!progressBarRef.current) return;
    gsap.to(progressBarRef.current, {
      scaleX: progress / 100,
      duration: 0.35,
      ease: "power2.out",
    });
  }, [progress]);

  useEffect(() => {
    let isMounted = true;
    let hasFinished = false;
    let loaded = 0;
    const total = images.length;

    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      gsap.from(".loader-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.to(".chess-icon", {
        y: -6,
        rotation: 6,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, loaderRef);

    const finishLoading = () => {
      if (hasFinished || !isMounted) return;
      hasFinished = true;
      setProgress(100);

      const exitTl = gsap.timeline({
        delay: 0.25,
        onComplete: () => {
          document.body.style.overflow = "";
          ScrollTrigger.refresh();
          onCompleteRef.current?.();
        },
      });

      exitTl
        .to(".loader-content", {
          y: -24,
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
        })
        .to(
          loaderRef.current,
          {
            yPercent: -100,
            duration: 0.75,
            ease: "expo.inOut",
          },
          "-=0.1"
        );
    };

    if (total === 0) {
      finishLoading();
      return () => {
        isMounted = false;
        document.body.style.overflow = "";
        ctx.revert();
      };
    }

    images.forEach((src) => {
      const img = new Image();
      img.src = src;

      const handleAssetSettled = () => {
        if (!isMounted || hasFinished) return;
        loaded += 1;
        setProgress(Math.round((loaded / total) * 100));
        if (loaded === total) finishLoading();
      };

      img.onload = () => {
        if (img.decode) {
          img.decode().then(handleAssetSettled).catch(handleAssetSettled);
        } else {
          handleAssetSettled();
        }
      };

      img.onerror = handleAssetSettled;
    });

    const fallback = setTimeout(finishLoading, 5000);

    return () => {
      isMounted = false;
      clearTimeout(fallback);
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, [images]);

  const statusIndex = Math.min(
    Math.floor((progress / 100) * STATUS_MESSAGES.length),
    STATUS_MESSAGES.length - 1
  );

  return (
    <div
      ref={loaderRef}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Loading Goofy Gen Chess"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-neutral-950 text-white select-none"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(#34d399 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="loader-content relative z-10 flex flex-col items-center px-6 text-center">
        <div className="loader-reveal chess-icon mb-4 text-5xl text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)]">
          ♞
        </div>

        <h1 className="loader-reveal text-4xl font-black tracking-wider uppercase sm:text-5xl">
          GOOFY GEN <span className="text-emerald-400">CHESS</span>
        </h1>

        <div className="loader-reveal mt-6 h-1.5 w-64 overflow-hidden rounded-full bg-neutral-800/90 p-[1px]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-emerald-500 to-teal-300 shadow-[0_0_12px_rgba(52,211,153,0.6)]"
          />
        </div>

        <div className="loader-reveal mt-3 flex w-64 items-center justify-between font-mono text-xs text-neutral-400">
          <span className="tracking-widest">{STATUS_MESSAGES[statusIndex]}</span>
          <span className="font-bold text-emerald-400 tabular-nums">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>
      </div>
    </div>
  );
}