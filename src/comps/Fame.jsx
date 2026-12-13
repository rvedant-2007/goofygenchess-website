import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const img = "/img/archive_img.png";
const img2 = "/img/fame01.png";

export function Fame() {
    const cont = useRef(null);

    const curtain = useRef(null);
    const prev = useRef(null);

    useGSAP(
        () => {
            const t1 = gsap.timeline();

            gsap.utils.toArray(".slide-up").forEach((el) => {
                gsap.from(el, {
                    y: 35,
                    opacity: 0,
                    delay: 0.1,
                    duration: 0.6,
                    scrollTrigger: {
                        trigger: el,
                        start: "top 75%",
                    },
                });
            });

            gsap.utils.toArray(".textCover").forEach((el) => {
                gsap.from(el, {
                    scaleX: 0,
                    transformOrigin: "left center",
                    duration: 1,
                    delay: 0.2,
                    scrollTrigger: {
                        trigger: el,
                        start: "top 75%",
                    },
                });
            });

            ScrollTrigger.create({
                trigger: prev.current,
                start: "bottom bottom",
                end: `+=${curtain.current.offsetHeight}`,
                pin: true,
                pinSpacing: false,
                invalidateOnRefresh: true,
                scrub: 0.8,
            });
        },
        { scope: cont },
    );

    return (
        <section
            ref={cont}
            className="h-full w-full flex flex-col items-center overflow-hidden"
        >
            <div
                ref={prev}
                className="min-h-screen w-full flex flex-col xl:flex-row gap-12 xl:gap-0 items-center relative bg-bg-third text-white px-6 py-18 z-10"
            >
                <div className="flex flex-col gap-8 px-6 font-hero text-5xl xl:text-7xl max-w-[70vw] h-full leading-normal">
                    <span className="slide-up">Named Creator of the Month</span>
                    <span className="slide-up">
                        and official Indian partner by CHESS.COM
                    </span>
                    <span className="slide-up">
                        after crossing{" "}
                        <span className="relative inline-block px-4 py-2">
                            <span className="textCover absolute inset-0 bg-amber-500 z-10"></span>
                            <span className="z-20 relative">1M+</span>
                        </span>{" "}
                        on YouTube
                    </span>
                    <span className="slide-up">
                        and nearly{" "}
                        <span className="relative inline-block px-4 py-2">
                            <span className="textCover absolute inset-0 bg-amber-500 z-10"></span>
                            <span className="z-20 relative">2M</span>
                        </span>{" "}
                        on Instagram in under a year.
                    </span>
                </div>

                <div className="xl:absolute xl:right-12 xl:top-24 flex flex-col items-center gap-12 xl:gap-32">
                    <img
                        src={img}
                        alt="Fame Goofy Image 01"
                        className="max-w-[70vw] xl:max-w-[25vw] h-auto"
                    />

                    <div className="flex flex-col gap-2 text-center text-5xl">
                        <span className="font-italic-sub italic">By</span>
                        <span className="font-body tracking-wider font-bold">
                            CHESS.COM
                        </span>
                    </div>
                </div>
            </div>

            <div
                ref={curtain}
                className="h-full w-full bg-[#1F241D] text-white z-20"
            >
                <div className="min-h-screen w-full flex flex-col xl:flex-row gap-28 xl:gap-0 items-center justify-center px-12 xl:px-22">
                    <h1 className="slide-up text-5xl xl:text-7xl font-body font-bold tracking-wider">
                        NOT JUST A GAME ANYMORE.
                    </h1>
                    <div>
                        <img
                            src={img2}
                            alt="Fame Goofy Image 01"
                            className="max-w-[60vw] xl:max-w-[40vw]"
                        />
                    </div>
                </div>

                <div className="h-screen w-full flex flex-col items-center justify-center gap-2 px-8">
                    <span className="slide-up font-hero tracking-wider font-bold text-[14rem] text-amber-500">
                        1M+
                    </span>
                    <span className="slide-up font-body tracking-widest">
                        YOUTUBE COMMUNITY
                    </span>
                </div>
            </div>
        </section>
    );
}
