import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// List your heavy images from public/img/ here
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

export function Load({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const loaderRef = useRef(null);

  useEffect(() => {
    let loaded = 0;
    const total = CRITICAL_IMAGES.length;

    const finishLoading = () => {
      // Recalculate GSAP pins now that images have real dimensions
      ScrollTrigger.refresh();

      // Smooth GSAP wipe-up exit
      gsap.to(loaderRef.current, {
        yPercent: -100,
        duration: 0.7,
        ease: "power3.inOut",
        onComplete: () => onComplete?.(),
      });
    };

    if (total === 0) {
      finishLoading();
      return;
    }

    CRITICAL_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;

      const handleDone = () => {
        loaded += 1;
        setProgress(Math.round((loaded / total) * 100));
        if (loaded === total) finishLoading();
      };

      img.onload = handleDone;
      img.onerror = handleDone; // Never freeze if one path fails
    });

    // 5-second safety fallback for slow mobile connections
    const fallback = setTimeout(finishLoading, 5000);
    return () => clearTimeout(fallback);
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-neutral-950 text-white"
    >
      <div className="text-4xl font-black tracking-wider uppercase">
        GOOFY GEN CHESS
      </div>
      <div className="mt-4 h-1.5 w-56 overflow-hidden rounded-full bg-neutral-800">
        <div
          className="h-full bg-emerald-400 transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="mt-2 font-mono text-sm text-neutral-400">
        {progress}%
      </span>
    </div>
  );
}