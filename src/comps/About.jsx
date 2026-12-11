import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const img1 = "/img/about_01.png";
const img2 = "/img/about_02.png";
const img3 = "/img/about_03.png";
const img4 = "/img/about_04.png";
const img5 = "/img/about_05.png";

export function About() {
    const cont = useRef(null);
    const scrollSection = useRef(null);
    const scrollCont = useRef(null);

    useGSAP(
        () => {
            gsap.to("#coverText", {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1,
                ease: "power2.inOut",
                scrollTrigger: {
                    trigger: cont.current,
                    start: "top 70%",
                },
            });

            const mm = gsap.matchMedia();
            mm.add("(min-width: 768px)", () => {
                const track = scrollSection.current;
                const wrapper = scrollCont.current;

                const distance = () => track.scrollWidth - wrapper.clientWidth;

                gsap.to(track, {
                    x: () => -distance(),
                    ease: "none",
                    scrollTrigger: {
                        trigger: wrapper,
                        start: "top top",
                        end: () => `+=${distance()}`,
                        scrub: 0.8,
                        pin: true,
                        pinSpacing: true,
                        invalidateOnRefresh: true,
                    },
                });
            });

            mm.add("(max-width: 767px)", () => {
                gsap.set(".slide-left", { opacity: 1 });
                gsap.set(".slide-right", { opacity: 1 });

                gsap.utils.toArray(".slide-left").forEach((el) => {
                    gsap.from(el, {
                        x: -30,
                        opacity: 0,
                        duration: 0.6,
                        ease: "power2.inOut",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 70%",
                        },
                    });
                });

                gsap.utils.toArray(".slide-right").forEach((el) => {
                    gsap.from(el, {
                        x: 30,
                        opacity: 0,
                        duration: 0.6,
                        ease: "power2.inOut",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 70%",
                        },
                    });
                });
            });
        },
        { scope: cont },
    );

    return (
        <section
            ref={cont}
            className="min-h-screen w-full flex flex-col gap-4 pt-22 items-center relative bg-hero-bg-second"
        >
            <div className="text-3xl md:text-5xl text-center">
                <span className="font-sub">THE NAME'S</span>
            </div>
            <div className="text-3xl md:text-5xl relative inline-block">
                <span
                    id="heroText"
                    className="font-body font-bold relative z-10 hover:text-amber-200 cursor-default transition-all duration-300"
                >
                    SUTHERSHUN.
                </span>
                <div
                    id="coverText"
                    className="absolute inset-0 bg-amber-300 z-20"
                ></div>
            </div>
            <h1 className="font-sub">NOT YOUR AVERAGE CHESS GUY.</h1>

            {/* SCROLL HORIZONTALLY */}

            <div
                id="scrollCont"
                ref={scrollCont}
                className="relative w-full overflow-hidden"
            >
                <h1 className="font-body font-black text-3xl py-12 text-center">
                    THE GOOFYVERSE
                </h1>

                <div
                    id="scrollSection"
                    ref={scrollSection}
                    className="flex flex-col md:flex-row gap-22 md:gap-0 items-center relative py-12 h-full md:h-[60vh] w-full md:w-[200vw] text-white text-xs md:text-md"
                >
                    <div className="slide-left md:absolute md:top-1/2 md:-translate-y-1/2 md:left-[10vw] flex flex-col items-center text-center">
                        <h1 className="font-body">2025</h1>
                        <h1 className="font-sub">
                            IT STARTED WITH A CHESSBOARD.
                        </h1>
                    </div>

                    <div className="slide-right md:absolute md:top-4 md:left-[30vw] flex flex-col items-center text-center gap-2">
                        <img
                            src={img1}
                            alt="about image 1"
                            className="object-cover object-center max-w-62 h-auto"
                        />
                    </div>

                    <div className="slide-left flex flex-col md:absolute md:top-28 md:left-[50vw] font-sub">
                        <span className="font-body font-bold">
                            01 / The Opening
                        </span>
                        Every legend starts with a move.
                        <span className="font-sub-sp">October 2025.</span>A
                        chessboard, a camera and an idea.
                    </div>

                    <div className="slide-right md:absolute md:bottom-6 md:left-[65vw] flex items-center">
                        <img
                            src={img2}
                            alt="about image 2"
                            className="object-cover object-center max-w-62 h-auto"
                        />
                    </div>

                    <div className="slide-left flex flex-col md:absolute md:bottom-8 md:left-[95vw] font-sub max-w-62 h-auto">
                        <span className="font-body font-bold">
                            02 / The Gambit
                        </span>
                        Loser dances. Chess challenges became something nobody
                        expected.
                    </div>

                    <div className="slide-right md:absolute md:top-6 md:left-[90vw] flex items-center">
                        <img
                            src={img3}
                            alt="about image 3"
                            className="object-cover object-center max-w-62 h-auto"
                        />
                    </div>

                    <div className="slide-left flex flex-col md:absolute md:top-18 md:left-[115vw] font-sub max-w-62 h-auto">
                        <span className="font-body font-bold">
                            03 / The Middlegame
                        </span>
                        From strangers to legends. From street chess to facing
                        Vishy Anand and Gukesh.
                    </div>

                    <div className="slide-right md:absolute md:bottom-8 md:left-[130vw] flex items-center">
                        <img
                            src={img4}
                            alt="about image 4"
                            className="object-cover object-center max-w-62 h-auto"
                        />
                    </div>

                    <div className="slide-left flex flex-col md:absolute md:bottom-2 md:left-[165vw] font-sub max-w-62 h-auto">
                        <span className="font-body font-bold">
                            04 / The Takeover
                        </span>
                        This is just the opening. More games. More places. More
                        chaos.
                    </div>

                    <div className="slide-right md:absolute md:top-18 md:left-[155vw] flex items-center">
                        <img
                            src={img5}
                            alt="about image 5"
                            className="object-cover object-center max-w-62 h-auto"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
